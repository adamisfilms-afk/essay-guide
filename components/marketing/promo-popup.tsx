"use client";

import { useEffect, useState } from "react";
import { CopyIcon, CheckIcon, ArrowRightIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { createCheckoutSession } from "@/app/checkout/actions";

const PROMO_CODE = "CLICK20";
const STORAGE_KEY = "essay-guide-promo-last-shown";
const SHOW_DELAY_MS = 15_000;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let lastShown: string | null = null;
    try {
      lastShown = localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage unavailable (private browsing, etc.) — just skip.
      return;
    }
    if (lastShown === todayKey()) return;

    const timer = setTimeout(() => setOpen(true), SHOW_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      try {
        localStorage.setItem(STORAGE_KEY, todayKey());
      } catch {
        // ignore
      }
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — the code is still visible to copy manually.
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <p className="w-fit rounded-full bg-orange px-2.5 py-0.5 text-xs font-medium text-ink-900">
            Limited time
          </p>
          <DialogTitle className="text-xl">Save 20% today</DialogTitle>
          <DialogDescription>
            Use this code at checkout for 20% off any purchase, including the
            course.
          </DialogDescription>
        </DialogHeader>

        <button
          type="button"
          onClick={handleCopy}
          className="flex cursor-pointer items-center justify-between rounded-lg border-2 border-dashed border-orange bg-orange-50 px-4 py-3 text-left transition-colors hover:bg-orange-100"
        >
          <span className="font-mono text-lg font-bold tracking-wide text-ink-900">
            {PROMO_CODE}
          </span>
          {copied ? (
            <span className="flex items-center gap-1 text-sm font-medium text-brand-700">
              <CheckIcon className="size-4" /> Copied
            </span>
          ) : (
            <CopyIcon className="size-4 text-ink-600" />
          )}
        </button>

        <form action={createCheckoutSession} className="w-full">
          <input type="hidden" name="slug" value="course" />
          <Button
            type="submit"
            size="lg"
            className="w-full"
            data-ga-cta="promo-popup-enrol"
            data-ga-event="begin_checkout"
            onClick={() => {
              try {
                localStorage.setItem(STORAGE_KEY, todayKey());
              } catch {
                // ignore
              }
            }}
          >
            Enrol Now <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
