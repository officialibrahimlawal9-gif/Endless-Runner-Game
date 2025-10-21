import React, { useState, useEffect } from "react";

export default function EndlessRunnerGame() {
  const [playerY, setPlayerY] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setObstacles((prev) =>
        prev
          .map((obs) => ({ ...obs, x: obs.x - 5 }))
          .filter((obs) => obs.x > -50)
      );
      if (Math.random() < 0.05)
        setObstacles((prev) => [...prev, { x: 400, y: 0 }]);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkCollision = () => {
      for (const obs of obstacles) {
        if (obs.x < 50 && obs.x > 0 && playerY < 40) {
          alert("Game Over!");
          setScore(0);
          setObstacles([]);
          return;
        }
      }
      setScore((s) => s + 1);
    };
    const interval = setInterval(checkCollision, 100);
    return () => clearInterval(interval);
  }, [obstacles, playerY]);

  const jump = () => {
    if (!isJumping) {
      setIsJumping(true);
      let height = 0;
      const up = setInterval(() => {
        height += 5;
        setPlayerY(height);
        if (height >= 100) {
          clearInterval(up);
          const down = setInterval(() => {
            height -= 5;
            setPlayerY(height);
            if (height <= 0) {
              clearInterval(down);
              setIsJumping(false);
            }
          }, 20);
        }
      }, 20);
    }
  };

  return (
    <div
      style={{
        width: "400px",
        height: "200px",
        background: "#b3e5fc",
        position: "relative",
        overflow: "hidden",
        border: "3px solid #0288d1",
        borderRadius: "15px",
      }}
      onClick={jump}
    >
      <div
        style={{
          position: "absolute",
          bottom: `${playerY}px`,
          left: "20px",
          width: "30px",
          height: "30px",
          background: "red",
          borderRadius: "50%",
        }}
      />
      {obstacles.map((obs, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: `${obs.y}px`,
            left: `${obs.x}px`,
            width: "20px",
            height: "20px",
            background: "green",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          color: "black",
          fontWeight: "bold",
        }}
      >
        Score: {score}
      </div>
    </div>
  );
}
