import React, { useState, useEffect } from "react"
import './App.css'

export default function WhackAMole() {
  const [activeMole, setActiveMole] = useState(null);
  const [highScore, setHighScore] = useState(0);
  const [highScoreFlag, setHighScoreFlag] = useState(false); // Check to see if 'new high score' text should be displayed
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [difficulty, setDifficulty] = useState("medium");

  // Difficulty settings
  const difficultySettings = {
    easy: { moleSpeed: 1200, multiplier: 1 },
    medium: { moleSpeed: 800, multiplier: 1.5 },
    hard: { moleSpeed: 500, multiplier: 2 },
  };

  // Mole popping logic
  useEffect(() => {
    if (!isPlaying) return;

    const { moleSpeed } = difficultySettings[difficulty];

    const moleInterval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 9); // 9 holes
      setActiveMole(randomIndex);
    }, moleSpeed);

    return () => clearInterval(moleInterval);
  }, [isPlaying]);

  // Countdown timer
  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) {
      setIsPlaying(false);
      setActiveMole(null);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  // Handle whack
  const handleWhack = (index) => {
    if (index === activeMole) {
      setScore((prev) => {
        const newScore = prev + difficultySettings[difficulty].multiplier;

        if (newScore > highScore) {
          setHighScore(newScore);
          setHighScoreFlag(true); // displays 'new high score' text
        }
        return newScore;
      });
      setActiveMole(null); // hide mole after hit
    }
  };

  // Start game
  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setHighScoreFlag(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100 text-gray-700">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold mb-2">🐹 Whack-a-Mole 🐹</h1>
        <p className="text-xl">High Score: {highScore}</p>
        <p className="text-xl">Score: {score}</p>
        <p className="text-xl">Time Left: {timeLeft}</p>
        {!isPlaying && (
          <div className="mt-4 mb-4">
            <label className="mr-2 font-semibold">Difficulty:</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-1 rounded-md bg-gray-700 text-white shadow-sm"
            >
              <option value="easy">Easy 🐢 (score x 1)</option>
              <option value="medium">Medium ⚖️ (score x 1.5)</option>
              <option value="hard">Hard 🦅 (score x 2)</option>
            </select>
          </div>
        )}
        {!isPlaying && (
          <button
            onPointerDown={startGame}
            className="px-6 py-2 bg-gray-700 text-white rounded-xl mt-4 shadow-lg hover:bg-gray-800 transition"
          >
            Start Game
          </button>
        )}
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            onPointerDown={() => handleWhack(i)}
            className="h-20 w-20 sm:h-28 sm:w-28 bg-green-700 rounded-xl flex items-center justify-center cursor-pointer relative shadow-inner bg-center bg-cover"
            style={{backgroundImage: 'url(/mole_hill2.webp)'}}
          >
            {activeMole === i && (
              <div className="text-6xl animate-[bounce_0.3s_infinite]">🐹</div>
            )}
          </div>
        ))}
      </div>

      {/* Game Over Message */}
      {!isPlaying && score > 0 && highScoreFlag && (
        <div className="mt-6 text-xl font-semibold">
          🎉 New High Score!
        </div>
      )}
      {!isPlaying && score > 0 && (
        <div className="mt-6 text-xl font-semibold">
          🎉 Game Over! Final Score: {score}
        </div>
      )}
    </div>
  );
}