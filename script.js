class PokemonGame {
    constructor() {
        this.currentPokemon = null;
        this.unlockedIds = JSON.parse(localStorage.getItem('pokemonW_unlocked')) || [];

        // DOM Elements
        this.screens = {
            home: document.getElementById('homeScreen'),
            quiz: document.getElementById('quizScreen'),
            result: document.getElementById('resultScreen'),
            pokedex: document.getElementById('pokedexScreen')
        };

        this.ui = {
            quizImage: document.getElementById('quizImage'),
            quizHint: document.getElementById('quizHint'),
            answerInput: document.getElementById('answerInput'),
            wrongControls: document.getElementById('wrongControls'), // NEW
            resultImage: document.getElementById('resultImage'),
            resultName: document.getElementById('resultName'),
            resultDesc: document.getElementById('resultDesc'),
            evolutionChain: document.getElementById('evolutionChain'),
            pokedexGrid: document.getElementById('pokedexGrid'),
            pokedexCount: document.getElementById('pokedexCount'),
            homeBtn: document.getElementById('homeBtn'),
            collectBtn: document.getElementById('collectBtn') // To change text if given up
        };

        this.init();
    }

    init() {
        this.ui.homeBtn.addEventListener('click', () => this.toHome());
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(el => el.classList.remove('active'));
        this.screens[screenName].classList.add('active');
        this.ui.homeBtn.style.display = screenName === 'home' ? 'none' : 'flex';
    }

    start() {
        this.nextPokemon();
    }

    nextPokemon() {
        const randomIndex = Math.floor(Math.random() * pokemonData.length);
        this.currentPokemon = pokemonData[randomIndex];

        // Reset UI state
        this.ui.quizImage.src = getPokemonImage(this.currentPokemon.id);
        this.ui.quizImage.classList.add('hidden');
        this.ui.quizHint.textContent = this.currentPokemon.desc;
        this.ui.answerInput.value = '';
        this.ui.answerInput.placeholder = "포켓몬 이름을 입력해!";
        this.ui.answerInput.disabled = false;

        // Hide wrong controls
        this.ui.wrongControls.style.display = 'none';

        this.showScreen('quiz');
        this.ui.answerInput.focus();
    }

    checkAnswer() {
        const userGuess = this.ui.answerInput.value.trim();
        if (!userGuess) return;

        const normalizedGuess = userGuess.replace(/\s+/g, '');
        const correctName = this.currentPokemon.name.replace(/\s+/g, '');

        if (normalizedGuess === correctName) {
            this.showResult(true); // Win
        } else {
            this.handleWrongAnswer();
        }
    }

    handleWrongAnswer() {
        this.shakeScreen();
        this.ui.answerInput.value = '';
        this.ui.answerInput.placeholder = "틀렸어... 다시 해볼까?";

        // Show controls
        this.ui.wrongControls.style.display = 'flex';
    }

    retry() {
        // Just focus input and hide controls maybe? Or keep them?
        // Let's hide controls and let them try again fresh visually
        this.ui.wrongControls.style.display = 'none';
        this.ui.answerInput.focus();
    }

    giveUp() {
        this.showResult(false); // Lose/Give up
    }

    shakeScreen() {
        this.screens.quiz.classList.add('shake');
        setTimeout(() => {
            this.screens.quiz.classList.remove('shake');
        }, 500);
    }

    showResult(isWin) {
        // Unlock logic
        if (isWin) {
            if (!this.unlockedIds.includes(this.currentPokemon.id)) {
                this.unlockedIds.push(this.currentPokemon.id);
                localStorage.setItem('pokemonW_unlocked', JSON.stringify(this.unlockedIds));
            }
            this.triggerConfetti();
            this.ui.resultTitle = document.querySelector('.result-title');
            this.ui.resultTitle.textContent = "정답입니다!";
            this.ui.resultTitle.style.color = "var(--primary-red)";
            this.ui.collectBtn.textContent = "도감에 저장하고 다음으로!";
        } else {
            // Give up
            this.ui.resultTitle = document.querySelector('.result-title');
            this.ui.resultTitle.textContent = "아쉬워요...";
            this.ui.resultTitle.style.color = "#666";
            this.ui.collectBtn.textContent = "다음 문제 풀기 (도감 저장 안됨)";
        }

        // Render Result
        this.ui.resultImage.src = getPokemonImage(this.currentPokemon.id);
        this.ui.resultName.textContent = this.currentPokemon.name;
        this.ui.resultDesc.textContent = this.currentPokemon.desc;

        this.renderEvolution();

        this.showScreen('result');
    }

    renderEvolution() {
        this.ui.evolutionChain.innerHTML = '';

        this.currentPokemon.evolution.forEach((evo, index) => {
            if (index > 0) {
                const arrow = document.createElement('div');
                arrow.className = 'evo-arrow';
                arrow.textContent = '▶';
                this.ui.evolutionChain.appendChild(arrow);
            }

            const item = document.createElement('div');
            item.className = 'evo-item';

            const imgUrl = evo.image ? evo.image : getPokemonImage(evo.id);

            const img = document.createElement('img');
            img.src = imgUrl;

            const name = document.createElement('span');
            name.textContent = evo.name;

            item.appendChild(img);
            item.appendChild(name);
            this.ui.evolutionChain.appendChild(item);
        });
    }

    showPokedex() {
        this.ui.pokedexGrid.innerHTML = '';
        this.ui.pokedexCount.textContent = `모은 포켓몬: ${this.unlockedIds.length} / ${pokemonData.length}`;

        pokemonData.forEach(poke => {
            const isUnlocked = this.unlockedIds.includes(poke.id);

            const card = document.createElement('div');
            card.className = `pokedex-item ${isUnlocked ? '' : 'locked'}`;

            const img = document.createElement('img');
            img.src = getPokemonImage(poke.id);

            const name = document.createElement('span');
            name.textContent = isUnlocked ? poke.name : '???';

            card.appendChild(img);
            card.appendChild(name);
            this.ui.pokedexGrid.appendChild(card);
        });

        this.showScreen('pokedex');
    }

    resetPokedex() {
        if (confirm("정말 모든 도감을 삭제할까요?")) {
            this.unlockedIds = [];
            localStorage.setItem('pokemonW_unlocked', JSON.stringify(this.unlockedIds));
            this.showPokedex();
        }
    }

    toHome() {
        this.showScreen('home');
    }

    triggerConfetti() {
        console.log("Confetti!");
    }
}

const game = new PokemonGame();
