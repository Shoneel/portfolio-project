import { afterEach, describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen, waitFor } from "@testing-library/react";
import { ContactSection } from "../../components/ContactSection";

const { sendForm } = vi.hoisted(() => ({
  sendForm: vi.fn(),
}));

vi.mock("@emailjs/browser", () => ({
  default: {
    sendForm,
  },
}));

afterEach(() => {
  vi.unstubAllEnvs();
  sendForm.mockReset();
});

describe("ContactSection", () => {
  it("shows a helpful error when EmailJS config is missing", async () => {
    render(<ContactSection />);

    await userEvent.type(screen.getByLabelText(/name/i), "Jane Doe");
    await userEvent.type(screen.getByLabelText(/email/i), "jane@example.com");
    await userEvent.type(screen.getByLabelText(/message/i), "Hello there");
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(
      screen.getByRole("alert", { name: /contact form status/i }),
    ).toHaveTextContent(/email delivery is not configured/i);
    expect(sendForm).not.toHaveBeenCalled();
  });

  it("submits the form and disables repeat submissions while sending", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_123");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_123");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_123");

    let resolveSubmission;
    sendForm.mockReturnValue(
      new Promise((resolve) => {
        resolveSubmission = resolve;
      }),
    );

    render(<ContactSection />);

    await userEvent.type(screen.getByLabelText(/name/i), "Jane Doe");
    await userEvent.type(screen.getByLabelText(/email/i), "jane@example.com");
    await userEvent.type(screen.getByLabelText(/message/i), "Hello there");
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(sendForm).toHaveBeenCalledWith(
      "service_123",
      "template_123",
      expect.any(HTMLFormElement),
      "public_123",
    );
    expect(screen.getByRole("button", { name: /sending.../i })).toBeDisabled();

    resolveSubmission({ status: 200, text: "OK" });

    await waitFor(() =>
      expect(
        screen.getByRole("status", { name: /contact form status/i }),
      ).toHaveTextContent(/message sent successfully/i),
    );
  });
});
