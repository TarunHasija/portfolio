"use client";

import { SiteSticker } from "@/components/shared/site-sticker";
import { BlinkingAvatar } from "@/components/shared/blinking-avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { heroConfig } from "@/config/hero";
import { personalClientConfig } from "@/config/site-client";
import { trackEvent } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { useHaptic } from "react-haptic";
import styles from "./hero.module.css";

const locationTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: personalClientConfig.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function Hero() {
  const { vibrate } = useHaptic();
  const lastWaveTrackRef = useRef(0);
  const [isLocationTooltipOpen, setIsLocationTooltipOpen] = useState(false);
  const [locationTime, setLocationTime] = useState<string | null>(null);
  const [beforeHighlight, afterHighlight] = heroConfig.description.split(heroConfig.descriptionHighlight);

  const handleWave = (interactionType: "hover" | "touch") => {
    vibrate();
    const now = Date.now();
    if (now - lastWaveTrackRef.current > 5000) {
      trackEvent("hero_wave_hovered", { interaction_type: interactionType });
      lastWaveTrackRef.current = now;
    }
  };

  useEffect(() => {
    if (!isLocationTooltipOpen) return;
    const updateLocationTime = () => setLocationTime(locationTimeFormatter.format(new Date()));
    updateLocationTime();
    const intervalId = window.setInterval(updateLocationTime, 1000);
    return () => window.clearInterval(intervalId);
  }, [isLocationTooltipOpen]);

  return (
    <section className="relative z-20 px-6 pt-0" aria-label="Introduction">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex min-w-0 items-center gap-1 font-mono text-xl font-semibold tracking-wide sm:text-2xl">
          <span className="font-serif">{heroConfig.greeting}</span>
          <BlinkingAvatar {...heroConfig.avatar} className={`${styles.wave} no-js-visible`} onInteract={handleWave} />
        </div>
        <span aria-hidden="true" className={`${styles.dot} no-js-visible hidden size-2 rounded-full bg-muted sm:block`} />
        <Tooltip onOpenChange={setIsLocationTooltipOpen}>
          <TooltipTrigger className={`${styles.location} no-js-visible group micro-transition inline-flex min-h-6 items-center gap-1.5 rounded-sm text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:text-sm`}>
            <SiteSticker name="earth" size={18} loading="eager" aria-hidden="true"
              className="shrink-0 transition-transform duration-300 motion-safe:group-hover:rotate-12 motion-reduce:transition-none" />
            {personalClientConfig.location.label}
          </TooltipTrigger>
          <TooltipContent>
            <span className="font-mono text-xs tracking-wider">{locationTime ?? "--:--:--"}</span>
          </TooltipContent>
        </Tooltip>
      </div>
      <h1 className={`${styles.headline} no-js-visible mt-4 text-lg font-semibold leading-snug tracking-tight`}>
        <SiteSticker name="crt-monitor" size="1.2em" loading="eager" className={`${styles.headlineSticker} mr-1`} />
        {heroConfig.headline}
      </h1>
      <p className={`${styles.description} no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs`}>
        {afterHighlight === undefined ? heroConfig.description : (
          <>{beforeHighlight}<span className="underline decoration-border/50 underline-offset-4">{heroConfig.descriptionHighlight}</span>{afterHighlight}</>
        )}
      </p>
    </section>
  );
}
