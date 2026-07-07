// src/modules/company-profile/company-profile.formatters.ts

/**
 * Deep-strip any null or undefined optional field before serializing.
 * Modifies objects in place or returns a new stripped object.
 */
export function omitNullish<T>(obj: T): any {
  if (obj === null || obj === undefined) return undefined;
  if (Array.isArray(obj)) {
    return obj.map(omitNullish).filter((v) => v !== undefined);
  }
  if (typeof obj === 'object') {
    const result: any = {};
    for (const [key, value] of Object.entries(obj)) {
      const stripped = omitNullish(value);
      if (stripped !== undefined) {
        result[key] = stripped;
      }
    }
    return result;
  }
  return obj;
}

/**
 * Format raw numbers to "$10M" / "$1.3B" style.
 */
export function formatUsd(value: number | string | bigint | null | undefined): string | undefined {
  if (value === null || value === undefined) return undefined;
  const num = Number(value);
  if (isNaN(num)) return undefined;

  if (num >= 1_000_000_000) {
    const b = num / 1_000_000_000;
    return `$${Number.isInteger(b) ? b : b.toFixed(1)}B`;
  }
  if (num >= 1_000_000) {
    const m = num / 1_000_000;
    return `$${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (num >= 1_000) {
    const k = num / 1_000;
    return `$${Number.isInteger(k) ? k : k.toFixed(1)}K`;
  }
  return `$${num}`;
}

/**
 * Assert percentages sum to 100.
 * Throws in non-prod if they don't; logs and clamps in prod.
 */
export function assertPercentagesSum100(
  entries: { percentage?: number | null; [key: string]: any }[],
  isProd: boolean = process.env.NODE_ENV === 'production'
): any[] {
  if (!entries || entries.length === 0) return [];

  const total = entries.reduce((sum, e) => sum + (e.percentage || 0), 0);
  // Allow a small epsilon for floating point math
  if (Math.abs(total - 100) > 0.1) {
    if (!isProd) {
      throw new Error(`Percentages sum to ${total}, expected 100`);
    } else {
      console.warn(`[WARN] Percentages sum to ${total}, expected 100. Clamping highest value.`);
      // In prod, just return as-is for now, or clamp. The prompt says "log + clamp in prod".
      // We will adjust the largest entry to make it 100.
      if (entries.length > 0) {
        const sorted = [...entries].sort((a, b) => (b.percentage || 0) - (a.percentage || 0));
        const diff = 100 - total;
        const first = sorted[0];
        if (first) {
          sorted[0] = { ...first, percentage: (first.percentage || 0) + diff };
        }
        return sorted;
      }
    }
  }
  return entries;
}

/**
 * Convert dates to 'timeAgo' strings.
 */
export function timeAgo(dateInput: string | Date | null | undefined): string | undefined {
  if (!dateInput) return undefined;
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return undefined;

  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days !== 1 ? 's' : ''} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months !== 1 ? 's' : ''} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years !== 1 ? 's' : ''} ago`;
}

export const postedAgo = timeAgo;

export function sortAsc<T>(arr: T[], keyFn: (item: T) => number): T[] {
  return [...arr].sort((a, b) => keyFn(a) - keyFn(b));
}

export function sortDesc<T>(arr: T[], keyFn: (item: T) => number): T[] {
  return [...arr].sort((a, b) => keyFn(b) - keyFn(a));
}

export function formatCompanyProfile(data: any): any {
  const { startup } = data;

  const timelineAsc = sortAsc(data.timeline || [], (t: any) => t.year);
  const fundingRoundsAsc = sortAsc(data.fundingRounds || [], (fr: any) => new Date(fr.announcedAt).getTime());
  const acquisitionsDesc = sortDesc(data.acquisitions || [], (a: any) => a.year);
  const newsDesc = sortDesc(data.news || [], (n: any) => new Date(n.publishedAt).getTime());
  const jobsDesc = sortDesc(data.jobs || [], (j: any) => new Date(j.postedAt).getTime());

  const ownershipValidated = assertPercentagesSum100(data.ownership || []);
  const patentStatusValidated = assertPercentagesSum100(data.patentStatus || []);

  const rawProfile = {
    overview: {
      slug: startup.slug,
      name: startup.name,
      logoUrl: startup.logoUrl,
      verified: startup.verified || false,
      tagline: startup.shortDescription,
      shortDescription: startup.shortDescription,
      longDescription: startup.longDescription, 
      website: startup.websiteUrl ? startup.websiteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : undefined,
      founded: startup.foundedYear,
      hq: startup.hqLocation?.city ? `${startup.hqLocation.city}, ${startup.hqLocation.country}` : startup.hqLocation?.country,
      employees: startup.employeeRange,
      category: startup.categories?.[0]?.name,
      status: startup.status === 'ACTIVE' ? 'Privately Held' : startup.status,
      socials: {
        x: startup.socialX,
        linkedin: startup.socialLinkedin,
        youtube: startup.socialYoutube,
        github: startup.socialGithub,
      },
      categoryPills: startup.categories?.map((c: any) => c.name) || [],
    },
    timeline: timelineAsc.map((t: any) => ({
      year: t.year,
      label: t.label,
    })),
    fundingRounds: fundingRoundsAsc.map((fr: any) => ({
      round: fr.roundType,
      year: fr.announcedAt ? new Date(fr.announcedAt).getFullYear() : undefined,
      amount: formatUsd(fr.amountUsd),
      leadInvestor: fr.leadInvestor,
      postMoneyValuation: formatUsd(fr.postMoneyValuationUsd),
    })),
    fundingStats: data.fundingStats,
    ownership: ownershipValidated.map((o: any) => ({
      label: o.label,
      percentage: o.percentage,
      color: o.color,
    })),
    investors: data.investors,
    leadership: (data.leadership || []).map((l: any) => ({
      name: l.name,
      role: l.role,
      photoUrl: l.photoUrl,
      linkedinUrl: l.linkedinUrl,
      twitterUrl: l.twitterUrl,
      isFounder: l.isFounder,
    })),
    products: (data.products || []).map((p: any) => ({
      name: p.name,
      company: startup.name,
      logoUrl: p.logoUrl,
      description: p.description,
      category: p.category,
      gradientFrom: p.gradientFrom || '#000000',
      gradientTo: p.gradientTo || '#ffffff',
    })),
    acquisitions: acquisitionsDesc.map((a: any) => ({
      year: a.year,
      companyName: a.companyName,
      logoUrl: a.logoUrl,
      category: a.category,
      strategicRationale: a.strategicRationale,
    })),
    investments: (data.investments || []).map((i: any) => ({
      companyName: i.companyName,
      logoUrl: i.logoUrl,
      stage: i.stage,
      sector: i.sector,
      year: i.year,
    })),
    competitors: (data.competitors || []).map((c: any) => ({
      name: c.name,
      logoUrl: c.logoUrl,
      type: c.type === 'DIRECT' ? 'Direct' : 'Adjacent',
      role: c.role ? c.role.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) : undefined,
    })),
    ecosystemNodes: data.ecosystemNodes,
    news: newsDesc.map((n: any) => ({
      source: n.source,
      sourceLogoUrl: n.sourceLogoUrl,
      timeAgo: timeAgo(n.publishedAt),
      headline: n.headline,
      category: n.category ? n.category.charAt(0) + n.category.slice(1).toLowerCase() : undefined,
      url: n.url,
    })),
    jobs: jobsDesc.map((j: any) => ({
      logoUrl: startup.logoUrl,
      title: j.title,
      department: j.department || 'Engineering',
      location: j.isRemote ? 'Remote' : (j.location?.city || 'Unknown'),
      type: j.jobType === 'FULL_TIME' ? 'Full-time' : 'Part-time',
      postedAgo: postedAgo(j.postedAt),
    })),
    researchPapers: (data.researchPapers || []).map((r: any) => ({
      title: r.title,
      description: r.description,
      date: r.publishedAt ? new Date(r.publishedAt).toLocaleDateString() : undefined,
      type: r.type ? r.type.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) : undefined,
      url: r.url,
      iconColor: r.iconColor,
    })),
    patentStats: data.patentStats,
    patentTrend: data.patentTrend,
    patentStatus: patentStatusValidated.map((p: any) => ({
      label: p.label,
      percentage: p.percentage,
      color: p.color
    })),
    alumniCompanies: (data.alumni || []).map((a: any) => ({
      name: a.companyName,
      logoUrl: a.logoUrl,
      categoryPill: a.categoryPill,
      alumniName: a.alumniName,
      formerRole: a.formerRole,
      year: a.year,
    })),
    collections: (data.collections || []).map((c: any) => ({
      name: c.collection.name,
      description: c.collection.description,
      companyCount: 1, // Stubbed for now
      iconEmoji: c.collection.iconEmoji,
    })),
    similarCompanies: data.similarCompanies,
  };

  return omitNullish(rawProfile);
}
