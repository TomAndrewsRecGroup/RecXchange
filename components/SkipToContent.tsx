/**
 * Skip to Content Link for Accessibility
 * 
 * Allows keyboard users to bypass navigation and jump directly
 * to main content. Critical for screen reader users and keyboard navigation.
 * 
 * WCAG 2.1 AA Requirement
 */

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="
        sr-only
        focus:not-sr-only
        focus:absolute
        focus:top-4
        focus:left-4
        focus:z-[60]
        focus:px-4
        focus:py-2
        focus:bg-rx-petrol
        focus:text-rx-surface
        focus:font-bold
        focus:rounded-lg
        focus:outline-none
        focus:ring-2
        focus:ring-rx-surface
        focus:ring-offset-2
        focus:ring-offset-rx-petrol
      "
    >
      Skip to main content
    </a>
  );
}
