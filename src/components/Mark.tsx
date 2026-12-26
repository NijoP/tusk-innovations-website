/** The Tusk "T" mark, drawn as vector so it stays sharp at any size. */
export function Mark({ title }: { title?: string }) {
  return (
    <svg viewBox="270 255 720 750" fill="currentColor" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M300 285H688C628 322 582 367 545 420H300Z" />
      <path d="M956 285V420H872C764 420 688 498 688 624V972C598 846 540 706 540 592C540 404 694 285 884 285Z" />
    </svg>
  );
}
