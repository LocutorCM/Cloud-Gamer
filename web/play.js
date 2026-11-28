(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const statusEl = document.getElementById('status');
  const size = 20;
  const cells = canvas.width / size;
  let snake, food, direction, nextDirection, score, timer, running, over;

  const bestKey = 'cloud-gamer-snake-best';
  bestEl.textContent = localStorage.getItem(bestKey) || '0';

  function reset() {
    clearInterval(timer);
    snake = [{x: 10, y: 10}, {x: 9, y: 10}, {x: 8, y: 10}];
    direction = {x: 1, y: 0};
    nextDirection = {x: 1, y: 0};
    score = 0;
    running = false;
    over = false;
    scoreEl.textContent = '0';
    placeFood();
    draw();
    statusEl.textContent = 'LISTO PARA JUGAR';
  }

  function placeFood() {
    do {
      food = {x: Math.floor(Math.random() * cells), y: Math.floor(Math.random() * cells)};
    } while (snake.some(part => part.x === food.x && part.y === food.y));
  }

  function start() {
    if (over) reset();
    if (running) return;
    running = true;
    statusEl.textContent = 'EN JUEGO';
    clearInterval(timer);
    timer = setInterval(tick, 115);
  }

  function pause() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    statusEl.textContent = 'PAUSADO';
    drawOverlay('PAUSADO', 'Pulsa Jugar para continuar');
  }

  function end() {
    running = false;
    over = true;
    clearInterval(timer);
    statusEl.textContent = 'FIN DE LA PARTIDA';
    const best = Math.max(score, Number(localStorage.getItem(bestKey) || 0));
    localStorage.setItem(bestKey, String(best));
    bestEl.textContent = String(best);
    drawOverlay('¡FIN DEL JUEGO!', 'Pulsa Reiniciar para intentarlo otra vez');
  }

  function tick() {
    direction = nextDirection;
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};
    const ate = head.x === food.x && head.y === food.y;
    const body = ate ? snake : snake.slice(0, -1);
    if (head.x < 0 || head.y < 0 || head.x >= cells || head.y >= cells ||
        body.some(part => part.x === head.x && part.y === head.y)) {
      end();
      return;
    }
    snake.unshift(head);
    if (ate) {
      score += 10;
      scoreEl.textContent = String(score);
      placeFood();
    } else {
      snake.pop();
    }
    draw();
  }

  function draw() {
    ctx.fillStyle = '#080f1d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(115,145,185,.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath(); ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size); ctx.stroke();
    }
    ctx.fillStyle = '#ffca72';
    ctx.shadowColor = '#ffca72'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(food.x * size + size / 2, food.y * size + size / 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    snake.forEach((part, index) => {
      ctx.fillStyle = index === 0 ? '#8af0d6' : '#4a9dba';
      ctx.beginPath(); ctx.roundRect(part.x * size + 2, part.y * size + 2, size - 4, size - 4, 5); ctx.fill();
    });
  }

  function drawOverlay(title, subtitle) {
    draw();
    ctx.fillStyle = 'rgba(5,10,20,.72)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#eef3ff';
    ctx.font = '700 32px system-ui';
    ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 8);
    ctx.fillStyle = '#9aa9c1';
    ctx.font = '16px system-ui';
    ctx.fillText(subtitle, canvas.width / 2, canvas.height / 2 + 27);
  }

  function steer(dir) {
    const map = {
      up: {x: 0, y: -1}, down: {x: 0, y: 1},
      left: {x: -1, y: 0}, right: {x: 1, y: 0}
    };
    const candidate = map[dir];
    if (!candidate || (candidate.x === -direction.x && candidate.y === -direction.y)) return;
    nextDirection = candidate;
    if (!running && !over) start();
  }

  document.addEventListener('keydown', event => {
    const keys = {ArrowUp:'up', w:'up', W:'up', ArrowDown:'down', s:'down', S:'down',
      ArrowLeft:'left', a:'left', A:'left', ArrowRight:'right', d:'right', D:'right'};
    if (keys[event.key]) { event.preventDefault(); steer(keys[event.key]); }
    if (event.code === 'Space') { event.preventDefault(); running ? pause() : start(); }
  });
  document.querySelectorAll('[data-dir]').forEach(button => {
    button.addEventListener('click', () => steer(button.dataset.dir));
  });
  document.getElementById('startBtn').addEventListener('click', start);
  document.getElementById('pauseBtn').addEventListener('click', pause);
  document.getElementById('restartBtn').addEventListener('click', () => { reset(); start(); });
  reset();
})();