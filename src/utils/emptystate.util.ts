import { GuessLetter } from "../models";
import { GUESS_LIST_SIZE, WORD_SIZE } from "./constants.util";

export function createEmptyGuessList() {
  const list: GuessLetter[][] = [];

  for (let i = 0; i < GUESS_LIST_SIZE; i++) {
    const guess: GuessLetter[] = [];

    for (let j = 0; j < WORD_SIZE; j++) {
      guess.push({
        letter: '',
        state: (i === 0 ? 'typing' : 'disabled'),
      });
    }

    list.push(guess);
  }

  return list;
}