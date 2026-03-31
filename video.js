const app = document.getElementById("app");

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("quizBtn");
  if (btn) {
    btn.addEventListener("click", startQuiz);
  }
});

function startQuiz() {
  app.innerHTML = `
    <h3> Quick Quiz</h3>

    <p>What is Python?</p>

    <button id="opt1">A programming language</button>
    <button id="opt2">A snake only</button>
  `;

  document.getElementById("opt1").onclick = () => answer(true);
  document.getElementById("opt2").onclick = () => answer(false);
}

function answer(correct) {
  let score = correct ? 1 : 0;

  app.innerHTML = `
    <h2>Score: ${score}/1</h2>
    <p>${score ? "Nice! " : "Try again "}</p>

    <button id="finishBtn">Finish</button>
  `;

  document.getElementById("finishBtn").onclick = finish;
}

function finish() {
  // send score back
  chrome.runtime.sendMessage({
    action: "quizResult",
    score: 1   // for now hardcoded (we'll improve later)
  });

  window.close();
}