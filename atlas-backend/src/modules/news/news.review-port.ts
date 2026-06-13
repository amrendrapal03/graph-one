export interface NewsReviewPort {
  flagArticle(input: {
    articleId: string;
    reasons: string[];
  }): Promise<void>;
}

export const noopReviewAdapter: NewsReviewPort = {
  async flagArticle(_input) {
    // No-op: Vignesh's admin-review module will provide a real implementation
  },
};
