import { describe, expect, it } from "@rstest/core";
import {
  buildContactMailtoUri,
  buildGitHubIssueUri,
  buildGmailComposeUri,
  formatContactDraftText,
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
});
