"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui";
import { site } from "@/config/site";

/** Shown after a download. Copies the page address only; nothing about the document. */
export function ShareLink() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.url + location.pathname.replace(/\/$/, ""));
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <aside
      aria-label="Share this tool"
      className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <div>
        <p className="font-semibold text-slate-900">Know someone who handles sensitive PDFs?</p>
        <p className="mt-1 text-sm text-slate-600">Share the tool. The link contains nothing about your document.</p>
      </div>
      <Button onClick={copy}>
        {status === "copied" ? <Check className="size-4" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
        {status === "copied" ? "Link copied" : "Copy tool link"}
      </Button>
      <p role="status" className={status === "failed" ? "w-full text-sm text-slate-700" : "sr-only"}>
        {status === "copied" && "Link copied"}
        {status === "failed" && `Your browser blocked copying. Here is the link: ${site.url}`}
      </p>
    </aside>
  );
}
