// 🔥 Inject CSS (optional, safe)
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = chrome.runtime.getURL("styles.css");
document.head.appendChild(link);

// 🧠 State
let seconds = 0;
let debt = 0;
let isTracking = true;

const INTERVAL = 1000;
const DEBT_RATE = 2;
const THRESHOLD = 20;

// 🚀 TIMER
setInterval(() => {
  if (!isTracking) return;

  seconds++;
  debt += DEBT_RATE;

  if (debt >= THRESHOLD) {
    showPopup();
    isTracking = false;
  }
}, INTERVAL);

// 💎 MAIN POPUP
function showPopup() {
  if (document.getElementById("rtr-overlay")) return;

  const overlay = document.createElement("div");

  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: radial-gradient(circle at center, rgba(0,0,0,0.6), rgba(0,0,0,0.9));
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999999999;
  `;

  overlay.id = "rtr-overlay";

  overlay.innerHTML = `
    <div style="
      backdrop-filter: blur(20px);
      background: rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 25px;
      width: 360px;
      text-align: center;
      color: white;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      border: 1px solid rgba(255,255,255,0.2);
      font-family: 'Segoe UI', sans-serif;
    ">
      <h2>⚡ Attention Debt</h2>

      <div style="
        font-size: 32px;
        font-weight: bold;
        margin: 10px 0;
        color: #ff6b6b;
      ">
        ₹${debt}
      </div>

      <p style="opacity:0.8;">
        You scrolled for ${seconds}s. That time you just spent scrolling? Someone your age just turned it into money. Learn a new skill, clear your debt, and live guilt-free. 
      </p>

      <div style="margin-top:20px;">
        <button id="learn" style="
          background: linear-gradient(135deg, #6C63FF, #8E7CFF);
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          color: white;
          cursor: pointer;
          margin-right: 10px;
        ">✨ Clear Debt</button>

        <button id="ignore" style="
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.3);
          padding: 10px 18px;
          border-radius: 10px;
          color: white;
          cursor: pointer;
        ">Ignore</button>
      </div>
    </div>
  `;

  document.documentElement.appendChild(overlay);

  // 🔥 Button logic
  document.getElementById("learn").onclick = startLearning;

  document.getElementById("ignore").onclick = () => {
    debt *= 1.2;
    overlay.remove();
    isTracking = true;
  };

  addHoverEffects();
}

// 🎬 OPEN VIDEO WINDOW
function startLearning() {
  chrome.runtime.sendMessage({ action: "openVideo" });
}

// 🧠 RECEIVE QUIZ RESULT
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "updateDebt") {
    handleQuizResult(msg.score);
  }
});

// 💰 HANDLE RESULT
function handleQuizResult(score) {
  let cleared = score ? debt * 0.5 : 0;
  debt -= cleared;

  showResultPopup(score, cleared);
}

// 💎 RESULT POPUP
function showResultPopup(score, cleared) {
  const overlay = document.createElement("div");

  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: radial-gradient(circle at center, rgba(0,0,0,0.7), rgba(0,0,0,0.95));
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999999999;
  `;

  overlay.innerHTML = `
    <div style="
      backdrop-filter: blur(20px);
      background: rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 25px;
      width: 360px;
      text-align: center;
      color: white;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      border: 1px solid rgba(255,255,255,0.2);
    ">
      <h2> Quiz Result</h2>

      <div style="font-size:28px; margin:10px 0;">
        Score: ${score}
      </div>

      <div style="color:#4CAF50; font-size:20px;">
        +₹${cleared.toFixed(0)} cleared
      </div>

      <p style="opacity:0.8;">
        Remaining: ₹${debt.toFixed(0)}
      </p>

      <button id="closeBtn" style="
        margin-top:15px;
        background: linear-gradient(135deg, #00C9FF, #92FE9D);
        border: none;
        padding: 10px 20px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: bold;
      ">
        Back to scrolling
      </button>
    </div>
  `;

  document.documentElement.appendChild(overlay);

  document.getElementById("closeBtn").onclick = () => {
    overlay.remove();

    const oldPopup = document.getElementById("rtr-overlay");
    if (oldPopup) oldPopup.remove();

    seconds = 0;
    debt = 0;
    isTracking = true;
  };

  addHoverEffects();
}

// ✨ BUTTON HOVER EFFECT
function addHoverEffects() {
  document.querySelectorAll("button").forEach(btn => {
    btn.onmouseover = () => btn.style.transform = "scale(1.05)";
    btn.onmouseout = () => btn.style.transform = "scale(1)";
  });
}