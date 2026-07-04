import { PrismaClient } from '@prisma/client';
import { submitCrawlerRecordHandler } from '../src/modules/ingestion/ingestion.controller.js';

const prisma = new PrismaClient();

async function run() {
  const baseEnvelope = {
    source: { name: 'tests', url: 'https://batchtest.com' },
    recordType: 'STARTUP_FULL',
    extractedAt: new Date().toISOString(),
    collectedAt: new Date().toISOString(),
    url: 'https://batchtest.com',
  };

  const payload = {
    ...baseEnvelope,
    content: {
      name: 'BatchTest Corp',
      slug: 'batch-test-corp',
      hqLocation: { country: 'US', city: 'San Francisco', region: 'CA' },
      categories: ['AI', 'B2B'],
      shortDescription: 'A test startup for batch ingestion',
      news: [
        {
          source: 'TechCrunch',
          headline: 'BatchTest raises $10M',
          category: 'FUNDING',
          url: 'https://techcrunch.com/batchtest',
          publishedAt: '2026-07-01T00:00:00Z',
        }
      ],
      leadership: [
        {
          name: 'Jane Doe',
          role: 'CEO',
          isFounder: true,
        }
      ],
      jobs: [
        {
          title: 'Software Engineer',
          source_url: 'https://careers.batchtest.com/swe',
          department: 'Engineering',
          job_type: 'FULL_TIME',
          date: '2026-07-02T00:00:00Z'
        }
      ],
      fundingRounds: [
        {
          roundType: 'SEED',
          amountUsd: 10000000,
          announcedAt: '2026-07-01T00:00:00Z',
          investors: [
            { name: 'Sequoia Capital', role: 'LEAD' }
          ]
        }
      ],
      investors: [
        {
          name: 'Sequoia Capital',
          investorType: 'VENTURE_CAPITAL',
          websiteUrl: 'https://sequoiacap.com'
        }
      ]
    },
  };

  // Mock Hono Context
  let statusCode = 200;
  const mockContext = {
    req: {
      json: async () => payload,
    },
    var: { prisma },
    get: (key: string) => undefined,
    json: (data: any, status: number = 200) => {
      statusCode = status;
      return { status, data };
    }
  };

  console.log('--- FIRST INGEST (FULL PAYLOAD) ---');
  // Register 'tests' source first just in case
  await prisma.source.upsert({
    where: { name: 'tests' },
    update: {},
    create: { name: 'tests', sourceType: 'test', isActive: true }
  });

  const res1 = await submitCrawlerRecordHandler(mockContext as any);
  console.log('Result 1:', JSON.stringify(res1, null, 2));

  console.log('\n--- SECOND INGEST (EXACT SAME PAYLOAD - IDEMPOTENCY) ---');
  const res2 = await submitCrawlerRecordHandler(mockContext as any);
  console.log('Result 2:', JSON.stringify(res2, null, 2));

  console.log('\n--- THIRD INGEST (PARTIAL PAYLOAD - NO CLEARING) ---');
  const partialPayload = {
    ...baseEnvelope,
    content: {
      name: 'BatchTest Corp',
      slug: 'batch-test-corp',
      news: [
        {
          source: 'TechCrunch',
          headline: 'BatchTest raises another $50M',
          category: 'FUNDING',
          url: 'https://techcrunch.com/batchtest-50m',
          publishedAt: '2026-08-01T00:00:00Z',
        }
      ]
      // No leadership, jobs, fundingRounds, etc.
    }
  };

  const mockContextPartial = {
    ...mockContext,
    req: {
      json: async () => partialPayload,
    }
  };

  const res3 = await submitCrawlerRecordHandler(mockContextPartial as any);
  console.log('Result 3:', JSON.stringify(res3, null, 2));

  // Verify in DB
  const startup = await prisma.startup.findUnique({
    where: { slug: 'batch-test-corp' },
    include: {
      newsItems: true,
      leadership: true,
      jobs: true,
      fundingRounds: { include: { participants: true } }
    }
  });

  console.log('\n--- FINAL DB STATE ---');
  console.log('Jobs count:', startup?.jobs.length, '(expected 1)');
  console.log('Leadership count:', startup?.leadership.length, '(expected 1)');
  console.log('News count:', startup?.newsItems.length, '(expected 2)');
  console.log('Funding Rounds count:', startup?.fundingRounds.length, '(expected 1)');

  await prisma.$disconnect();
}

run().catch(console.error);
