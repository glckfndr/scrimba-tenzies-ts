import { nanoid } from "nanoid";

export type DiceProps = { value: number; isHeld: boolean; id: string };

export function generateAllNewDice(): DiceProps[] {
  return new Array(10).fill(0).map(
    (): DiceProps => ({
      value: Math.ceil(Math.random() * 6),

      isHeld: false,
      id: nanoid(),
    })
  );
}
