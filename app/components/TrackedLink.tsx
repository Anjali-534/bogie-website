"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type TrackParams } from "../lib/analytics";

// Leave event undefined to render the link untracked.
type Tracking = { event?: string; params?: TrackParams };

// Drop-in <Link> and <a> that also send a GA4 event on click, so server
// components can track a link without becoming client components themselves.
export function TrackedLink({
  event,
  params,
  ...props
}: Omit<ComponentProps<typeof Link>, "onClick"> & Tracking) {
  return <Link {...props} onClick={event ? () => track(event, params) : undefined} />;
}

export function TrackedAnchor({
  event,
  params,
  ...props
}: Omit<ComponentProps<"a">, "onClick"> & Tracking) {
  return <a {...props} onClick={event ? () => track(event, params) : undefined} />;
}
