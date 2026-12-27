import Game, { SAVED_GAME_INIT, SAVED_GAME_KEY } from "./Game";
import Header from "./Header";
import "../styles/App.css";
import {
  GlobalSettingsContext,
  useGlobalSettings,
} from "../hooks/useGlobalSettings";
import { StatisticsContext, useStatistics } from "../hooks/useStatistics";
import IframeError from "./IframeError";
import { OverlayContext, useOverlay } from "../hooks/useOverlay";
import HowToPlayScreen from "./HowToPlayScreen";
import { StatisticsScreen } from "./StatisticsScreen";
import SettingsScreen from "./SettingsScreen";
import IconQuestionMark from "../icons/IconQuestionMark";
import Button from "./Button";
import IconBarChart from "../icons/IconBarChart";
import IconSettings from "../icons/IconSettings";
import IconLightbulb from "../icons/IconLightbulb";
import IconInfo from "../icons/IconInfo";
import IconInstagram from "../icons/IconInstagram";
import { GUESS_LIST_SIZE, INSTAGRAM_URL } from "../utils";
import NewsScreen from "./NewsScreen";
import AboutScreen from "./AboutScreen";
import HamburgerMenu from "./HamburgerMenu";
import { useEffect } from "react";
import { SavedDailyGame } from "../models";
import { useLocalStorage } from "../hooks/useLocalStorage";

const checkDataSafety = (savedGame: SavedDailyGame) => {
  if (savedGame.guesses.length !== GUESS_LIST_SIZE) return false;
  if (!savedGame.cursor) return false;
  return true;
}

function App() {
  const globalSettings = useGlobalSettings();
  const statistics = useStatistics();
  const [savedGame, setSavedGame] = useLocalStorage(SAVED_GAME_KEY, SAVED_GAME_INIT);

  const isColorblindModeActive = globalSettings[0].isColorblindModeActive;
  const isDarkModeActive = globalSettings[0].isDarkModeActive;

  useEffect(() => {
    const body = document.getElementById('letreco-body');
    if (!body) return;
    if (isDarkModeActive) body.classList.add('app-dark');
    if (!isDarkModeActive) body.classList.remove('app-dark');
  }, [isDarkModeActive]);

  const overlay = useOverlay();
  const [openOverlay, setOpenOverlay] = overlay;
  const closeOverlay = () => setOpenOverlay(null);

  const leftDesktopButtons = [
    {label: 'Como jogar', icon: <IconQuestionMark />, onClick: () => setOpenOverlay('howToPlay')},
    {label: 'Estatísticas', icon: <IconBarChart />, onClick: () => setOpenOverlay('statistics')},
    {label: 'Configurações', icon: <IconSettings />, onClick: () => setOpenOverlay('settings')},
  ];

  const rightDesktopButtons = [
    {label: 'Novidades', icon: <IconLightbulb />, onClick: () => setOpenOverlay('news')},
    {label: 'Sobre o Letreco', icon: <IconInfo />, onClick: () => setOpenOverlay('about')},
    {label: 'Siga no Instagram', icon: <IconInstagram />, onClick: () => window.open(INSTAGRAM_URL, '_blank')},
  ];

  const isOnIframe = window.top !== window.self;
  if (isOnIframe) return (<IframeError />)

  const isDataSafe = checkDataSafety(savedGame);
  if (!isDataSafe) {
    setSavedGame(SAVED_GAME_INIT);
    return <div></div>
  }

  return (
    <OverlayContext.Provider value={overlay}>
      <StatisticsContext.Provider value={statistics}>
        <GlobalSettingsContext.Provider value={globalSettings}>
          <div className={`app-container`}>
            <div className="d-none d-lg-flex button-desktop-container buttons-left">
              {leftDesktopButtons.map((item) => (<Button key={item.label} className="button-desktop" {...item} />))}
            </div>

            <div className="game-container">
              <Header />
              <Game />
            </div>

            <div className="d-none d-lg-flex button-desktop-container buttons-right">
              {rightDesktopButtons.map((item) => (<Button key={item.label} className="button-desktop" {...item} />))}
            </div>
          </div>

          {openOverlay === 'howToPlay' && <HowToPlayScreen handleCloseScreen={closeOverlay} />}
          {openOverlay === 'statistics' && <StatisticsScreen handleCloseScreen={closeOverlay} />}
          {openOverlay === 'settings' && <SettingsScreen handleCloseScreen={closeOverlay} />}
          {openOverlay === 'news' && <NewsScreen />}
          {openOverlay === 'about' && <AboutScreen />}
          {openOverlay === 'hamburger' && <HamburgerMenu />}

          <img
            className="image-bg"
            alt='Letreco'
            src={`/letreco/brand/footer${isColorblindModeActive ? '-cb': ''}.svg`}
          />
        </GlobalSettingsContext.Provider>
      </StatisticsContext.Provider>
    </OverlayContext.Provider>
  );
}

export default App;
