export interface OverlayProps {
  content: JSX.Element;
  title?: string;
  icon?: JSX.Element;
}

export type OverlayType = null | 'howToPlay' | 'statistics' | 'settings' | 'hamburger';