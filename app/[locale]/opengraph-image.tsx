import { ImageResponse } from "next/og";
import { getContent, isValidLocale } from "@/lib/content";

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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1120",
          color: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "16px",
              backgroundColor: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "42px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            S
          </div>
          <span style={{ fontSize: "40px", fontWeight: 700 }}>
            {content.profile.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.18,
              color: "#FFFFFF",
            }}
          >
            {content.profile.tagline}
          </div>
          <div style={{ fontSize: "26px", color: "#93C5FD" }}>
            {content.profile.minAndroidVersion} • {content.profile.architecture}{" "}
            • PDF, Word, JPG, PNG
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "#94A3B8",
            borderTop: "1px solid #2A3956",
            paddingTop: "24px",
          }}
        >
          <span>github.com/Arxy-Wins/ScanSaku</span>
          <span>{content.profile.licenseName}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
