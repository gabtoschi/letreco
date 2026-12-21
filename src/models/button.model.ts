export interface ButtonProps {
  className?: string;
  onClick: () => void;
  label: string;
  icon?: JSX.Element;
}