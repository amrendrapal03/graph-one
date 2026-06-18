import type { Prisma, PrismaClient } from '@prisma/client'
import type { Location } from '@prisma/client'

type FounderForSearch = {
  id: string
  slug: string
  fullName: string
  bio: string | null
  currentRole: string | null
  dataQualityScore: number
  location: Location | null
  startupLinks: Array<{
    startup: { name: string }
  }>
}

export async function indexFounderSearchDocument(
  prisma: PrismaClient,
  founder: FounderForSearch,
): Promise<void> {
  const startupNames = founder.startupLinks.map((link) => link.startup.name)
  const body = [founder.bio, founder.currentRole, ...startupNames]
    .filter(Boolean)
    .join(' ')

  const facets: Prisma.InputJsonValue = founder.location
    ? {
        country: founder.location.country,
        city: founder.location.slug,
      }
    : {}

  const existing = await prisma.searchDocument.findFirst({
    where: {
      entity_type: 'founder',
      entity_id: founder.slug,
    },
  })

  const documentData = {
    entity_type: 'founder',
    entity_id: founder.slug,
    title: founder.fullName,
    subtitle: founder.currentRole,
    body,
    keywords_json: startupNames,
    facets_json: facets,
    popularity_score: founder.dataQualityScore / 100,
    last_indexed_at: new Date(),
  }

  if (existing) {
    await prisma.searchDocument.update({
      where: { id: existing.id },
      data: documentData,
    })
    return
  }

  await prisma.searchDocument.create({ data: documentData })
}

export async function enqueueFounderChange(
  prisma: PrismaClient,
  founderId: string,
  slug: string,
  eventType: string,
): Promise<void> {
  await prisma.entityChangeOutbox.create({
    data: {
      eventType,
      entityType: 'FOUNDER',
      entityId: founderId,
      payload: { slug, action: 'revalidate' },
    },
  })
}
