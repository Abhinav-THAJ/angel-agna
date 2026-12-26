import { cards } from "./cards";
import SwipeHint from "./swipe-hint";

export default function Page() {
  return (
    <main className="pile">
      <SwipeHint />
      {cards.map(({ text, size, paper, ink, tilt }) => (
        <article
          key={text}
          className="card"
          style={{ "--paper": paper, "--ink": ink, "--tilt": `${tilt}deg` }}
        >
          <p className={`words words-${size}`}>{text}</p>
        </article>
      ))}
    </main>
  );
}
