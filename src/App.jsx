import { useState, useEffect } from "react";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 150, y: 0 }); // initial position
  const [countdown, setCountdown] = useState("");

  // Countdown updates every second
  useEffect(() => {
    const interval = setInterval(() => setCountdown(calculateCountdown()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Move NO button far and playful on hover
  const moveNoButton = () => {
    const x = Math.random() * 350 - 175; // +/-175px horizontal
    const y = Math.random() * 140 - 70;  // +/-70px vertical
    setNoPos({ x, y });
  };

  const calculateCountdown = () => {
    const now = new Date();
    const valentine = new Date(now.getFullYear(), 1, 14); // Feb 14
    if (now > valentine) valentine.setFullYear(valentine.getFullYear() + 1);
    const diff = valentine - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#ff9a9e,#fad0c4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "5vw",
          borderRadius: "25px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
          width: "90%",
          maxWidth: "700px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* Countdown */}
        <p style={{ fontSize: "clamp(16px, 2vw, 18px)", margin: 0, color: "#000" }}>
          Countdown to Valentine’s Day: {countdown}
        </p>

        {/* Image */}
        <img
          src="/valentine-photo.png"
          alt="Ethan & Christine"
          style={{
            width: "100%",
            maxWidth: "400px",
            height: "auto",
            borderRadius: "18px",
            marginBottom: "30px",
            objectFit: "cover",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {!accepted ? (
          <>
            {/* Question Text */}
            <div style={{ textAlign: "center", color: "#000", zIndex: 3 }}>
              <h1 style={{ fontSize: "clamp(28px, 4vw, 36px)", marginBottom: 15 }}>
                💖 Christine, will you be my Valentine? 💖
              </h1>
              <p style={{ fontSize: "clamp(16px, 2.5vw, 20px)", marginBottom: 0 }}>
                I, Ethan, promise kisses, cuddles, and unlimited love 🥰
              </p>
            </div>

            {/* Buttons */}
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "400px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80px",
                marginTop: "20px",
              }}
            >
              {/* YES button */}
              <button
                onClick={() => setAccepted(true)}
                style={{
                  padding: "clamp(10px, 1.5vw, 15px) clamp(20px, 3vw, 40px)",
                  fontSize: "clamp(16px, 2.5vw, 20px)",
                  borderRadius: "12px",
                  border: "none",
                  background: "#ff4d6d",
                  color: "white",
                  cursor: "pointer",
                  zIndex: 1,
                  marginRight: "80px",
                }}
              >
                YES 💘
              </button>

              {/* NO button */}
              <button
                onMouseEnter={moveNoButton} // jumps once per hover
                style={{
                  padding: "clamp(10px, 1.5vw, 15px) clamp(20px, 3vw, 40px)",
                  fontSize: "clamp(16px, 2.5vw, 20px)",
                  borderRadius: "12px",
                  border: "1px solid grey",
                  position: "absolute",
                  left: `calc(50% + ${noPos.x}px)`,
                  top: `${noPos.y}px`,
                  transform: "translate(-50%, 0)",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  zIndex: 2,
                }}
              >
                No 😢
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Response Text */}
            <div style={{ textAlign: "center", color: "#000", zIndex: 3 }}>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 42px)", marginBottom: 20 }}>
                YAY!!! 💞
              </h1>
              <p style={{ fontSize: "clamp(18px, 3vw, 24px)", marginBottom: 20 }}>
                Christine said YES! Best decision ever 😌
              </p>
              <h2 style={{ fontSize: "clamp(36px, 5vw, 40px)" }}>❤️❤️❤️</h2>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
