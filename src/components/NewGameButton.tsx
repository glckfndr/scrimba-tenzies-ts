import type { Dispatch, RefObject, SetStateAction } from "react";
import { generateAllNewDice, type DiceProps } from "../utils";

export default function NewGameButton({
  gameWon,
  buttonRef,
  setDice,
}: {
  gameWon: boolean;
  buttonRef: RefObject<HTMLButtonElement | null>;
  setDice: Dispatch<SetStateAction<DiceProps[]>>;
}) {
  function rollDice(): void {
    if (!gameWon) {
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      );
    } else {
      setDice(generateAllNewDice());
    }
  }
  return (
    <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
      {gameWon ? "New Game" : "Roll"}
    </button>
  );
}
