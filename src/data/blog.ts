import { ROUTES } from "./routes";

const LOREM_SHORT = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

export interface BlogPostTwo {
  title: string;
  image: string;
  tags: string[];
  text: string;
  to: string;
}

/** Home two "Article" cards */
export const blogPostsTwo: BlogPostTwo[] = [
  { title: "What Is Content Marketing? How It Works in 2025", image: "blog-2-1.jpg", tags: ["Marketing", "design"], text: LOREM_SHORT, to: ROUTES.blogDetailsRight },
  { title: "The Role of a Marketing Agency in Scaling Your Startup", image: "blog-2-2.jpg", tags: ["Marketing", "design"], text: LOREM_SHORT, to: ROUTES.blogDetailsRight },
];
