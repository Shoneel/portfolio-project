import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import App from "./App";

vi.mock("@react-three/fiber", () => ({
  Canvas: () => <div data-testid="network-scene" />,
  useFrame: vi.fn(),
}));

vi.mock("@react-three/drei", () => ({
  Icosahedron: ({ children }) => <>{children}</>,
}));

vi.mock("@gsap/react", () => ({
  useGSAP: (callback) => {
    callback();
  },
}));

vi.mock("gsap", () => {
  const timeline = {
    from() {
      return timeline;
    },
    to() {
      return timeline;
    },
    set() {
      return timeline;
    },
    fromTo() {
      return timeline;
    },
    kill() {
      return timeline;
    },
  };

  return {
    default: {
      registerPlugin: vi.fn(),
      timeline: () => timeline,
      matchMedia: () => ({
        add: vi.fn(),
        revert: vi.fn(),
      }),
      utils: {
        toArray: () => [],
        random: () => 10,
      },
      set: vi.fn(),
      from: vi.fn(),
      fromTo: vi.fn(),
      to: vi.fn(),
      delayedCall: () => ({ kill: vi.fn() }),
    },
  };
});

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

vi.mock("lenis", () => ({
  default: class LenisMock {
    on() {}
    off() {}
    raf() {}
    destroy() {}
  },
}));

describe("App", () => {
  it("renders the main portfolio sections", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /i build. i ship. it stays up./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /engineering systems from architecture to operations/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /a production stack for applications, platforms, and cloud/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /systems delivering measurable operational change/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /build the system. improve the operation/i }),
    ).toBeInTheDocument();
  });

  it("exposes primary navigation links", async () => {
    render(<App />);

    await userEvent.click(screen.getByRole("button", { name: /open navigation menu/i }));

    const primaryNav = within(screen.getByRole("navigation", { name: /primary/i }));

    expect(primaryNav.getByRole("link", { name: /^home$/i })).toHaveAttribute(
      "href",
      "#home",
    );
    expect(primaryNav.getByRole("link", { name: /about/i })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(primaryNav.getByRole("link", { name: /skills/i })).toHaveAttribute(
      "href",
      "#skills",
    );
    expect(primaryNav.getByRole("link", { name: /projects/i })).toHaveAttribute(
      "href",
      "#projects",
    );
    expect(primaryNav.getByRole("link", { name: /contact/i })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("routes every resume action to the contact form instead of a download", async () => {
    render(<App />);

    const resumeActions = screen.getAllByRole("link", { name: /request resume/i });
    expect(resumeActions.length).toBeGreaterThan(0);
    for (const action of resumeActions) {
      expect(action).toHaveAttribute("href", "#contact");
      expect(action).not.toHaveAttribute("download");
    }

    await userEvent.click(resumeActions[0]);

    const message = screen.getByPlaceholderText(/tell me about the system/i);
    expect(message.value).toContain("copy of your resume");
    expect(screen.getByPlaceholderText(/your name/i)).toHaveFocus();
  });

  it("does not prefill over a message the visitor already typed", async () => {
    render(<App />);

    const message = screen.getByPlaceholderText(/tell me about the system/i);
    await userEvent.type(message, "Existing draft");

    await userEvent.click(screen.getAllByRole("link", { name: /request resume/i })[0]);

    expect(message).toHaveValue("Existing draft");
  });
});
