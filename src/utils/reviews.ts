const REVIEW_COOKIE_PREFIX = "artattoo_review";

function sanitizeCookiePart(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
}

export function buildReviewCookieName(slug: string, appointmentId?: string) {
  const safeSlug = sanitizeCookiePart(slug || "studio");
  const safeAppointmentId = sanitizeCookiePart(appointmentId || "general");
  return `${REVIEW_COOKIE_PREFIX}_${safeSlug}_${safeAppointmentId}`;
}