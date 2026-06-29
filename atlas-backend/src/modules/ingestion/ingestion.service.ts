import type { PrismaClient } from '@prisma/client';
import type { RegisterSourceInput, UpdateSourceInput, CreateRunInput, CompleteRunInput } from './ingestion.schema.js';

export class IngestionError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 400,
    public details: unknown = null
  ) {
    super(message);
    this.name = 'IngestionError';
  }
}

interface SourceFilters {
  source_type?: string;
  is_active?: boolean;
  refresh_frequency?: string;
  credibility_min?: number;
  cursor?: string;
  limit?: number;
}

interface RunFilters {
  source_id?: string;
  status?: string;
  run_type?: string;
  from_date?: string;
  to_date?: string;
  cursor?: string;
  limit?: number;
}

/**
 * Retrieves a list of registered sources with cursor-based pagination and filter criteria.
 * Computes run counts, claim counts, and returns the last completed/active run details.
 * 
 * @param prisma PrismaClient instance
 * @param filters Filtering and pagination parameters for listing sources
 */
export async function getSources(prisma: PrismaClient, filters: SourceFilters = {}) {
  const { source_type, is_active, refresh_frequency, credibility_min, cursor, limit = 20 } = filters;

  const where: Record<string, any> = {};

  if (source_type) {
    where.sourceType = source_type;
  }
  if (is_active !== undefined) {
    where.isActive = is_active;
  }
  if (refresh_frequency) {
    where.refreshFrequency = refresh_frequency;
  }
  if (credibility_min !== undefined) {
    where.credibilityScore = { gte: credibility_min };
  }

  const take = Math.min(limit, 100);

  const queryOptions: any = {
    where,
    take,
    orderBy: { id: 'asc' },
    include: {
      _count: {
        select: {
          runs: true,
          claims: true,
        },
      },
      runs: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
    },
  };

  if (cursor) {
    queryOptions.cursor = { id: cursor };
    queryOptions.skip = 1;
  }

  const items = (await prisma.source.findMany(queryOptions)) as any[];

  const sources = items.map((s) => {
    const lastRunObj = s.runs[0];
    const last_run = lastRunObj
      ? {
          run_id: lastRunObj.id,
          status: lastRunObj.status,
          finished_at: lastRunObj.finishedAt ? lastRunObj.finishedAt.toISOString() : null,
          rows_created: lastRunObj.rowsCreated,
          rows_updated: lastRunObj.rowsUpdated,
        }
      : null;

    return {
      id: s.id,
      name: s.name,
      source_type: s.sourceType,
      root_url: s.rootUrl,
      credibility_score: Number(s.credibilityScore),
      robots_policy: s.robotsPolicy,
      refresh_frequency: s.refreshFrequency,
      is_active: s.isActive,
      last_run,
      total_runs: s._count.runs,
      total_claims: s._count.claims,
    };
  });

  return { sources };
}

/**
 * Retrieves a single source by its ID, compiling comprehensive run metrics,
 * latest runs, claim approval state totals, and error rate.
 * 
 * @param prisma PrismaClient instance
 * @param id The source UUID to look up
 * @throws {IngestionError} if the source is not found
 */
export async function getSourceById(prisma: PrismaClient, id: string) {
  const source = await prisma.source.findUnique({
    where: { id },
    include: {
      runs: {
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  });

  if (!source) {
    throw new IngestionError('SOURCE_NOT_FOUND', `Source with ID "${id}" was not found`, 404);
  }

  // Count total runs and failed runs for error rate calculation
  const totalRuns = await prisma.ingestionRun.count({
    where: { sourceId: id },
  });

  const failedRuns = await prisma.ingestionRun.count({
    where: {
      sourceId: id,
      status: 'failed',
    },
  });

  const errorRate = totalRuns > 0 ? failedRuns / totalRuns : 0;

  // Aggregate claims by review status
  const claimsByStatus: Record<string, number> = {
    pending: 0,
    approved: 0,
    rejected: 0,
    needs_review: 0,
    superseded: 0,
  };

  const statusClaims = await prisma.sourceClaim.groupBy({
    by: ['reviewStatus'],
    where: { sourceId: id },
    _count: {
      id: true,
    },
  });

  for (const group of statusClaims) {
    const statusKey = group.reviewStatus.toLowerCase();
    claimsByStatus[statusKey] = group._count.id;
  }

  const mappedRuns = source.runs.map((r) => ({
    id: r.id,
    status: r.status,
    started_at: r.startedAt ? r.startedAt.toISOString() : null,
    finished_at: r.finishedAt ? r.finishedAt.toISOString() : null,
    rows_seen: r.rowsSeen,
    rows_created: r.rowsCreated,
    rows_updated: r.rowsUpdated,
    errors_json: r.errorsJson,
    cost_usd: r.costUsd,
    triggered_by: r.triggeredBy,
    created_at: r.createdAt.toISOString(),
  }));

  return {
    ...source,
    runs: mappedRuns,
    claims_by_status: claimsByStatus,
    error_rate: errorRate,
    total_runs: totalRuns,
  };
}

/**
 * Registers a new source. Validates name uniqueness.
 * 
 * @param prisma PrismaClient instance
 * @param input Source configuration parameters
 * @throws {IngestionError} if a source with the same name already exists
 */
export async function createSource(prisma: PrismaClient, input: RegisterSourceInput) {
  const existing = await prisma.source.findUnique({
    where: { name: input.name },
  });

  if (existing) {
    throw new IngestionError(
      'DUPLICATE_SOURCE_NAME',
      `Source with name "${input.name}" already exists`,
      400
    );
  }

  const source = await prisma.source.create({
    data: {
      name: input.name,
      sourceType: input.source_type,
      rootUrl: input.root_url ?? null,
      credibilityScore: input.credibility_score,
      robotsPolicy: input.robots_policy,
      refreshFrequency: input.refresh_frequency,
      ownerTeam: input.owner_team ?? null,
    },
  });

  return source;
}

/**
 * Updates an existing source configuration.
 * 
 * @param prisma PrismaClient instance
 * @param id The source UUID
 * @param input Properties to update
 * @throws {IngestionError} if the source is not found
 */
export async function updateSource(prisma: PrismaClient, id: string, input: UpdateSourceInput) {
  const existing = await prisma.source.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new IngestionError('SOURCE_NOT_FOUND', `Source with ID "${id}" was not found`, 404);
  }

  if (input.name && input.name !== existing.name) {
    const duplicate = await prisma.source.findUnique({
      where: { name: input.name },
    });
    if (duplicate) {
      throw new IngestionError(
        'DUPLICATE_SOURCE_NAME',
        `Source with name "${input.name}" already exists`,
        400
      );
    }
  }

  // Map to prisma fields conditionally to handle exactOptionalPropertyTypes
  const updateData: Record<string, any> = {};
  if (input.name !== undefined) updateData.name = input.name;
  if (input.source_type !== undefined) updateData.sourceType = input.source_type;
  if (input.root_url !== undefined) updateData.rootUrl = input.root_url ?? null;
  if (input.credibility_score !== undefined) updateData.credibilityScore = input.credibility_score;
  if (input.robots_policy !== undefined) updateData.robotsPolicy = input.robots_policy;
  if (input.refresh_frequency !== undefined) updateData.refreshFrequency = input.refresh_frequency;
  if (input.owner_team !== undefined) updateData.ownerTeam = input.owner_team ?? null;

  const updated = await prisma.source.update({
    where: { id },
    data: updateData,
  });

  return updated;
}

/**
 * Retrieves a list of ingestion runs with support for cursor-based pagination and filters.
 * Computes duration_seconds dynamically for completed/failed runs.
 * 
 * @param prisma PrismaClient instance
 * @param filters Filters for run queries
 */
export async function getRuns(prisma: PrismaClient, filters: RunFilters = {}) {
  const { source_id, status, run_type, from_date, to_date, cursor, limit = 20 } = filters;

  const where: Record<string, any> = {};

  if (source_id) {
    where.sourceId = source_id;
  }
  if (status) {
    where.status = status;
  }
  if (run_type) {
    where.runType = run_type;
  }

  if (from_date || to_date) {
    const dateRange: Record<string, Date> = {};
    if (from_date) {
      dateRange.gte = new Date(from_date);
    }
    if (to_date) {
      dateRange.lte = new Date(to_date);
    }
    where.createdAt = dateRange;
  }

  const take = Math.min(limit, 100);

  const queryOptions: any = {
    where,
    take,
    orderBy: { createdAt: 'desc' },
    include: {
      source: {
        select: {
          name: true,
          sourceType: true,
        },
      },
    },
  };

  if (cursor) {
    queryOptions.cursor = { id: cursor };
    queryOptions.skip = 1;
  }

  const items = (await prisma.ingestionRun.findMany(queryOptions)) as any[];

  const runs = items.map((r) => {
    let duration_seconds: number | null = null;
    if (r.startedAt && r.finishedAt) {
      duration_seconds = Math.max(0, Math.floor((r.finishedAt.getTime() - r.startedAt.getTime()) / 1000));
    }

    return {
      id: r.id,
      source_id: r.sourceId,
      source_name: r.source.name,
      source_type: r.source.sourceType,
      run_type: r.runType,
      status: r.status,
      started_at: r.startedAt ? r.startedAt.toISOString() : null,
      finished_at: r.finishedAt ? r.finishedAt.toISOString() : null,
      duration_seconds,
      rows_seen: r.rowsSeen,
      rows_created: r.rowsCreated,
      rows_updated: r.rowsUpdated,
      cost_usd: r.costUsd,
      triggered_by: r.triggeredBy,
      created_at: r.createdAt.toISOString(),
    };
  });

  return { runs };
}

/**
 * Retrieves a single ingestion run by its ID, parsing error lists and counting claims.
 * 
 * @param prisma PrismaClient instance
 * @param id Ingestion run UUID
 * @throws {IngestionError} if the run is not found
 */
export async function getRunById(prisma: PrismaClient, id: string) {
  const run = await prisma.ingestionRun.findUnique({
    where: { id },
    include: {
      source: {
        select: {
          name: true,
          sourceType: true,
        },
      },
    },
  });

  if (!run) {
    throw new IngestionError('RUN_NOT_FOUND', `Ingestion run with ID "${id}" was not found`, 404);
  }

  const claimsCreated = await prisma.sourceClaim.count({
    where: { ingestionRunId: id },
  });

  const errors = Array.isArray(run.errorsJson) ? run.errorsJson : [];

  let duration_seconds: number | null = null;
  if (run.startedAt && run.finishedAt) {
    duration_seconds = Math.max(0, Math.floor((run.finishedAt.getTime() - run.startedAt.getTime()) / 1000));
  }

  return {
    id: run.id,
    source_id: run.sourceId,
    source_name: run.source.name,
    source_type: run.source.sourceType,
    run_type: run.runType,
    status: run.status,
    started_at: run.startedAt ? run.startedAt.toISOString() : null,
    finished_at: run.finishedAt ? run.finishedAt.toISOString() : null,
    duration_seconds,
    rows_seen: run.rowsSeen,
    rows_created: run.rowsCreated,
    rows_updated: run.rowsUpdated,
    errors_json: errors,
    cost_usd: run.costUsd,
    triggered_by: run.triggeredBy,
    created_at: run.createdAt.toISOString(),
    claims_created: claimsCreated,
  };
}

/**
 * Creates and starts a new ingestion run. Initializes state to 'running' and records start time.
 * 
 * @param prisma PrismaClient instance
 * @param input Ingestion run creation options
 * @throws {IngestionError} if the referenced source does not exist
 */
export async function createRun(prisma: PrismaClient, input: CreateRunInput) {
  const sourceExists = await prisma.source.findUnique({
    where: { id: input.source_id },
  });

  if (!sourceExists) {
    throw new IngestionError('SOURCE_NOT_FOUND', `Source with ID "${input.source_id}" was not found`, 404);
  }

  const run = await prisma.ingestionRun.create({
    data: {
      sourceId: input.source_id,
      runType: input.run_type,
      triggeredBy: input.triggered_by,
      status: 'running',
      startedAt: new Date(),
    },
  });

  return { run_id: run.id };
}

/**
 * Transitions an ingestion run state. Enforces strict transitions:
 * - pending -> running (sets startedAt = now())
 * - running -> completed | failed | partial (sets finishedAt = now())
 * 
 * @param prisma PrismaClient instance
 * @param id Ingestion run UUID
 * @param input Fields to update, including new status and metrics
 * @throws {IngestionError} if run not found, or transition violates state machine
 */
export async function completeRun(prisma: PrismaClient, id: string, input: CompleteRunInput) {
  const run = await prisma.ingestionRun.findUnique({
    where: { id },
  });

  if (!run) {
    throw new IngestionError('RUN_NOT_FOUND', `Ingestion run with ID "${id}" was not found`, 404);
  }

  // Validate state machine transitions
  const currentStatus = run.status;
  const targetStatus = input.status;

  const isValidTransition =
    (currentStatus === 'pending' && targetStatus === 'running') ||
    (currentStatus === 'running' && ['completed', 'failed', 'partial'].includes(targetStatus));

  if (!isValidTransition) {
    throw new IngestionError(
      'INVALID_RUN_TRANSITION',
      `Cannot transition ingestion run from "${currentStatus}" to "${targetStatus}"`,
      400
    );
  }

  const updateData: Record<string, any> = {
    status: targetStatus,
  };

  if (targetStatus === 'running') {
    updateData.startedAt = new Date();
  } else {
    updateData.finishedAt = new Date();
  }

  if (input.rows_seen !== undefined) updateData.rowsSeen = input.rows_seen;
  if (input.rows_created !== undefined) updateData.rowsCreated = input.rows_created;
  if (input.rows_updated !== undefined) updateData.rowsUpdated = input.rows_updated;
  if (input.errors_json !== undefined) updateData.errorsJson = input.errors_json;
  if (input.cost_usd !== undefined) updateData.costUsd = input.cost_usd;

  const updatedRun = await prisma.ingestionRun.update({
    where: { id },
    data: updateData,
  });

  return updatedRun;
}


