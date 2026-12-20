const DEFAULT_WIDTH = 24;

function Icon(props: {icon: JSX.Element, width?: number}) {
  return <div style={{width: props.width || DEFAULT_WIDTH}}>{props.icon}</div>
}

export default Icon;