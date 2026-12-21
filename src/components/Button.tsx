import { ButtonProps } from "../models";
import '../styles/Button.css';
import Icon from "./Icon";

function Button(props: ButtonProps) {
  return (
    <button
      className={'styled-button p-2 ' + (props.className || '')}
      onClick={props.onClick}
    >
      {props.icon && <Icon icon={props.icon} />} {props.label}
    </button>
  );
}

export default Button;