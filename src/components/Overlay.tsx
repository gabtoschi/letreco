import { useContext } from "react";
import IconClose from "../icons/IconClose";
import { OverlayProps } from "../models";
import '../styles/Overlay.css';
import Icon from "./Icon";
import { OverlayContext } from "../hooks/useOverlay";

function Overlay(props: OverlayProps) {
  const setOpenOverlay = useContext(OverlayContext)[1];
  const defaultClose = () => setOpenOverlay(null);
  const onCloseClick = props.onCloseClick || defaultClose;

  return (
    <div className="overlay-screen">
      <div className="overlay-wrapper">
        <div className='overlay p-4'>
          <div className="overlay-header">
            <div className="header-left">
              {!!props.title && <img alt="Letreco" className="header-logo-v" src="/letreco/brand/letreco-v.png" />}
              {!props.title && <img alt="Letreco" className="header-logo-h" src="/letreco/brand/letreco-h.png" />}

              {props.icon && <div className="header-icon"><Icon icon={props.icon} /></div>}
              {props.title && <h5 className="header-title">{props.title}</h5>}
            </div>

            <div className="header-right">
              <div onClick={onCloseClick} className="header-close">
                <Icon icon={<IconClose />} />
              </div>
            </div>
          </div>

          {props.content}
        </div>
      </div>
    </div>
  );
}

export default Overlay;