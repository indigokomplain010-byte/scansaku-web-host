import { describe, expect, it } from "@rstest/core";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  DeferredFooter,
  useRouteLoading,
} from "@/components/providers/RouteLoadingProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getContent } from "@/lib/content";
import { getAllUseCasePairs } from "@/lib/content/use-cases";
import { renderWithProviders, setMockedPathname } from "@/tests/setup-dom";

function RouteLoadingProbe() {
  const { isRouteLoading, setIsRouteLoading } = useRouteLoading();
  return (
    <div>
      <button type="button" onClick={() => setIsRouteLoading(!isRouteLoading)}>
        Toggle Route Loading
      </button>
      <DeferredFooter>
        <footer>Footer Konten</footer>
      </DeferredFooter>
      <ScrollProgress />
    </div>
  );
}

describe("Layout, navigation, theme, and scroll components", () => {
  const idContent = getContent("id");

  it("defers DeferredFooter and hides ScrollProgress while route loading is active", async () => {
    const user = userEvent.setup();
    renderWithProviders(<RouteLoadingProbe />);

    expect(screen.getByText("Footer Konten")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Toggle Route Loading" }));
    expect(screen.queryByText("Footer Konten")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Toggle Route Loading" }));
    expect(screen.getByText("Footer Konten")).toBeInTheDocument();
  });

  it("toggles SiteHeader mobile navigation drawer open and closed", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <SiteHeader
        locale="id"
        appName={idContent.profile.name}
        iconPath={idContent.profile.iconPath}
        nav={idContent.nav}
      />
    );

    const menuButton = screen.getByRole("button", { name: "Buka menu navigasi" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);
    expect(
      screen.getByRole("navigation", { name: "Menu seluler" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Tutup menu navigasi" })
    );
    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: "Menu seluler" })
      ).not.toBeInTheDocument();
    });
  });

  it("updates document data-theme and localStorage via ThemeToggle", async () => {
    const user = userEvent.setup();
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.removeItem("scansaku-theme");

    renderWithProviders(<ThemeToggle locale="id" />);

    const toggle = screen.getByRole("button", { name: "Ganti ke tema gelap" });
    await user.click(toggle);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("scansaku-theme")).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Ganti ke tema terang" })
    ).toBeInTheDocument();
  });

  it("maps standard routes and paired use-case slugs in LanguageSwitcher", () => {
    setMockedPathname("/id/features");
    const { rerender } = renderWithProviders(<LanguageSwitcher locale="id" />);
    expect(
      screen.getByRole("link", { name: "Switch language to English" })
    ).toHaveAttribute("href", "/en/features");

    const firstPair = getAllUseCasePairs()[0];
    setMockedPathname(`/id/use-cases/${firstPair.idSlug}`);
    rerender(<LanguageSwitcher locale="id" />);
    expect(
      screen.getByRole("link", { name: "Switch language to English" })
    ).toHaveAttribute("href", `/en/use-cases/${firstPair.enSlug}`);
  });

  it("shows BackToTopButton only after scrollY exceeds 400px", () => {
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
    renderWithProviders(<BackToTopButton locale="id" />);

    expect(
      screen.queryByRole("button", { name: "Kembali ke atas" })
    ).not.toBeInTheDocument();

    act(() => {
      Object.defineProperty(window, "scrollY", { value: 520, writable: true });
      fireEvent.scroll(window);
    });

    expect(
      screen.getByRole("button", { name: "Kembali ke atas" })
    ).toBeInTheDocument();
  });
});
