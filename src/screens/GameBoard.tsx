// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, ArrowRight, Circle, Pause, RefreshCw, RotateCw, Settings } from "lucide-react";


export type GameBoardActionId = "initiate-session-1" | "button-2-2" | "button-3-3" | "button-4-4" | "button-5-5" | "button-6-6" | "button-7-7" | "button-8-8";

export interface GameBoardProps {
  actions?: Partial<Record<GameBoardActionId, () => void>>;
}

export function GameBoard({ actions }: GameBoardProps) {
  return (
    <>
      {/* SideNavBar (Permanent Desktop) */}
      <nav className="hidden md:flex flex-col py-board-gutter h-screen w-64 border-r-2 border-outline-variant bg-surface-container-lowest dark:bg-surface-container-lowest fixed left-0 top-0 z-50">
      <div className="px-4 mb-8">
      <h1 className="font-display-header text-display-header text-primary dark:text-primary uppercase tracking-tighter">TETRA_OS</h1>
      </div>
      <div className="px-4 mb-12 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface-container overflow-hidden">
      <img alt="Supervisor Profile" className="w-full h-full object-cover" data-alt="A clinical, high-contrast portrait of a supervisor in a dark, cyberpunk operational environment. Sharp lighting emphasizes focus and precision. The aesthetic matches a technical terminal interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPF4rB8S8RI9xw4zzXaAuo3ETt_gnZXKuuT46kyu_awGtn9mmnV57AtDDyqn5Hl0KtksazKxHm1JnN5j1mpKLJuOqmTB4jnLB4-2DrGMrJyT8IMjNG46v_f6UlISXImSAW2JNtcMKJaLB-rlJJ5MOs_WuenbdAmnuE-UQVdypQwtbvr9YIxdaWl-K7mVdhC6Th1j5IR2lASirlUnCZ1QTeowHRq6AeFyEAJBh7GODABPd3xiVIYoP41NpuPKZQcGiVYTBIvdNYkK8" />
      </div>
      <div>
      <div className="font-button-text text-button-text text-primary">SUPERVISOR v1.0</div>
      <div className="font-label-compact text-label-compact text-on-surface-variant mt-1">ROOT_ACCESS_GRANTED</div>
      </div>
      </div>
      <ul className="flex-1 flex flex-col gap-2">
      <li className="h-12 flex items-center text-primary font-bold border-l-2 border-primary pl-4 bg-surface-container-high">
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact">OPERATIONAL</span>
      </li>
      <li className="h-12 flex items-center text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Circle className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact">ANALYTICS</span>
      </li>
      <li className="h-12 flex items-center text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Settings className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact">PROTOCOLS</span>
      </li>
      <li className="h-12 flex items-center text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Circle className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact">SYSTEM</span>
      </li>
      </ul>
      <div className="px-4 mt-auto">
      <button className="w-full h-12 border border-primary text-primary font-button-text text-button-text uppercase hover:bg-primary hover:text-background transition-colors duration-200" type="button" data-action-id="initiate-session-1" onClick={actions?.["initiate-session-1"]}>
                      INITIATE SESSION
                  </button>
      </div>
      </nav>
      {/* TopAppBar (Mobile) */}
      <header className="md:hidden flex justify-between items-center w-full px-board-gutter docked full-width top-0 h-16 border-b-2 border-outline-variant bg-surface-container-lowest dark:bg-surface-container-lowest z-50">
      <div className="font-display-header text-display-header text-primary dark:text-primary tracking-widest">TETRA_OS</div>
      <div className="flex gap-4">
      <button className="text-on-surface-variant hover:text-primary hover:bg-surface-container-highest w-10 h-10 flex items-center justify-center rounded" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <button className="text-primary border-b-2 border-primary pb-1 w-10 h-10 flex items-center justify-center" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <Pause  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:text-primary hover:bg-surface-container-highest w-10 h-10 flex items-center justify-center rounded" type="button" data-action-id="button-4-4" onClick={actions?.["button-4-4"]}>
      <RefreshCw aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-64 relative flex flex-col md:flex-row items-center justify-center p-container-padding gap-board-gutter overflow-y-auto">
      {/* Left HUD (Mobile Top) */}
      <div className="w-full md:w-48 flex flex-row md:flex-col gap-gap-md justify-between md:justify-start order-2 md:order-1">
      {/* Hold Panel */}
      <div className="bg-surface-container-low border border-outline-variant p-4 w-32 md:w-full h-32 flex flex-col relative group">
      <span className="font-label-compact text-label-compact text-on-surface-variant absolute top-2 left-2">HOLD</span>
      <div className="flex-1 flex items-center justify-center">
      {/* T-Piece representation */}
      <div className="grid grid-cols-3 gap-1">
      <div className="w-4 h-4"></div>
      <div className="w-4 h-4 bg-tertiary border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4"></div>
      <div className="w-4 h-4 bg-tertiary border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4 bg-tertiary border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4 bg-tertiary border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      </div>
      </div>
      </div>
      {/* Stats Panel */}
      <div className="bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-4 hidden md:flex">
      <div>
      <div className="font-label-compact text-label-compact text-on-surface-variant mb-1">SCORE</div>
      <div className="font-status-value text-status-value text-primary tracking-wider">042,890</div>
      </div>
      <div className="h-px bg-outline-variant w-full"></div>
      <div>
      <div className="font-label-compact text-label-compact text-on-surface-variant mb-1">LEVEL</div>
      <div className="font-status-value text-status-value text-secondary tracking-wider">08</div>
      </div>
      <div className="h-px bg-outline-variant w-full"></div>
      <div>
      <div className="font-label-compact text-label-compact text-on-surface-variant mb-1">LINES</div>
      <div className="font-status-value text-status-value text-primary tracking-wider">084</div>
      </div>
      </div>
      </div>
      {/* Central Matrix */}
      <div className="order-1 md:order-2 flex flex-col items-center">
      <div className="bg-[#111827] border-2 border-outline-variant w-[280px] h-[560px] md:w-[320px] md:h-[640px] relative grid-bg overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      {/* Falling Piece (L-Piece) */}
      <div className="absolute top-[20%] left-[40%] grid grid-cols-2 gap-[1px] w-[20%] h-[15%]">
      <div className="w-full h-full bg-[#f97316] border border-[#ffedd5] shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="w-full h-full"></div>
      <div className="w-full h-full bg-[#f97316] border border-[#ffedd5] shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="w-full h-full"></div>
      <div className="w-full h-full bg-[#f97316] border border-[#ffedd5] shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="w-full h-full bg-[#f97316] border border-[#ffedd5] shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      </div>
      {/* Stacked Pieces at bottom */}
      <div className="absolute bottom-0 w-full h-[20%] border-t border-[#334155] bg-opacity-20 bg-primary">
      {/* Abstract representation of placed blocks */}
      <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-[#3b82f6] border border-[#dbeafe] opacity-80"></div>
      <div className="absolute bottom-0 left-[30%] w-[40%] h-[25%] bg-[#10b981] border border-[#d1fae5] opacity-80"></div>
      <div className="absolute bottom-0 right-[10%] w-[20%] h-[75%] bg-[#eab308] border border-[#fef08a] opacity-80"></div>
      </div>
      {/* Grid Overlay for emphasis */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-10 grid-rows-20">
      {/* Empty cells to force grid structure if needed */}
      </div>
      </div>
      {/* Mobile Controls (Visible only on small screens) */}
      <div className="md:hidden mt-6 flex justify-between w-full max-w-[280px]">
      <div className="flex gap-2">
      <button className="w-14 h-14 border border-outline-variant bg-surface-container flex items-center justify-center rounded active:bg-primary active:text-background text-primary" type="button" data-action-id="button-5-5" onClick={actions?.["button-5-5"]}>
      <ArrowLeft aria-hidden={true} focusable="false" />
      </button>
      <button className="w-14 h-14 border border-outline-variant bg-surface-container flex items-center justify-center rounded active:bg-primary active:text-background text-primary" type="button" data-action-id="button-6-6" onClick={actions?.["button-6-6"]}>
      <ArrowRight aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="flex gap-2">
      <button className="w-14 h-14 border border-outline-variant bg-surface-container flex items-center justify-center rounded active:bg-primary active:text-background text-primary" type="button" data-action-id="button-7-7" onClick={actions?.["button-7-7"]}>
      <RotateCw aria-hidden={true} focusable="false" />
      </button>
      <button className="w-14 h-14 border border-outline-variant bg-surface-container flex items-center justify-center rounded active:bg-primary active:text-background text-primary" type="button" data-action-id="button-8-8" onClick={actions?.["button-8-8"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </div>
      {/* Right HUD (Mobile Bottom) */}
      <div className="w-full md:w-48 flex flex-row md:flex-col gap-gap-md justify-between md:justify-start order-3 md:order-3">
      {/* Next Panel */}
      <div className="bg-surface-container-low border border-outline-variant p-4 w-32 md:w-full h-48 flex flex-col relative">
      <span className="font-label-compact text-label-compact text-on-surface-variant absolute top-2 left-2">NEXT</span>
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
      {/* Next Piece 1 (I-Piece) */}
      <div className="grid grid-cols-4 gap-1">
      <div className="w-4 h-4 bg-[#06b6d4] border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4 bg-[#06b6d4] border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4 bg-[#06b6d4] border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      <div className="w-4 h-4 bg-[#06b6d4] border border-background shadow-[inset_0_0_8px_rgba(255,255,255,0.5)]"></div>
      </div>
      {/* Next Piece 2 (O-Piece) opacity reduced */}
      <div className="grid grid-cols-2 gap-1 opacity-50">
      <div className="w-3 h-3 bg-[#eab308] border border-background"></div>
      <div className="w-3 h-3 bg-[#eab308] border border-background"></div>
      <div className="w-3 h-3 bg-[#eab308] border border-background"></div>
      <div className="w-3 h-3 bg-[#eab308] border border-background"></div>
      </div>
      </div>
      </div>
      {/* Mobile Stats Panel (Visible only on small screens) */}
      <div className="md:hidden flex-1 flex items-center justify-around bg-surface-container-low border border-outline-variant p-2">
      <div className="text-center">
      <div className="font-label-compact text-label-compact text-on-surface-variant text-[10px]">SCORE</div>
      <div className="font-status-value text-status-value text-primary text-lg">042K</div>
      </div>
      <div className="text-center">
      <div className="font-label-compact text-label-compact text-on-surface-variant text-[10px]">LVL</div>
      <div className="font-status-value text-status-value text-secondary text-lg">08</div>
      </div>
      </div>
      {/* Desktop Controls Info */}
      <div className="hidden md:flex flex-col gap-2 mt-auto">
      <div className="bg-surface-container border border-outline-variant p-3 flex items-center justify-between">
      <span className="font-label-compact text-label-compact text-on-surface-variant">PAUSE</span>
      <kbd className="font-label-compact text-label-compact text-primary bg-background px-2 py-1 border border-outline-variant rounded">ESC</kbd>
      </div>
      <div className="bg-surface-container border border-outline-variant p-3 flex items-center justify-between">
      <span className="font-label-compact text-label-compact text-on-surface-variant">HARD DROP</span>
      <kbd className="font-label-compact text-label-compact text-primary bg-background px-2 py-1 border border-outline-variant rounded">SPACE</kbd>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
