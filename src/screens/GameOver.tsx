// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Pause, RefreshCw, Settings } from "lucide-react";


export type GameOverActionId = "initiate-session-1" | "play-again-2" | "submit-score-3" | "main-menu-4";

export interface GameOverProps {
  actions?: Partial<Record<GameOverActionId, () => void>>;
}

export function GameOver({ actions }: GameOverProps) {
  return (
    <>
      {/* TopAppBar (Mobile) */}
      <header className="md:hidden flex justify-between items-center w-full px-board-gutter bg-surface-container-lowest dark:bg-surface-container-lowest h-16 border-b-2 border-outline-variant top-0 z-50 fixed">
      <div className="font-display-header text-display-header text-primary dark:text-primary tracking-widest uppercase">
                  TETRA_OS
              </div>
      <div className="flex gap-gap-md text-primary dark:text-primary">
      <Circle  data-icon="volume_up" className="hover:text-primary hover:bg-surface-container-highest p-1 transition-colors cursor-pointer" aria-hidden={true} focusable="false" />
      <Pause  data-icon="pause" className="hover:text-primary hover:bg-surface-container-highest p-1 transition-colors cursor-pointer" aria-hidden={true} focusable="false" />
      <RefreshCw  data-icon="refresh" className="hover:text-primary hover:bg-surface-container-highest p-1 transition-colors cursor-pointer" aria-hidden={true} focusable="false" />
      </div>
      </header>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col bg-surface-container-lowest dark:bg-surface-container-lowest h-screen w-64 border-r-2 border-outline-variant fixed left-0 top-0 py-board-gutter z-50 shadow-none">
      {/* Header */}
      <div className="px-6 mb-12 flex flex-col gap-unit">
      <h1 className="font-display-header text-display-header text-primary dark:text-primary uppercase tracking-tighter">SUPERVISOR v1.0</h1>
      <p className="font-label-compact text-label-compact text-on-surface-variant uppercase">ROOT_ACCESS_GRANTED</p>
      </div>
      {/* Navigation Tabs */}
      <ul className="flex flex-col gap-unit flex-grow">
      {/* Active: OPERATIONAL (Game Context) */}
      <li className="group flex items-center gap-gap-sm py-3 cursor-pointer text-primary font-bold border-l-2 border-primary pl-4 bg-surface-container-high transition-transform active:scale-[0.99]">
      <Circle  data-icon="terminal" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact uppercase tracking-widest pt-1">OPERATIONAL</span>
      </li>
      <li className="group flex items-center gap-gap-sm py-3 cursor-pointer text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Circle  data-icon="query_stats" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact uppercase tracking-widest pt-1">ANALYTICS</span>
      </li>
      <li className="group flex items-center gap-gap-sm py-3 cursor-pointer text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact uppercase tracking-widest pt-1">PROTOCOLS</span>
      </li>
      <li className="group flex items-center gap-gap-sm py-3 cursor-pointer text-on-surface-variant opacity-60 pl-4 hover:opacity-100 hover:bg-surface-container-highest transition-colors duration-150">
      <Circle  data-icon="power_settings_new" aria-hidden={true} focusable="false" />
      <span className="font-label-compact text-label-compact uppercase tracking-widest pt-1">SYSTEM</span>
      </li>
      </ul>
      <div className="px-6 mt-auto">
      <button className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-surface-container-lowest transition-colors font-button-text text-button-text uppercase h-[44px] flex items-center justify-center tracking-wider" type="button" data-action-id="initiate-session-1" onClick={actions?.["initiate-session-1"]}>
                      INITIATE SESSION
                  </button>
      </div>
      </nav>
      {/* Main Canvas (Game Over) */}
      <main className="flex-grow flex items-center justify-center p-container-padding md:p-board-gutter mt-16 md:mt-0 md:ml-64 relative z-10 bg-background/90 backdrop-blur-sm">
      {/* Game Over Modal / Terminal Window */}
      <div className="w-full max-w-2xl bg-surface-container-lowest border-2 border-outline-variant flex flex-col shadow-[0_0_40px_rgba(0,0,0,0.8)] relative">
      {/* Terminal Header bar */}
      <div className="h-8 border-b-2 border-outline-variant bg-surface-container-low flex items-center px-4 justify-between">
      <div className="flex gap-2">
      <div className="w-3 h-3 bg-outline-variant"></div>
      <div className="w-3 h-3 bg-outline-variant"></div>
      <div className="w-3 h-3 bg-outline-variant"></div>
      </div>
      <div className="font-label-compact text-label-compact text-on-surface-variant opacity-50">SYS.ERR.404.SEQ</div>
      </div>
      <div className="p-board-gutter md:p-gap-lg flex flex-col items-center text-center gap-gap-lg">
      {/* Header */}
      <div className="space-y-unit">
      <div className="font-label-compact text-label-compact text-on-surface-variant uppercase tracking-[0.2em] mb-4">Critical System Failure</div>
      <h2 className="font-display-header text-display-header text-error md:text-[64px] md:leading-[1.0] tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(255,180,171,0.3)]">
                              GAME OVER
                          </h2>
      </div>
      {/* Main Data Payload */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-gap-md mt-4">
      {/* Primary Stat: Score */}
      <div className="col-span-1 md:col-span-2 border-2 border-primary bg-surface-container p-6 flex flex-col items-center gap-unit new-record-pulse relative overflow-hidden">
      {/* High Score Indicator */}
      <div className="absolute top-0 right-0 bg-primary text-surface-container-lowest font-label-compact text-label-compact px-3 py-1 font-bold tracking-widest">
                                  NEW RECORD
                              </div>
      <div className="font-label-compact text-label-compact text-on-surface-variant uppercase tracking-widest">FINAL SCORE</div>
      <div className="font-status-value text-[48px] md:text-[64px] leading-none text-primary mt-2">
                                  84,290
                              </div>
      </div>
      {/* Secondary Stat: Level */}
      <div className="border border-outline-variant bg-surface-container-low p-4 flex flex-col items-start gap-unit">
      <div className="font-label-compact text-label-compact text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
      <Circle  data-icon="layers" className="text-[16px]" aria-hidden={true} focusable="false" />
                                  LEVEL REACHED
                              </div>
      <div className="font-status-value text-status-value text-primary mt-1">
                                  14
                              </div>
      </div>
      {/* Secondary Stat: Lines */}
      <div className="border border-outline-variant bg-surface-container-low p-4 flex flex-col items-start gap-unit">
      <div className="font-label-compact text-label-compact text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
      <Circle  data-icon="clear_all" className="text-[16px]" aria-hidden={true} focusable="false" />
                                  LINES CLEARED
                              </div>
      <div className="font-status-value text-status-value text-primary mt-1">
                                  128
                              </div>
      </div>
      </div>
      {/* Action Controls */}
      <div className="w-full flex flex-col md:flex-row gap-gap-sm mt-8 border-t border-outline-variant pt-8">
      <button className="flex-1 h-[44px] bg-primary text-surface-container-lowest font-button-text text-button-text uppercase tracking-widest hover:bg-surface-tint transition-colors flex items-center justify-center gap-2 group border-2 border-primary outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="play-again-2" onClick={actions?.["play-again-2"]}>
      <Circle  data-icon="replay" className="group-hover:rotate-180 transition-transform duration-500" aria-hidden={true} focusable="false" />
                              PLAY AGAIN
                          </button>
      <button className="flex-1 h-[44px] border-2 border-outline-variant text-on-surface font-button-text text-button-text uppercase tracking-widest hover:border-primary hover:text-primary hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="submit-score-3" onClick={actions?.["submit-score-3"]}>
      <Circle  data-icon="upload" aria-hidden={true} focusable="false" />
                              SUBMIT SCORE
                          </button>
      <button className="flex-1 h-[44px] border-2 border-outline-variant text-on-surface font-button-text text-button-text uppercase tracking-widest hover:border-primary hover:text-primary hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:max-w-[200px]" type="button" data-action-id="main-menu-4" onClick={actions?.["main-menu-4"]}>
      <Circle  data-icon="exit_to_app" aria-hidden={true} focusable="false" />
                              MAIN MENU
                          </button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
