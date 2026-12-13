import { getContent } from "@/lib/content";
import { getUseCases } from "@/lib/content/use-cases";
import { fetchLatestReleaseInfo } from "@/lib/github/releases";
import { getSiteUrl } from "@/lib/seo/site-url";

export const revalidate = 3600;

export async function GET() {
  const siteUrl = getSiteUrl();
  const id = getContent("id");
  const en = getContent("en");
  const idUseCases = getUseCases("id");
  const enUseCases = getUseCases("en");
  const latestRelease = await fetchLatestReleaseInfo();
  const resolvedVersion =
    latestRelease.version?.replace(/^v/i, "") ??
    id.profile.latestVersion ??
    "See GitHub Releases";

  const lines = [
    `# ${id.profile.name}`,
    "",
    `> ${id.profile.tagline}`,
    "",
    `${id.profile.description}`,
    "",
    "## Official Facts",
    `- Platform: ${id.profile.minAndroidVersion}, ${id.profile.architecture}`,
    `- Built with: ${id.profile.techStack.join(", ")}`,
    `- Version: ${resolvedVersion}`,
    `- Permissions: Camera only (no internet permission)`,
    `- License: ${id.profile.licenseName}`,
    `- Repository: ${id.profile.repoUrl}`,
    `- Official APK: ${id.profile.latestApkUrl}`,
    `- Support: ${id.profile.supportEmail}`,
    "",
    "## Indonesian Pages (Default)",
    `- [Beranda](${siteUrl}/id): Ringkasan aplikasi, fitur inti, privasi, dan pratinjau screenshot.`,
    `- [Fitur](${siteUrl}/id/features): Daftar lengkap fitur Memindai, Mengedit, Membagikan, dan Merapikan.`,
    `- [Screenshot](${siteUrl}/id/screenshots): 10 tangkapan layar asli aplikasi Android ScanSaku.`,
    `- [Cara Pakai & FAQ](${siteUrl}/id/how-to-use): Panduan pasang APK, 4 langkah pakai, dan tanya jawab.`,
    `- [Unduh APK](${siteUrl}/id/download): Tautan unduhan APK resmi GitHub Releases dan syarat perangkat.`,
    `- [Tentang](${siteUrl}/id/about): Spesifikasi teknis, lisensi, dan kode sumber.`,
    `- [Kebijakan Privasi](${siteUrl}/id/privacy): Tanpa izin internet, tanpa akun, penyimpanan lokal.`,
    `- [Pembaruan](${siteUrl}/id/updates): Riwayat rilis resmi.`,
    `- [Kontak](${siteUrl}/id/contact): Email dukungan dan pelaporan bug di GitHub Issues.`,
    ...idUseCases.map(
      (uc) => `- [${uc.title}](${siteUrl}/id/use-cases/${uc.slug}): ${uc.summary}`
    ),
    "",
    "## English Pages",
    `- [Home](${siteUrl}/en): ${en.profile.tagline}`,
    `- [Features](${siteUrl}/en/features): Full list of Scan, Edit, Share, and Organize features.`,
    `- [Screenshots](${siteUrl}/en/screenshots): 10 real Android screenshots of ScanSaku.`,
    `- [How to Use & FAQ](${siteUrl}/en/how-to-use): APK installation, 4-step workflow, and FAQ.`,
    `- [Download APK](${siteUrl}/en/download): Official GitHub Releases APK download and requirements.`,
    `- [About](${siteUrl}/en/about): Technical details, license, and source code.`,
    `- [Privacy Policy](${siteUrl}/en/privacy): No internet permission, no account, local storage.`,
    `- [Updates](${siteUrl}/en/updates): Official release history.`,
    `- [Contact](${siteUrl}/en/contact): Support email and GitHub Issues.`,
    ...enUseCases.map(
      (uc) => `- [${uc.title}](${siteUrl}/en/use-cases/${uc.slug}): ${uc.summary}`
    ),
    "",
    "## Machine-Readable Full Reference",
    `- [Full Documentation for LLMs](${siteUrl}/llms-full.txt): Complete factual guide, features, FAQs, and privacy details in one file.`,
    `- [XML Sitemap](${siteUrl}/sitemap.xml)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
