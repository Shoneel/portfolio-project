import { act, render } from "@testing-library/react";
import { vi } from "vitest";
import { LocalTime } from "./LocalTime";

describe("LocalTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders Suva local time and ticks every second", () => {
    // August, so Fiji is on standard time (UTC+12): 02:30Z is 14:30 in Suva.
    vi.setSystemTime(new Date("2026-08-05T02:30:00Z"));

    const { container } = render(<LocalTime />);
    expect(container.textContent).toBe("14:30:00");

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(container.textContent).toBe("14:30:01");

    act(() => {
      vi.advanceTimersByTime(59_000);
    });
    expect(container.textContent).toBe("14:31:00");
  });
});
