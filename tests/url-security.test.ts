import { describe, expect, it } from "@rstest/core";
import {
  isOfficialScanSakuUrl,
  isVerifiedScreenshotPath,
} from "@/lib/validation/urls";

describe("URL & screenshot path security allowlists", () => {
  it("accepts official ScanSaku repository, release, issue, Trakteer, and mailto URLs", () => {
    expect(isOfficialScanSakuUrl("https://github.com/Arxy-Wins/ScanSaku")).toBe(
      true
    );
    expect(
      isOfficialScanSakuUrl(
        "https://github.com/Arxy-Wins/ScanSaku/releases/latest/download/ScanSaku.apk"
      )
    ).toBe(true);
    expect(
      isOfficialScanSakuUrl("https://github.com/Arxy-Wins/ScanSaku/issues/new?title=Bug")
    ).toBe(true);
    expect(
      isOfficialScanSakuUrl("https://trakteer.id/zqib81jggendbvumrcyu/tip?open=true")
    ).toBe(true);
    expect(
      isOfficialScanSakuUrl("mailto:scansaku.official@gmail.com?subject=Support")
    ).toBe(true);
  });

  it("rejects lookalike domain spoofing, non-HTTPS, invalid strings, and mailto tampering", () => {
    expect(
      isOfficialScanSakuUrl("https://github.com/Arxy-Wins/ScanSaku.evil.com")
    ).toBe(false);
    expect(
      isOfficialScanSakuUrl("https://github.com.attacker.tld/Arxy-Wins/ScanSaku")
    ).toBe(false);
    expect(isOfficialScanSakuUrl("http://github.com/Arxy-Wins/ScanSaku")).toBe(
      false
    );
    expect(isOfficialScanSakuUrl("javascript:alert(1)")).toBe(false);
    expect(isOfficialScanSakuUrl("not-a-valid-url")).toBe(false);
    expect(
      isOfficialScanSakuUrl(
        "mailto:scansaku.official@gmail.com,attacker@evil.com?subject=Hi"
      )
    ).toBe(false);
    expect(
      isOfficialScanSakuUrl("mailto:someoneelse@example.com")
    ).toBe(false);
  });

  it("accepts valid screenshot paths and rejects directory traversal or invalid extensions", () => {
    expect(isVerifiedScreenshotPath("/images/screenshot/ss-1.webp")).toBe(true);
    expect(isVerifiedScreenshotPath("/images/screenshot/preview.PNG")).toBe(true);
    expect(isVerifiedScreenshotPath("/images/screenshot/shot.jpeg")).toBe(true);

    expect(isVerifiedScreenshotPath("/images/screenshot/../og-scansaku.png")).toBe(
      false
    );
    expect(isVerifiedScreenshotPath("/images/og-scansaku.png")).toBe(false);
    expect(isVerifiedScreenshotPath("/images/screenshot/malicious.svg")).toBe(
      false
    );
    expect(isVerifiedScreenshotPath("/images/screenshot/script.html")).toBe(
      false
    );
  });
});
