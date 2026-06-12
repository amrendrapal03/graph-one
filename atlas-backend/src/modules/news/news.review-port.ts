export interface NewsReviewPort {
  flagArticle(input: {
    articleId: string;
    reasons: string[];
  }): Promise<void>;
}

export const noopReviewAdapter: NewsReviewPort = {
  async flagArticle(_input) {},
};
