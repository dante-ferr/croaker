// Croak length is measured on the text the user actually typed. xss-clean
// escapes "<" into "&lt;" before the request reaches the controllers, so
// checking the stored (sanitized) text would count 4 characters per "<" and
// disagree with the client-side counter.

// Reverts the only escaping xss-clean (xss-filters inHTMLData) applies.
export const unescapeSanitized = (text: string) => text.replace(/&lt;/g, "<");

export const croakLengthIssue = (
  text: unknown,
  maximumLength: number
): string | null => {
  if (typeof text !== "string" || text.length < 1) return "Please write something";
  if (text.length > maximumLength)
    return `Croaks can have at most ${maximumLength} characters`;
  return null;
};
