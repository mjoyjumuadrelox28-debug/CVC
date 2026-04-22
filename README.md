<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CVC Tug-of-War Game</title>
  <style>
    /*
      =====================================================
      CVC Tug-of-War Classroom Game
      Single-file project: HTML + CSS + JavaScript
      Designed to be easy for teachers to edit.
      =====================================================
    */

    :root {
      --bg1: #fff7d6;
      --bg2: #dff7ff;
      --card: #ffffff;
      --team1: #ff6b6b;
      --team2: #4d96ff;
      --accent: #ffd93d;
      --good: #22c55e;
      --bad: #ef4444;
      --text: #24324a;
      --shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
      --rope-shift: 0px;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: "Trebuchet MS", "Comic Sans MS", Arial, sans-serif;
      color: var(--text);
      background: linear-gradient(135deg, var(--bg1), var(--bg2));
      min-height: 100vh;
    }

    .hidden {
      display: none !important;
    }

    .screen {
      min-height: 100vh;
      padding: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .panel {
      width: min(1100px, 100%);
      background: rgba(255, 255, 255, 0.92);
      border-radius: 26px;
      box-shadow: var(--shadow);
      padding: 22px;
      border: 4px solid rgba(255,255,255,0.5);
    }

    h1, h2, h3, p {
      margin-top: 0;
    }

    .title {
      text-align: center;
      font-size: clamp(2rem, 4vw, 3.3rem);
      color: #ff7f50;
      margin-bottom: 10px;
      text-shadow: 2px 2px 0 rgba(255,255,255,0.85);
    }

    .subtitle {
      text-align: center;
      font-size: 1.1rem;
      margin-bottom: 24px;
    }

    .start-grid,
    .settings-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .settings-grid {
      margin-top: 18px;
    }

    .card {
      background: var(--card);
      border-radius: 20px;
      padding: 16px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.08);
      border: 3px dashed #dbeafe;
    }

    label {
      display: block;
      font-weight: 700;
      margin-bottom: 8px;
    }

    input[type="text"],
    input[type="number"],
    textarea,
    select {
      width: 100%;
      border: 3px solid #cbd5e1;
      border-radius: 14px;
      padding: 12px;
      font-size: 1rem;
      font-family: inherit;
      background: #fff;
      color: var(--text);
    }

    textarea {
      min-height: 180px;
      resize: vertical;
      line-height: 1.45;
    }

    .btn-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 20px;
    }

    button {
      border: none;
      border-radius: 999px;
      padding: 14px 22px;
      font-size: 1rem;
      font-weight: 800;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
      box-shadow: 0 6px 16px rgba(0,0,0,0.12);
      font-family: inherit;
    }

    button:hover {
      transform: translateY(-2px);
    }

    button:active {
      transform: translateY(1px) scale(0.99);
    }

    .btn-primary {
      background: linear-gradient(135deg, #ffb703, #ffd166);
      color: #513800;
    }

    .btn-secondary {
      background: linear-gradient(135deg, #9be15d, #00e3ae);
      color: #17422b;
    }

    .btn-outline {
      background: #fff;
      color: var(--text);
      border: 3px solid #cbd5e1;
      box-shadow: none;
    }

    .small-note {
      font-size: 0.95rem;
      opacity: 0.85;
      margin-top: 8px;
    }

    /* Game layout */
    .game-wrap {
      width: min(1200px, 100%);
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .scoreboard {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 12px;
      align-items: center;
    }

    .team-box {
      border-radius: 22px;
      padding: 14px;
      color: white;
      text-align: center;
      box-shadow: var(--shadow);
    }

    .team-box.team1 {
      background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
    }

    .team-box.team2 {
      background: linear-gradient(135deg, #4d96ff, #6bb7ff);
    }

    .vs-box {
      font-size: 1.3rem;
      font-weight: 900;
      padding: 8px 14px;
      background: #fff;
      border-radius: 999px;
      border: 3px solid #ffd166;
    }

    .team-name {
      font-size: clamp(1.3rem, 2.5vw, 2rem);
      font-weight: 900;
      margin-bottom: 4px;
    }

    .team-score {
      font-size: clamp(1.4rem, 3vw, 2.3rem);
      font-weight: 900;
    }

    .meta-row {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
      font-weight: 800;
    }

    .meta-pill {
      background: #fff;
      border: 3px solid #dbeafe;
      border-radius: 999px;
      padding: 10px 14px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }

    .rope-zone {
      background: linear-gradient(180deg, #bfe9ff, #effcff 45%, #c8f1b8 45%, #9add6e);
      border-radius: 28px;
      padding: 20px;
      box-shadow: var(--shadow);
      position: relative;
      overflow: hidden;
      min-height: 180px;
      border: 4px solid rgba(255,255,255,0.6);
    }

    .crowd {
      position: absolute;
      top: 10px;
      left: 0;
      right: 0;
      text-align: center;
      font-size: 1.1rem;
      opacity: 0.75;
      letter-spacing: 6px;
    }

    .ground-line {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 56px;
      height: 5px;
      background: rgba(46, 125, 50, 0.35);
    }

    .center-flag {
      position: absolute;
      left: 50%;
      top: 48px;
      transform: translateX(-50%);
      width: 8px;
      height: 95px;
      background: #8b5e34;
      border-radius: 99px;
      z-index: 2;
    }

    .center-flag::after {
      content: "🏁";
      position: absolute;
      top: -14px;
      left: 8px;
      font-size: 2rem;
    }

    .rope-track {
      position: absolute;
      left: 8%;
      right: 8%;
      bottom: 66px;
      height: 18px;
      border-radius: 999px;
      background: rgba(255,255,255,0.3);
      border: 2px dashed rgba(36, 50, 74, 0.18);
    }

    .rope {
      position: absolute;
      left: 50%;
      bottom: 69px;
      transform: translateX(calc(-50% + var(--rope-shift)));
      width: min(74vw, 720px);
      height: 12px;
      border-radius: 999px;
      background: repeating-linear-gradient(
        90deg,
        #b2793f,
        #b2793f 14px,
        #c9935d 14px,
        #c9935d 28px
      );
      z-index: 3;
      transition: transform 0.55s cubic-bezier(.2,.9,.2,1.1);
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    .knot {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #ffd166;
      border: 3px solid #9a6b2f;
    }

    .puller {
      position: absolute;
      bottom: 40px;
      font-size: clamp(2rem, 5vw, 3.5rem);
      transition: transform 0.35s ease;
      z-index: 4;
      user-select: none;
    }

    .puller.left1 { left: 6%; }
    .puller.left2 { left: 14%; }
    .puller.right1 { right: 14%; }
    .puller.right2 { right: 6%; }

    .pull-left {
      animation: tugLeft 0.5s ease;
    }

    .pull-right {
      animation: tugRight 0.5s ease;
    }

    @keyframes tugLeft {
      0% { transform: translateX(0); }
      30% { transform: translateX(-14px) rotate(-6deg); }
      100% { transform: translateX(0); }
    }

    @keyframes tugRight {
      0% { transform: translateX(0); }
      30% { transform: translateX(14px) rotate(6deg); }
      100% { transform: translateX(0); }
    }

    .question-card {
      background: #fff;
      border-radius: 28px;
      padding: 20px;
      box-shadow: var(--shadow);
      border: 5px solid #fff3b0;
    }

    .turn-banner {
      display: inline-block;
      padding: 10px 18px;
      border-radius: 999px;
      font-weight: 900;
      color: white;
      margin-bottom: 12px;
    }

    .turn-team1 { background: var(--team1); }
    .turn-team2 { background: var(--team2); }

    .question-text {
      font-size: clamp(1.5rem, 3vw, 2.4rem);
      line-height: 1.3;
      text-align: center;
      margin: 12px 0 20px;
      font-weight: 900;
    }

    .answers-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 14px;
    }

    .answer-btn {
      padding: 18px;
      border-radius: 20px;
      background: #f8fbff;
      border: 3px solid #cfe7ff;
      color: var(--text);
      font-size: 1.15rem;
      font-weight: 800;
      min-height: 74px;
    }

    .answer-btn.correct-flash {
      animation: correctFlash 0.7s ease;
    }

    .answer-btn.wrong-flash {
      animation: wrongFlash 0.7s ease;
    }

    @keyframes correctFlash {
      0% { transform: scale(1); }
      30% { transform: scale(1.05); background: #dcfce7; border-color: #22c55e; }
      100% { transform: scale(1); }
    }

    @keyframes wrongFlash {
      0% { transform: scale(1); }
      30% { transform: scale(0.98); background: #fee2e2; border-color: #ef4444; }
      100% { transform: scale(1); }
    }

    .feedback {
      min-height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      margin-top: 14px;
      font-size: 1.25rem;
      font-weight: 900;
    }

    .feedback.good { color: var(--good); }
    .feedback.bad { color: var(--bad); }

    .bottom-controls {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 10px;
    }

    .celebration {
      text-align: center;
      padding: 16px;
    }

    .winner-title {
      font-size: clamp(2rem, 4vw, 3.5rem);
      color: #ff7f50;
      margin-bottom: 6px;
    }

    .winner-name {
      font-size: clamp(2rem, 5vw, 4rem);
      font-weight: 900;
      margin-bottom: 10px;
    }

    .confetti {
      font-size: 2rem;
      letter-spacing: 8px;
      margin-bottom: 16px;
      animation: bounce 1s infinite alternate ease-in-out;
    }

    @keyframes bounce {
      from { transform: translateY(0px); }
      to { transform: translateY(-8px); }
    }

    .instructions {
      margin-top: 20px;
      background: #fffaf0;
      border: 3px dashed #ffd166;
      border-radius: 18px;
      padding: 16px;
    }

    code.inline {
      background: #eff6ff;
      padding: 3px 6px;
      border-radius: 8px;
    }

    @media (max-width: 820px) {
      .start-grid,
      .settings-grid,
      .answers-grid,
      .scoreboard {
        grid-template-columns: 1fr;
      }

      .vs-box {
        justify-self: center;
      }

      .rope-zone {
        min-height: 210px;
      }

      .rope {
        width: 82vw;
      }

      .question-text {
        font-size: 1.5rem;
      }
    }
  </style>
</head>
<body>
  <!-- ========================= START SCREEN ========================= -->
  <section id="startScreen" class="screen">
    <div class="panel">
      <h1 class="title">🪢 CVC Tug-of-War Game 🌟</h1>
      <p class="subtitle">
        A colorful classroom game for practicing CVC sentences and short questions.
      </p>

      <div class="start-grid">
        <div class="card">
          <label for="team1Input">Team 1 Name</label>
          <input id="team1Input" type="text" value="Red Team" />
        </div>
        <div class="card">
          <label for="team2Input">Team 2 Name</label>
          <input id="team2Input" type="text" value="Blue Team" />
        </div>
      </div>

      <div class="settings-grid">
        <div class="card">
          <label for="roundsInput">Number of Rounds</label>
          <input id="roundsInput" type="number" min="1" max="50" value="20" />
          <div class="small-note">You can play fewer or more rounds than the question list.</div>
        </div>

        <div class="card">
          <label for="randomizeInput">Question Order</label>
          <select id="randomizeInput">
            <option value="yes" selected>Randomize Questions</option>
            <option value="no">Keep Original Order</option>
          </select>
          <div class="small-note">Random mode makes the game feel fresh each time.</div>
        </div>
      </div>

      <div class="card" style="margin-top: 18px;">
        <label for="questionEditor">Editable Questions (Teacher Area)</label>
        <textarea id="questionEditor"></textarea>
        <div class="small-note">
          Edit the game content here. Use this format:<br />
          <code class="inline">Question | Correct Answer | Wrong 1 | Wrong 2 | Wrong 3</code>
        </div>
      </div>

      <div class="btn-row">
        <button id="startBtn" class="btn-primary">Start Game</button>
        <button id="loadDefaultBtn" class="btn-secondary">Load Default Questions</button>
      </div>

      <div class="instructions">
        <h3>How to Edit the Game</h3>
        <p><strong>Team names:</strong> change the text boxes at the top.</p>
        <p><strong>Rounds:</strong> change the number in <code class="inline">Number of Rounds</code>.</p>
        <p><strong>Questions and answers:</strong> edit the list in the teacher area. One item per line.</p>
        <p><strong>Answer format:</strong> each line must have 5 parts separated by <code class="inline">|</code>.</p>
        <p>Example: <code class="inline">Is it a cat? | Yes | No | Pig | Box</code></p>
      </div>
    </div>
  </section>

  <!-- ========================= GAME SCREEN ========================= -->
  <section id="gameScreen" class="screen hidden">
    <div class="game-wrap">
      <div class="scoreboard">
        <div class="team-box team1">
          <div id="team1Display" class="team-name">Red Team</div>
          <div id="team1Score" class="team-score">0</div>
        </div>
        <div class="vs-box">VS</div>
        <div class="team-box team2">
          <div id="team2Display" class="team-name">Blue Team</div>
          <div id="team2Score" class="team-score">0</div>
        </div>
      </div>

      <div class="meta-row">
        <div id="roundInfo" class="meta-pill">Round 1 / 20</div>
        <div id="ropeInfo" class="meta-pill">Rope Centered</div>
      </div>

      <div class="rope-zone">
        <div class="crowd">🎈 🎉 ⭐ 🎈 🎉 ⭐ 🎈 🎉 ⭐</div>
        <div class="center-flag"></div>
        <div class="ground-line"></div>
        <div class="rope-track"></div>
        <div id="rope" class="rope">
          <div class="knot"></div>
        </div>
        <div id="pullerLeft1" class="puller left1">🧒</div>
        <div id="pullerLeft2" class="puller left2">🐶</div>
        <div id="pullerRight1" class="puller right1">🐱</div>
        <div id="pullerRight2" class="puller right2">🧒</div>
      </div>

      <div class="question-card">
        <div id="turnBanner" class="turn-banner turn-team1">Red Team's Turn</div>
        <div id="questionText" class="question-text">Question goes here</div>
        <div id="answersGrid" class="answers-grid"></div>
        <div id="feedback" class="feedback"></div>
      </div>

      <div class="bottom-controls">
        <button id="nextBtn" class="btn-primary hidden">Next Question</button>
        <button id="resetBtn" class="btn-outline">Reset Game</button>
        <button id="backBtn" class="btn-secondary">Back to Start Screen</button>
      </div>
    </div>
  </section>

  <!-- ========================= WINNER SCREEN ========================= -->
  <section id="winnerScreen" class="screen hidden">
    <div class="panel celebration">
      <div class="confetti">🎉 🎊 ⭐ 🎉 🎊 ⭐ 🎉</div>
      <h2 class="winner-title">Great Job!</h2>
      <div id="winnerName" class="winner-name">Red Team Wins!</div>
      <p id="winnerMessage">You pulled the rope to your side!</p>
      <div class="btn-row">
        <button id="playAgainBtn" class="btn-primary">Play Again</button>
        <button id="winnerBackBtn" class="btn-secondary">Edit Settings</button>
      </div>
    </div>
  </section>

  <script>
    /*
      =====================================================
      CVC Tug-of-War Game JavaScript
      Teachers: Most editing can be done in DEFAULT_QUESTIONS
      or in the textarea on the start screen.
      =====================================================
    */

    // -----------------------------------------------------
    // 1) DEFAULT QUESTIONS
    // -----------------------------------------------------
    // Format per line:
    // Question | Correct Answer | Wrong 1 | Wrong 2 | Wrong 3
    // Teachers can edit this block directly if they prefer.
    const DEFAULT_QUESTIONS = [
      "Is it a cat? | Yes | No | Pig | Bed",
      "Is it a dog? | Yes | No | Sun | Pen",
      "Can the dog run? | Yes | No | Box | Hat",
      "Can the cat hop? | No | Yes | Map | Cup",
      "The pig is big. | True | False | Cat | Sun",
      "The cat is on the mat. | True | False | Pen | Dog",
      "Is the pen in the box? | Yes | No | Hat | Bed",
      "Can the pig sit? | Yes | No | Cup | Map",
      "The sun is hot. | True | False | Dog | Box",
      "Is the bed red? | No | Yes | Pig | Pen",
      "Can the dog dig? | Yes | No | Sun | Hat",
      "The hat is on the cat. | True | False | Cup | Bed",
      "Is the map on the bed? | Yes | No | Dog | Pig",
      "Can the cat nap? | Yes | No | Box | Sun",
      "The box is big. | True | False | Pen | Cup",
      "Is the cup in the box? | Yes | No | Hat | Map",
      "Can the pig run? | Yes | No | Bed | Pen",
      "The dog is on the bed. | True | False | Sun | Cat",
      "Is the hat in the bag? | No | Yes | Box | Dog",
      "The pen is red. | True | False | Pig | Cup",
      "Can the sun hop? | No | Yes | Cat | Bed",
      "Is the cat big? | No | Yes | Pen | Map",
      "The dog can run. | True | False | Hat | Sun",
      "Is the pig in the box? | Yes | No | Cup | Bed"
    ];

    // -----------------------------------------------------
    // 2) GAME STATE
    // -----------------------------------------------------
    const state = {
      team1: "Red Team",
      team2: "Blue Team",
      score1: 0,
      score2: 0,
      currentRound: 0,
      totalRounds: 20,
      currentTeam: 1,
      ropePosition: 0, // negative = Team 1 side, positive = Team 2 side
      questions: [],
      activeQuestion: null,
      roundLocked: false,
      ropeMax: 6 // how far rope can be pulled before instant win
    };

    // -----------------------------------------------------
    // 3) ELEMENTS
    // -----------------------------------------------------
    const startScreen = document.getElementById("startScreen");
    const gameScreen = document.getElementById("gameScreen");
    const winnerScreen = document.getElementById("winnerScreen");

    const team1Input = document.getElementById("team1Input");
    const team2Input = document.getElementById("team2Input");
    const roundsInput = document.getElementById("roundsInput");
    const randomizeInput = document.getElementById("randomizeInput");
    const questionEditor = document.getElementById("questionEditor");

    const startBtn = document.getElementById("startBtn");
    const loadDefaultBtn = document.getElementById("loadDefaultBtn");

    const team1Display = document.getElementById("team1Display");
    const team2Display = document.getElementById("team2Display");
    const team1Score = document.getElementById("team1Score");
    const team2Score = document.getElementById("team2Score");
    const roundInfo = document.getElementById("roundInfo");
    const ropeInfo = document.getElementById("ropeInfo");
    const rope = document.getElementById("rope");
    const turnBanner = document.getElementById("turnBanner");
    const questionText = document.getElementById("questionText");
    const answersGrid = document.getElementById("answersGrid");
    const feedback = document.getElementById("feedback");
    const nextBtn = document.getElementById("nextBtn");
    const resetBtn = document.getElementById("resetBtn");
    const backBtn = document.getElementById("backBtn");

    const pullerLeft1 = document.getElementById("pullerLeft1");
    const pullerLeft2 = document.getElementById("pullerLeft2");
    const pullerRight1 = document.getElementById("pullerRight1");
    const pullerRight2 = document.getElementById("pullerRight2");

    const winnerName = document.getElementById("winnerName");
    const winnerMessage = document.getElementById("winnerMessage");
    const playAgainBtn = document.getElementById("playAgainBtn");
    const winnerBackBtn = document.getElementById("winnerBackBtn");

    // -----------------------------------------------------
    // 4) SIMPLE SOUND EFFECTS
    // -----------------------------------------------------
    // Uses the Web Audio API so no external sound files are needed.
    // This keeps the project self-contained in one file.
    function playTone(type = "correct") {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContextClass();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        if (type === "correct") {
          oscillator.frequency.setValueAtTime(523.25, ctx.currentTime);
          oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
          oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
        } else {
          oscillator.frequency.setValueAtTime(220, ctx.currentTime);
          oscillator.frequency.setValueAtTime(180, ctx.currentTime + 0.12);
        }

        oscillator.type = type === "correct" ? "triangle" : "sawtooth";
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.36);
      } catch (err) {
        // If sound cannot play on a device, fail silently.
        console.log("Sound could not play:", err);
      }
    }

    // -----------------------------------------------------
    // 5) HELPERS
    // -----------------------------------------------------
    function showScreen(screenToShow) {
      startScreen.classList.add("hidden");
      gameScreen.classList.add("hidden");
      winnerScreen.classList.add("hidden");
      screenToShow.classList.remove("hidden");
    }

    function shuffleArray(array) {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function loadDefaultQuestionsIntoEditor() {
      questionEditor.value = DEFAULT_QUESTIONS.join("\n");
    }

    function parseQuestionsFromEditor() {
      const lines = questionEditor.value
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const parsed = [];

      for (const line of lines) {
        const parts = line.split("|").map(part => part.trim());
        if (parts.length < 5) continue;

        parsed.push({
          prompt: parts[0],
          correct: parts[1],
          choices: [parts[1], parts[2], parts[3], parts[4]]
        });
      }

      return parsed;
    }

    function updateScoreboard() {
      team1Display.textContent = state.team1;
      team2Display.textContent = state.team2;
      team1Score.textContent = state.score1;
      team2Score.textContent = state.score2;
      roundInfo.textContent = `Round ${Math.min(state.currentRound + 1, state.totalRounds)} / ${state.totalRounds}`;

      if (state.ropePosition === 0) {
        ropeInfo.textContent = "Rope Centered";
      } else if (state.ropePosition < 0) {
        ropeInfo.textContent = `${state.team1} is pulling ahead!`;
      } else {
        ropeInfo.textContent = `${state.team2} is pulling ahead!`;
      }
    }

    function updateTurnBanner() {
      if (state.currentTeam === 1) {
        turnBanner.textContent = `${state.team1}'s Turn`;
        turnBanner.className = "turn-banner turn-team1";
      } else {
        turnBanner.textContent = `${state.team2}'s Turn`;
        turnBanner.className = "turn-banner turn-team2";
      }
    }

    function updateRope() {
      // Move rope based on ropePosition.
      // Each step equals about 7% of the screen width, capped by CSS max rope width.
      const shift = state.ropePosition * 42;
      document.documentElement.style.setProperty("--rope-shift", `${shift}px`);
    }

    function animatePull(teamNumber) {
      const leftPullers = [pullerLeft1, pullerLeft2];
      const rightPullers = [pullerRight1, pullerRight2];

      if (teamNumber === 1) {
        leftPullers.forEach(el => {
          el.classList.remove("pull-left");
          void el.offsetWidth;
          el.classList.add("pull-left");
        });
      } else {
        rightPullers.forEach(el => {
          el.classList.remove("pull-right");
          void el.offsetWidth;
          el.classList.add("pull-right");
        });
      }
    }

    function chooseQuestions() {
      let items = [...parseQuestionsFromEditor()];

      if (items.length === 0) {
        alert("Please add at least one valid question line.");
        return [];
      }

      if (randomizeInput.value === "yes") {
        items = shuffleArray(items);
      }

      // If the teacher wants more rounds than the number of questions,
      // repeat questions in a shuffled way until enough rounds exist.
      const selected = [];
      while (selected.length < state.totalRounds) {
        const batch = randomizeInput.value === "yes" ? shuffleArray(items) : [...items];
        for (const item of batch) {
          if (selected.length < state.totalRounds) {
            selected.push({
              prompt: item.prompt,
              correct: item.correct,
              choices: randomizeInput.value === "yes" ? shuffleArray(item.choices) : [...item.choices]
            });
          }
        }
      }

      return selected;
    }

    function renderQuestion() {
      state.roundLocked = false;
      nextBtn.classList.add("hidden");
      feedback.textContent = "";
      feedback.className = "feedback";

      const item = state.questions[state.currentRound];
      state.activeQuestion = item;
      questionText.textContent = item.prompt;
      answersGrid.innerHTML = "";

      item.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.textContent = choice;
        btn.addEventListener("click", () => handleAnswer(choice, btn));
        answersGrid.appendChild(btn);
      });

      updateTurnBanner();
      updateScoreboard();
      updateRope();
    }

    function handleAnswer(selectedAnswer, buttonEl) {
      if (state.roundLocked) return;
      state.roundLocked = true;

      const isCorrect = selectedAnswer === state.activeQuestion.correct;
      const buttons = [...document.querySelectorAll(".answer-btn")];
      buttons.forEach(btn => btn.disabled = true);

      if (isCorrect) {
        buttonEl.classList.add("correct-flash");
        feedback.textContent = "✅ Correct! Pull the rope!";
        feedback.className = "feedback good";
        playTone("correct");

        if (state.currentTeam === 1) {
          state.score1 += 1;
          state.ropePosition -= 1;
        } else {
          state.score2 += 1;
          state.ropePosition += 1;
        }

        animatePull(state.currentTeam);
      } else {
        buttonEl.classList.add("wrong-flash");
        feedback.textContent = `❌ Oops! Correct answer: ${state.activeQuestion.correct}`;
        feedback.className = "feedback bad";
        playTone("wrong");
      }

      updateScoreboard();
      updateRope();

      // Check instant tug-of-war win.
      if (Math.abs(state.ropePosition) >= state.ropeMax) {
        setTimeout(() => {
          endGame(true);
        }, 900);
        return;
      }

      nextBtn.classList.remove("hidden");
    }

    function nextRound() {
      state.currentRound += 1;

      if (state.currentRound >= state.totalRounds) {
        endGame(false);
        return;
      }

      // Alternate team turns.
      state.currentTeam = state.currentTeam === 1 ? 2 : 1;
      renderQuestion();
    }

    function endGame(instantWin) {
      let winnerText = "It's a Tie!";
      let messageText = "Both teams did a great job!";

      if (state.ropePosition < 0 || (!instantWin && state.score1 > state.score2)) {
        winnerText = `${state.team1} Wins!`;
        messageText = instantWin
          ? `${state.team1} pulled the rope all the way!`
          : `${state.team1} finished with more points!`;
      } else if (state.ropePosition > 0 || (!instantWin && state.score2 > state.score1)) {
        winnerText = `${state.team2} Wins!`;
        messageText = instantWin
          ? `${state.team2} pulled the rope all the way!`
          : `${state.team2} finished with more points!`;
      }

      winnerName.textContent = winnerText;
      winnerMessage.textContent = messageText;
      showScreen(winnerScreen);
    }

    function resetState() {
      state.score1 = 0;
      state.score2 = 0;
      state.currentRound = 0;
      state.currentTeam = 1;
      state.ropePosition = 0;
      state.activeQuestion = null;
      state.roundLocked = false;
      updateRope();
    }

    function startGame() {
      state.team1 = team1Input.value.trim() || "Red Team";
      state.team2 = team2Input.value.trim() || "Blue Team";
      state.totalRounds = Math.max(1, parseInt(roundsInput.value, 10) || 20);

      resetState();
      state.questions = chooseQuestions();
      if (state.questions.length === 0) return;

      showScreen(gameScreen);
      renderQuestion();
    }

    // -----------------------------------------------------
    // 6) EVENT LISTENERS
    // -----------------------------------------------------
    startBtn.addEventListener("click", startGame);
    loadDefaultBtn.addEventListener("click", loadDefaultQuestionsIntoEditor);
    nextBtn.addEventListener("click", nextRound);

    resetBtn.addEventListener("click", () => {
      if (confirm("Reset the current game?")) {
        startGame();
      }
    });

    backBtn.addEventListener("click", () => {
      showScreen(startScreen);
    });

    playAgainBtn.addEventListener("click", () => {
      startGame();
    });

    winnerBackBtn.addEventListener("click", () => {
      showScreen(startScreen);
    });

    // -----------------------------------------------------
    // 7) INITIAL LOAD
    // -----------------------------------------------------
    loadDefaultQuestionsIntoEditor();
    updateRope();
  </script>
</body>
</html>
