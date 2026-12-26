export interface OverlayProps {
  content: JSX.Element;
  title?: string;
  icon?: JSX.Element;
  onCloseClick?: () => void;
}

export type OverlayType =
  null |
  'howToPlay' |
  'statistics' |
  'settings' |
  'hamburger' |
  'endGame' |
  'news' |
  'about';