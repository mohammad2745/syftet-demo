"use client";

import { Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useAssistant } from "./assistant-context";
import { ChatPanel } from "./chat-panel";

export function AiAssistant() {
  const isHome = usePathname() === "/";
  const { heroInView, dockMinimized, setDockMinimized } = useAssistant();
  const [launcherOpen, setLauncherOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const docked = isHome && !heroInView;
  const cardVisible = isHome ? docked && !dockMinimized : launcherOpen;
  const launcherVisible = isHome ? docked && dockMinimized : !launcherOpen;

  const open = () => {
    if (isHome) setDockMinimized(false);
    else setLauncherOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const close = () => {
    if (isHome) setDockMinimized(true);
    else setLauncherOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  useEffect(() => {
    if (!cardVisible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isHome) setDockMinimized(true);
      else setLauncherOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cardVisible, isHome, setDockMinimized]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 md:bottom-5 md:right-5">
      <div
        inert={!cardVisible}
        aria-hidden={!cardVisible}
        className={cn(
          "absolute bottom-0 right-0 h-[300px] w-[calc(100vw-2rem)] max-w-[360px] origin-bottom-right transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:w-[372px] md:max-w-none",
          isHome
            ? "md:h-[min(440px,calc(100dvh-7rem))]"
            : "h-[min(65dvh,440px)]",
          cardVisible
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-90 opacity-0",
        )}
      >
        <ChatPanel
          variant="docked"
          onClose={close}
          closeMode={isHome ? "minimize" : "close"}
          inputRef={inputRef}
          className="shadow-2xl shadow-foreground/15"
        />
      </div>

      <div
        inert={!launcherVisible}
        className={cn(
          "group relative transition-[opacity,transform] duration-300 motion-reduce:transition-none",
          launcherVisible
            ? "pointer-events-auto scale-100 opacity-100"
            : "scale-75 opacity-0",
        )}
      >
        <button
          ref={launcherRef}
          type="button"
          onClick={open}
          aria-label="Ask Syftet AI"
          aria-describedby="ai-launcher-tooltip"
          className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:size-14"
        >
          <Sparkles
            className="size-5 transition-transform duration-300 group-hover:rotate-12 md:size-6"
            aria-hidden="true"
          />
        </button>
        <span
          role="tooltip"
          id="ai-launcher-tooltip"
          className="pointer-events-none absolute top-1/2 right-full ml-3 -translate-x-1 -translate-y-1/2 rounded-lg bg-foreground px-3 py-1.5 text-sm font-medium whitespace-nowrap text-background opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-has-focus-visible:translate-x-0 group-has-focus-visible:opacity-100"
        >
          Ask Syftet AI
        </span>
      </div>
    </div>
  );
}
