export class SearchQueryDto {
  q?: string;
  type?: string;       // comma-separated: "startup,founder"
  category?: string;
  location?: string;
  stage?: string;
  investor?: string;
  limit?: number;
  cursor?: string;
}

export class AutocompleteQueryDto {
  q!: string;
}
