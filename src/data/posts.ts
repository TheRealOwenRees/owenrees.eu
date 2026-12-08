// Placeholder writing — replace with real posts when the blog is set up.
// `href` points at the blog index until individual posts exist.

export interface Post {
  date: string;
  title: string;
  readingTime: string;
  href: string;
}

export const POSTS: Post[] = [
  {
    date: "2026-11-18",
    title: "Designing focus states people actually notice",
    readingTime: "6 min read",
    href: "/blog",
  },
  {
    date: "2026-09-03",
    title: "Shipping less JavaScript on purpose",
    readingTime: "8 min read",
    href: "/blog",
  },
  {
    date: "2026-07-21",
    title: "What an accessibility audit is really for",
    readingTime: "5 min read",
    href: "/blog",
  },
];
