// Marvel Quiz Game - Complete Implementation

class MarvelQuiz {
    constructor() {
        this.questions = {
            easy: [
                {
                    question: "What is the real name of Spider-Man?",
                    answers: ["Peter Parker", "Tony Stark", "Bruce Wayne", "Clark Kent"],
                    correct: 0,
                    explanation: "Spider-Man's alter ego is Peter Parker, a photographer from Queens, New York."
                },
                {
                    question: "Which Infinity Stone is hidden on Vormir?",
                    answers: ["Time Stone", "Soul Stone", "Reality Stone", "Power Stone"],
                    correct: 1,
                    explanation: "The Soul Stone is hidden on Vormir and requires the sacrifice of someone you love to obtain it."
                },
                {
                    question: "What is Captain America's shield made of?",
                    answers: ["Steel", "Titanium", "Vibranium", "Adamantium"],
                    correct: 2,
                    explanation: "Captain America's shield is made of Vibranium, a rare metal from Wakanda."
                },
                {
                    question: "Who is the God of Thunder?",
                    answers: ["Loki", "Odin", "Thor", "Heimdall"],
                    correct: 2,
                    explanation: "Thor is the Asgardian God of Thunder and wielder of the hammer Mjolnir."
                },
                {
                    question: "What does S.H.I.E.L.D. stand for?",
                    answers: ["Strategic Homeland Intervention, Enforcement and Logistics Division", "Super Human Intelligence and Emergency Law Department", "Strategic Heroes Intelligence and Emergency League Division", "Supreme Headquarters International Espionage Law-Enforcement"],
                    correct: 0,
                    explanation: "S.H.I.E.L.D. stands for Strategic Homeland Intervention, Enforcement and Logistics Division."
                },
                {
                    question: "What is Iron Man's real name?",
                    answers: ["Bruce Banner", "Steve Rogers", "Tony Stark", "Clint Barton"],
                    correct: 2,
                    explanation: "Iron Man is Tony Stark, a billionaire inventor and philanthropist."
                },
                {
                    question: "Where is Wakanda located?",
                    answers: ["South America", "Africa", "Asia", "Europe"],
                    correct: 1,
                    explanation: "Wakanda is a fictional African nation, home to Black Panther and rich in Vibranium."
                },
                {
                    question: "Who is the leader of the Guardians of the Galaxy?",
                    answers: ["Rocket Raccoon", "Gamora", "Star-Lord", "Drax"],
                    correct: 2,
                    explanation: "Star-Lord (Peter Quill) is the leader of the Guardians of the Galaxy."
                },
                {
                    question: "What color is the Hulk?",
                    answers: ["Blue", "Green", "Red", "Purple"],
                    correct: 1,
                    explanation: "The Hulk is green due to gamma radiation exposure."
                },
                {
                    question: "Who is Thor's brother?",
                    answers: ["Odin", "Balder", "Loki", "Heimdall"],
                    correct: 2,
                    explanation: "Loki is Thor's adopted brother and the God of Mischief."
                }
            ],
            normal: [
                {
                    question: "In which movie did Spider-Man first appear in the Marvel Cinematic Universe?",
                    answers: ["Spider-Man: Homecoming", "Captain America: Civil War", "Avengers: Infinity War", "Spider-Man: Far From Home"],
                    correct: 1,
                    explanation: "Spider-Man first appeared in the MCU in Captain America: Civil War (2016)."
                },
                {
                    question: "What is the name of Thor's hammer?",
                    answers: ["Stormbreaker", "Mjolnir", "Gungnir", "Hofund"],
                    correct: 1,
                    explanation: "Thor's hammer is called Mjolnir, forged by the dwarves of Nidavellir."
                },
                {
                    question: "Who killed Tony Stark's parents?",
                    answers: ["Red Skull", "Winter Soldier", "Loki", "Ultron"],
                    correct: 1,
                    explanation: "The Winter Soldier (Bucky Barnes) killed Tony Stark's parents while under HYDRA's control."
                },
                {
                    question: "What is the real name of the Winter Soldier?",
                    answers: ["Sam Wilson", "Bucky Barnes", "John Walker", "Isaiah Bradley"],
                    correct: 1,
                    explanation: "The Winter Soldier is James Buchanan 'Bucky' Barnes, Steve Rogers' childhood friend."
                },
                {
                    question: "In Guardians of the Galaxy, what does Peter Quill call himself?",
                    answers: ["Star-Prince", "Star-Lord", "Galaxy Guard", "Space Ranger"],
                    correct: 1,
                    explanation: "Peter Quill calls himself Star-Lord, though others often don't recognize the name."
                },
                {
                    question: "Who is the Red Skull?",
                    answers: ["Johann Schmidt", "Heinrich Zemo", "Wolfgang von Strucker", "Arnim Zola"],
                    correct: 0,
                    explanation: "The Red Skull is Johann Schmidt, the first successful test subject of the Super Soldier Serum."
                },
                {
                    question: "What is the name of Black Widow's sister?",
                    answers: ["Natasha", "Yelena", "Melina", "Antonia"],
                    correct: 1,
                    explanation: "Yelena Belova is Natasha Romanoff's (Black Widow's) sister figure from the Red Room."
                },
                {
                    question: "Which Infinity Stone was in Loki's scepter?",
                    answers: ["Space Stone", "Mind Stone", "Reality Stone", "Power Stone"],
                    correct: 1,
                    explanation: "The Mind Stone was housed in Loki's scepter and later placed in Vision's forehead."
                },
                {
                    question: "What is the name of the AI that helps Tony Stark?",
                    answers: ["FRIDAY", "KAREN", "JARVIS", "EDITH"],
                    correct: 2,
                    explanation: "J.A.R.V.I.S. (Just A Rather Very Intelligent System) is Tony Stark's original AI assistant."
                },
                {
                    question: "Who becomes the new Captain America after Steve Rogers?",
                    answers: ["Bucky Barnes", "John Walker", "Sam Wilson", "Isaiah Bradley"],
                    correct: 2,
                    explanation: "Sam Wilson (Falcon) becomes the new Captain America after Steve Rogers retires."
                }
            ],
            hard: [
                {
                    question: "What does the H.Y.D.R.A. acronym stand for?",
                    answers: ["Hierarchical Yet Dynamic Ruthless Authority", "It's not an acronym, just a name", "Highly Yielding Data Reconnaissance Alliance", "Hybrid Yielding Dynamic Research Authority"],
                    correct: 1,
                    explanation: "HYDRA is not an acronym - it's named after the mythological creature with many heads that regrow when cut off."
                },
                {
                    question: "In the comics, what is Wolverine's real name?",
                    answers: ["James Howlett", "Logan Smith", "Wade Wilson", "Scott Summers"],
                    correct: 0,
                    explanation: "Wolverine's birth name is James Howlett, though he's commonly known as Logan."
                },
                {
                    question: "What is the name of the dimension ruled by Dormammu?",
                    answers: ["Mirror Dimension", "Quantum Realm", "Dark Dimension", "Astral Plane"],
                    correct: 2,
                    explanation: "Dormammu rules the Dark Dimension, a realm beyond time where he draws his power from."
                },
                {
                    question: "Who was the first character to lift Thor's hammer other than Thor in the MCU?",
                    answers: ["Captain America", "Vision", "Jane Foster", "Odin"],
                    correct: 1,
                    explanation: "Vision was the first to lift Mjolnir in Age of Ultron, proving his worthiness to the Avengers."
                },
                {
                    question: "What is the name of the treaty that regulates the Avengers?",
                    answers: ["Sokovia Accords", "Avengers Agreement", "Hero Registration Act", "Superhuman Registration Act"],
                    correct: 0,
                    explanation: "The Sokovia Accords were created to regulate and control the Avengers' activities worldwide."
                },
                {
                    question: "In the comics, who founded the X-Men?",
                    answers: ["Magneto", "Professor X", "Cyclops", "Jean Grey"],
                    correct: 1,
                    explanation: "Professor Charles Xavier (Professor X) founded the X-Men to protect mutants and humans alike."
                },
                {
                    question: "What is the name of the cosmic entity that Galactus serves?",
                    answers: ["Eternity", "Death", "The Living Tribunal", "None, Galactus serves no one"],
                    correct: 3,
                    explanation: "Galactus is a cosmic entity who serves no one - he is the Devourer of Worlds, driven by an insatiable hunger."
                },
                {
                    question: "Which Marvel character has the ability to manipulate probability?",
                    answers: ["Scarlet Witch", "Domino", "Both Scarlet Witch and Domino", "Doctor Strange"],
                    correct: 2,
                    explanation: "Both Scarlet Witch (through chaos magic) and Domino (through her mutant power) can manipulate probability."
                },
                {
                    question: "What is the real name of the villainous Taskmaster in the Black Widow movie?",
                    answers: ["Melina Vostokoff", "Antonia Dreykov", "Yelena Belova", "Alexei Shostakov"],
                    correct: 1,
                    explanation: "Taskmaster in the Black Widow movie is revealed to be Antonia Dreykov, daughter of General Dreykov."
                },
                {
                    question: "In the comics, what metal is bonded to Wolverine's skeleton?",
                    answers: ["Vibranium", "Uru", "Adamantium", "Carbonadium"],
                    correct: 2,
                    explanation: "Adamantium is the virtually indestructible metal bonded to Wolverine's skeleton and claws."
                }
            ]
        };

        this.gameState = {
            difficulty: 'easy',
            questionCount: 5,
            currentQuestionIndex: 0,
            score: 0,
            correctAnswers: 0,
            incorrectAnswers: 0,
            selectedQuestions: [],
            timerEnabled: true,
            timeRemaining: 30,
            timerInterval: null,
            audioEnabled: true
        };

        this.sounds = {
            click: null,
            correct: null,
            incorrect: null,
            gameStart: null,
            gameEnd: null
        };

        this.init();
    }

    init() {
        this.initAudio();
        this.bindEvents();
        this.showScreen('startScreen');
    }

    initAudio() {
        // Create audio context for sound effects
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.generateSoundEffects();
        } catch (error) {
            console.log('Audio not supported, continuing without sound effects');
            this.gameState.audioEnabled = false;
        }
    }

    generateSoundEffects() {
        if (!this.audioContext) return;

        // Generate click sound
        this.sounds.click = this.createTone(800, 0.1, 'sine');
        
        // Generate correct answer sound
        this.sounds.correct = this.createTone(440, 0.3, 'sine', [
            { freq: 440, time: 0 },
            { freq: 554.37, time: 0.15 },
            { freq: 659.25, time: 0.3 }
        ]);
        
        // Generate incorrect answer sound
        this.sounds.incorrect = this.createTone(220, 0.3, 'sawtooth');
        
        // Generate game start sound
        this.sounds.gameStart = this.createTone(523.25, 0.5, 'triangle');
        
        // Generate game end sound
        this.sounds.gameEnd = this.createTone(349.23, 0.8, 'sine', [
            { freq: 349.23, time: 0 },
            { freq: 392.00, time: 0.2 },
            { freq: 440.00, time: 0.4 },
            { freq: 523.25, time: 0.6 },
            { freq: 659.25, time: 0.8 }
        ]);
    }

    createTone(frequency, duration, waveform, sequence = null) {
        return () => {
            if (!this.audioContext || !this.gameState.audioEnabled) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.type = waveform;
            
            if (sequence) {
                // Play a sequence of tones
                sequence.forEach(({ freq, time }) => {
                    oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime + time);
                });
            } else {
                oscillator.frequency.value = frequency;
            }

            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.01);
            gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + duration);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration);
        };
    }

    playSound(soundName) {
        if (this.sounds[soundName] && this.gameState.audioEnabled) {
            try {
                this.sounds[soundName]();
            } catch (error) {
                console.log('Error playing sound:', error);
            }
        }
    }

    bindEvents() {
        // Start screen events
        document.getElementById('startQuizBtn').addEventListener('click', () => {
            this.playSound('click');
            this.showScreen('setupScreen');
        });

        // Setup screen events
        this.bindDifficultyButtons();
        this.bindQuestionCountButtons();
        this.bindTimerToggle();

        document.getElementById('backToStartBtn').addEventListener('click', () => {
            this.playSound('click');
            this.showScreen('startScreen');
        });

        document.getElementById('beginQuizBtn').addEventListener('click', () => {
            this.playSound('gameStart');
            this.startQuiz();
        });

        // Quiz screen events
        document.getElementById('nextQuestionBtn').addEventListener('click', () => {
            this.playSound('click');
            this.nextQuestion();
        });

        // Results screen events
        document.getElementById('playAgainBtn').addEventListener('click', () => {
            this.playSound('click');
            this.resetGame();
            this.startQuiz();
        });

        document.getElementById('newGameBtn').addEventListener('click', () => {
            this.playSound('click');
            this.resetGame();
            this.showScreen('startScreen');
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const activeElement = document.activeElement;
                if (activeElement && (activeElement.classList.contains('btn') || activeElement.classList.contains('answer-btn'))) {
                    e.preventDefault();
                    activeElement.click();
                }
            }
        });
    }

    bindDifficultyButtons() {
        const difficultyButtons = document.querySelectorAll('.btn-difficulty');
        difficultyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.playSound('click');
                difficultyButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.gameState.difficulty = btn.dataset.difficulty;
            });
        });
    }

    bindQuestionCountButtons() {
        const countButtons = document.querySelectorAll('.btn-count');
        countButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.playSound('click');
                countButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.gameState.questionCount = parseInt(btn.dataset.count);
            });
        });
    }

    bindTimerToggle() {
        const timerToggle = document.getElementById('timerToggle');
        timerToggle.addEventListener('change', () => {
            this.playSound('click');
            this.gameState.timerEnabled = timerToggle.checked;
        });
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        document.getElementById(screenId).classList.add('active');

        // Focus management for accessibility
        setTimeout(() => {
            const firstButton = document.querySelector(`#${screenId} .btn`);
            if (firstButton) {
                firstButton.focus();
            }
        }, 100);
    }

    startQuiz() {
        this.showScreen('loadingScreen');
        
        // Simulate loading time
        setTimeout(() => {
            this.prepareQuestions();
            this.resetQuizState();
            this.showScreen('quizScreen');
            this.displayQuestion();
        }, 1500);
    }

    prepareQuestions() {
        const availableQuestions = [...this.questions[this.gameState.difficulty]];
        this.gameState.selectedQuestions = [];

        // Randomly select questions
        for (let i = 0; i < this.gameState.questionCount && availableQuestions.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableQuestions.length);
            this.gameState.selectedQuestions.push(availableQuestions.splice(randomIndex, 1)[0]);
        }

        // If we don't have enough questions, fill with random ones
        while (this.gameState.selectedQuestions.length < this.gameState.questionCount) {
            const allQuestions = this.questions[this.gameState.difficulty];
            const randomQuestion = allQuestions[Math.floor(Math.random() * allQuestions.length)];
            this.gameState.selectedQuestions.push({...randomQuestion});
        }
    }

    resetQuizState() {
        this.gameState.currentQuestionIndex = 0;
        this.gameState.score = 0;
        this.gameState.correctAnswers = 0;
        this.gameState.incorrectAnswers = 0;
        this.clearTimer();
    }

    resetGame() {
        this.resetQuizState();
        
        // Reset UI selections
        document.querySelector('.btn-difficulty.active').classList.remove('active');
        document.querySelector('[data-difficulty="easy"]').classList.add('active');
        
        document.querySelector('.btn-count.active').classList.remove('active');
        document.querySelector('[data-count="5"]').classList.add('active');
        
        document.getElementById('timerToggle').checked = true;
        
        // Reset game state
        this.gameState.difficulty = 'easy';
        this.gameState.questionCount = 5;
        this.gameState.timerEnabled = true;
    }

    displayQuestion() {
        const currentQuestion = this.gameState.selectedQuestions[this.gameState.currentQuestionIndex];
        
        // Update progress
        this.updateProgress();
        
        // Update question display
        document.getElementById('questionText').textContent = currentQuestion.question;
        
        // Create answer buttons
        const answersContainer = document.getElementById('answersContainer');
        answersContainer.innerHTML = '';
        
        currentQuestion.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.textContent = answer;
            button.dataset.index = index;
            button.addEventListener('click', () => this.selectAnswer(index));
            answersContainer.appendChild(button);
        });
        
        // Hide feedback container
        document.getElementById('feedbackContainer').style.display = 'none';
        
        // Start timer if enabled
        if (this.gameState.timerEnabled) {
            this.startTimer();
        } else {
            document.getElementById('timerDisplay').style.display = 'none';
        }

        // Add entrance animation
        answersContainer.style.opacity = '0';
        answersContainer.style.transform = 'translateY(20px)';
        setTimeout(() => {
            answersContainer.style.transition = 'all 0.5s ease';
            answersContainer.style.opacity = '1';
            answersContainer.style.transform = 'translateY(0)';
        }, 100);
    }

    updateProgress() {
        const questionNumber = this.gameState.currentQuestionIndex + 1;
        const totalQuestions = this.gameState.questionCount;
        
        document.getElementById('questionNumber').textContent = questionNumber;
        document.getElementById('totalQuestions').textContent = totalQuestions;
        document.getElementById('currentScore').textContent = this.gameState.score;
        
        const progressPercentage = (questionNumber / totalQuestions) * 100;
        document.getElementById('progressFill').style.width = `${progressPercentage}%`;
    }

    startTimer() {
        if (!this.gameState.timerEnabled) return;
        
        this.gameState.timeRemaining = 30;
        document.getElementById('timerDisplay').style.display = 'flex';
        
        this.gameState.timerInterval = setInterval(() => {
            this.gameState.timeRemaining--;
            const timeDisplay = document.getElementById('timeRemaining');
            timeDisplay.textContent = this.gameState.timeRemaining;
            
            // Update timer styling based on remaining time
            if (this.gameState.timeRemaining <= 5) {
                timeDisplay.classList.add('timer-danger');
            } else if (this.gameState.timeRemaining <= 10) {
                timeDisplay.classList.add('timer-warning');
            } else {
                timeDisplay.classList.remove('timer-warning', 'timer-danger');
            }
            
            if (this.gameState.timeRemaining <= 0) {
                this.selectAnswer(-1); // Time's up - no answer selected
            }
        }, 1000);
    }

    clearTimer() {
        if (this.gameState.timerInterval) {
            clearInterval(this.gameState.timerInterval);
            this.gameState.timerInterval = null;
        }
        
        const timeDisplay = document.getElementById('timeRemaining');
        if (timeDisplay) {
            timeDisplay.classList.remove('timer-warning', 'timer-danger');
        }
    }

    selectAnswer(selectedIndex) {
        this.clearTimer();
        
        const currentQuestion = this.gameState.selectedQuestions[this.gameState.currentQuestionIndex];
        const answerButtons = document.querySelectorAll('.answer-btn');
        const isCorrect = selectedIndex === currentQuestion.correct;
        const timeUp = selectedIndex === -1;
        
        // Disable all answer buttons
        answerButtons.forEach(btn => btn.classList.add('disabled'));
        
        if (!timeUp) {
            // Highlight selected answer
            answerButtons[selectedIndex].classList.add(isCorrect ? 'correct' : 'incorrect');
        }
        
        // Always show correct answer
        answerButtons[currentQuestion.correct].classList.add('correct');
        
        // Update score and statistics
        if (isCorrect) {
            this.gameState.score += this.getPointsForDifficulty();
            this.gameState.correctAnswers++;
            this.playSound('correct');
        } else {
            this.gameState.incorrectAnswers++;
            this.playSound('incorrect');
        }
        
        // Show feedback
        this.showFeedback(isCorrect, timeUp, currentQuestion.explanation);
        
        // Update score display
        document.getElementById('currentScore').textContent = this.gameState.score;
    }

    getPointsForDifficulty() {
        const points = {
            easy: 10,
            normal: 20,
            hard: 30
        };
        return points[this.gameState.difficulty];
    }

    showFeedback(isCorrect, timeUp, explanation) {
        const feedbackContainer = document.getElementById('feedbackContainer');
        const feedbackMessage = document.getElementById('feedbackMessage');
        const feedbackExplanation = document.getElementById('feedbackExplanation');
        const nextBtn = document.getElementById('nextQuestionBtn');
        
        if (timeUp) {
            feedbackMessage.textContent = "Time's Up! ⏰";
            feedbackMessage.className = 'feedback-message incorrect';
        } else if (isCorrect) {
            feedbackMessage.textContent = "Correct! 🎉";
            feedbackMessage.className = 'feedback-message correct';
        } else {
            feedbackMessage.textContent = "Incorrect! ❌";
            feedbackMessage.className = 'feedback-message incorrect';
        }
        
        feedbackExplanation.textContent = explanation;
        
        // Update button text for last question
        if (this.gameState.currentQuestionIndex === this.gameState.questionCount - 1) {
            nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> View Results';
        } else {
            nextBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Next Question';
        }
        
        feedbackContainer.style.display = 'block';
        feedbackContainer.style.opacity = '0';
        feedbackContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            feedbackContainer.style.transition = 'all 0.3s ease';
            feedbackContainer.style.opacity = '1';
            feedbackContainer.style.transform = 'translateY(0)';
        }, 100);
    }

    nextQuestion() {
        this.gameState.currentQuestionIndex++;
        
        if (this.gameState.currentQuestionIndex < this.gameState.questionCount) {
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.playSound('gameEnd');
        
        const accuracy = Math.round((this.gameState.correctAnswers / this.gameState.questionCount) * 100);
        
        // Update results display
        document.getElementById('finalScore').textContent = this.gameState.score;
        document.getElementById('correctAnswers').textContent = this.gameState.correctAnswers;
        document.getElementById('incorrectAnswers').textContent = this.gameState.incorrectAnswers;
        document.getElementById('accuracyPercentage').textContent = `${accuracy}%`;
        
        // Set performance message and icon
        this.setPerformanceMessage(accuracy);
        
        this.showScreen('resultsScreen');
        
        // Add animation to stat cards
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    setPerformanceMessage(accuracy) {
        const resultsIcon = document.getElementById('resultsIcon');
        const resultsTitle = document.getElementById('resultsTitle');
        const performanceMessage = document.getElementById('performanceMessage');
        
        if (accuracy >= 90) {
            resultsIcon.className = 'results-icon excellent';
            resultsIcon.innerHTML = '<i class="fas fa-trophy"></i>';
            resultsTitle.textContent = 'Outstanding! 🏆';
            performanceMessage.textContent = 'You are a true Marvel expert! Your knowledge of the Marvel Universe is exceptional.';
        } else if (accuracy >= 70) {
            resultsIcon.className = 'results-icon good';
            resultsIcon.innerHTML = '<i class="fas fa-medal"></i>';
            resultsTitle.textContent = 'Great Job! 🥉';
            performanceMessage.textContent = 'You have solid knowledge of Marvel! Keep exploring the Marvel Universe to become an expert.';
        } else if (accuracy >= 50) {
            resultsIcon.className = 'results-icon average';
            resultsIcon.innerHTML = '<i class="fas fa-star"></i>';
            resultsTitle.textContent = 'Good Effort! ⭐';
            performanceMessage.textContent = 'You know some Marvel basics! Try reading more comics or watching more movies to improve.';
        } else {
            resultsIcon.className = 'results-icon poor';
            resultsIcon.innerHTML = '<i class="fas fa-redo"></i>';
            resultsTitle.textContent = 'Keep Learning! 📚';
            performanceMessage.textContent = 'Everyone starts somewhere! Dive into Marvel comics, movies, and shows to expand your knowledge.';
        }
    }
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MarvelQuiz();
});

// Service Worker registration for offline capabilities (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
