// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play, Settings } from "lucide-react";


export type MainMenuActionId = "start-game-1" | "resume-session-2" | "options-3" | "controls-4" | "exit-protocol-5";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* Ambient Background Motif */}
      <div className="absolute inset-0 z-0 opacity-10 grid-bg pointer-events-none"></div>
      {/* Main Content Container */}
      <main className="z-10 flex flex-col items-center w-full max-w-md px-container-padding">
      {/* Header / Identity */}
      <header className="mb-gap-lg flex flex-col items-center text-center">
      <h1 className="font-display-header text-display-header text-primary tracking-tight mb-gap-xs uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">TETRIS SUPERVISOR</h1>
      <p className="font-label-compact text-label-compact text-on-surface-variant bg-surface-container-high px-3 py-1 border border-outline-variant rounded-sm inline-flex items-center gap-2">
      <Circle className="text-[14px]" aria-hidden={true} focusable="false" />
                      v1.0.4 [STABLE]
                  </p>
      </header>
      {/* Navigation / Actions */}
      <nav className="flex flex-col gap-gap-sm w-full">
      <button className="h-touch-target w-full bg-transparent border border-outline hover:border-primary text-primary hover:bg-primary hover:text-surface-container-lowest transition-colors duration-150 flex items-center justify-center gap-gap-sm rounded-sm font-button-text text-button-text uppercase group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest" type="button" data-action-id="start-game-1" onClick={actions?.["start-game-1"]}>
      <Play className="text-[18px] group-hover:text-surface-container-lowest" aria-hidden={true} focusable="false" />
                      START GAME
                  </button>
      <button className="h-touch-target w-full bg-surface-container-low border border-outline-variant text-on-surface-variant opacity-50 cursor-not-allowed flex items-center justify-center gap-gap-sm rounded-sm font-button-text text-button-text uppercase" disabled={true} type="button" data-action-id="resume-session-2" onClick={actions?.["resume-session-2"]}>
      <Circle className="text-[18px]" aria-hidden={true} focusable="false" />
                      RESUME SESSION
                  </button>
      <button className="h-touch-target w-full bg-transparent border border-outline hover:border-primary text-on-surface hover:text-primary transition-colors duration-150 flex items-center justify-center gap-gap-sm rounded-sm font-button-text text-button-text uppercase group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest" type="button" data-action-id="options-3" onClick={actions?.["options-3"]}>
      <Settings className="text-[18px]" aria-hidden={true} focusable="false" />
                      OPTIONS
                  </button>
      <button className="h-touch-target w-full bg-transparent border border-outline hover:border-primary text-on-surface hover:text-primary transition-colors duration-150 flex items-center justify-center gap-gap-sm rounded-sm font-button-text text-button-text uppercase group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest" type="button" data-action-id="controls-4" onClick={actions?.["controls-4"]}>
      <Circle className="text-[18px]" aria-hidden={true} focusable="false" />
                      CONTROLS
                  </button>
      <button className="h-touch-target w-full mt-gap-md bg-transparent border border-error hover:bg-error hover:text-on-error text-error transition-colors duration-150 flex items-center justify-center gap-gap-sm rounded-sm font-button-text text-button-text uppercase group focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-2 focus:ring-offset-surface-container-lowest" type="button" data-action-id="exit-protocol-5" onClick={actions?.["exit-protocol-5"]}>
      <Circle className="text-[18px] group-hover:text-on-error" aria-hidden={true} focusable="false" />
                      EXIT PROTOCOL
                  </button>
      </nav>
      {/* Footer Stats / Server Status */}
      <footer className="mt-gap-lg flex justify-between w-full border-t border-outline-variant pt-gap-sm">
      <div className="flex items-center gap-2 text-on-surface-variant">
      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span className="font-label-compact text-label-compact">SYS: ONLINE</span>
      </div>
      <div className="font-label-compact text-label-compact text-on-surface-variant">
                      L: 00 | S: 0000
                  </div>
      </footer>
      </main>
    </>
  );
}
