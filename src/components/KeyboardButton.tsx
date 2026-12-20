import { useContext } from "react";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";
import { KeyboardButtonProps } from "../models";
import '../styles/KeyboardButton.css';
import Icon from "./Icon";

function KeyboardButton(props: KeyboardButtonProps) {
  const [{isColorblindModeActive}] = useContext(GlobalSettingsContext);

  let className = 'keyboard-button';
  if (props.extraClasses) className += ' ' + props.extraClasses;
  if (props.isLetter) className += ' letter-button';
  if (props.isAction) className += ' action-button d-flex justify-content-center';
  if (props.stateClass) className += ' ' + props.stateClass;

  if (isColorblindModeActive) className += ' colorblind';

  let content = <span>{props.label}</span>;
  if (props.icon) content = (<Icon icon={props.icon} />);

  return (
    <button
      className={className}
      key={props.elementKey}
      onClick={() => props.onClick()}
      disabled={!props.enabled}
    >
      {content}
    </button>
  );
}

export default KeyboardButton;