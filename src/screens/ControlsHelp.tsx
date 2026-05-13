// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Info, MousePointerClick, RotateCw, X } from "lucide-react";


export type ControlsHelpActionId = "button-1-1" | "acknowledge-esc-2";

export interface ControlsHelpProps {
  actions?: Partial<Record<ControlsHelpActionId, () => void>>;
}

export function ControlsHelp({ actions }: ControlsHelpProps) {
  return (
    <>
      {/* Ambient background element */}
      <div className="absolute inset-0 opacity-10 bg-grid-pattern pointer-events-none"></div>
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-surface border-2 border-outline-variant shadow-[0_0_40px_rgba(0,0,0,0.8)] flex flex-col z-10">
      {/* Header */}
      <header className="px-container-padding py-gap-md border-b-2 border-outline-variant bg-surface-container-low flex items-start justify-between">
      <div>
      <h1 className="font-display-header text-display-header text-primary tracking-widest uppercase m-0">CONTROL_MATRIX</h1>
      <p className="font-label-compact text-label-compact text-on-surface-variant mt-2 uppercase">System Telemetry // Input Configuration</p>
      </div>
      <button className="w-touch-target h-touch-target flex items-center justify-center border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary hover:bg-surface-container-highest transition-colors group" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <X className="group-hover:scale-110 transition-transform" aria-hidden={true} focusable="false" />
      </button>
      </header>
      {/* Content Body */}
      <div className="p-gap-lg grid grid-cols-1 lg:grid-cols-2 gap-gap-lg bg-surface">
      {/* Keyboard Controls */}
      <div className="flex flex-col gap-gap-md">
      <div className="flex items-center gap-gap-sm pb-gap-sm border-b border-surface-variant">
      <Circle className="text-secondary" aria-hidden={true} focusable="false" />
      <h2 className="font-label-compact text-label-compact text-secondary uppercase tracking-widest">Physical Interface</h2>
      </div>
      <div className="flex flex-col gap-unit">
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface">Translate Lateral</span>
      <div className="flex gap-gap-xs">
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-outline text-primary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#444749]">←</kbd>
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-outline text-primary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#444749]">→</kbd>
      </div>
      </div>
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface">Rotate Clockwise</span>
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-outline text-primary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#444749]">↑</kbd>
      </div>
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface">Rotate Counter-Clockwise</span>
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-outline text-primary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#444749]">Z</kbd>
      </div>
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface text-error">Hard Drop (Commit)</span>
      <kbd className="flex items-center justify-center h-8 min-w-[80px] px-4 bg-surface-container-high border border-error text-error font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#93000a]">SPACE</kbd>
      </div>
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface">Soft Drop (Accelerate)</span>
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-outline text-primary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#444749]">↓</kbd>
      </div>
      {/* Control Row */}
      <div className="flex items-center justify-between p-gap-sm hover:bg-surface-container transition-colors border border-transparent hover:border-surface-variant">
      <span className="font-body-standard text-body-standard text-on-surface text-secondary">Hold / Swap Matrix</span>
      <kbd className="flex items-center justify-center h-8 min-w-[32px] px-2 bg-surface-container-high border border-secondary text-secondary font-label-compact text-label-compact rounded-sm shadow-[0_2px_0_0_#b9c7e0]">C</kbd>
      </div>
      </div>
      </div>
      {/* Touch Controls */}
      <div className="flex flex-col gap-gap-md border-t lg:border-t-0 lg:border-l border-outline-variant pt-gap-md lg:pt-0 lg:pl-gap-md">
      <div className="flex items-center gap-gap-sm pb-gap-sm border-b border-surface-variant">
      <MousePointerClick className="text-secondary" aria-hidden={true} focusable="false" />
      <h2 className="font-label-compact text-label-compact text-secondary uppercase tracking-widest">Haptic Telemetry</h2>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-gap-md bg-surface-container-low border border-outline-variant relative overflow-hidden">
      {/* Decorative scanner line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-secondary/30 shadow-[0_0_10px_#b9c7e0]"></div>
      {/* Mobile Wireframe Representation */}
      <div className="w-full max-w-[280px] aspect-[9/16] border-2 border-outline rounded-xl p-2 grid grid-cols-2 grid-rows-4 gap-2 bg-surface-container-lowest relative shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
      {/* Top HUD Area (Decorative) */}
      <div className="col-span-2 row-span-1 flex items-start justify-between px-2 pt-1 opacity-50">
      <span className="font-label-compact text-[8px] text-on-surface-variant">SCORE: 0000</span>
      <span className="font-label-compact text-[8px] text-on-surface-variant">LVL: 01</span>
      </div>
      {/* Tap Rotate Area */}
      <div className="col-span-2 row-span-1 border border-dashed border-outline-variant bg-surface-container flex flex-col items-center justify-center gap-1 hover:bg-surface-container-high hover:border-primary transition-colors cursor-default">
      <RotateCw className="text-primary text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-[10px] text-primary tracking-widest uppercase">Tap: Rotate</span>
      </div>
      {/* Left / Right Tap Areas */}
      <div className="col-span-1 row-span-1 border border-dashed border-outline-variant bg-surface-container flex flex-col items-center justify-center gap-1 hover:bg-surface-container-high hover:border-primary transition-colors cursor-default">
      <Circle className="text-on-surface text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-[10px] text-on-surface tracking-widest uppercase">Tap L</span>
      </div>
      <div className="col-span-1 row-span-1 border border-dashed border-outline-variant bg-surface-container flex flex-col items-center justify-center gap-1 hover:bg-surface-container-high hover:border-primary transition-colors cursor-default">
      <Circle className="text-on-surface text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-[10px] text-on-surface tracking-widest uppercase">Tap R</span>
      </div>
      {/* Swipe Down Area */}
      <div className="col-span-2 row-span-1 border border-dashed border-error/50 bg-error-container/10 flex flex-col items-center justify-center gap-1 hover:bg-error-container/30 hover:border-error transition-colors cursor-default">
      <Circle className="text-error text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-[10px] text-error tracking-widest uppercase">Swipe Down: Drop</span>
      </div>
      {/* Overlaying Hold Button */}
      <div className="absolute top-4 left-4 w-10 h-10 border border-secondary bg-surface-container-highest flex items-center justify-center rounded shadow-[0_0_10px_rgba(0,0,0,0.5)]">
      <span className="font-label-compact text-[8px] text-secondary absolute -top-3 left-0">HOLD</span>
      <Circle className="text-secondary text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Footer Actions */}
      <footer className="px-container-padding py-gap-md border-t-2 border-outline-variant bg-surface-container-lowest flex items-center justify-between">
      <div className="flex items-center gap-2 text-on-surface-variant opacity-60">
      <Info className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-[10px] uppercase">Telemetry sync complete. Ready for operation.</span>
      </div>
      <button className="px-8 py-3 border border-primary text-primary font-button-text text-button-text uppercase tracking-widest hover:bg-primary hover:text-surface-container-lowest transition-colors flex items-center gap-2 group" type="button" data-action-id="acknowledge-esc-2" onClick={actions?.["acknowledge-esc-2"]}>
                      ACKNOWLEDGE
                      <kbd className="font-label-compact text-[10px] px-1 border border-primary/50 group-hover:border-surface-container-lowest/50 rounded-sm ml-2">ESC</kbd>
      </button>
      </footer>
      </div>
    </>
  );
}
