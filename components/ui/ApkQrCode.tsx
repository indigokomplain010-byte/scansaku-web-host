import { encode } from "uqr";

interface ApkQrCodeProps {
  url: string;
  title: string;
  description: string;
}

// Bangun path SVG tunggal dari matriks QR agar ringan tanpa dangerouslySetInnerHTML
function buildQrPath(data: boolean[][]): string {
  const segments: string[] = [];
  for (let y = 0; y < data.length; y += 1) {
    const row = data[y];
    if (!row) continue;
    for (let x = 0; x < row.length; x += 1) {
      if (row[x]) {
        segments.push(`M${x},${y}h1v1h-1z`);
      }
    }
  }
  return segments.join("");
}

export function ApkQrCode({ url, title, description }: ApkQrCodeProps) {
  const qr = encode(url, { ecc: "M", border: 2 });
  const pathData = buildQrPath(qr.data);

  return (
    <div className="hidden items-center gap-4 rounded-xl border border-border bg-surface p-4 sm:flex">
      <div className="shrink-0 rounded-lg border border-border bg-white p-2">
        <svg
          width={96}
          height={96}
          viewBox={`0 0 ${qr.size} ${qr.size}`}
          shapeRendering="crispEdges"
          role="img"
          aria-label={title}
          className="block size-24"
        >
          <rect width={qr.size} height={qr.size} fill="#ffffff" />
          <path d={pathData} fill="#0f172a" />
        </svg>
      </div>
      <div className="max-w-xs min-w-0">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  );
}
