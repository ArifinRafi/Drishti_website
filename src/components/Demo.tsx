import { DemoForm } from "./DemoForm";
import { Viewfinder } from "./Viewfinder";

export function Demo() {
  return (
    <section className="demo section on-light" id="demo" aria-labelledby="demo-title">
      <div className="wrap demo__layout">
        <div className="demo__copy" data-reveal>
          <h2 className="display display--lg" id="demo-title">
            See it on <em>your own cameras.</em>
          </h2>
          <p className="lead">
            Book a live demo and we&apos;ll show you Drishti watching a real site: alerts, plates,
            crowds and reports.
          </p>
          <ul className="demo__facts" role="list">
            <li>Works with the IP cameras you already have</li>
            <li>Up to 8 camera streams per box</li>
            <li>No cloud needed. Video stays on site</li>
          </ul>
        </div>
        <div className="demo__panel" data-reveal>
          <Viewfinder />
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
