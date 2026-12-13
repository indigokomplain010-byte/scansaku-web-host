import { describe, expect, it } from "@rstest/core";
import {
  buildContactMailtoUri,
  buildGitHubIssueUri,
  buildGmailComposeUri,
  formatContactDraftText,
  sanitizeMultiline,
  sanitizeSingleLine,
  validateContactForm,
} from "@/lib/validation/contact";

describe("contact validation & URI sanitization", () => {
  it("accepts valid contact input", () => {
    const result = validateContactForm(
      {
        name: "Budi Santoso",
        email: "budi@example.com",
        category: "question",
        subject: "Tanya fitur watermark",
        message: "Bagaimana cara menambahkan watermark di hasil PDF?",
      },
      "id"
    );

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("rejects empty, short, and invalid email inputs", () => {
    const result = validateContactForm(
      {
        name: "A",
        email: "not-an-email",
        category: "bug",
        subject: "Hi",
        message: "Pendek",
      },
      "en"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.subject).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it("strips CR/LF control characters from single-line fields", () => {
    const cleaned = sanitizeSingleLine("Subjek\r\nBcc: evil@attacker.com");
    expect(cleaned).not.toContain("\r");
    expect(cleaned).not.toContain("\n");
  });

  it("builds properly encoded mailto and GitHub Issues URIs", () => {
    const mailto = buildContactMailtoUri({
      name: "Siti",
      email: "siti@example.com",
      category: "suggestion",
      subject: "Saran Mode Gelap",
      message: "Mohon tambah opsi kontras lebih tinggi pada filter.",
    });

    expect(mailto.startsWith("mailto:scansaku.official@gmail.com?subject=")).toBe(
      true
    );
    expect(mailto).toContain("Saran%20Mode%20Gelap");

    const issue = buildGitHubIssueUri({
      name: "Siti",
      email: "siti@example.com",
      category: "bug",
      subject: "Deteksi tepi meleset",
      message: "Saat cahaya redup, garis biru perlu digeser manual.",
    });

    expect(
      issue.startsWith("https://github.com/Arxy-Wins/ScanSaku/issues/new?title=")
    ).toBe(true);

    const gmail = buildGmailComposeUri({
      name: "Siti",
      email: "siti@example.com",
      category: "suggestion",
      subject: "Saran Mode Gelap",
      message: "Mohon tambah opsi kontras lebih tinggi pada filter.",
    });

    expect(
      gmail.startsWith(
        "https://mail.google.com/mail/?view=cm&fs=1&to=scansaku.official%40gmail.com&su="
      )
    ).toBe(true);
    expect(gmail).toContain("Saran%20Mode%20Gelap");

    const draft = formatContactDraftText({
      name: "Siti",
      email: "siti@example.com",
      category: "suggestion",
      subject: "Saran Mode Gelap",
      message: "Mohon tambah opsi kontras lebih tinggi.",
    });
    expect(draft).toContain("To: scansaku.official@gmail.com");
    expect(draft).toContain("Subject: [ScanSaku - suggestion] Saran Mode Gelap");
    expect(draft).toContain("Mohon tambah opsi kontras lebih tinggi.");
  });

  it("caps long mailto URIs to stay within desktop protocol limits", () => {
    const mailto = buildContactMailtoUri({
      name: "Pengguna ScanSaku",
      email: "user@example.com",
      category: "question",
      subject: "Pertanyaan tentang ekspor dokumen multi halaman",
      message: "Halo ScanSaku\n".repeat(160),
    });

    expect(mailto.length).toBeLessThanOrEqual(1850);
    expect(() => decodeURIComponent(mailto)).not.toThrow();
  });

  it("enforces exact inclusive min/max field boundaries, category validation, and multiline sanitization", () => {
    const exactMin = validateContactForm(
      {
        name: "Bo",
        email: "a@b.id",
        category: "question",
        subject: "Abc",
        message: "1234567890",
      },
      "id"
    );
    expect(exactMin.valid).toBe(true);

    const exactMax = validateContactForm(
      {
        name: "N".repeat(80),
        email: `${"a".repeat(108)}@example.com`,
        category: "bug",
        subject: "S".repeat(120),
        message: "M".repeat(2000),
      },
      "en"
    );
    expect(exactMax.valid).toBe(true);

    const overMax = validateContactForm(
      {
        name: "N".repeat(81),
        email: `${"a".repeat(110)}@example.com`,
        category: "invalid" as never,
        subject: "S".repeat(121),
        message: "M".repeat(2001),
      },
      "id"
    );
    expect(overMax.valid).toBe(false);
    expect(overMax.errors.name).toBeDefined();
    expect(overMax.errors.email).toBeDefined();
    expect(overMax.errors.category).toBeDefined();
    expect(overMax.errors.subject).toBeDefined();
    expect(overMax.errors.message).toBeDefined();

    // Kontrol null dan BEL harus dibersihkan sementara newline tetap dipertahankan pada pesan
    const cleanMultiline = sanitizeMultiline("Baris 1\u0000\u0007\nBaris 2");
    expect(cleanMultiline).toBe("Baris 1\nBaris 2");

    // Emoji multi-byte di batas truncation 1850 char tidak boleh memecah urutan %XX
    const emojiMailto = buildContactMailtoUri({
      name: "Budi",
      email: "budi@example.com",
      category: "question",
      subject: "Emoji test",
      message: "Dokumen📄 ".repeat(220),
    });
    expect(emojiMailto.length).toBeLessThanOrEqual(1850);
    expect(() => decodeURIComponent(emojiMailto)).not.toThrow();
  });
});
