"use client";

import { usePathname } from "next/navigation";

// Heading of the yellow partnership strip above the footer. The Contact page gets its own wording;
// every other page keeps the default.
export default function CalloutHeading() {
  const pathname = usePathname();
  return pathname === "/contact" ? (
    <>Let&rsquo;s talk about the range you have in your mind.</>
  ) : (
    <>Let&rsquo;s build what&rsquo;s next for your brand.</>
  );
}
