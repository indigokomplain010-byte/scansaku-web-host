import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getContent, isValidLocale } from "@/lib/content";

const logoBase64 = readFileSync(
  join(process.cwd(), "public/favicon/favicon.svg"),
).toString("base64");
const logoDataUri = `data:image/svg+xml;base64,${logoBase64}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = isValidLocale(locale) ? locale : "id";
  const content = getContent(resolvedLocale);

  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F4F7FC",
        color: "#0F172A",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "8px",
          backgroundColor: "#2563EB",
          display: "flex",
        }}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {/* oxlint-disable-next-line next/no-img-element -- ImageResponse Satori hanya mendukung tag img standar */}
          <img
            src={logoDataUri}
            alt={content.profile.name}
            width={80}
            height={80}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "16px",
            }}
          />
          <span
            style={{
              fontSize: "46px",
              fontWeight: 700,
              color: "#0F172A",
              textShadow: "1px 0 0 #0F172A",
            }}
          >
            {content.profile.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1040px",
          }}
        >
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#0F172A",
              textShadow: "0.75px 0 0 #0F172A",
            }}
          >
            {content.profile.tagline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              fontWeight: 600,
              color: "#1D4ED8",
            }}
          >
            {`${content.profile.minAndroidVersion}  |  PDF, Word, JPG, PNG  |  ${resolvedLocale === "id" ? "Tanpa Izin Internet" : "No Internet Permission"}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "24px",
            color: "#475569",
            borderTop: "2px solid #CBD5E1",
            paddingTop: "24px",
          }}
        >
          <span>github.com/Arxy-Wins/ScanSaku</span>
          <span>{content.profile.licenseName}</span>
        </div>
      </div>
    </div>,
    { ...size },
  );

  // Materialisasi stream PNG menjadi buffer agar tidak memicu "failed to pipe response" di Next.js 16 dev
  const buffer = await image.arrayBuffer();
  return new Response(buffer, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
