 const GAME_CONFIG = {
      normal: { pairs: 8, unflipDelay: 800, columns: 4 },
      hard: { pairs: 12, unflipDelay: 400, columns: 6 }
    };

    const languages = [
      { name: 'JavaScript', explanation: 'JavaScript é a principal linguagem da web. Permite criar interfaces interativas no navegador e também é usada no backend com Node.js.' },
      { name: 'Python', explanation: 'Python é conhecida pela simplicidade e legibilidade. Muito usada em dados, automação, IA e backend.' },
      { name: 'Java', explanation: 'Java é amplamente utilizada em sistemas corporativos, aplicações backend robustas e desenvolvimento Android.' },
      { name: 'C#', explanation: 'C# é a linguagem principal do ecossistema .NET, muito usada em aplicações Windows, web e jogos com Unity.' },
      { name: 'PHP', explanation: 'PHP é uma linguagem backend focada na web, extremamente popular em sites e sistemas como WordPress.' },
      { name: 'Go', explanation: 'Go foi criada pelo Google e é focada em alta performance, concorrência e simplicidade.' },
      { name: 'Ruby', explanation: 'Ruby prioriza produtividade e legibilidade, sendo famosa pelo framework Ruby on Rails.' },
      { name: 'TypeScript', explanation: 'TypeScript é uma evolução do JavaScript com tipagem estática, trazendo mais segurança ao código.' },
      { name: 'Rust', explanation: 'Rust foca em performance e segurança de memória, sendo muito usada em sistemas críticos.' },
      { name: 'Kotlin', explanation: 'Kotlin é a linguagem moderna oficial para desenvolvimento Android, interoperável com Java.' },
      { name: 'Swift', explanation: 'Swift é a linguagem criada pela Apple para desenvolvimento de apps iOS e macOS.' },
      { name: 'C++', explanation: 'C++ é usada em sistemas de alto desempenho como jogos, engines gráficas e sistemas operacionais.' },
      { name: 'Dart', explanation: 'Dart é a linguagem usada pelo Flutter para criar aplicações multiplataforma.' }
    ];

    const grid = document.getElementById('grid');
    const movesEl = document.getElementById('moves');
    const timeEl = document.getElementById('time');
    const resetBtn = document.getElementById('reset');
    const winsEl = document.getElementById('wins');
    const winOverlay = document.getElementById('winOverlay');
    const playAgainBtn = document.getElementById('playAgain');
    const difficultySelect = document.getElementById('difficulty');

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let moves = 0;
    let time = 0;
    let timer = null;
    let matchedPairs = 0;
    let firstMatchLanguage = null;
    let difficulty = 'normal';
    let wins = Number(localStorage.getItem('wins')) || 0;

    winsEl.textContent = wins;

    function shuffle(array) {
      return [...array].sort(() => Math.random() - 0.5);
    }

    function startTimer() {
      if (timer) return;
      timer = setInterval(() => {
        time++;
        timeEl.textContent = time;
      }, 1000);
    }

    function createCards() {
      grid.innerHTML = '';
      firstCard = null;
      secondCard = null;
      lockBoard = false;
      matchedPairs = 0;
      firstMatchLanguage = null;

      const config = GAME_CONFIG[difficulty];
      grid.style.gridTemplateColumns = `repeat(${config.columns}, 1fr)`;

      const selected = shuffle(languages).slice(0, config.pairs);
      const cards = shuffle([...selected, ...selected]);

      cards.forEach(lang => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.name = lang.name;

        card.innerHTML = `
          <div class="card-face back">?</div>
          <div class="card-face front">${lang.name}</div>
        `;

        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
      });
    }

    function flipCard(card) {
      if (lockBoard) return;
      if (card === firstCard) return;

      startTimer();
      card.classList.add('flipped');

      if (!firstCard) {
        firstCard = card;
        return;
      }

      secondCard = card;
      moves++;
      movesEl.textContent = moves;

      checkMatch();
    }

    function checkMatch() {
      const isMatch = firstCard.dataset.name === secondCard.dataset.name;
      isMatch ? handleMatch() : unflipCards();
    }

    function handleMatch() {
      matchedPairs++;

      if (!firstMatchLanguage) {
        firstMatchLanguage = languages.find(l => l.name === firstCard.dataset.name);
      }

      resetTurn();

      if (matchedPairs === GAME_CONFIG[difficulty].pairs) {
        endGame();
      }
    }

    function unflipCards() {
      lockBoard = true;
      const delay = GAME_CONFIG[difficulty].unflipDelay;

      setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetTurn();
      }, delay);
    }

    function resetTurn() {
      [firstCard, secondCard, lockBoard] = [null, null, false];
    }

    function resetGame() {
      clearInterval(timer);
      timer = null;
      time = 0;
      moves = 0;
      timeEl.textContent = 0;
      movesEl.textContent = 0;
      createCards();
    }

    function endGame() {
      clearInterval(timer);
      wins++;
      localStorage.setItem('wins', wins);
      winsEl.textContent = wins;

      const summaryEl = document.getElementById('summary');
      summaryEl.innerHTML = '';

      if (firstMatchLanguage) {
        summaryEl.innerHTML = `<strong>${firstMatchLanguage.name}</strong><br><br>${firstMatchLanguage.explanation}`;
      }

      winOverlay.classList.add('active');
    }

    difficultySelect.addEventListener('change', e => {
      difficulty = e.target.value;
      resetGame();
    });

    resetBtn.addEventListener('click', resetGame);

    playAgainBtn.addEventListener('click', () => {
      winOverlay.classList.remove('active');
      resetGame();
    });

    createCards();