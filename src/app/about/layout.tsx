import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Lomrah's story, mission, and team behind our secure web, AI, and automation solutions.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
