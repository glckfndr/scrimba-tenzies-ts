import Confetti from "react-confetti";

export default function ConfettiContainer({ gameWon }: { gameWon: boolean }) {
  return gameWon && <Confetti />;
}
