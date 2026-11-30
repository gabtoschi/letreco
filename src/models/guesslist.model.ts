import { GameCursor, GuessLetter } from './game.model';

export interface GuessListProps {
  guesses: GuessLetter[][];
  cursor: GameCursor;
  onCursorClick: (index: number) => void;
}

export interface GuessLetterViewProps extends GuessLetter {
  marginRight?: boolean;
  showCursor?: boolean;
  onCursorClick?: () => void;
}