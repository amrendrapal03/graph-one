/**
 * Company Profile Ingestion Handlers (Milestone 3 & 3.5)
 *
 * Core upsert/dedupe logic extracted into standalone functions for bulk ingestion (STARTUP_FULL).
 * Existing single-recordType handlers wrap these.
 */

import type { PrismaClient, Prisma } from '@prisma/client';
import { IngestionError } from './ingestion.service.js';

type TransactionClient = Omit<PrismaClient, "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends">;

// ─── Shared: resolve parent startup ──────────────────────────────────────────

export async function resolveStartupByIdentity(
  prisma: PrismaClient,
  identity: { startupSlug?: string; startupName?: string },
): Promise<{ id: string; slug: string; name: string }> {
  if (identity.startupSlug) {
    const startup = await prisma.startup.findUnique({
      where: { slug: identity.startupSlug },
      select: { id: true, slug: true, name: true },
    });
    if (startup) return startup;
  }

  if (identity.startupName) {
    const startup = await prisma.startup.findFirst({
      where: { name: { equals: identity.startupName, mode: 'insensitive' } },
      select: { id: true, slug: true, name: true },
    });
    if (startup) return startup;
  }

  throw new IngestionError(
    'STARTUP_NOT_FOUND',
    `Cannot find startup by slug="${identity.startupSlug ?? ''}" or name="${identity.startupName ?? ''}"`,
    422,
  );
}

// ─── TIMELINE_MILESTONE ──────────────────────────────────────────────────────

export async function upsertTimelineMilestone(
  tx: TransactionClient,
  startupId: string,
  content: { year: number; label: string }
) {
  return tx.timelineMilestone.upsert({
    where: {
      startupId_year_label: {
        startupId,
        year: content.year,
        label: content.label,
      },
    },
    update: {},
    create: {
      startupId,
      year: content.year,
      label: content.label,
    },
  });
}

export async function handleTimelineMilestone(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; year: number; label: string },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const milestone = await upsertTimelineMilestone(prisma, startup.id, content);
  return { action: 'upserted' as const, milestone_id: milestone.id, startup_id: startup.id, source_id: sourceId };
}

// ─── OWNERSHIP_ENTRY ─────────────────────────────────────────────────────────

export async function upsertOwnershipEntries(
  tx: TransactionClient,
  startupId: string,
  entries: Array<{ label: string; percentage: number; color?: string }>
) {
  // Ownership is a full replace — delete old entries, insert new batch
  await tx.ownershipEntry.deleteMany({ where: { startupId } });
  await tx.ownershipEntry.createMany({
    data: entries.map((e) => ({
      startupId,
      label: e.label,
      percentage: e.percentage,
      color: e.color ?? null,
    })),
  });
  return entries.length;
}

export async function handleOwnershipEntry(
  prisma: PrismaClient,
  content: {
    startupSlug?: string;
    startupName?: string;
    entries: Array<{ label: string; percentage: number; color?: string }>;
  },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const count = await upsertOwnershipEntries(prisma, startup.id, content.entries);
  return { action: 'replaced' as const, entries_count: count, startup_id: startup.id, source_id: sourceId };
}

// ─── LEADERSHIP ──────────────────────────────────────────────────────────────

export async function upsertLeadership(
  tx: TransactionClient,
  startupId: string,
  content: { name: string; role: string; photoUrl?: string; linkedinUrl?: string; twitterUrl?: string; isFounder?: boolean; sortOrder?: number; }
) {
  return tx.startupLeadership.upsert({
    where: {
      startupId_name_role: { startupId, name: content.name, role: content.role },
    },
    update: {
      photoUrl: content.photoUrl ?? null,
      linkedinUrl: content.linkedinUrl ?? null,
      twitterUrl: content.twitterUrl ?? null,
      isFounder: content.isFounder ?? false,
      sortOrder: content.sortOrder ?? 0,
    },
    create: {
      startupId,
      name: content.name,
      role: content.role,
      photoUrl: content.photoUrl ?? null,
      linkedinUrl: content.linkedinUrl ?? null,
      twitterUrl: content.twitterUrl ?? null,
      isFounder: content.isFounder ?? false,
      sortOrder: content.sortOrder ?? 0,
    },
  });
}

export async function handleLeadership(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; name: string; role: string; photoUrl?: string; linkedinUrl?: string; twitterUrl?: string; isFounder?: boolean; sortOrder?: number; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const leader = await upsertLeadership(prisma, startup.id, content);
  return { action: 'upserted' as const, leadership_id: leader.id, startup_id: startup.id, source_id: sourceId };
}

// ─── ACQUISITION ─────────────────────────────────────────────────────────────

export async function upsertAcquisition(
  tx: TransactionClient,
  startupId: string,
  content: { companyName: string; logoUrl?: string; year: number; category: string; strategicRationale: string; }
) {
  return tx.acquisition.upsert({
    where: {
      acquirerStartupId_companyName_year: { acquirerStartupId: startupId, companyName: content.companyName, year: content.year },
    },
    update: {
      logoUrl: content.logoUrl ?? null,
      category: content.category,
      strategicRationale: content.strategicRationale,
    },
    create: {
      acquirerStartupId: startupId,
      companyName: content.companyName,
      logoUrl: content.logoUrl ?? null,
      year: content.year,
      category: content.category,
      strategicRationale: content.strategicRationale,
    },
  });
}

export async function handleAcquisition(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; companyName: string; logoUrl?: string; year: number; category: string; strategicRationale: string; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const acquisition = await upsertAcquisition(prisma, startup.id, content);
  return { action: 'upserted' as const, acquisition_id: acquisition.id, startup_id: startup.id, source_id: sourceId };
}

// ─── INVESTMENT ──────────────────────────────────────────────────────────────

export async function upsertInvestment(
  tx: TransactionClient,
  startupId: string,
  content: { companyName: string; logoUrl?: string; stage: string; sector: string; year: number; }
) {
  return tx.investment.upsert({
    where: {
      investorId_companyName_year: { investorId: startupId, companyName: content.companyName, year: content.year },
    },
    update: {
      logoUrl: content.logoUrl ?? null,
      stage: content.stage,
      sector: content.sector,
    },
    create: {
      investorId: startupId,
      companyName: content.companyName,
      logoUrl: content.logoUrl ?? null,
      stage: content.stage,
      sector: content.sector,
      year: content.year,
    },
  });
}

export async function handleInvestment(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; companyName: string; logoUrl?: string; stage: string; sector: string; year: number; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const investment = await upsertInvestment(prisma, startup.id, content);
  return { action: 'upserted' as const, investment_id: investment.id, startup_id: startup.id, source_id: sourceId };
}

// ─── COMPETITOR ──────────────────────────────────────────────────────────────

export async function upsertCompetitor(
  tx: TransactionClient,
  startupId: string,
  content: { name: string; logoUrl?: string; type: 'DIRECT' | 'ADJACENT'; role?: 'MARKET_LEADER' | 'CHALLENGER' | 'EMERGING_PLAYER' | 'NICHE_PLAYER'; }
) {
  return tx.competitor.upsert({
    where: {
      startupId_name: { startupId, name: content.name },
    },
    update: {
      logoUrl: content.logoUrl ?? null,
      type: content.type,
      role: content.role ?? null,
    },
    create: {
      startupId,
      name: content.name,
      logoUrl: content.logoUrl ?? null,
      type: content.type,
      role: content.role ?? null,
    },
  });
}

export async function handleCompetitor(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; name: string; logoUrl?: string; type: 'DIRECT' | 'ADJACENT'; role?: 'MARKET_LEADER' | 'CHALLENGER' | 'EMERGING_PLAYER' | 'NICHE_PLAYER'; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const competitor = await upsertCompetitor(prisma, startup.id, content);
  return { action: 'upserted' as const, competitor_id: competitor.id, startup_id: startup.id, source_id: sourceId };
}

// ─── NEWS (company-scoped NewsItem) ──────────────────────────────────────────

export async function upsertNewsItem(
  tx: TransactionClient,
  startupId: string,
  content: { source: string; sourceLogoUrl?: string; headline: string; category: 'PRODUCT' | 'FUNDING' | 'PARTNERSHIP' | 'STRATEGY' | 'RESEARCH'; url: string; publishedAt: string | Date; }
) {
  const existing = await tx.newsItem.findUnique({ where: { url: content.url } });

  if (existing) {
    return {
      action: 'updated' as const,
      data: await tx.newsItem.update({
        where: { url: content.url },
        data: {
          source: content.source,
          sourceLogoUrl: content.sourceLogoUrl ?? null,
          headline: content.headline,
          category: content.category,
          publishedAt: new Date(content.publishedAt),
        },
      })
    };
  }

  return {
    action: 'created' as const,
    data: await tx.newsItem.create({
      data: {
        startupId,
        source: content.source,
        sourceLogoUrl: content.sourceLogoUrl ?? null,
        headline: content.headline,
        category: content.category,
        url: content.url,
        publishedAt: new Date(content.publishedAt),
      },
    })
  };
}

export async function handleNewsItem(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; source: string; sourceLogoUrl?: string; headline: string; category: 'PRODUCT' | 'FUNDING' | 'PARTNERSHIP' | 'STRATEGY' | 'RESEARCH'; url: string; publishedAt: string; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const result = await upsertNewsItem(prisma, startup.id, content);
  return { action: result.action, news_item_id: result.data.id, startup_id: startup.id, source_id: sourceId };
}

// ─── RESEARCH_PAPER ──────────────────────────────────────────────────────────

export async function upsertResearchPaper(
  tx: TransactionClient,
  startupId: string,
  content: { title: string; description: string; publishedAt: string | Date; type: 'TECHNICAL_REPORT' | 'RESEARCH_PAPER' | 'SYSTEM_CARD'; url: string; iconColor?: string; }
) {
  const existing = await tx.researchPaper.findUnique({ where: { url: content.url } });

  if (existing) {
    return {
      action: 'updated' as const,
      data: await tx.researchPaper.update({
        where: { url: content.url },
        data: {
          title: content.title,
          description: content.description,
          publishedAt: new Date(content.publishedAt),
          type: content.type,
          iconColor: content.iconColor ?? null,
        },
      })
    };
  }

  return {
    action: 'created' as const,
    data: await tx.researchPaper.create({
      data: {
        startupId,
        title: content.title,
        description: content.description,
        publishedAt: new Date(content.publishedAt),
        type: content.type,
        url: content.url,
        iconColor: content.iconColor ?? null,
      },
    })
  };
}

export async function handleResearchPaper(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; title: string; description: string; publishedAt: string; type: 'TECHNICAL_REPORT' | 'RESEARCH_PAPER' | 'SYSTEM_CARD'; url: string; iconColor?: string; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const result = await upsertResearchPaper(prisma, startup.id, content);
  return { action: result.action, research_paper_id: result.data.id, startup_id: startup.id, source_id: sourceId };
}

// ─── PATENT ──────────────────────────────────────────────────────────────────

export async function upsertPatent(
  tx: TransactionClient,
  startupId: string,
  content: { familyId?: string; filedYear: number; grantedYear?: number; status: 'GRANTED' | 'PENDING' | 'EXPIRED' | 'OTHER'; }
) {
  if (content.familyId) {
    const patent = await tx.patent.upsert({
      where: {
        startupId_familyId: { startupId, familyId: content.familyId },
      },
      update: {
        filedYear: content.filedYear,
        grantedYear: content.grantedYear ?? null,
        status: content.status,
      },
      create: {
        startupId,
        familyId: content.familyId,
        filedYear: content.filedYear,
        grantedYear: content.grantedYear ?? null,
        status: content.status,
      },
    });
    return { action: 'upserted' as const, data: patent };
  }

  const patent = await tx.patent.create({
    data: {
      startupId,
      familyId: null,
      filedYear: content.filedYear,
      grantedYear: content.grantedYear ?? null,
      status: content.status,
    },
  });
  return { action: 'created' as const, data: patent };
}

export async function handlePatent(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; familyId?: string; filedYear: number; grantedYear?: number; status: 'GRANTED' | 'PENDING' | 'EXPIRED' | 'OTHER'; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const result = await upsertPatent(prisma, startup.id, content);
  return { action: result.action, patent_id: result.data.id, startup_id: startup.id, source_id: sourceId };
}

// ─── ALUMNI ──────────────────────────────────────────────────────────────────

export async function upsertAlumni(
  tx: TransactionClient,
  startupId: string,
  content: { companyName: string; logoUrl?: string; categoryPill: string; alumniName: string; formerRole: string; year: number; }
) {
  return tx.alumniCompany.upsert({
    where: {
      formerStartupId_alumniName_companyName: {
        formerStartupId: startupId,
        alumniName: content.alumniName,
        companyName: content.companyName,
      },
    },
    update: {
      logoUrl: content.logoUrl ?? null,
      categoryPill: content.categoryPill,
      formerRole: content.formerRole,
      year: content.year,
    },
    create: {
      formerStartupId: startupId,
      companyName: content.companyName,
      logoUrl: content.logoUrl ?? null,
      categoryPill: content.categoryPill,
      alumniName: content.alumniName,
      formerRole: content.formerRole,
      year: content.year,
    },
  });
}

export async function handleAlumni(
  prisma: PrismaClient,
  content: { startupSlug?: string; startupName?: string; companyName: string; logoUrl?: string; categoryPill: string; alumniName: string; formerRole: string; year: number; },
  sourceId: string,
) {
  const startup = await resolveStartupByIdentity(prisma, content);
  const alumni = await upsertAlumni(prisma, startup.id, content);
  return { action: 'upserted' as const, alumni_id: alumni.id, startup_id: startup.id, source_id: sourceId };
}
