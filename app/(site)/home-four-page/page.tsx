import type { Metadata } from "next";
import HomeFour from "@/src/views/home/HomeFour";

export const metadata: Metadata = { title: "Home Four" };

export default function Page() {
  return <HomeFour onePage />;
}
