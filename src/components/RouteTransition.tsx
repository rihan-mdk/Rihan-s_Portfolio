"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

type TransitionMode = "clip" | "sweep";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const clipBackdropRef = useRef<HTMLDivElement | null>(null);
  const sweepOverlayRef = useRef<HTMLDivElement | null>(null);

  const isTransitioningRef = useRef(false);
  const nextModeRef = useRef<TransitionMode>("clip");
  const pendingEnterRef = useRef<TransitionMode | null>(null);
  const lastPathRef = useRef(pathname);

  // Intercept internal link clicks to run exit animation before route change
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const hrefAttr = anchor.getAttribute("href");
      if (
        !hrefAttr ||
        hrefAttr.startsWith("#") ||
        hrefAttr.startsWith("mailto:") ||
        hrefAttr.startsWith("tel:") ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      // Ignore same-route / hash-only navigation
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      if (isTransitioningRef.current) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      isTransitioningRef.current = true;

      const mode = nextModeRef.current;
      nextModeRef.current = mode === "clip" ? "sweep" : "clip";
      pendingEnterRef.current = mode;

      const stage = stageRef.current;
      const clipBackdrop = clipBackdropRef.current;
      const sweepOverlay = sweepOverlayRef.current;
      const destination = `${url.pathname}${url.search}${url.hash}`;

      if (!stage) {
        router.push(destination);
        return;
      }

      gsap.killTweensOf([stage, clipBackdrop, sweepOverlay]);

      if (mode === "clip") {
        // Animation 1 Exit: old page moves up & subtly dims
        if (clipBackdrop) {
          gsap.set(clipBackdrop, { display: "block", opacity: 0 });
          gsap.to(clipBackdrop, {
            opacity: 1,
            duration: 0.36,
            ease: "power2.out",
          });
        }

        gsap.to(stage, {
          y: "-10vh",
          scale: 0.97,
          opacity: 0.35,
          duration: 0.36,
          ease: "power3.in",
          onComplete: () => {
            router.push(destination);
          },
        });
      } else {
        // Animation 2 Exit: old page fades out while soft dark gradient sweeps in
        if (sweepOverlay) {
          gsap.set(sweepOverlay, {
            display: "block",
            yPercent: 100,
            opacity: 0.85,
          });
          gsap.to(sweepOverlay, {
            yPercent: 0,
            opacity: 1,
            duration: 0.42,
            ease: "power3.inOut",
          });
        }

        gsap.to(stage, {
          opacity: 0,
          y: -16,
          duration: 0.34,
          ease: "power2.in",
          onComplete: () => {
            router.push(destination);
          },
        });
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  // Run enter animation whenever pathname changes
  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      isTransitioningRef.current = false;
      pendingEnterRef.current = null;
      return;
    }

    window.scrollTo(0, 0);

    const mode = pendingEnterRef.current ?? nextModeRef.current;
    if (!pendingEnterRef.current) {
      nextModeRef.current = mode === "clip" ? "sweep" : "clip";
    }
    pendingEnterRef.current = null;

    const stage = stageRef.current;
    const clipBackdrop = clipBackdropRef.current;
    const sweepOverlay = sweepOverlayRef.current;

    if (!stage) {
      isTransitioningRef.current = false;
      return;
    }

    gsap.killTweensOf([stage, clipBackdrop, sweepOverlay]);

    if (mode === "clip") {
      const isDark = document.documentElement.classList.contains("dark");
      const stageBg = isDark ? "#2d2521" : "#F1F0E5";

      // Animation 1 Enter: new page opens out of a small box until covering the whole screen
      gsap.fromTo(
        stage,
        {
          y: 0,
          scale: 0.94,
          opacity: 1,
          backgroundColor: stageBg,
          clipPath: "inset(40% 40% 40% 40% round 20px)",
        },
        {
          scale: 1,
          opacity: 1,
          backgroundColor: stageBg,
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          duration: 0.68,
          ease: "power4.inOut",
          onComplete: () => {
            gsap.set(stage, {
              clearProps: "transform,clipPath,opacity,backgroundColor",
            });
            if (clipBackdrop) {
              gsap.set(clipBackdrop, { display: "none", opacity: 0 });
            }
            isTransitioningRef.current = false;
          },
        }
      );

      if (clipBackdrop) {
        gsap.to(clipBackdrop, {
          opacity: 0,
          duration: 0.5,
          delay: 0.2,
          ease: "power2.out",
        });
      }
    } else {
      // Animation 2 Enter: soft dark gradient sweeps away & new page fades in
      if (sweepOverlay) {
        gsap.fromTo(
          sweepOverlay,
          { display: "block", yPercent: 0, opacity: 1 },
          {
            yPercent: -105,
            opacity: 0,
            duration: 0.6,
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(sweepOverlay, { display: "none", clearProps: "transform" });
            },
          }
        );
      }

      gsap.fromTo(
        stage,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          delay: 0.12,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(stage, { clearProps: "transform,clipPath,opacity" });
            isTransitioningRef.current = false;
          },
        }
      );
    }
  }, [pathname]);

  return (
    <>
      {/* Backdrop behind incoming clip-reveal box */}
      <div
        ref={clipBackdropRef}
        aria-hidden="true"
        className="fixed inset-0 z-[5] hidden pointer-events-none bg-[#1e1815]/55 backdrop-blur-[2px]"
      />

      {/* Soft dark gradient sweep overlay (Animation 2) */}
      <div
        ref={sweepOverlayRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9010] hidden pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,19,17,0.72) 0%, rgba(45,37,33,0.96) 30%, rgba(30,24,21,0.98) 70%, rgba(24,19,17,0.68) 100%)",
        }}
      />

      {/* Active Page Stage */}
      <div ref={stageRef} className="w-full flex-1 flex flex-col">
        {children}
      </div>
    </>
  );
}
