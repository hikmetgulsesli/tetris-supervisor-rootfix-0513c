// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play, RefreshCw, Settings } from "lucide-react";


export type PauseOverlayActionId = "resume-1" | "restart-2" | "options-3" | "main-menu-4";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Simulated background grid (Game Board abstraction) to indicate paused state behind */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#444749_1px,transparent_1px),linear-gradient(to_bottom,#444749_1px,transparent_1px)] bg-[size:48px_48px] opacity-20 pointer-events-none"></div>
      {/* System Pause Modal */}
      <div className="relative z-10 w-full max-w-md bg-surface-container-lowest border-[2px] border-outline-variant p-board-gutter flex flex-col gap-gap-lg">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-gap-xs">
      <span className="font-label-compact text-label-compact text-error uppercase tracking-widest">System Override</span>
      <h1 className="font-display-header text-display-header text-primary tracking-tight">GAME PAUSED</h1>
      <div className="h-px w-full bg-outline-variant mt-gap-md"></div>
      </div>
      {/* Supervisor Metrics (Stats) */}
      <div className="grid grid-cols-2 gap-gap-md w-full">
      {/* Score Panel */}
      <div className="border-[1px] border-outline-variant p-container-padding flex flex-col items-start relative bg-surface-container-low">
      <div className="absolute -top-3 left-2 bg-surface-variant px-2 py-1 border-[1px] border-outline-variant">
      <span className="font-label-compact text-label-compact text-primary">SCORE</span>
      </div>
      <div className="mt-gap-sm flex items-end gap-gap-sm w-full">
      <Circle className="text-outline" aria-hidden={true} focusable="false" />
      <span className="font-status-value text-status-value text-primary w-full text-right tracking-tight">048,290</span>
      </div>
      </div>
      {/* Level Panel */}
      <div className="border-[1px] border-outline-variant p-container-padding flex flex-col items-start relative bg-surface-container-low">
      <div className="absolute -top-3 left-2 bg-surface-variant px-2 py-1 border-[1px] border-outline-variant">
      <span className="font-label-compact text-label-compact text-primary">LEVEL</span>
      </div>
      <div className="mt-gap-sm flex items-end gap-gap-sm w-full">
      <Circle className="text-outline" aria-hidden={true} focusable="false" />
      <span className="font-status-value text-status-value text-primary w-full text-right tracking-tight">14</span>
      </div>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col gap-gap-sm w-full mt-gap-sm">
      <button className="h-touch-target border-[1px] border-outline-variant bg-transparent text-primary hover:bg-primary hover:text-on-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest flex items-center justify-center gap-gap-md w-full group" type="button" data-action-id="resume-1" onClick={actions?.["resume-1"]}>
      <Play className="group-hover:text-on-primary" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text uppercase tracking-wider">RESUME</span>
      </button>
      <button className="h-touch-target border-[1px] border-outline-variant bg-transparent text-primary hover:bg-primary hover:text-on-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest flex items-center justify-center gap-gap-md w-full group" type="button" data-action-id="restart-2" onClick={actions?.["restart-2"]}>
      <RefreshCw className="group-hover:text-on-primary" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text uppercase tracking-wider">RESTART</span>
      </button>
      <button className="h-touch-target border-[1px] border-outline-variant bg-transparent text-primary hover:bg-primary hover:text-on-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-container-lowest flex items-center justify-center gap-gap-md w-full group" type="button" data-action-id="options-3" onClick={actions?.["options-3"]}>
      <Settings className="group-hover:text-on-primary" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text uppercase tracking-wider">OPTIONS</span>
      </button>
      <button className="h-touch-target border-[1px] border-outline-variant bg-transparent text-primary hover:bg-error hover:text-on-error hover:border-error transition-colors focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-2 focus:ring-offset-surface-container-lowest flex items-center justify-center gap-gap-md w-full group mt-gap-sm" type="button" data-action-id="main-menu-4" onClick={actions?.["main-menu-4"]}>
      <Circle className="group-hover:text-on-error" aria-hidden={true} focusable="false" />
      <span className="font-button-text text-button-text uppercase tracking-wider">MAIN MENU</span>
      </button>
      </div>
      </div>
    </>
  );
}
