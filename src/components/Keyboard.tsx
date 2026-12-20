import IconBackspace from '../icons/IconBackspace';
import IconCheck from '../icons/IconCheck';
import { KeyboardProps } from '../models';
import KeyboardButton from './KeyboardButton';

const keyboardData: string[][] = [
  'QWERTYUIOP',
  'ASDFGHJKL',
  'ZXCVBNM',
].map(str => str.split(''));

function Keyboard(props: KeyboardProps) {
  const buttonLines = keyboardData.map(letterLine => {
    const buttons = letterLine.map((letter, index) => (
      <KeyboardButton
        key={letter}
        elementKey={letter}
        label={letter}
        onClick={() => props.onLetterPress(letter)}
        enabled={props.buttonStates.letters && props.enabled}
        isLetter={true}
        stateClass={props.letterStates[letter]}
        extraClasses={index !== letterLine.length - 1 ? 'me-1' : ''}
      />
    ));

    return (
      <div
        key={letterLine.join('')}
        className='d-flex justify-content-center mb-2'
      >{buttons}</div>
    );
  });

  return (
    <div className='px-lg-5 px-2'>
      <div className='mb-3 d-flex justify-content-center'>
        <KeyboardButton
          elementKey='back'
          icon={<IconBackspace />}
          onClick={() => props.onBackPress()}
          enabled={props.buttonStates.back && props.enabled}
          isAction={true}
          extraClasses='me-3'
        />

        <KeyboardButton
          elementKey='enter'
          icon={<IconCheck />}
          onClick={() => props.onEnterPress()}
          enabled={props.buttonStates.enter && props.enabled}
          isAction={true}
        />
      </div>
      {buttonLines}
    </div>
  );
}

export default Keyboard;