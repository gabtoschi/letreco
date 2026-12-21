import '../styles/Header.css';
import { useContext } from 'react';
import Icon from './Icon';
import IconQuestionMark from '../icons/IconQuestionMark';
import IconInstagram from '../icons/IconInstagram';
import { OverlayContext } from '../hooks/useOverlay';
import IconBarChart from '../icons/IconBarChart';
import IconMenu from '../icons/IconMenu';
import { INSTAGRAM_URL } from '../utils';

function Header() {
  const [_, setOpenOverlay] = useContext(OverlayContext);

  return (
    <div className="mt-3 mb-4 d-flex align-items-center justify-content-around">
      <div className='d-flex d-lg-none'>
        <button
          className='header-button d-flex align-items-center justify-content-center me-2'
          onClick={() => setOpenOverlay('howToPlay')}
        >
          <Icon icon={<IconQuestionMark />} />
        </button>

        <button
          className='header-button d-flex align-items-center justify-content-center'
          onClick={() => setOpenOverlay('statistics')}
        >
          <Icon icon={<IconBarChart />} />
        </button>
      </div>

      <img className='app-logo mt-2 mb-2' alt="Letreco" src="letreco/brand/letreco-logo.png" />

      <div className='d-flex d-lg-none'>
        <button
          className='header-button d-flex align-items-center justify-content-center me-2'
          onClick={() => window.open(INSTAGRAM_URL, '_blank')}
        >
          <Icon icon={<IconInstagram />} />
        </button>

        <button
          className='header-button d-flex align-items-center justify-content-center'
          onClick={() => setOpenOverlay('hamburger')}
        >
          <Icon icon={<IconMenu />} />
        </button>
      </div>

    </div>
  );
}

export default Header;