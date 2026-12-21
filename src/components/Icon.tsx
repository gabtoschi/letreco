const DEFAULT_SIZE = 24;

function Icon(props: {icon: JSX.Element, size?: number}) {
  return <div className="icon" style={{
    width: props.size || DEFAULT_SIZE,
    height: props.size || DEFAULT_SIZE,
  }}>{props.icon}</div>
}

export default Icon;