import { afterEach, expect, vi } from "vitest";
import * as matchers from "@testing-library/jest-dom/matchers";
import { cleanup } from "@testing-library/react";

expect.extend(matchers);

afterEach(() => {
  cleanup();
});

if (typeof window !== "undefined") {
  const testWindow = window as Window &
    typeof globalThis & {
      ResizeObserver?: typeof ResizeObserver;
      IntersectionObserver?: typeof IntersectionObserver;
    };

  testWindow.scrollTo = vi.fn();
  testWindow.matchMedia =
    testWindow.matchMedia ||
    ((query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as MediaQueryList);

  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  class IntersectionObserverMock {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];

    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }

  if (!("ResizeObserver" in testWindow)) {
    testWindow.ResizeObserver =
      ResizeObserverMock as unknown as typeof ResizeObserver;
  }

  if (!("IntersectionObserver" in testWindow)) {
    testWindow.IntersectionObserver =
      IntersectionObserverMock as unknown as typeof IntersectionObserver;
  }
}
