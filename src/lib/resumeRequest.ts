/**
 * The resume is shared on request rather than served as a file. Every "Request
 * resume" control is a plain anchor to #contact — so the scroll works without
 * JS — and additionally fires this event, which ContactSection listens for to
 * prime its form.
 */
export const RESUME_REQUEST_EVENT = "portfolio:request-resume";

export const RESUME_REQUEST_MESSAGE =
  "Hi Shoneel — I'd like a copy of your resume and any further detail you can share about your recent work.";

export function requestResume() {
  window.dispatchEvent(new Event(RESUME_REQUEST_EVENT));
}
