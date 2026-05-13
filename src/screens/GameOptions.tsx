// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Options
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, Circle, Plus } from "lucide-react";


export type GameOptionsActionId = "button-1-1" | "button-2-2" | "button-3-3" | "arrow-left-4" | "arrow-right-5" | "arrow-down-6" | "space-7" | "arrow-up-8" | "c-9" | "reset-to-defaults-10" | "apply-changes-11";

export interface GameOptionsProps {
  actions?: Partial<Record<GameOptionsActionId, () => void>>;
}

export function GameOptions({ actions }: GameOptionsProps) {
  return (
    <>
      {/* Header / Back Navigation */}
      <header className="w-full flex justify-between items-center px-board-gutter h-16 border-b-2 border-outline-variant bg-[#111827]">
      <div className="flex items-center gap-4">
      {/* Back Button - Task-focused screen, implies departure from main flow */}
      <button className="h-touch-target w-touch-target flex items-center justify-center border border-outline-variant hover:bg-surface-container-highest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <ArrowLeft  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      <h1 className="font-display-header text-display-header text-primary tracking-widest uppercase">SYS_CONFIG</h1>
      </div>
      <div className="font-label-compact text-label-compact text-on-surface-variant bg-[#334155] px-2 py-1">
                  v1.0.4
              </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-grow p-board-gutter overflow-y-auto">
      <div className="max-w-3xl mx-auto space-y-8">
      {/* Audio Section */}
      <section className="surface-layer p-6 relative">
      <div className="absolute top-0 right-0 bg-[#334155] text-primary font-label-compact text-label-compact px-2 py-1 border-b border-l border-[#334155]">AUDIO_PROTOCOLS</div>
      <h2 className="font-display-header text-[24px] text-primary mb-6 flex items-center gap-2">
      <Circle aria-hidden={true} focusable="false" /> AUDIO
                      </h2>
      <div className="space-y-6">
      <div className="focus-ring p-2 -mx-2 rounded">
      <div className="flex justify-between items-center mb-2">
      <label className="font-label-compact text-label-compact text-on-surface uppercase">Master Volume</label>
      <span className="font-status-value text-status-value text-primary">85%</span>
      </div>
      <input className="w-full" max="100" min="0" type="range" value="85" />
      </div>
      <div className="focus-ring p-2 -mx-2 rounded">
      <div className="flex justify-between items-center mb-2">
      <label className="font-label-compact text-label-compact text-on-surface uppercase">SFX Volume</label>
      <span className="font-status-value text-status-value text-primary">100%</span>
      </div>
      <input className="w-full" max="100" min="0" type="range" value="100" />
      </div>
      <div className="focus-ring p-2 -mx-2 rounded">
      <div className="flex justify-between items-center mb-2">
      <label className="font-label-compact text-label-compact text-on-surface uppercase">Music Volume</label>
      <span className="font-status-value text-status-value text-primary">60%</span>
      </div>
      <input className="w-full" max="100" min="0" type="range" value="60" />
      </div>
      </div>
      </section>
      {/* Gameplay Section */}
      <section className="surface-layer p-6 relative">
      <div className="absolute top-0 right-0 bg-[#334155] text-primary font-label-compact text-label-compact px-2 py-1 border-b border-l border-[#334155]">GAME_LOGIC</div>
      <h2 className="font-display-header text-[24px] text-primary mb-6 flex items-center gap-2">
      <Circle aria-hidden={true} focusable="false" /> GAMEPLAY
                      </h2>
      <div className="space-y-6">
      <div className="flex justify-between items-center focus-ring p-2 -mx-2 rounded">
      <div>
      <label className="font-label-compact text-label-compact text-on-surface block uppercase mb-1">Starting Level</label>
      <span className="text-sm text-on-surface-variant">Initial descent velocity</span>
      </div>
      <div className="flex items-center gap-4">
      <button className="h-8 w-8 border border-outline-variant flex items-center justify-center hover:bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}><Circle className="text-sm" aria-hidden={true} focusable="false" /></button>
      <span className="font-status-value text-status-value w-8 text-center text-primary">01</span>
      <button className="h-8 w-8 border border-outline-variant flex items-center justify-center hover:bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}><Plus className="text-sm" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="flex justify-between items-center focus-ring p-2 -mx-2 rounded">
      <div>
      <label className="font-label-compact text-label-compact text-on-surface block uppercase mb-1">Ghost Piece</label>
      <span className="text-sm text-on-surface-variant">Display landing trajectory prediction</span>
      </div>
      <div className="relative inline-block w-11 mr-2 align-middle select-none transition duration-200 ease-in">
      <input checked={true} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer z-10 opacity-0" id="ghost_toggle" name="toggle" type="checkbox" />
      <label className="toggle-label block overflow-hidden h-6 rounded-full bg-[#334155] cursor-pointer" htmlFor="ghost_toggle"></label>
      </div>
      </div>
      </div>
      </section>
      {/* Controls Section */}
      <section className="surface-layer p-6 relative">
      <div className="absolute top-0 right-0 bg-[#334155] text-primary font-label-compact text-label-compact px-2 py-1 border-b border-l border-[#334155]">INPUT_MAP</div>
      <h2 className="font-display-header text-[24px] text-primary mb-6 flex items-center gap-2">
      <Circle aria-hidden={true} focusable="false" /> CONTROLS
                      </h2>
      <div className="space-y-6">
      <div className="focus-ring p-2 -mx-2 rounded">
      <div className="flex justify-between items-center mb-2">
      <label className="font-label-compact text-label-compact text-on-surface uppercase">Input Sensitivity (DAS)</label>
      <span className="font-status-value text-[16px] text-primary">133ms</span>
      </div>
      <input className="w-full" max="300" min="50" type="range" value="133" />
      </div>
      <div className="border border-[#334155] p-4">
      <h3 className="font-label-compact text-label-compact text-on-surface-variant mb-4 uppercase">Key Bindings</h3>
      <div className="grid grid-cols-2 gap-4">
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Move Left</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="arrow-left-4" onClick={actions?.["arrow-left-4"]}>ARROW LEFT</button>
      </div>
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Move Right</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="arrow-right-5" onClick={actions?.["arrow-right-5"]}>ARROW RIGHT</button>
      </div>
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Soft Drop</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="arrow-down-6" onClick={actions?.["arrow-down-6"]}>ARROW DOWN</button>
      </div>
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Hard Drop</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="space-7" onClick={actions?.["space-7"]}>SPACE</button>
      </div>
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Rotate CW</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="arrow-up-8" onClick={actions?.["arrow-up-8"]}>ARROW UP</button>
      </div>
      <div className="flex justify-between items-center p-2 border-b border-[#334155]">
      <span className="font-body-standard text-on-surface">Hold Piece</span>
      <button className="px-4 py-1 border border-outline-variant font-label-compact text-label-compact hover:bg-primary hover:text-surface-container-lowest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#111827]" type="button" data-action-id="c-9" onClick={actions?.["c-9"]}>C</button>
      </div>
      </div>
      </div>
      </div>
      </section>
      {/* Action Buttons */}
      <div className="flex justify-end gap-4 pt-4">
      <button className="h-touch-target px-8 border border-outline-variant font-button-text text-button-text text-on-surface hover:bg-surface-container-highest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#0F172A]" type="button" data-action-id="reset-to-defaults-10" onClick={actions?.["reset-to-defaults-10"]}>
                          RESET TO DEFAULTS
                      </button>
      <button className="h-touch-target px-8 border border-primary bg-primary text-[#0F172A] font-button-text text-button-text hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#0F172A]" type="button" data-action-id="apply-changes-11" onClick={actions?.["apply-changes-11"]}>
                          APPLY CHANGES
                      </button>
      </div>
      </div>
      </main>
    </>
  );
}
