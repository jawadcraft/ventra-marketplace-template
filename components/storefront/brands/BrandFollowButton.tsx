/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useUiStore } from "@/store/useUiStore";

const KEY = "ventra-followed-brands";

export function BrandFollowButton({ brandId, brandName }: { brandId: string; brandName: string }) {
  const [followed, setFollowed] = useState(false);
  const [ready, setReady] = useState(false);
  const pushToast = useUiStore((state) => state.pushToast);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
      setFollowed(list.includes(brandId));
    } catch {
      setFollowed(false);
    }
    setReady(true);
  }, [brandId]);

  const toggle = () => {
    const next = !followed;
    setFollowed(next);
    try {
      const list: string[] = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
      const updated = next ? [...new Set([...list, brandId])] : list.filter((id) => id !== brandId);
      window.localStorage.setItem(KEY, JSON.stringify(updated));
    } catch {
      // Following is a nice-to-have; never block on storage.
    }
    pushToast({
      tone: next ? "wishlist" : "info",
      title: next ? `Following ${brandName}` : `Unfollowed ${brandName}`,
      message: next ? "New drops from this brand will surface in your account." : "You can follow again at any time.",
    });
  };

  return (
    <Button variant={followed ? "soft" : "outline"} size="sm" onClick={toggle} aria-pressed={followed} disabled={!ready}>
      {followed ? <><Check size={13} /> Following</> : <><Plus size={13} /> Follow brand</>}
    </Button>
  );
}
