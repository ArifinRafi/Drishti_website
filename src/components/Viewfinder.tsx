/** Cyan corner brackets, as on the film's title card. Decorative. */
export function Viewfinder() {
  return (
    <span className="viewfinder" aria-hidden="true">
      <span className="viewfinder__corner viewfinder__corner--tl" />
      <span className="viewfinder__corner viewfinder__corner--tr" />
      <span className="viewfinder__corner viewfinder__corner--bl" />
      <span className="viewfinder__corner viewfinder__corner--br" />
    </span>
  );
}
