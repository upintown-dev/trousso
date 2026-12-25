// Old URLs of the client's previous site, mapped to their new page (301). Keeps their Google ranking.
// Keys and values are paths without a trailing slash. /review is handled by src/pages/review.ts.
export const redirects: Record<string, string> = {
  // The starter's contact page: the quote form lives on the home page.
  "/contact": "/#contact",
  "/nl/contact": "/nl#contact",
  "/en/contact": "/en#contact",
};
