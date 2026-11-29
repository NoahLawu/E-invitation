"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref,
} from "react";

const SWIPE_PX = 48;
const MOVE_MS = 420;

function wishListClaimsSwipe(list: HTMLElement, dy: number) {
  if (list.scrollHeight <= list.clientHeight + 1) {
    return false;
  }
  if (dy < 0) {
    return list.scrollTop + list.clientHeight < list.scrollHeight - 2;
  }
  if (dy > 0) {
    return list.scrollTop > 1;
  }
  return false;
}

type SectionPagerProps = {
  enabled: boolean;
  background?: ReactNode;
  className?: string;
  onIndexChange?: (index: number) => void;
  children: ReactNode;
  ref?: Ref<SectionPagerHandle>;
};

export type SectionPagerHandle = {
  goTo: (index: number) => void;
};

export function SectionPager({
  enabled,
  background,
  className,
  onIndexChange,
  children,
  ref,
}: SectionPagerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const dragRef = useRef(0);
  const draggingRef = useRef(false);
  const axisRef = useRef<"x" | "y" | null>(null);
  const startRef = useRef<{ x: number; y: number; pointerId: number } | null>(
    null,
  );
  const wheelLockRef = useRef(0);
  const fieldSwipeRef = useRef(false);
  const listSwipeRef = useRef<HTMLElement | null>(null);
  const allowAreaRef = useRef(false);
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  function writeY(track: HTMLElement, y: number, animate: boolean) {
    track.style.transition = animate ? `transform ${MOVE_MS}ms ease-out` : "none";
    track.style.transform = `translate3d(0, ${y}px, 0)`;
  }

  function paint(animate: boolean) {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) {
      return;
    }
    const y = -indexRef.current * root.clientHeight + dragRef.current;
    writeY(track, y, animate);
  }

  function settle(direction: -1 | 1 | 0) {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) {
      return;
    }
    const previous = indexRef.current;
    let step = direction;
    if (step !== 0) {
      const now = performance.now();
      if (now < wheelLockRef.current) {
        step = 0;
      } else {
        wheelLockRef.current = now + MOVE_MS + 30;
        const max = Math.max(0, track.children.length - 1);
        indexRef.current = Math.min(
          max,
          Math.max(0, indexRef.current + step),
        );
      }
    }
    dragRef.current = 0;
    if (indexRef.current !== previous) {
      onIndexChangeRef.current?.(indexRef.current);
    }
    const y = -indexRef.current * root.clientHeight;
    requestAnimationFrame(() => {
      writeY(track, y, true);
    });
  }

  function goTo(index: number) {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) {
      return;
    }
    const max = Math.max(0, track.children.length - 1);
    const next = Math.min(max, Math.max(0, index));
    const previous = indexRef.current;
    indexRef.current = next;
    dragRef.current = 0;
    draggingRef.current = false;
    if (next !== previous) {
      onIndexChangeRef.current?.(next);
    }
    requestAnimationFrame(() => {
      writeY(track, -next * root.clientHeight, true);
    });
  }

  useImperativeHandle(ref, () => ({ goTo }));

  useEffect(() => {
    paint(false);
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const observer = new ResizeObserver(() => {
      if (!draggingRef.current) {
        paint(false);
      }
    });
    observer.observe(root);

    function releaseGesture() {
      const wasDragging = draggingRef.current || dragRef.current !== 0;
      draggingRef.current = false;
      startRef.current = null;
      axisRef.current = null;
      fieldSwipeRef.current = false;
      listSwipeRef.current = null;
      allowAreaRef.current = false;
      dragRef.current = 0;
      const root = rootRef.current;
      if (wasDragging && root && root.clientHeight > 0) {
        paint(false);
      }
    }

    function onPageShow() {
      releaseGesture();
    }

    document.addEventListener("visibilitychange", releaseGesture);
    window.addEventListener("pagehide", releaseGesture);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", releaseGesture);
      window.removeEventListener("pagehide", releaseGesture);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [enabled]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    function onWheel(event: WheelEvent) {
      if (!enabled || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
        return;
      }
      if (Math.abs(event.deltaY) < 12) {
        return;
      }
      const source = (
        event as WheelEvent & {
          sourceCapabilities?: { firesTouchEvents?: boolean };
        }
      ).sourceCapabilities;
      if (source?.firesTouchEvents) {
        event.preventDefault();
        return;
      }
      const target = event.target;
      if (target instanceof Element) {
        const scroller = target.closest("[data-pager-scroll]");
        if (
          scroller instanceof HTMLElement &&
          scroller.scrollHeight > scroller.clientHeight + 1 &&
          ((event.deltaY > 0 &&
            scroller.scrollTop + scroller.clientHeight <
              scroller.scrollHeight - 1) ||
            (event.deltaY < 0 && scroller.scrollTop > 0))
        ) {
          return;
        }
      }
      event.preventDefault();
      settle(event.deltaY > 0 ? 1 : -1);
    }
    function onTouchMove(event: TouchEvent) {
      const target = event.target;
      if (target instanceof Element && target.closest("input, select")) {
        return;
      }
      if (target instanceof Element && target.closest("[data-pager-allow]")) {
        const start = startRef.current;
        const touch = event.touches[0];
        if (start && touch && event.cancelable) {
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dy) > Math.abs(dx)) {
            event.preventDefault();
          }
        }
        return;
      }
      const list =
        target instanceof Element
          ? target.closest("[data-pager-scroll]")
          : null;
      const start = startRef.current;
      const touch = event.touches[0];
      if (list instanceof HTMLElement && start && touch) {
        const dy = touch.clientY - start.y;
        if (wishListClaimsSwipe(list, dy)) {
          return;
        }
      }
      if (event.cancelable) {
        event.preventDefault();
      }
    }
    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchmove", onTouchMove);
    };
  }, [enabled]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!enabled || event.button !== 0) {
      return;
    }
    const track = trackRef.current;
    if (track) {
      track.style.transition = "none";
    }
    dragRef.current = 0;
    const target = event.target;
    fieldSwipeRef.current =
      target instanceof Element && Boolean(target.closest("textarea"));
    const list =
      target instanceof Element ? target.closest("[data-pager-scroll]") : null;
    listSwipeRef.current = list instanceof HTMLElement ? list : null;
    allowAreaRef.current =
      target instanceof Element && Boolean(target.closest("[data-pager-allow]"));
    startRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    axisRef.current = null;
    draggingRef.current = true;
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!axisRef.current && Math.hypot(dx, dy) > 8) {
      axisRef.current = Math.abs(dy) > Math.abs(dx) ? "y" : "x";
      const list = listSwipeRef.current;
      if (
        axisRef.current === "y" &&
        list &&
        wishListClaimsSwipe(list, dy)
      ) {
        fieldSwipeRef.current = true;
      }
      if (
        axisRef.current === "y" &&
        !fieldSwipeRef.current &&
        !allowAreaRef.current
      ) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
    if (fieldSwipeRef.current || axisRef.current !== "y") {
      return;
    }
    const root = rootRef.current;
    const height = root?.clientHeight || 1;
    dragRef.current = Math.max(-height, Math.min(height, dy));
    paint(false);
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const vertical = axisRef.current === "y";
    const scrollingList = fieldSwipeRef.current;
    fieldSwipeRef.current = false;
    listSwipeRef.current = null;
    allowAreaRef.current = false;
    startRef.current = null;
    axisRef.current = null;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (
      scrollingList ||
      !vertical ||
      Math.abs(dy) < SWIPE_PX ||
      Math.abs(dy) < Math.abs(dx)
    ) {
      settle(0);
      return;
    }
    settle(dy < 0 ? 1 : -1);
  }

  return (
    <div
      ref={rootRef}
      className={`overflow-hidden overscroll-none touch-none ${className ?? ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {background}
      <div
        ref={trackRef}
        className="relative z-10 will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
