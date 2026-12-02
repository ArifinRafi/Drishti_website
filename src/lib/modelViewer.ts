"use client";

/** The parts of <model-viewer>'s element API this site uses. */
export type ModelViewerElement = HTMLElement & {
  loaded: boolean;
  modelIsVisible: boolean;
  animationName: string | void;
  currentTime: number;
  cameraOrbit: string;
  autoRotate: boolean;
  pause(): void;
  play(options?: { repetitions?: number; pingpong?: boolean }): void;
  jumpCameraToGoal(): void;
  updateHotspot(config: { name: string; position?: string; normal?: string }): void;
};

let loading: Promise<unknown> | null = null;

/** Loads the <model-viewer> web component once, in the browser only. */
export function loadModelViewer() {
  if (!loading) loading = import("@google/model-viewer");
  return loading;
}
