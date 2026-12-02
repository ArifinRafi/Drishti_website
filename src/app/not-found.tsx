import Link from "next/link";
import { Brand } from "@/components/Brand";
import { Viewfinder } from "@/components/Viewfinder";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__brand"><Brand href="/" /></div>
      <div className="not-found__frame">
        <Viewfinder />
        <p className="hud label"><span className="dot dot--live" aria-hidden="true" />No signal</p>
        <h1 className="display display--lg">This page isn&apos;t <em>on camera.</em></h1>
        <p className="lead">The link may be old or mistyped. Everything about Drishti 1.0 is on the home page.</p>
        <Link className="btn btn--primary" href="/">Back to Drishti 1.0</Link>
      </div>
    </main>
  );
}
