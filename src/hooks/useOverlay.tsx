import { createContext, useState } from "react";
import { OverlayType } from "../models";

export function useOverlay() {
  const overlayState = useState<OverlayType>(null);
  return overlayState;
}

export type OverlayHook = ReturnType<typeof useOverlay>;
export const OverlayContext = createContext<OverlayHook>([null, () => {}]);