import { GameCursor, GuessLetter } from './../models/game.model';

const NORMAL_MODE_EMOJIS = {
  'right': '🟩',
  'displaced': '🟨',
  'wrong': '🟥',
  'typing': '',
  'disabled': '',
  'wordlistError': '',
}

export function getNormalEndGameMessage(
  edition: string,
  guesses: GuessLetter[][],
  isGameWon: boolean,
  cursor: GameCursor,
): string {
  const validGuesses = guesses.slice(0, cursor.guess + 1);
  let message = `${edition} (${isGameWon ? cursor.guess + 1 : 'X'}/6) letr.eco.br \n\n`;

  message += validGuesses.map(guess => {
    return guess.map(letter => NORMAL_MODE_EMOJIS[letter.state]).join('') + '\n';
  }).join('');

  return message;
}
