document.addEventListener('DOMContentLoaded', () => {
  const statusDisplay = document.getElementById('game-status');
  const resetButton = document.getElementById('reset-game');
  const startButton = document.getElementById('start-game');

  const pickXBtn = document.getElementById('pick-x');
  const pickOBtn = document.getElementById('pick-o');
  const goFirstBtn = document.getElementById('go-first');
  const aiFirstBtn = document.getElementById('ai-first');

  const video = document.getElementById('webcam');
  const canvas = document.getElementById('overlay');
  const ctx = canvas.getContext('2d');

  let gameState = {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isDraw: false,
    started: false,
    playerSymbol: 'X',
    aiSymbol: 'O',
    playerGoesFirst: true
  };

  // Mirror video and overlay
  video.style.transform = 'scaleX(-1)';
  canvas.style.transform = 'scaleX(-1)';

  // Returns the content rectangle (x,y,width,height) of the video inside the square canvas,
  // accounting for object-fit: contain letterboxing/pillarboxing.
  function getVideoContentRect() {
    const cw = canvas.width;
    const ch = canvas.height;

    // videoWidth/videoHeight are intrinsic pixel dimensions from the camera stream
    const vw = video.videoWidth || 640;
    const vh = video.videoHeight || 480;
    if (vw === 0 || vh === 0) return { x: 0, y: 0, w: cw, h: ch }; // fallback

    const contentAspect = vw / vh;
    const canvasAspect = cw / ch;

    let w, h, x, y;
    if (contentAspect > canvasAspect) {
      // Content is wider than canvas: fit width, letterbox vertically
      w = cw;
      h = cw / contentAspect;
      x = 0;
      y = (ch - h) / 2;
    } else {
      // Content is taller: fit height, pillarbox horizontally
      h = ch;
      w = ch * contentAspect;
      y = 0;
      x = (cw - w) / 2;
    }
    return { x, y, w, h };
  }

  function resizeCanvasToWrapper() {
    const rect = canvas.parentElement.getBoundingClientRect(); // .video-wrapper
    canvas.width = Math.round(rect.width);
    canvas.height = Math.round(rect.height);
    drawOverlay(gameState.board);
  }
  window.addEventListener('resize', resizeCanvasToWrapper);

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
    .then(stream => {
      video.srcObject = stream;
      video.onloadedmetadata = () => {
        resizeCanvasToWrapper(); // size canvas once video is ready
      };
    })
    .catch(err => console.error('Webcam error:', err));

  function drawOverlay(board) {
    // Mirror drawing to match mirrored video
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fit grid to the video’s visible content rect
    const rect = getVideoContentRect();
    const size = Math.min(rect.w, rect.h);           // square grid inside content
    const offsetX = rect.x + (rect.w - size) / 2;    // center grid horizontally
    const offsetY = rect.y + (rect.h - size) / 2;    // center grid vertically
    const cell = size / 3;

    // Grid lines
    ctx.strokeStyle = '#35c94b';
    ctx.lineWidth = Math.max(2, size * 0.006);
    for (let i = 1; i < 3; i++) {
      // vertical
      ctx.beginPath();
      ctx.moveTo(offsetX + i * cell, offsetY);
      ctx.lineTo(offsetX + i * cell, offsetY + size);
      ctx.stroke();
      // horizontal
      ctx.beginPath();
      ctx.moveTo(offsetX, offsetY + i * cell);
      ctx.lineTo(offsetX + size, offsetY + i * cell);
      ctx.stroke();
    }

    // Marks aligned to grid
    for (let i = 0; i < 9; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = offsetX + col * cell + cell / 2;
      const cy = offsetY + row * cell + cell / 2;
      const r = cell * 0.26;

      if (board[i] === 'X') {
        ctx.strokeStyle = '#ff3b30';
        ctx.lineWidth = Math.max(3, size * 0.01);
        ctx.beginPath();
        ctx.moveTo(cx - r, cy - r);
        ctx.lineTo(cx + r, cy + r);
        ctx.moveTo(cx + r, cy - r);
        ctx.lineTo(cx - r, cy + r);
        ctx.stroke();
      } else if (board[i] === 'O') {
        ctx.strokeStyle = '#007aff';
        ctx.lineWidth = Math.max(3, size * 0.01);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, 2 * Math.PI);
        ctx.stroke();
      }
    }
  }

  function updateGameStatus() {
    if (!gameState.started) {
      statusDisplay.innerText = `You: ${gameState.playerSymbol} • ${gameState.playerGoesFirst ? 'You go first' : 'AI goes first'}. Press Start.`;
      return;
    }
    if (gameState.winner) statusDisplay.innerText = `Winner: ${gameState.winner}`;
    else if (gameState.isDraw) statusDisplay.innerText = 'Draw.';
    else statusDisplay.innerText = `Turn: ${gameState.currentPlayer}`;
  }

  function checkForWinner() {
    const W = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a,b,c] of W) {
      const v = gameState.board[a];
      if (v && v === gameState.board[b] && v === gameState.board[c]) { gameState.winner = v; return; }
    }
    if (!gameState.board.includes(null)) gameState.isDraw = true;
  }

  function makeAIMoveIfNeeded() {
    if (gameState.currentPlayer !== gameState.aiSymbol || gameState.winner || gameState.isDraw) return;
    const choice = gameState.board.findIndex(v => v === null);
    if (choice >= 0) {
      setTimeout(() => {
        gameState.board[choice] = gameState.aiSymbol;
        checkForWinner();
        if (!gameState.winner && !gameState.isDraw) {
          gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
        }
        drawOverlay(gameState.board);
        updateGameStatus();
      }, 300);
    }
  }

  function resetGame() {
    gameState.board = Array(9).fill(null);
    gameState.currentPlayer = 'X';
    gameState.winner = null;
    gameState.isDraw = false;
    gameState.started = false;
    drawOverlay(gameState.board);
    updateGameStatus();
  }

  function startGame() {
    gameState.board = Array(9).fill(null);
    gameState.winner = null;
    gameState.isDraw = false;
    gameState.started = true;
    gameState.currentPlayer = gameState.playerGoesFirst ? gameState.playerSymbol : gameState.aiSymbol;
    drawOverlay(gameState.board);
    updateGameStatus();

    if (!gameState.playerGoesFirst) {
      const opening = 4; // center
      gameState.board[opening] = gameState.aiSymbol;
      gameState.currentPlayer = gameState.playerSymbol;
      drawOverlay(gameState.board);
      updateGameStatus();
    }
    makeAIMoveIfNeeded();
  }

  // Choices
  pickXBtn.addEventListener('click', () => {
    gameState.playerSymbol = 'X'; gameState.aiSymbol = 'O'; updateGameStatus();
  });
  pickOBtn.addEventListener('click', () => {
    gameState.playerSymbol = 'O'; gameState.aiSymbol = 'X'; updateGameStatus();
  });
  goFirstBtn.addEventListener('click', () => {
    gameState.playerGoesFirst = true; updateGameStatus();
  });
  aiFirstBtn.addEventListener('click', () => {
    gameState.playerGoesFirst = false; updateGameStatus();
  });

  // Start/reset
  startButton.addEventListener('click', startGame);
  resetButton.addEventListener('click', resetGame);

  // Initial
  resizeCanvasToWrapper();
  drawOverlay(gameState.board);
  updateGameStatus();

  // Load TM model and run predictions on webcam frames
  const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/DWkuUar_X/';
  let tmModel, tmLabels;

  // Map your Teachable Machine class names to board indices
  // Adjust these to match your model's labels exactly.
  const classToIndex = {
    'top-left': 0, 'top-middle': 1, 'top-right': 2,
    'middle-left': 3, 'center': 4, 'middle-right': 5,
    'bottom-left': 6, 'bottom-middle': 7, 'bottom-right': 8
  };

  // Gesture placement control
  const THRESH = 0.75;           // confidence threshold
  const PLACE_COOLDOWN_MS = 700; // minimum time between auto placements
  let lastPlaceAt = 0;

  async function loadTM() {
    const modelURL = MODEL_URL + 'model.json';
    const metadataURL = MODEL_URL + 'metadata.json';
    tmModel = await tmImage.load(modelURL, metadataURL);
    tmLabels = tmModel.getClassLabels();
  }

  // Draw confidence text at the top-left of the video content rect
  function drawConfidenceOverlay(label, prob) {
    const rect = getVideoContentRect(); // uses your current function
    ctx.save();
    // Mirror transform already applied in drawOverlay; apply again here
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);

    // Background pill
    const text = `${label}: ${(prob * 100).toFixed(1)}%`;
    ctx.font = '16px system-ui, Arial';
    const padding = 8;
    const metrics = ctx.measureText(text);
    const w = metrics.width + padding * 2;
    const h = 24;

    const x = rect.x + 10;
    const y = rect.y + 10;

    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, 6) : ctx.fillRect(x, y, w, h);
    ctx.fill();

    // Text
    ctx.fillStyle = '#fff';
    ctx.fillText(text, x + padding, y + h - 7);
    ctx.restore();
  }

  async function predictFrame() {
    if (!tmModel) return;
    const preds = await tmModel.predict(video);
    if (!preds || !preds.length) return;

    const top = preds.reduce((best, p) => (p.probability > best.probability ? p : best), preds[0]);

    // Redraw grid/marks, then draw confidence
    drawOverlay(gameState.board);
    drawConfidenceOverlay(top.className, top.probability);
    statusDisplay.innerText = `Detect: ${top.className} • ${(top.probability * 100).toFixed(1)}% • Turn: ${gameState.started ? gameState.currentPlayer : '—'}`;

    // Try placing a mark from gesture
    maybePlaceFromGesture(top);
  }

  function maybePlaceFromGesture(top) {
    if (!gameState.started || gameState.winner || gameState.isDraw) return;
    if (top.probability < THRESH) return;

    const idx = classToIndex[top.className];
    if (idx === undefined) return;

    // Cooldown to prevent rapid multiple placements
    const now = performance.now();
    if (now - lastPlaceAt < PLACE_COOLDOWN_MS) return;

    // Place only if cell empty
    if (gameState.board[idx] != null) return;

    // Place current player's symbol at the detected cell
    gameState.board[idx] = gameState.currentPlayer;
    lastPlaceAt = now;

    checkForWinner();
    if (!gameState.winner && !gameState.isDraw) {
      gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    }

    drawOverlay(gameState.board);
    updateGameStatus();
    makeAIMoveIfNeeded();
  }

  // Start TM after webcam is ready
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
    .then(stream => {
      video.srcObject = stream;
      video.onloadedmetadata = async () => {
        resizeCanvasToWrapper();
        await loadTM();
        const loop = () => { predictFrame(); requestAnimationFrame(loop); };
        loop();
      };
    })
    .catch(err => console.error('Webcam error:', err));
});