"use client";

import { Loader2, X } from "lucide-react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { NormRect, RedactionBox } from "@/lib/pdfRedactor";

const MAX_CSS_WIDTH = 860;
const CLICK_TOLERANCE_PX = 4;

interface Point {
  x: number;
  y: number;
}

function rectFrom(a: Point, b: Point): NormRect {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) };
}

const percent = (r: NormRect) => ({
  left: `${r.x * 100}%`,
  top: `${r.y * 100}%`,
  width: `${r.w * 100}%`,
  height: `${r.h * 100}%`,
});

/**
 * Shows one page with its redaction boxes. Boxes are stored as fractions of the
 * page, so they line up at any display size, pixel ratio or export resolution.
 */
export function PageCanvas({
  doc,
  pageNumber,
  boxes,
  disabled,
  onAdd,
  onRemove,
  onError,
}: {
  doc: PDFDocumentProxy;
  pageNumber: number;
  boxes: RedactionBox[];
  disabled: boolean;
  onAdd: (rect: NormRect) => void;
  onRemove: (id: string) => void;
  onError: (err: unknown) => void;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const [shown, setShown] = useState<{ doc: PDFDocumentProxy; page: number; width: number; ratio: number } | null>(null);
  const [drag, setDrag] = useState<{ start: Point; end: Point; boxId?: string } | null>(null);

  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      // Width is 0 while the tab is hidden; keep the last rendering then.
      if (entry.contentRect.width > 0) setAvailable(Math.floor(entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!available) return;
    let cancelled = false;
    let task: RenderTask | null = null;
    (async () => {
      const page = await doc.getPage(pageNumber);
      if (cancelled) return;
      const base = page.getViewport({ scale: 1 });
      const width = Math.min(available, MAX_CSS_WIDTH);
      const density = Math.max(2, window.devicePixelRatio || 1);
      const scale = Math.min((width / base.width) * density, Math.sqrt(16_000_000 / (base.width * base.height)));
      const viewport = page.getViewport({ scale });
      // Draw on a detached canvas and swap it in, so pages never mix or flicker.
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.className = "block size-full";
      task = page.render({ canvas, viewport });
      await task.promise;
      if (cancelled) return;
      holder.current?.replaceChildren(canvas);
      setShown({ doc, page: pageNumber, width, ratio: base.width / base.height });
    })().catch((err) => {
      if (!cancelled) onError(err);
    });
    return () => {
      cancelled = true;
      task?.cancel();
    };
    // onError is only used for reporting and must not trigger a new render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc, pageNumber, available]);

  const ready = shown?.doc === doc && shown.page === pageNumber;
  const interactive = ready && !disabled;

  function pointAt(e: PointerEvent): Point {
    const rect = overlay.current!.getBoundingClientRect();
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    return { x: clamp((e.clientX - rect.left) / rect.width), y: clamp((e.clientY - rect.top) / rect.height) };
  }

  function onPointerDown(e: PointerEvent) {
    if (!interactive || e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    overlay.current?.setPointerCapture(e.pointerId);
    const start = pointAt(e);
    const boxId = (e.target as Element).closest<HTMLElement>("[data-box]")?.dataset.box;
    setDrag({ start, end: start, boxId });
  }

  function onPointerUp(e: PointerEvent) {
    if (!drag) return;
    const rect = rectFrom(drag.start, pointAt(e));
    const size = overlay.current!.getBoundingClientRect();
    const moved = Math.max(rect.w * size.width, rect.h * size.height) >= CLICK_TOLERANCE_PX;
    setDrag(null);
    if (!interactive) return;
    if (moved && rect.w > 0 && rect.h > 0) onAdd(rect);
    else if (!moved && drag.boxId) onRemove(drag.boxId);
  }

  return (
    <div ref={wrapper} className="w-full">
      <div
        className="relative mx-auto overflow-hidden bg-white shadow ring-1 ring-slate-300"
        style={{
          width: shown?.width ?? "100%",
          aspectRatio: shown?.ratio ?? 8.5 / 11,
          maxWidth: "100%",
        }}
      >
        <div ref={holder} className="absolute inset-0" />
        <div
          ref={overlay}
          data-testid="page-overlay"
          data-ready={ready}
          className={`absolute inset-0 touch-none select-none ${interactive ? "cursor-crosshair" : "cursor-wait"}`}
          onPointerDown={onPointerDown}
          onPointerMove={(e) => drag && setDrag({ ...drag, end: pointAt(e) })}
          onPointerUp={onPointerUp}
          onPointerCancel={() => setDrag(null)}
        >
          {ready &&
            boxes.map((box) => (
              <button
                key={box.id}
                type="button"
                data-box={box.id}
                aria-label="Remove redaction box"
                title="Click to remove"
                disabled={disabled}
                // Pointer clicks are handled by the overlay; detail is 0 for the keyboard.
                onClick={(e) => e.detail === 0 && onRemove(box.id)}
                className="group absolute flex items-center justify-center bg-black hover:bg-black/70"
                style={percent(box)}
              >
                <X className="size-4 max-h-full text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden />
              </button>
            ))}
          {drag && <div className="pointer-events-none absolute bg-black/60 ring-1 ring-black" style={percent(rectFrom(drag.start, drag.end))} />}
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70">
              <Loader2 className="size-6 animate-spin text-brand-600" aria-label="Loading page" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
