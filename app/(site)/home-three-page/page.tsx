import type { Metadata } from "next";
import HomeThree from "@/src/views/home/HomeThree";

export const metadata: Metadata = { title: "Home Three" };

export default function Page() {
  return <HomeThree onePage />;
}
