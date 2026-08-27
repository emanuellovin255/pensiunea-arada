/**
 * A short cross-fade on navigation, so pages do not snap into place.
 *
 * This wrapper is the whole page, so it is the one element that must never be
 * able to hide anything: it used to start at `opacity: 0` and wait for a
 * JavaScript animation to bring it back, which meant a script that did not run
 * left the site as a header, a footer and an empty page between them. A CSS
 * animation with no fill instead — the element's resting state is visible, and
 * the fade is only what happens on the way in.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
