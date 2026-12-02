/* eslint-disable @next/next/no-img-element */
export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a className="brand" href={href}>
      {/* Placeholder mark traced from the film's end card. Replace with the official logo file. */}
      <img src="/media/logo-mark.svg" alt="" width={30} height={30} />
      <span className="brand__word">DRISHTI</span>
      <span className="brand__ver">1.0</span>
      <span className="visually-hidden">, back to top</span>
    </a>
  );
}
