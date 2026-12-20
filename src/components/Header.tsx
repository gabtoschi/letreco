import '../styles/Header.css';
import { BsFillBarChartLineFill, BsFillGearFill, BsQuestionLg, BsTwitter } from "react-icons/bs"
import HowToPlayScreen from './HowToPlayScreen';
import { useContext, useState } from 'react';
import SettingsScreen from './SettingsScreen';
import { GlobalSettingsContext } from '../hooks/useGlobalSettings';
import { StatisticsScreen } from './StatisticsScreen';

const APP_NAME = 'LETRECO';
const TWITTER_URL = 'https://twitter.com/meuletreco';

function Header() {
  const [{isColorblindModeActive}] = useContext(GlobalSettingsContext);

  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStatisticsOpen, setIsStatisticsOpen] = useState(false);

  return (
    <div className="mt-3 mb-4 d-flex align-items-center justify-content-around">
      {isHowToPlayOpen &&
        <HowToPlayScreen
          handleCloseScreen={() => setIsHowToPlayOpen(false)}
        />
      }

      {isSettingsOpen &&
        <SettingsScreen
          handleCloseScreen={() => setIsSettingsOpen(false)}
        />
      }

      {isStatisticsOpen &&
        <StatisticsScreen
          handleCloseScreen={() => setIsStatisticsOpen(false)}
        />
      }

      <div className='d-flex'>
        <button
          className='header-button rounded d-flex align-items-center justify-content-center py-2 me-2'
          onClick={() => setIsHowToPlayOpen(true)}
        >
          <BsQuestionLg />
        </button>

        <button
          className='header-button rounded d-flex align-items-center justify-content-center py-2'
          onClick={() => window.open(TWITTER_URL, '_blank')}
        >
          <BsTwitter />
        </button>
      </div>

      <img className='app-logo' alt="Letreco" src="letreco/brand/letreco-logo.png" />

      <div className='d-flex'>
        <button
          className='header-button rounded d-flex align-items-center justify-content-center py-2 me-2'
          onClick={() => setIsStatisticsOpen(true)}
        >
          <BsFillBarChartLineFill />
        </button>

        <button
          className='header-button rounded d-flex align-items-center justify-content-center py-2'
          onClick={() => setIsSettingsOpen(true)}
        >
          <BsFillGearFill />
        </button>
      </div>

    </div>
  );
}

export default Header;