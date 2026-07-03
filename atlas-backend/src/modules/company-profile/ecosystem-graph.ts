// ecosystem-graph.ts
// Stubs for Milestone 4. Implemented in Milestone 6.

export function buildEcosystemGraph(data: any) {
  const nodes: any[] = [];

  const addNodes = (items: any[], group: string, labelFn: (i: any) => string, logoFn: (i: any) => string | undefined, metaFn?: (i: any) => string | undefined) => {
    if (!items) return;
    for (const item of items) {
      const label = labelFn(item);
      nodes.push({
        id: `${group}-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        label,
        logoUrl: logoFn(item) || undefined,
        group,
        meta: metaFn ? metaFn(item) : undefined,
      });
    }
  };

  addNodes(data.products, 'products', (p) => p.name, (p) => p.logoUrl);
  // data.investorRows is InvestorPortfolio[] with investor relation
  addNodes(data.investorRows, 'investors', (r) => r.investor.name, (r) => r.investor.logoUrl, (r) => r.investmentLabel);
  addNodes(data.acquisitions, 'acquisitions', (a) => a.companyName, (a) => a.logoUrl, (a) => a.year?.toString());
  addNodes(data.investments, 'investments', (i) => i.companyName, (i) => i.logoUrl, (i) => i.stage);
  addNodes(data.competitors, 'competitors', (c) => c.name, (c) => c.logoUrl, (c) => c.type);
  addNodes(data.alumni, 'alumni', (a) => a.companyName, (a) => a.logoUrl, (a) => a.alumniName);
  addNodes(data.researchPapers, 'research', (r) => r.title, () => undefined, (r) => r.publishedAt ? new Date(r.publishedAt).getFullYear().toString() : undefined);

  // Deduplicate by ID
  const unique = new Map<string, any>();
  for (const node of nodes) {
    if (!unique.has(node.id)) {
      unique.set(node.id, node);
    }
  }

  return Array.from(unique.values());
}
