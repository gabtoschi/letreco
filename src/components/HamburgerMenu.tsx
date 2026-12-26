import Overlay from "./Overlay";
import IconLightbulb from "../icons/IconLightbulb";
import { OverlayContext } from "../hooks/useOverlay";
import Button from "./Button";
import IconSettings from "../icons/IconSettings";
import IconInfo from "../icons/IconInfo";
import IconInstagram from "../icons/IconInstagram";
import { INSTAGRAM_URL } from "../utils";
import { useContext } from "react";
import '../styles/HamburgerMenu.css';

function HamburgerMenu() {
  const setOpenOverlay = useContext(OverlayContext)[1];

  const buttons = [
    {label: 'Configurações', icon: <IconSettings />, onClick: () => setOpenOverlay('settings')},
    {label: 'Novidades', icon: <IconLightbulb />, onClick: () => setOpenOverlay('news')},
    {label: 'Sobre o Letreco', icon: <IconInfo />, onClick: () => setOpenOverlay('about')},
    {label: 'Siga no Instagram', icon: <IconInstagram />, onClick: () => window.open(INSTAGRAM_URL, '_blank')},
  ];

  return (
    <Overlay content={<>
      {buttons.map((item) => (<Button key={item.label} className="button-hamburger" {...item} />))}
    </>} />
  )
}

export default HamburgerMenu;