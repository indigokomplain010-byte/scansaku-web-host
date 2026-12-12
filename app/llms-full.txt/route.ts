import { getContent } from "@/lib/content";
import { getUseCases } from "@/lib/content/use-cases";
import { getSiteUrl } from "@/lib/seo/site-url";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = getSiteUrl();
  const id = getContent("id");
  const en = getContent("en");
  const idUseCases = getUseCases("id");
  const enUseCases = getUseCases("en");

  const formatLocaleDoc = (
    content: typeof id,
    useCases: typeof idUseCases,
    langTitle: string
  ) => {
    const lines: string[] = [
      `## ${langTitle} (${content.locale.toUpperCase()})`,
      "",
      `Canonical URL: ${siteUrl}/${content.locale}`,
      `Tagline: ${content.profile.tagline}`,
      `Description: ${content.profile.description}`,
      `Requirements: ${content.profile.minAndroidVersion}, ${content.profile.architecture}`,
      `Tech Stack: ${content.profile.techStack.join(", ")}`,
      `License: ${content.profile.licenseName}`,
      `Official Repository: ${content.profile.repoUrl}`,
      `Latest APK: ${content.profile.latestApkUrl}`,
      `Support Email: ${content.profile.supportEmail}`,
      "",
      "### Features",
      ...content.features.flatMap((cat) => [
        `#### ${cat.title}: ${cat.summary}`,
        ...cat.items.map((item) => `- **${item.title}**: ${item.benefit}`),
      ]),
      "",
      "### Guides",
      ...content.guides.map(
        (g) =>
          `- [${g.group}] Step ${g.stepNumber} - ${g.title}: ${g.instruction}${
            g.tip ? ` (Tip: ${g.tip})` : ""
          }`
      ),
      "",
      "### FAQ",
      ...content.faqs.flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`, ""]),
      "### Privacy",
      ...content.privacySections.flatMap((p) => [
        `#### ${p.title}`,
        ...p.points.map((pt) => `- ${pt}`),
      ]),
      "",
      "### Use-Case Guides",
      ...useCases.flatMap((uc) => [
        `#### ${uc.title} (${siteUrl}/${content.locale}/use-cases/${uc.slug})`,
        uc.directAnswer,
        ...uc.highlights.map((h) => `- ${h}`),
        "",
      ]),
    ];
    return lines.join("\n");
  };

  const fullText = [
    `# ${id.profile.name} - Complete Factual Reference`,
    "",
    formatLocaleDoc(id, idUseCases, "Bahasa Indonesia"),
    "---",
    "",
    formatLocaleDoc(en, enUseCases, "English"),
  ].join("\n");

  return new Response(fullText, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
