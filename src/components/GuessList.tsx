import { GuessListProps } from "../models";
import GuessLetterView from "./GuessLetterView";

function GuessList(props: GuessListProps) {
  const { guesses, cursor, onCursorClick } = props;

  const allGuesses = guesses
    .map((guess, guessIndex) => {
      return (
        <div
          key={guessIndex}
          className="d-flex justify-content-center mb-3"
        >
          {guess.map((letter, letterIndex) => (
            <GuessLetterView
              key={guessIndex + '-' + letterIndex}
              {...letter}
              marginRight={letterIndex !== guess.length - 1}
              showCursor={guessIndex === cursor.guess && letterIndex === cursor.letter}
              onCursorClick={letter.state === 'typing' ? () => onCursorClick(letterIndex) : undefined }
            />
          ))}
        </div>
      );
    });

  return (
    <div>
      <div>{allGuesses}</div>
    </div>
  );
}

export default GuessList;