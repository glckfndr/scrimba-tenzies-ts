export default function AriaLive({
  children,
  gameWon,
}: {
  children: React.ReactNode;
  gameWon: boolean;
}) {
  return (
    <div aria-live="polite" className="sr-only">
      {gameWon && <p>{children}</p>}
    </div>
  );
}
