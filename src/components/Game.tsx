import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { GuessDistributionKeys, StatisticsContext } from '../hooks/useStatistics';
import { DailyWord, GameCursor, GuessLetter, GuessLetterState, GuessValidationResult, KeyboardButtonStates, KeyboardLetterStates, SavedDailyGame } from '../models';
import { getDailyWord, getToday, wordList, GUESS_LIST_SIZE, WORD_SIZE, createEmptyGuessList, cloneArray } from '../utils';
import EndGameScreen from './EndGameScreen';
import GuessList from './GuessList';
import Keyboard from './Keyboard';

export const KEY_BACKSPACE = 'Backspace';
export const KEY_ENTER = 'Enter';
export const KEY_LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const GAME_END_DELAY = 0.8 * 1000;

export const SAVED_GAME_KEY = 'savedGame';
export const SAVED_GAME_INIT: SavedDailyGame = {
  date: getToday(),
  guesses: createEmptyGuessList(),
  winState: { isGameEnded: false, isGameWon: false },
  letterStates: {},
  cursor: { guess: 0, letter: 0 },
}

const BUTTON_STATES_INIT: KeyboardButtonStates = {
  letters: true,
  back: false,
  enter: false,
}

const updateKeyboardButtonStates = (cursor: GameCursor, guesses: GuessLetter[][]): KeyboardButtonStates => {
  let isCurrentGuessFull = false;
  if (cursor.guess < GUESS_LIST_SIZE) {
    const currentGuess = guesses[cursor.guess];
    const count = currentGuess.filter((guess) => !!guess.letter).length;
    isCurrentGuessFull = count === WORD_SIZE;
  }

  return {
    letters: cursor.guess < GUESS_LIST_SIZE && cursor.letter < WORD_SIZE,
    back: cursor.guess < GUESS_LIST_SIZE,
    enter: isCurrentGuessFull,
  }
}

function Game() {
  const [statistics, setStatistics] = useContext(StatisticsContext);

  const [{
    date: savedDate, guesses, winState, letterStates, cursor,
  }, setSavedGame] = useLocalStorage(SAVED_GAME_KEY, SAVED_GAME_INIT);

  const [buttonStates, setButtonStates] = useState<KeyboardButtonStates>(
    updateKeyboardButtonStates(cursor, guesses)
  );

  if (savedDate !== getToday()) {
    setButtonStates(BUTTON_STATES_INIT);
    setSavedGame(SAVED_GAME_INIT);
  }

  const [isEndGameScreenOpen, setIsEndGameScreenOpen] = useState<boolean>(false);

  const dailyWord = useMemo<DailyWord>(() => getDailyWord(), []);

  const updateStatistics = (isGameWon: boolean, guessesAmount: number) => {
    const newStreak = isGameWon ? statistics.currentStreak + 1 : 0;

    const guessResult = (isGameWon ? guessesAmount.toString() : 'X') as GuessDistributionKeys;

    const newDistribution = { ...statistics.distribution };
    newDistribution[guessResult] += 1;

    setStatistics({
      distribution: newDistribution,
      currentStreak: newStreak,
      maxStreak: newStreak > statistics.maxStreak ? newStreak : statistics.maxStreak,
    });
  }

  const updateGuessLetter = (oldGuesses: GuessLetter[][], newLetter: string, cursor: GameCursor) => {
    const updatedGuesses = cloneArray<GuessLetter[]>(oldGuesses);
    updatedGuesses[cursor.guess][cursor.letter].letter = newLetter;
    return updatedGuesses;
  }

  const updateGuessState = (oldGuesses: GuessLetter[][], newState: GuessLetterState, index: number) => {
    if (index === GUESS_LIST_SIZE) return oldGuesses;

    const updatedGuesses = cloneArray<GuessLetter[]>(oldGuesses);
    updatedGuesses[index].forEach(letter => letter.state = newState);
    return updatedGuesses;
  }

  const isCurrentGuessInWordList = (): boolean => {
    const lastGuessWord = guesses[cursor.guess]
      .map(guess => guess.letter)
      .join('');

    return wordList.includes(lastGuessWord);
  }

  const updateKeyboardLetterState = (states: KeyboardLetterStates, letter: string, newState: GuessLetterState) => {
    if (states[letter]) {
      if (states[letter] === 'right') return;
      if (states[letter] === 'displaced' && newState === 'wrong') return;
    }

    states[letter] = newState;
  }

  const validateCurrentGuess = (): GuessValidationResult => {
    const currentGuess = guesses[cursor.guess];
    const dailyWordLetters = dailyWord.word.split('');

    const missingLetters = [];
    const validatedGuess: GuessLetter[] = [];

    const newLetterStates = { ...letterStates } as KeyboardLetterStates;

    let isRightGuess = false;

    for (let i = 0; i < WORD_SIZE; i++) {
      const letterState = currentGuess[i].letter === dailyWordLetters[i] ? 'right' : 'wrong';

      validatedGuess.push({
        letter: currentGuess[i].letter,
        state: letterState,
      });

      if (letterState === 'wrong') missingLetters.push(dailyWordLetters[i]);
    }

    isRightGuess = missingLetters.length <= 0;

    if (missingLetters.length) {
      const wrongLetters = validatedGuess.filter(guess => guess.state === 'wrong');

      for (let guessLetter of wrongLetters) {
        const indexOnMissingLetters = missingLetters.indexOf(guessLetter.letter);

        if (indexOnMissingLetters !== -1) {
          guessLetter.state = 'displaced';
          missingLetters.splice(indexOnMissingLetters, 1);
        }
      }
    }

    for (const guessLetter of validatedGuess) {
      updateKeyboardLetterState(newLetterStates, guessLetter.letter, guessLetter.state);
    }

    return {
      validatedGuess, letterStates: newLetterStates, isRightGuess,
    };
  }

  const handleCursorClick = (index: number) => {
    if (winState.isGameEnded) return;

    const updatedCursor: GameCursor = {
      guess: cursor.guess,
      letter: index,
    };

    const updatedGuesses = updateGuessState(guesses, 'typing', cursor.guess);

    setSavedGame({ guesses: updatedGuesses, cursor: updatedCursor });
    setButtonStates(updateKeyboardButtonStates(updatedCursor, updatedGuesses));
  }

  const handleKeyboardLetter = (letter: string) => {
    if (winState.isGameEnded) return;

    const updatedGuesses = updateGuessState(updateGuessLetter(guesses, letter, cursor), 'typing', cursor.guess);

    const updatedCursor: GameCursor = {
      guess: cursor.guess,
      letter: cursor.letter === WORD_SIZE - 1 ? cursor.letter : cursor.letter + 1,
    }

    setSavedGame({ guesses: updatedGuesses, cursor: updatedCursor });
    setButtonStates(updateKeyboardButtonStates(updatedCursor, updatedGuesses));
  }

  const handleKeyboardBack = () => {
    if (winState.isGameEnded) return;

    if (cursor.letter === WORD_SIZE || guesses[cursor.guess][cursor.letter].letter === '') { // empty cell, delete previous letter, move cursor previous
      let newLetterCursor = cursor.letter - 1;
      if (newLetterCursor < 0) newLetterCursor = 0;
      const updatedCursor: GameCursor = { ...cursor, letter: newLetterCursor };

      const updatedGuesses = updateGuessState(updateGuessLetter(guesses, '', updatedCursor), 'typing', cursor.guess);

      setSavedGame({ guesses: updatedGuesses, cursor: updatedCursor });
      setButtonStates(updateKeyboardButtonStates(updatedCursor, updatedGuesses));

    } else { // full cell, delete current letter, keep cursor
      const updatedGuesses = updateGuessState(updateGuessLetter(guesses, '', cursor), 'typing', cursor.guess);

      setSavedGame({ guesses: updatedGuesses });
      setButtonStates(updateKeyboardButtonStates(cursor, updatedGuesses));
    }
  }

  const handleKeyboardEnter = () => {
    if (winState.isGameEnded) return;

    if (!isCurrentGuessInWordList()) {
      const updatedGuesses = updateGuessState(guesses, 'wordlistError', cursor.guess);

      setSavedGame({ guesses: updatedGuesses });
      setButtonStates(updateKeyboardButtonStates(cursor, updatedGuesses));

      return;
    }

    const { validatedGuess, letterStates: newLetterStates, isRightGuess } = validateCurrentGuess();

    if (cursor.guess === GUESS_LIST_SIZE - 1 || isRightGuess) {
      const updatedGuesses = updateGuessState(guesses, 'typing', cursor.guess + 1);
      updatedGuesses[cursor.guess] = validatedGuess;

      const updatedCursor: GameCursor = {
        guess: cursor.guess + 1,
        letter: 0,
      }

      setSavedGame({
        guesses: updatedGuesses,
        cursor: updatedCursor,
        letterStates: newLetterStates,
        winState: { isGameEnded: true, isGameWon: isRightGuess },
      });

      setButtonStates(updateKeyboardButtonStates(updatedCursor, updatedGuesses));

      setTimeout(() => {
        setSavedGame({
          guesses: updatedGuesses,
          letterStates: newLetterStates,
          winState: { isGameEnded: true, isGameWon: isRightGuess },
        });

        updateStatistics(isRightGuess, cursor.guess + 1);
        setIsEndGameScreenOpen(true);
      }, GAME_END_DELAY);

    } else {
      const updatedGuesses = updateGuessState(guesses, 'typing', cursor.guess + 1);
      updatedGuesses[cursor.guess] = validatedGuess;

      const updatedCursor: GameCursor = {
        guess: cursor.guess + 1,
        letter: 0,
      }

      setSavedGame({
        guesses: updatedGuesses,
        cursor: updatedCursor,
        letterStates: newLetterStates,
      });

      setButtonStates(updateKeyboardButtonStates(updatedCursor, updatedGuesses));
    }
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === KEY_BACKSPACE && buttonStates.back) {
      handleKeyboardBack();
      return;
    }

    if (event.key === KEY_ENTER && buttonStates.enter) {
      handleKeyboardEnter();
      return;
    }

    if (KEY_LETTERS.includes(event.key) && buttonStates.letters) {
      handleKeyboardLetter(event.key.toUpperCase());
    }
  }

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  });

  const handleEndGameScreenClose = () => {
    setIsEndGameScreenOpen(false);
  }

  return (
    <div
      className='mt-3'
      onClick={winState.isGameEnded && !isEndGameScreenOpen ? () => setIsEndGameScreenOpen(true): undefined}
      style={{ cursor: winState.isGameEnded && !isEndGameScreenOpen ? 'pointer' : 'default' }}
    >
      {isEndGameScreenOpen && <EndGameScreen
        dailyWord={dailyWord}
        guesses={guesses}
        isGameWon={winState.isGameWon}
        cursor={cursor}
        handleCloseScreen={handleEndGameScreenClose}
      />}

      <div className='mb-4'>
        <GuessList
          guesses={guesses}
          cursor={cursor}
          onCursorClick={handleCursorClick}
        />
      </div>

      <Keyboard
        onLetterPress={handleKeyboardLetter}
        onBackPress={handleKeyboardBack}
        onEnterPress={handleKeyboardEnter}

        buttonStates={buttonStates}
        letterStates={letterStates}
        enabled={!winState.isGameEnded}
      />
    </div>
  )
}

export default Game;
