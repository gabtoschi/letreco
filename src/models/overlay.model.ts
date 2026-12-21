import { createContext } from "react";

export interface OverlayProps {
  content: JSX.Element;
}

export type OverlayType = null | 'howToPlay' | 'statistics' | 'settings' | 'hamburger';