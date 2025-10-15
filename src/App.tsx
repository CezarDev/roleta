import { useState } from "react";
import confetti from "canvas-confetti";
import "./Roleta.css";

//const options = ["🍕", "🍔", "🍟", "🌮", "🍣", "🍦"];

const options = [ "Chácara Herms", "Mansão Mendonça", "Casa Nova Cairo", "Andristeu Houses", "Acquaville", ];

export default function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState("");
  const [isCelebrating, setIsCelebrating] = useState(false);

  const createConfetti = () => {
    // Efeito de confete principal
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Efeito de confete lateral esquerdo
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 }
      });
    }, 250);

    // Efeito de confete lateral direito
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 }
      });
    }, 400);

    // Efeito de confete com emojis
    setTimeout(() => {
      const emojiConfetti = confetti.shapeFromText({ text: '🎉' });
      confetti({
        shapes: [emojiConfetti],
        particleCount: 30,
        spread: 60,
        origin: { y: 0.4 }
      });
    }, 600);
  };

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult("");
    setIsCelebrating(false);

    // Generate random angle
    const randomAngle = Math.random() * 360;
    const totalRotation = 1800 + randomAngle;

    // Apply rotation directly to the wheel element
    const wheelElement = document.querySelector('.wheel') as HTMLElement;
    if (wheelElement) {
      wheelElement.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
      wheelElement.style.transform = `rotate(${totalRotation}deg)`;
    }

    setTimeout(() => {
      setIsSpinning(false);

      // Calculate which option was selected
      const finalAngle = totalRotation % 360;
      const selectedIndex = Math.floor((360 - finalAngle) / 72) % 5;
      
      setResult(`Resultado:  ${options[selectedIndex]}`);
      setIsCelebrating(true);
      createConfetti();

      setTimeout(() => setIsCelebrating(false), 1000);
    }, 4000);
  };

  return (
    <div className="container">
      {/* <h1>🎯 Roleta da Sorte</h1> */}
      <h1>Anivesário do Brunão 🎉🎉🎉</h1>
      
      <div className="wheel-container">
        <div className="pointer">▼</div>
        <div className="wheel">
          {options.map((option, index) => (
            <div key={index} className="wheel-item">
              {option}
            </div>
          ))}
        </div>
      </div>

      <button onClick={spinWheel} disabled={isSpinning}>
        {isSpinning ? "Girando..." : "Girar Roleta"}
      </button>

      {result && (
        <div className={`result ${isCelebrating ? "celebrating" : ""}`}>
          {result}
        </div>
      )}
    </div>
  );
}