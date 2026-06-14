import type { PrismaClient } from '@prisma/client'
import type { SearchQueryDto } from './search.dto.js'
import type { SearchResponse, SearchResultItem, AutocompleteResponse } from './search.types.js'
import { SEARCH_DEFAULTS } from './search.constants.js'

export class SearchService {
  constructor(private readonly prisma: PrismaClient) {}

  async search(dto: SearchQueryDto): Promise<SearchResponse> {
    const limit = Number(dto.limit) || SEARCH_DEFAULTS.LIMIT

    // ── Build filters as AND array so they never overwrite each other ─────────
    const AND: Record<string, any>[] = []

    // Full-text: match q across title, subtitle, body
    if (dto.q && dto.q.trim().length > 0) {
      const q = dto.q.trim()
      AND.push({
        OR: [
          { title:    { contains: q, mode: 'insensitive' } },
          { subtitle: { contains: q, mode: 'insensitive' } },
          { body:     { contains: q, mode: 'insensitive' } },
        ]
      })
    }

    // Entity type filter — comma-separated e.g. "startup,founder"
    if (dto.type) {
      const types = dto.type.split(',').map((t) => t.trim().toLowerCase())
      AND.push({ entity_type: { in: types } })
    }

    // Category filter — facets_json->>'category'
    if (dto.category) {
      AND.push({
        facets_json: { path: ['category'], equals: dto.category }
      })
    }

    // Location filter — facets_json->>'country' OR ->>'city'
    if (dto.location) {
      const loc = dto.location.toLowerCase()
      AND.push({
        OR: [
          { facets_json: { path: ['country'], equals: loc.toUpperCase() } },
          { facets_json: { path: ['city'],    equals: loc } },
        ]
      })
    }

    // Stage filter — facets_json->>'stage'
    if (dto.stage) {
      AND.push({
        facets_json: { path: ['stage'], equals: dto.stage }
      })
    }

    const where = AND.length > 0 ? { AND } : {}

    // ── Pagination ────────────────────────────────────────────────────────────
    const paginationArgs: Record<string, any> = {
      take: limit,
      orderBy: { popularity_score: 'desc' },
    }

    if (dto.cursor) {
      paginationArgs.skip   = 1
      paginationArgs.cursor = { id: dto.cursor }
    }

    // ── Execute ───────────────────────────────────────────────────────────────
    const [rows, total] = await Promise.all([
      this.prisma.searchDocument.findMany({ where, ...paginationArgs }),
      this.prisma.searchDocument.count({ where }),
    ])

    const lastRow = rows[rows.length - 1]
    const nextCursor = (rows.length === limit && lastRow) ? lastRow.id : null

    return {
      results: rows.map(this.toResultItem),
      total,
      cursor: nextCursor,
    }
  }

  async autocomplete(q: string): Promise<AutocompleteResponse> {
    if (!q || q.trim().length < SEARCH_DEFAULTS.MIN_QUERY_LENGTH) {
      return { results: [] }
    }

    const rows = await this.prisma.searchDocument.findMany({
      where: {
        title: { startsWith: q.trim(), mode: 'insensitive' },
      },
      orderBy: { popularity_score: 'desc' },
      take: SEARCH_DEFAULTS.AUTOCOMPLETE_LIMIT,
    })

    return { results: rows.map(this.toResultItem) }
  }

  // ── Private helper ────────────────────────────────────────────────────────
  private toResultItem(doc: any): SearchResultItem {
    return {
      entity_type: doc.entity_type,
      entity_id:   doc.entity_id,
      title:       doc.title,
      subtitle:    doc.subtitle ?? undefined,
      slug:        doc.entity_id,
      score:       doc.popularity_score ?? 0,
      facets:      doc.facets_json ?? {},
    }
  }
}