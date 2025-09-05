import { useState, useRef, useEffect } from "react";

import DiceElements from "./components/DiceElements";
import { generateAllNewDice, type DiceProps } from "./utils";
import NewGameButton from "./components/NewGameButton";
import Instruction from "./components/Instruction";
import AriaLive from "./components/AriaLive";
import GameTitle from "./components/GameTitle";
import ConfettiContainer from "./components/ConfettiContainer";

export default function App() {
  const [dice, setDice] = useState<DiceProps[]>(() => generateAllNewDice());
  const buttonRef = useRef<HTMLButtonElement>(null);

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  useEffect(() => {
    if (gameWon) {
      if (buttonRef.current) buttonRef.current.focus();
    }
  }, [gameWon]);

  function hold(id: string): void {
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }

  return (
    <main>
      <ConfettiContainer gameWon={gameWon} />
      <AriaLive gameWon={gameWon}>
        Congratulations! You won! Press "New Game" to start again.
      </AriaLive>
      <GameTitle />
      <Instruction />
      <DiceElements dice={dice} hold={hold} />
      <NewGameButton
        gameWon={gameWon}
        buttonRef={buttonRef}
        setDice={setDice}
      />
    </main>
  );
}
