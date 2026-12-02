/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { features, type Feature } from "@/content/site";
import { AccessDemo } from "./AccessDemo";
import { FeatureIndex } from "./FeatureIndex";
import { Icon, type IconName } from "./Icon";
import { LoopVideo } from "./LoopVideo";
import { PlateDemo } from "./PlateDemo";

const alertIcon: Record<string, IconName> = {
  fire: "flame", zones: "zone", crowd: "users", anpr: "plate",
  vehicles: "car", access: "shield", faces: "face", covered: "facecover",
};

function Media({ id }: { id: string }): ReactNode {
  switch (id) {
    case "fire":
      return (
        <Footage caption="CAM 1 · basement">
          <LoopVideo src="/media/fire.mp4" poster="/media/fire-poster.webp" width={1280} height={542}
            label="Drishti live view: a small fire next to basement lockers is boxed and labelled as fire" />
        </Footage>
      );
    case "zones":
      return (
        <Footage caption="Zone lines drawn on the gate camera">
          <img src="/media/gate.webp" width={1280} height={543} loading="lazy"
            alt="Gate camera with zone lines drawn in red; a person and a cyclist are boxed as they cross" />
        </Footage>
      );
    case "crowd":
      return (
        <Footage caption="People limit crossed · count 29 / 20">
          <img src="/media/crowd-limit.webp" width={1280} height={577} loading="lazy"
            alt="Drishti dashboard showing a people limit crossed banner over a crowded entrance, each person boxed inside a red zone" />
        </Footage>
      );
    case "anpr":
      return (
        <div className="feature__split">
          <Footage caption="Plate read at the entrance" tall>
            <img src="/media/anpr.webp" width={594} height={794} loading="lazy"
              alt="A car at an entrance with its number plate boxed, and a plate read panel showing the plate image and text" />
          </Footage>
          <PlateDemo />
        </div>
      );
    case "vehicles":
      return (
        <Footage caption="Gate line · entry counted">
          <LoopVideo src="/media/vehicles.mp4" poster="/media/vehicles-poster.webp" width={1280} height={542}
            label="A car drives through the gate and is boxed as it crosses the red gate line" />
        </Footage>
      );
    case "access":
      return <AccessDemo />;
    case "faces":
      return (
        <Footage caption="Faces detected at the gate">
          <LoopVideo src="/media/faces.mp4" poster="/media/faces-poster.webp" width={1280} height={542}
            label="People walking through a gate, each face boxed and labelled as unknown with a confidence score" />
        </Footage>
      );
    case "covered":
      return <CoveredPanel />;
    default:
      return null;
  }
}

function Footage({ children, caption, tall }: { children: ReactNode; caption: string; tall?: boolean }) {
  return (
    <figure className={`footage${tall ? " footage--tall" : ""}`}>
      <div className="footage__frame">{children}</div>
      <figcaption>
        <span className="label">Real footage · Drishti</span>
        <span className="label">{caption}</span>
      </figcaption>
    </figure>
  );
}

function CoveredPanel() {
  const items = features.find((f) => f.id === "covered")?.extra?.items ?? [];
  return (
    <div className="covered">
      <div className="covered__face" aria-hidden="true">
        {/* a head whose lower face is covered, framed by a detection box */}
        <svg viewBox="0 0 120 120" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 30V18a4 4 0 0 1 4-4h12M90 14h12a4 4 0 0 1 4 4v12M106 90v12a4 4 0 0 1-4 4H90M30 106H18a4 4 0 0 1-4-4V90" stroke="currentColor" strokeWidth="3" />
          <path d="M60 24c-15 0-25 11-25 27 0 8 1.5 15 4.5 21 4 8.5 11 15 20.5 15s16.5-6.5 20.5-15c3-6 4.5-13 4.5-21 0-16-10-27-25-27Z" stroke="var(--ink-soft)" strokeWidth="2.5" />
          <path d="M47 50h7M66 50h7" stroke="var(--ink-soft)" strokeWidth="3" />
          <path d="M36.5 60c7-3 15-4.5 23.5-4.5S76.5 57 83.5 60c-.6 6-2.3 11-4.8 15.5-4 7.2-10.4 11.5-18.7 11.5s-14.7-4.3-18.7-11.5C38.8 71 37.1 66 36.5 60Z" fill="currentColor" fillOpacity=".22" stroke="currentColor" strokeWidth="2.5" />
          <path d="M36.5 60 24 54M83.5 60 96 54" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </div>
      <ul className="covered__list" role="list" aria-label="Face coverings it alerts on">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function FeatureArticle({ f, index }: { f: Feature; index: number }) {
  return (
    <article className={`feature feature--${f.id}`} id={`f-${f.id}`} aria-labelledby={`f-${f.id}-title`}>
      <div className="feature__media" data-reveal>
        <Media id={f.id} />
      </div>
      <div className="feature__body" data-reveal>
        <header>
          <span className={`alert alert--${f.alert.tone}`}>
            <Icon name={alertIcon[f.id]} />
            {f.alert.label}
          </span>
          <h3 className="display display--md" id={`f-${f.id}-title`}>
            <span className="visually-hidden">{index + 1}. </span>
            {f.title}
          </h3>
          <p className="lead">{f.lead}</p>
        </header>
        <div className="feature__detail">
          <ul className="feature__points" role="list">
            {f.points.map((p) => (
              <li key={p}>
                <Icon name="check" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {f.extra && f.id !== "covered" && (
            <div className="feature__extra">
              <span className="label">{f.extra.label}</span>
              <ul role="list">
                {f.extra.items.map((i) => (
                  <li key={i} className="tag">{i}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function Features() {
  return (
    <section className="features section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <header className="features__head" data-reveal>
          <h2 className="display display--lg" id="features-title">
            Eight things it watches for.
          </h2>
          <p className="lead">
            Each AI feature can be switched on per camera, so every camera runs only what it needs.
          </p>
        </header>
        <div className="features__layout">
          <FeatureIndex />
          <div className="features__list">
            {features.map((f, i) => (
              <FeatureArticle key={f.id} f={f} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
