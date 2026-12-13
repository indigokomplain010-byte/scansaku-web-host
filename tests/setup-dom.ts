import { afterEach, expect, rs } from "@rstest/core";
import * as matchers from "@testing-library/jest-dom/matchers";
import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers";
import { cleanup, render, type RenderOptions } from "@testing-library/react";
import { LazyMotion, domMax } from "framer-motion";
import React, { type ReactElement, type ReactNode } from "react";
import { RouteLoadingProvider } from "@/components/providers/RouteLoadingProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

declare module "@rstest/core" {
  // oxlint-disable-next-line typescript/no-unused-vars
  interface Assertion<T = any> extends TestingLibraryMatchers<any, void> {}
}

expect.extend(matchers);

export let mockedPathname = "/id";
export const mockedPush = rs.fn();
export const mockedReplace = rs.fn();
export const mockedBack = rs.fn();

export function setMockedPathname(nextPathname: string): void {
  mockedPathname = nextPathname;
}

// Stub API browser yang belum tersedia secara bawaan di jsdom
class MockResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

class MockIntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds: readonly number[] = [];
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

if (typeof window !== "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  window.scrollTo = (() => {}) as typeof window.scrollTo;
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
  if (!HTMLElement.prototype.hasPointerCapture) {
    HTMLElement.prototype.hasPointerCapture = () => false;
  }
  if (!HTMLElement.prototype.setPointerCapture) {
    HTMLElement.prototype.setPointerCapture = () => {};
  }
  if (!HTMLElement.prototype.releasePointerCapture) {
    HTMLElement.prototype.releasePointerCapture = () => {};
  }
  globalThis.ResizeObserver = MockResizeObserver;
  globalThis.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;
}

rs.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const {
      fill: _fill,
      priority: _priority,
      sizes: _sizes,
      quality: _quality,
      placeholder: _placeholder,
      blurDataURL: _blurDataURL,
      ...rest
    } = props;
    return React.createElement("img", rest);
  },
}));

rs.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children?: ReactNode;
  } & Record<string, unknown>) =>
    React.createElement("a", { href, ...rest }, children),
}));

rs.mock("next/navigation", () => ({
  usePathname: () => mockedPathname,
  useRouter: () => ({
    push: mockedPush,
    replace: mockedReplace,
    back: mockedBack,
    prefetch: async () => {},
  }),
}));

afterEach(() => {
  cleanup();
  mockedPush.mockReset();
  mockedReplace.mockReset();
  mockedBack.mockReset();
  setMockedPathname("/id");
});

// Pembungkus provider uji untuk komponen yang memakai LazyMotion, RouteLoading, dan SmoothScroll
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return React.createElement(
      LazyMotion,
      { features: domMax },
      React.createElement(
        RouteLoadingProvider,
        null,
        React.createElement(SmoothScrollProvider, null, children)
      )
    );
  }

  return render(ui, { wrapper: Wrapper, ...options });
}
