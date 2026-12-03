import type { Metadata } from "next";

// Per-page metadata. Next.js merges this with RootLayout's metadata at
// render time; we only override title + description so the site-wide
// title template ("... — JsonUI") stays consistent.
export const metadata: Metadata = {
  title: `Test verification records — JsonUI`,
  description: `\`jsonui-test verify\` answers a question the generators cannot: do the branch tests and unit-contract tests actually run, pass, and catch a bug? \`verify run\`…`,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
