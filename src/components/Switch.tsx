import '../styles/Switch.css';

export interface SwitchProps {
  state: boolean;
  onClick: () => void;
}

function Switch({ state, onClick }: SwitchProps) {
  return <div className={`switch-wrapper ${state ? 'on' : ''}`} onClick={onClick}>
    <div className={`switch-circle ${state ? 'on' : ''}`}></div>
  </div>
}

export default Switch