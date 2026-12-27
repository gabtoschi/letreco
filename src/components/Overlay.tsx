import { useContext } from "react";
import IconClose from "../icons/IconClose";
import { OverlayProps } from "../models";
import '../styles/Overlay.css';
import Icon from "./Icon";
import { OverlayContext } from "../hooks/useOverlay";
import { GlobalSettingsContext } from "../hooks/useGlobalSettings";

function Overlay(props: OverlayProps) {
  const {isDarkModeActive} = useContext(GlobalSettingsContext)[0];

  const setOpenOverlay = useContext(OverlayContext)[1];
  const defaultClose = () => setOpenOverlay(null);
  const onCloseClick = props.onCloseClick || defaultClose;

  return (
    <div className="overlay-screen">
      <div className="overlay-wrapper">
        <div className='overlay p-4'>
          <div className="overlay-header">
            <div className="header-left">
              {!!props.title && <img alt="Letreco" className="header-logo-v" src={`/letreco/brand/letreco-v${isDarkModeActive ? '-dark' : ''}.png`} />}
              {!props.title && <img alt="Letreco" className="header-logo-h" src={`/letreco/brand/letreco-h${isDarkModeActive ? '-dark' : ''}.png`} />}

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