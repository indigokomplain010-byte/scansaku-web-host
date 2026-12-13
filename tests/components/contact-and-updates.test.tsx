import { describe, expect, it, rs } from "@rstest/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/sections/ContactForm";
import { ReleaseTimeline } from "@/components/sections/ReleaseTimeline";
import { ApkQrCode } from "@/components/ui/ApkQrCode";
import { getContent } from "@/lib/content";
import { renderWithProviders } from "@/tests/setup-dom";

describe("ContactForm, ReleaseTimeline & ApkQrCode DOM interactions", () => {
  const idContent = getContent("id");

  it("shows localized validation alerts on empty submit and clears errors on input", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ContactForm
        locale="id"
        labels={idContent.contactPage.formLabels}
        formNote={idContent.contactPage.formNote}
      />
    );

    await user.click(
      screen.getByRole("button", { name: idContent.contactPage.formLabels.submitEmail })
    );

    const alerts = screen.getAllByRole("alert");
    expect(alerts.length).toBe(4);

    await user.type(
      screen.getByLabelText(new RegExp(idContent.contactPage.formLabels.name, "i")),
      "Budi"
    );
    expect(screen.getAllByRole("alert").length).toBe(3);
  });

  it("reveals GitHub Issues CTA when topic is 'bug' and renders Gmail/Copy/Mailto options after valid submit", async () => {
    const user = userEvent.setup();
    const clickSpy = rs
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    try {
      renderWithProviders(
        <ContactForm
          locale="id"
          labels={idContent.contactPage.formLabels}
          formNote={idContent.contactPage.formNote}
        />
      );

      expect(
        screen.queryByRole("link", {
          name: idContent.contactPage.formLabels.submitIssue,
        })
      ).not.toBeInTheDocument();

      await user.selectOptions(
        screen.getByLabelText(idContent.contactPage.formLabels.category),
        "bug"
      );

      const issueLink = screen.getByRole("link", {
        name: idContent.contactPage.formLabels.submitIssue,
      });
      expect(issueLink).toBeInTheDocument();

      await user.type(
        screen.getByLabelText(new RegExp(idContent.contactPage.formLabels.name, "i")),
        "Siti Aminah"
      );
      await user.type(
        screen.getByLabelText(new RegExp(idContent.contactPage.formLabels.email, "i")),
        "siti@example.com"
      );
      await user.type(
        screen.getByLabelText(new RegExp(idContent.contactPage.formLabels.subject, "i")),
        "Deteksi tepi meleset"
      );
      await user.type(
        screen.getByLabelText(new RegExp(idContent.contactPage.formLabels.message, "i")),
        "Saat kondisi cahaya redup tepi kertas sulit terkunci."
      );

      await user.click(
        screen.getByRole("button", { name: idContent.contactPage.formLabels.submitEmail })
      );

      expect(screen.getByRole("link", { name: "Buka di Gmail Web" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Coba Aplikasi Email" })).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Salin Draf Pesan" })
      ).toBeInTheDocument();
      expect(clickSpy).toHaveBeenCalledTimes(1);
    } finally {
      clickSpy.mockRestore();
    }
  });

  it("renders ReleaseTimeline empty state fallback and populated release cards", () => {
    const { rerender } = render(
      <ReleaseTimeline
        releases={[]}
        releasesUrl={idContent.profile.releasesUrl}
        emptyMessage={idContent.updatesPage.emptyMessage}
        viewReleaseLabel={idContent.updatesPage.viewReleaseLabel}
        addedLabel={idContent.updatesPage.addedLabel}
        fixedLabel={idContent.updatesPage.fixedLabel}
        improvedLabel={idContent.updatesPage.improvedLabel}
      />
    );

    expect(screen.getByText(idContent.updatesPage.emptyMessage)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: idContent.updatesPage.viewReleaseLabel })
    ).toHaveAttribute("href", idContent.profile.releasesUrl);

    rerender(
      <ReleaseTimeline
        releases={[
          {
            version: "v1.2.0",
            releaseDate: "2026-12-10",
            summary: "Rilis stabil ScanSaku.",
            added: ["Ekspor PDF cepat"],
            fixed: ["Crash rotasi kamera"],
            improved: [],
            releaseUrl: "https://github.com/Arxy-Wins/ScanSaku/releases/tag/v1.2.0",
            apkSizeLabel: "APK 12.0 MB",
          },
        ]}
        releasesUrl={idContent.profile.releasesUrl}
        emptyMessage={idContent.updatesPage.emptyMessage}
        viewReleaseLabel={idContent.updatesPage.viewReleaseLabel}
        addedLabel={idContent.updatesPage.addedLabel}
        fixedLabel={idContent.updatesPage.fixedLabel}
        improvedLabel={idContent.updatesPage.improvedLabel}
      />
    );

    expect(screen.getByRole("heading", { name: "v1.2.0" })).toBeInTheDocument();
    expect(screen.getByText("Rilis stabil ScanSaku.")).toBeInTheDocument();
    expect(screen.getByText("Ekspor PDF cepat")).toBeInTheDocument();
    expect(screen.getByText("Crash rotasi kamera")).toBeInTheDocument();
    expect(screen.getByText("APK 12.0 MB")).toBeInTheDocument();
  });

  it("renders ApkQrCode with crisp inline SVG path", () => {
    render(
      <ApkQrCode
        url={idContent.profile.latestApkUrl}
        title={idContent.downloadPage.qrTitle}
        description={idContent.downloadPage.qrDescription}
      />
    );

    const svg = screen.getByRole("img", { name: idContent.downloadPage.qrTitle });
    expect(svg).toBeInTheDocument();
    expect(svg.querySelector("path")?.getAttribute("d")).toBeTruthy();
    expect(screen.getByText(idContent.downloadPage.qrDescription)).toBeInTheDocument();
  });
});
