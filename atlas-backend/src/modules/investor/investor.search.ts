import type { Prisma, PrismaClient } from '@prisma/client'
import type { Location } from '@prisma/client'

type InvestorForSearch = {
  id: string
  slug: string
  name: string
  description: string | null
  investorType: string
  dataQualityScore: number
  focusStagesJson: Prisma.JsonValue | null
  focusCategoriesJson: Prisma.JsonValue | null
  hqLocation: Location | null
}

function asStringArray(value: Prisma.JsonValue | null): string[] {
  if (!Array.isArray(value)) {
    return []
  }
  return value.filter((item): item is string => typeof item === 'string')
}

export async function indexInvestorSearchDocument(
  prisma: PrismaClient,
  investor: InvestorForSearch,
): Promise<void> {
  const focusStages = asStringArray(investor.focusStagesJson)
  const focusCategories = asStringArray(investor.focusCategoriesJson)
  const body = [investor.description, investor.investorType, ...focusStages, ...focusCategories]
    .filter(Boolean)
    .join(' ')

  const facets: Prisma.InputJsonValue = {
    investor_type: investor.investorType.toLowerCase(),
    ...(investor.hqLocation
      ? {
          country: investor.hqLocation.country,
          city: investor.hqLocation.slug,
        }
      : {}),
    ...(focusStages[0] ? { stage_focus: focusStages[0] } : {}),
  }

  const existing = await prisma.searchDocument.findFirst({
    where: {
      entity_type: 'investor',
      entity_id: investor.slug,
    },
  })

  const documentData = {
    entity_type: 'investor',
    entity_id: investor.slug,
    title: investor.name,
    subtitle: investor.description?.slice(0, 120) ?? null,
    body,
    keywords_json: [investor.name, investor.slug, ...focusCategories],
    facets_json: facets,
    popularity_score: investor.dataQualityScore,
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

export async function deleteInvestorSearchDocument(
  prisma: PrismaClient,
  slug: string,
): Promise<void> {
  await prisma.searchDocument.deleteMany({
    where: {
      entity_type: 'investor',
      entity_id: slug,
    },
  })
}
