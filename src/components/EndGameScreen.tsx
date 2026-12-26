import { useContext, useMemo, useState } from 'react';
import { EndGameScreenProps } from '../models';
import Button from './Button';
import Overlay from './Overlay';
import '../styles/EndGameScreen.css';
import { getNormalEndGameMessage, INSTAGRAM_URL } from '../utils';
import { GlobalSettingsContext } from '../hooks/useGlobalSettings';
import IconContentCopy from '../icons/IconContentCopy';
import IconCheck from '../icons/IconCheck';
import IconShare from '../icons/IconShare';
import IconInstagram from '../icons/IconInstagram';
import { StatisticsView } from './StatisticsView';

function EndGameScreen(props: EndGameScreenProps) {
  const [{isColorblindModeActive}] = useContext(GlobalSettingsContext);

  const [isResultCopied, setIsResultCopied] = useState<boolean>(false);
  const message = useMemo<string>(
    () => getNormalEndGameMessage(props.dailyWord.edition, props.guesses, props.isGameWon, props.cursor),
    [props.dailyWord.edition, props.guesses, props.isGameWon, props.cursor],
  );

  const canShare = (): boolean => {
    return navigator.canShare && navigator.canShare({ text: '' });
  }

  const handleCopyButton = () => {
    navigator.clipboard.writeText(message);
    setIsResultCopied(true);
  }

  const handleShareButton = () => {
    navigator.share({ text: message });
  }

  const shareButton = canShare()
    ? (
      <Button
        className='mb-2 endgame-btn'
        icon={<IconShare />}
        onClick={() => handleShareButton()}
        label='Compartilhar'
      />
    )
    : '';

  const winText = props.isGameWon ? 'Você acertou!' : 'Não foi dessa vez...';

  const pix = 'pix@gabtoschi.com';
  const [isPixCopied, setIsPixCopied] = useState(false);
  const handlePixButton = () => {
    navigator.clipboard.writeText(pix);
    setIsPixCopied(true);
  }

  return (
    <Overlay onCloseClick={() => props.handleCloseScreen()} content={
      <div className='content'>
        <div>
          <div
            className={
              'text-center mb-3 win-title '
              + (isColorblindModeActive ? 'colorblind ': '')
              + (props.isGameWon ? 'win-text' : 'lose-text')
            }
          ><span>{winText}</span></div>
          <p className='text-center mb-1'>O Letreco do dia era: <b>{props.dailyWord.word}</b></p>
          <p className='text-center mb-3'>Você usou <b>{props.cursor.guess + 1} de 6</b> tentativas</p>

          <div className="d-flex justify-content-center align-items-center gap-3">
            {shareButton}

            <Button
              className='mb-2 endgame-btn'
              icon={isResultCopied ? <IconCheck /> : <IconContentCopy />}
              onClick={() => handleCopyButton()}
              label={isResultCopied ? 'Copiado' : 'Copiar resultado'}
            />
          </div>
        </div>

        <h5 className='mt-4'><b>Gostou do jogo?</b></h5>
        <p>Apoie o projeto com um Pix e siga o Letreco nas redes!</p>

        <div className="d-flex justify-content-center align-items-center gap-3">
          <Button
            className='mb-2 endgame-btn'
            icon={isPixCopied ? <IconCheck /> : <IconContentCopy />}
            onClick={() => handlePixButton()}
            label={isPixCopied ? 'Copiado' : 'Copiar chave Pix'}
          />

          <Button
            className='mb-2 endgame-btn'
            icon={<IconInstagram />}
            onClick={() => window.open(INSTAGRAM_URL, '_blank')}
            label={'Siga no Instagram'}
          />
        </div>

        <h5 className='mt-4'><b>Suas estatísticas</b></h5>
        <StatisticsView hideDistribution={true} />
      </div>
    }/>
  );
}

export default EndGameScreen;