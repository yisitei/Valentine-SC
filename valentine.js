  // ===== CUSTOMIZATION SECTION =====
        // Edit these variables to personalize your message:
        
        const CONFIG = {
            welcomeTitle: "💝 Happy Valentine's Day! 💝",
            welcomeText: "I made something special for you...",
            gameInstruction: "Catch all the falling hearts to reveal your message!",
            
            // Letter content
            letterGreeting: "My Dearest Love,",
            letterParagraph1: "Every moment with you feels like magic. You brighten my days and make everything better just by being yourself. Your presence in my life is the greatest gift I could ever ask for.",
            letterParagraph2: "This Valentine's Day, I want you to know how much you mean to me. You're not just special — you're extraordinary, and I'm so grateful for every laugh, every adventure, and every quiet moment we share together.",
            letterParagraph3: "Thank you for being amazing, for your smile that lights up my world, your kindness that inspires me, and for everything that makes you uniquely YOU. I love you more than words can express.",
            
            // Reasons I love you (add as many as you want!)
            reasons: [
                "Your smile lights up my entire world and makes my heart skip a beat",
                "The way you laugh - it's the most beautiful sound I've ever heard",
                "Your kindness and compassion for others never ceases to amaze me",
                "How you always know exactly what to say to make me feel better",
                "Your amazing sense of humor that makes even the hardest days easier",
                "The way you care about the little things that matter to me",
                "How you make ordinary moments feel absolutely magical",
                "Your beautiful heart and the love you share so freely",
                "The way you believe in me, even when I don't believe in myself",
                "How you inspire me to be a better person every single day",
                "Your incredible strength and courage in everything you do",
                "The little things you do that show how much you care",
                "How you listen - really listen - when I need to talk",
                "Your passion for the things and people you love",
                "The way you make me feel safe and loved, no matter what",
                "How you support my dreams and celebrate my successes",
                "Your unique perspective on life that opens my eyes to new things",
                "The adventures we share and the memories we create together",
                "How you accept me completely, flaws and all",
                "Simply being YOU - there's no one else I'd rather spend my life with"
            ],
            
            // Memories (customize the captions and emojis!)
            memories: [
                { emoji: "🎉", caption: "The day we first met - best day ever" },
                { emoji: "☕", caption: "Our cozy coffee dates and deep conversations" },
                { emoji: "🌅", caption: "Watching beautiful sunsets together" },
                { emoji: "🎵", caption: "Dancing in the kitchen to our favorite songs" },
                { emoji: "🍕", caption: "Late night pizza and movie marathons" },
                { emoji: "🌟", caption: "All the little moments that made us laugh" },
                { emoji: "🎮", caption: "Game nights and friendly competitions" },
                { emoji: "🌹", caption: "Surprise flowers just because" },
                { emoji: "📚", caption: "Reading together on lazy Sunday afternoons" },
                { emoji: "🎂", caption: "Celebrating birthdays and milestones" },
                { emoji: "🌙", caption: "Late night talks under the stars" },
                { emoji: "💑", caption: "Every perfect moment with you" }
            ],
            
            // Final message
            finalMessage1: "After all these moments, all these memories, and all these reasons...",
            finalMessage2: "I just want you to know that you make every day feel like Valentine's Day.",
            finalMessage3: "Thank you for being you, for being mine, and for making life so incredibly beautiful. Here's to many more adventures, laughs, and love-filled moments together.",
            signature: "Forever and Always Yours, [Your Name] ❤️",
            
            // Love Quiz Questions (customize these!)
            quizQuestions: [
                {
                    question: "What's our favorite thing to do together?",
                    options: [
                        "Watching movies and cuddling",
                        "Going on adventures",
                        "Cooking together",
                        "Just talking for hours"
                    ],
                    correct: 0 // Index of correct answer (0 = first option)
                },
                {
                    question: "What song reminds you most of us?",
                    options: [
                        "A romantic slow song",
                        "An upbeat happy song",
                        "Our special song we dance to",
                        "Any song, when I'm with you"
                    ],
                    correct: 3
                },
                {
                    question: "What's your favorite thing about our relationship?",
                    options: [
                        "We can be completely ourselves",
                        "We laugh together constantly",
                        "We support each other's dreams",
                        "All of the above"
                    ],
                    correct: 3
                },
                {
                    question: "What makes our love special?",
                    options: [
                        "We're best friends first",
                        "We understand each other perfectly",
                        "We grow together",
                        "Everything about it"
                    ],
                    correct: 3
                },
                {
                    question: "What's our future together?",
                    options: [
                        "Full of adventures",
                        "Full of love and laughter",
                        "Full of beautiful moments",
                        "All of the above and more"
                    ],
                    correct: 3
                }
            ],
            
            // Game settings
            heartsToCollect: 15,
            gameTime: 30,
            heartSpeed: 4000, // milliseconds for heart to fall
        };
        
        // ===== END CUSTOMIZATION SECTION =====

        let score = 0;
        let timeLeft = CONFIG.gameTime;
        let gameInterval;
        let timerInterval;
        let heartInterval;
        let currentReasonIndex = 0;
        let quizCurrentQuestion = 0;
        let quizScore = 0;

        // Create floating background hearts
        function createFloatingHearts() {
            const container = document.getElementById('floatingHearts');
            const hearts = ['❤️', '💕', '💖', '💗', '💝'];
            
            for (let i = 0; i < 15; i++) {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
                heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
                heart.style.animationDelay = (Math.random() * 5) + 's';
                container.appendChild(heart);
            }
        }

        function startGame() {
            document.getElementById('welcomeScreen').classList.add('hidden');
            document.getElementById('gameScreen').style.display = 'block';
            
            score = 0;
            timeLeft = CONFIG.gameTime;
            updateScore();
            updateTimer();
            
            // Start timer
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimer();
                if (timeLeft <= 0) {
                    endGame(false);
                }
            }, 1000);
            
            // Start spawning hearts
            heartInterval = setInterval(spawnHeart, 800);
        }

        function spawnHeart() {
            const canvas = document.getElementById('gameCanvas');
            const heart = document.createElement('div');
            heart.className = 'heart';
            
            const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            
            heart.style.left = Math.random() * (canvas.offsetWidth - 50) + 'px';
            heart.style.animationDuration = CONFIG.heartSpeed + 'ms';
            
            heart.onclick = function() {
                if (!this.classList.contains('clicked')) {
                    this.classList.add('clicked');
                    score++;
                    updateScore();
                    
                    if (score >= CONFIG.heartsToCollect) {
                        endGame(true);
                    }
                    
                    setTimeout(() => this.remove(), 500);
                }
            };
            
            canvas.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                if (!heart.classList.contains('clicked')) {
                    heart.remove();
                }
            }, CONFIG.heartSpeed);
        }

        function updateScore() {
            document.getElementById('score').textContent = score;
        }

        function updateTimer() {
            document.getElementById('timer').textContent = timeLeft;
        }

        function endGame(won) {
            clearInterval(timerInterval);
            clearInterval(heartInterval);
            
            // Clear remaining hearts
            document.getElementById('gameCanvas').innerHTML = '';
            
            if (won) {
                showLetter();
            } else {
                // Retry option
                setTimeout(() => {
                    if (confirm('Time\'s up! Want to try again?')) {
                        document.getElementById('gameScreen').style.display = 'none';
                        document.getElementById('welcomeScreen').classList.remove('hidden');
                    }
                }, 500);
            }
        }

        function showLetter() {
            document.getElementById('gameScreen').style.display = 'none';
            document.getElementById('letterScreen').style.display = 'block';
        }

        function openEnvelope() {
            const envelope = document.getElementById('envelope');
            const letterContent = document.getElementById('letterContent');
            
            envelope.classList.add('open');
            
            setTimeout(() => {
                envelope.style.display = 'none';
                letterContent.classList.add('show');
            }, 600);
        }

        function showReasons() {
            document.getElementById('letterScreen').style.display = 'none';
            document.getElementById('reasonsScreen').style.display = 'block';
            currentReasonIndex = 0;
            displayReason();
        }

        function displayReason() {
            const reasonText = document.getElementById('reasonText');
            const counterNumber = document.getElementById('counterNumber');
            
            counterNumber.textContent = currentReasonIndex + 1;
            reasonText.textContent = CONFIG.reasons[currentReasonIndex];
        }

        function nextReason() {
            currentReasonIndex = (currentReasonIndex + 1) % CONFIG.reasons.length;
            displayReason();
        }

        function previousReason() {
            currentReasonIndex = (currentReasonIndex - 1 + CONFIG.reasons.length) % CONFIG.reasons.length;
            displayReason();
        }

        function showMemories() {
            document.getElementById('reasonsScreen').style.display = 'none';
            document.getElementById('memoriesScreen').style.display = 'block';
        }

        function showFinalMessage() {
            document.getElementById('quizScreen').style.display = 'none';
            document.getElementById('messageScreen').style.display = 'block';
        }

        function showQuiz() {
            document.getElementById('memoriesScreen').style.display = 'none';
            document.getElementById('quizScreen').style.display = 'block';
            quizCurrentQuestion = 0;
            quizScore = 0;
            document.getElementById('totalQuestions').textContent = CONFIG.quizQuestions.length;
            displayQuizQuestion();
        }

        function displayQuizQuestion() {
            const question = CONFIG.quizQuestions[quizCurrentQuestion];
            document.getElementById('currentQuestion').textContent = quizCurrentQuestion + 1;
            document.getElementById('quizQuestion').textContent = question.question;
            
            const optionsContainer = document.getElementById('quizOptions');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'quiz-option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => selectQuizOption(index);
                optionsContainer.appendChild(optionDiv);
            });
            
            // Update progress bar
            const progress = ((quizCurrentQuestion + 1) / CONFIG.quizQuestions.length) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            
            // Hide result
            document.getElementById('quizResult').classList.remove('show');
        }

        function selectQuizOption(selectedIndex) {
            const question = CONFIG.quizQuestions[quizCurrentQuestion];
            const options = document.querySelectorAll('.quiz-option');
            
            // Disable all options
            options.forEach((opt, index) => {
                opt.style.pointerEvents = 'none';
                if (index === question.correct) {
                    opt.classList.add('correct');
                } else if (index === selectedIndex && selectedIndex !== question.correct) {
                    opt.classList.add('wrong');
                }
            });
            
            // Check if correct
            if (selectedIndex === question.correct) {
                quizScore++;
            }
            
            // Move to next question or show results
            setTimeout(() => {
                quizCurrentQuestion++;
                if (quizCurrentQuestion < CONFIG.quizQuestions.length) {
                    displayQuizQuestion();
                } else {
                    showQuizResult();
                }
            }, 1500);
        }

        function showQuizResult() {
            const resultDiv = document.getElementById('quizResult');
            const percentage = (quizScore / CONFIG.quizQuestions.length) * 100;
            
            let message = '';
            if (percentage === 100) {
                message = "Perfect! We really do know each other perfectly! (UDAH GASIH JADIAN AJA)";
            } else if (percentage >= 80) {
                message = "Amazing! We're so in sync!";
            } else if (percentage >= 60) {
                message = "Great! We understand each other so well! ";
            } else {
                message = "We're still learning about each other, and that's beautiful! ";
            }
            
            resultDiv.innerHTML = `
                <h3>Quiz Complete!</h3>
                <div class="quiz-score">${quizScore}/${CONFIG.quizQuestions.length}</div>
                <p>${message}</p>
                <button class="next-btn" onclick="showFinalMessage()">Continue to Final Message </button>
            `;
            resultDiv.classList.add('show');
        }

        function restartExperience() {
            // Reset all screens
            document.getElementById('messageScreen').style.display = 'none';
            document.getElementById('welcomeScreen').classList.remove('hidden');
            
            // Reset envelope
            document.getElementById('envelope').classList.remove('open');
            document.getElementById('envelope').style.display = 'relative';
            document.getElementById('letterContent').classList.remove('show');
            
            // Reset reason index
            currentReasonIndex = 0;
        }

        // Initialize
        createFloatingHearts();