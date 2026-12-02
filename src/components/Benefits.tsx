import { benefits, comingSoon } from "@/content/site";
import { Icon, type IconName } from "./Icon";

const icons: IconName[] = ["cloudoff", "plug", "bell", "plate", "layout"];

export function Benefits() {
  return (
    <section className="benefits section on-light" aria-labelledby="benefits-title">
      <div className="wrap">
        <h2 className="display display--lg benefits__title" id="benefits-title" data-reveal>
          Why sites choose <em>Drishti.</em>
        </h2>
        <ul className="benefits__list" role="list">
          {benefits.map((b, i) => (
            <li key={b.title} data-reveal>
              <span className="benefits__icon"><Icon name={icons[i]} /></span>
              <h3 className="h3">{b.title}</h3>
              <p className="body">{b.text}</p>
            </li>
          ))}
        </ul>

        <div className="soon" id="coming-soon" data-reveal>
          <div className="soon__head">
            <span className="tag tag--soon"><Icon name="clock" width={13} height={13} />Coming soon</span>
            <h2 className="h3">On the way, not available yet</h2>
          </div>
          <ul className="soon__list" role="list">
            {comingSoon.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
