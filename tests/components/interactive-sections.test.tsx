import { describe, expect, it } from "@rstest/core";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScanWorkflowTabs } from "@/components/sections/ScanWorkflowTabs";
import { ScreenshotGallery } from "@/components/sections/ScreenshotGallery";
import { getContent } from "@/lib/content";
import { renderWithProviders } from "@/tests/setup-dom";

describe("Interactive sections DOM behavior", () => {
  const idContent = getContent("id");

  it("expands first FAQ item by default and toggles items on click", async () => {
    const user = userEvent.setup();
    render(
      <FaqAccordion
        faqs={idContent.faqs.slice(0, 3)}
        categoryLabels={idContent.howToUsePage.faqCategories}
      />
    );

    const firstTrigger = screen.getByRole("button", {
      name: new RegExp(idContent.faqs[0].question, "i"),
    });
    const secondTrigger = screen.getByRole("button", {
      name: new RegExp(idContent.faqs[1].question, "i"),
    });

    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    expect(secondTrigger).toHaveAttribute("aria-expanded", "false");

    await user.click(secondTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
  });

  it("opens ScreenshotGallery lightbox dialog, navigates items, and closes cleanly", async () => {
    const user = userEvent.setup();
    const shots = idContent.screenshots.slice(0, 3);

    renderWithProviders(
      <ScreenshotGallery
        screenshots={shots}
        repoUrl={idContent.profile.repoUrl}
        emptyMessage={idContent.screenshotsPage.emptyMessage}
        closeLabel={idContent.screenshotsPage.closeLabel}
        prevLabel={idContent.screenshotsPage.prevLabel}
        nextLabel={idContent.screenshotsPage.nextLabel}
      />
    );

    await user.click(screen.getByRole("button", { name: shots[0].title }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: idContent.screenshotsPage.nextLabel })
    );
    expect(screen.getByText("2 / 3")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: idContent.screenshotsPage.closeLabel })
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("switches stages cleanly in ScanWorkflowTabs", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ScanWorkflowTabs
        locale="id"
        title={idContent.home.workflowTitle}
        subtitle={idContent.home.workflowSubtitle}
        viewScreenshotLabel={idContent.home.workflowViewScreenshotLabel}
        stages={idContent.home.workflowStages}
        screenshots={idContent.screenshots}
      />
    );

    const thirdStage = idContent.home.workflowStages[2];
    const thirdTab = screen.getByRole("tab", {
      name: new RegExp(thirdStage.tabLabel, "i"),
    });

    await user.click(thirdTab);
    expect(thirdTab).toHaveAttribute("aria-selected", "true");
    await waitFor(() => {
      expect(screen.getByText(thirdStage.title)).toBeInTheDocument();
    });
  });

  it("renders dynamic latestVersion in HeroSection and falls back to profile version", () => {
    const { rerender } = renderWithProviders(
      <HeroSection
        locale="id"
        content={idContent}
        featuredScreenshot={idContent.screenshots[0]}
        darkScreenshot={idContent.screenshots[1]}
        latestVersion="v1.6.0"
      />
    );

    expect(screen.getByText("v1.6.0")).toBeInTheDocument();

    rerender(
      <HeroSection
        locale="id"
        content={idContent}
        featuredScreenshot={idContent.screenshots[0]}
        darkScreenshot={idContent.screenshots[1]}
      />
    );

    expect(screen.getByText(`v${idContent.profile.latestVersion}`)).toBeInTheDocument();
  });
});
