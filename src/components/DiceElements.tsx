import Die from "./Die";

import type { DiceProps } from "../utils";
type DiceElementsProps = { dice: DiceProps[]; hold: (id: string) => void };

export default function DiceElements({ dice, hold }: DiceElementsProps) {
  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ));

  return (
    <>
      <div className="dice-container">{diceElements}</div>
    </>
  );
}
