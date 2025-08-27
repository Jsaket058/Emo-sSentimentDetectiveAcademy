let currentChapter = 1;
        let exerciseCompleted = [false, false, false, false, false];
        
        // Sentiment word databases
        const positiveWords = ['awesome', 'fantastic', 'brilliant', 'amazing', 'wonderful', 'great', 'excellent', 'perfect', 'love', 'happy', 'excited', 'thrilled', 'delighted', 'pleased', 'satisfied', 'good', 'nice', 'beautiful', 'incredible', 'outstanding'];
        const negativeWords = ['terrible', 'horrible', 'awful', 'disgusting', 'hate', 'angry', 'disappointed', 'sad', 'frustrated', 'annoyed', 'upset', 'mad', 'furious', 'depressed', 'worried', 'scared', 'bad', 'worse', 'worst', 'disgusted'];
        
        // Weighted sentiment analysis
        const strongPositive = ['love', 'amazing', 'fantastic', 'incredible', 'outstanding', 'brilliant', 'perfect', 'excellent'];
        const strongNegative = ['hate', 'terrible', 'horrible', 'disgusting', 'awful', 'worst'];
        
        function updateProgress() {
            const progress = (currentChapter - 1) / 4 * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('chapterIndicator').textContent = `Chapter ${currentChapter} of 5`;
        }
        
        function showChapter(chapter) {
            // Hide all chapters
            for (let i = 1; i <= 5; i++) {
                document.getElementById(`chapter${i}`).classList.add('hidden');
            }
            
            // Show current chapter
            document.getElementById(`chapter${chapter}`).classList.remove('hidden');
            
            // Update navigation
            document.getElementById('prevBtn').disabled = (chapter === 1);
            document.getElementById('nextBtn').disabled = (chapter === 5);
            document.getElementById('nextBtn').style.display = (chapter === 5) ? 'none' : 'inline-block';
            
            updateProgress();
        }
        
        function nextChapter() {
            if (currentChapter < 5) {
                currentChapter++;
                showChapter(currentChapter);
            }
        }
        
        function previousChapter() {
            if (currentChapter > 1) {
                currentChapter--;
                showChapter(currentChapter);
            }
        }
        
        // Exercise 1: Emotion Recognition
        document.addEventListener('DOMContentLoaded', function() {
            const emotionCards = document.querySelectorAll('#exercise1 .emotion-card');
            emotionCards.forEach(card => {
                card.addEventListener('click', function() {
                    // Remove previous selections
                    emotionCards.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');
                    
                    const emotion = this.getAttribute('data-emotion');
                    const feedback = document.getElementById('feedback1');
                    
                    if (emotion === 'happy') {
                        feedback.innerHTML = '🎉 Perfect! The words "best grade" and "excited" are positive emotion clues!';
                        feedback.className = 'result-display result-positive';
                        exerciseCompleted[0] = true;
                    } else {
                        feedback.innerHTML = '🤔 Try again! Look for clue words like "best" and "excited" - what emotions do they suggest?';
                        feedback.className = 'result-display result-neutral';
                    }
                    feedback.classList.remove('hidden');
                });
            });
        });
        
        // Exercise 2: Word Emotion Sorting
        let sortedWords = { positive: [], negative: [] };
        
        document.addEventListener('DOMContentLoaded', function() {
            const wordChips = document.querySelectorAll('.word-chip');
            wordChips.forEach(chip => {
                chip.addEventListener('click', function() {
                    const word = this.textContent;
                    const sentiment = this.getAttribute('data-sentiment');
                    
                    // Visual feedback
                    this.style.transform = 'scale(0.8)';
                    this.style.opacity = '0.5';
                    
                    setTimeout(() => {
                        // Add to appropriate bucket
                        const bucket = document.querySelector(`[data-type="${sentiment}"] .drop-zone`);
                        const wordElement = document.createElement('span');
                        wordElement.textContent = word;
                        wordElement.style.cssText = 'background: #fff; padding: 5px 10px; margin: 5px; border-radius: 15px; display: inline-block; box-shadow: 0 2px 5px rgba(0,0,0,0.1);';
                        bucket.appendChild(wordElement);
                        
                        // Track sorted words
                        sortedWords[sentiment].push(word);
                        
                        // Hide original chip
                        this.style.display = 'none';
                        
                        // Check if all words are sorted
                        if (sortedWords.positive.length + sortedWords.negative.length === 6) {
                            const feedback = document.getElementById('feedback2');
                            feedback.innerHTML = '🏆 Excellent work! You\'ve successfully sorted all the emotion words. Notice how positive words make us feel good, while negative words make us feel bad!';
                            feedback.className = 'result-display result-positive';
                            feedback.classList.remove('hidden');
                            exerciseCompleted[1] = true;
                        }
                    }, 300);
                });
            });
        });
        
        // Simple Sentiment Analysis Function
        function analyzeSentiment(type) {
            const text = document.getElementById('sentimentInput').value.trim();
            if (!text) {
                alert('Please enter some text to analyze!');
                return;
            }
            
            const result = performSentimentAnalysis(text);
            const resultDiv = document.getElementById('sentimentResult');
            const detailedDiv = document.getElementById('detailedAnalysis');
            
            // Display basic result
            resultDiv.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 3em; margin-bottom: 10px;">${result.emoji}</div>
                    <h3>Sentiment: ${result.sentiment}</h3>
                    <p>${result.explanation}</p>
                </div>
            `;
            resultDiv.className = `result-display result-${result.sentiment.toLowerCase()}`;
            resultDiv.classList.remove('hidden');
            
            if (type === 'detailed') {
                // Show detailed analysis
                detailedDiv.innerHTML = `
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 10px;">
                        <h4>🔍 Detailed Analysis:</h4>
                        <div style="margin: 15px 0;">
                            <strong>Positive words found:</strong> ${result.positiveWords.join(', ') || 'None'}
                        </div>
                        <div style="margin: 15px 0;">
                            <strong>Negative words found:</strong> ${result.negativeWords.join(', ') || 'None'}
                        </div>
                        <div style="margin: 15px 0;">
                            <strong>Confidence Level:</strong>
                            <div class="confidence-meter">
                                <span>Low</span>
                                <div class="confidence-bar">
                                    <div class="confidence-fill" style="width: ${result.confidence}%; background: ${result.confidence > 70 ? '#28a745' : result.confidence > 40 ? '#ffc107' : '#dc3545'};"></div>
                                </div>
                                <span>High</span>
                            </div>
                        </div>
                        <div style="margin: 15px 0;">
                            <strong>Highlighted text:</strong>
                            <div style="background: white; padding: 15px; border-radius: 5px; margin-top: 10px;">
                                ${highlightSentimentWords(text)}
                            </div>
                        </div>
                    </div>
                `;
                detailedDiv.classList.remove('hidden');
            } else {
                detailedDiv.classList.add('hidden');
            }
            
            exerciseCompleted[2] = true;
        }
        
        function performSentimentAnalysis(text) {
            const words = text.toLowerCase().match(/\b\w+\b/g) || [];
            let positiveCount = 0;
            let negativeCount = 0;
            const foundPositive = [];
            const foundNegative = [];
            
            words.forEach(word => {
                if (positiveWords.includes(word)) {
                    positiveCount++;
                    foundPositive.push(word);
                }
                if (negativeWords.includes(word)) {
                    negativeCount++;
                    foundNegative.push(word);
                }
            });
            
            let sentiment, emoji, explanation;
            const totalWords = words.length;
            const sentimentWords = positiveCount + negativeCount;
            const confidence = Math.min(100, (sentimentWords / Math.max(totalWords * 0.1, 1)) * 100);
            
            if (positiveCount > negativeCount) {
                sentiment = 'Positive';
                emoji = '😊';
                explanation = `This text feels positive! I found ${positiveCount} positive words and ${negativeCount} negative words.`;
            } else if (negativeCount > positiveCount) {
                sentiment = 'Negative';
                emoji = '😢';
                explanation = `This text feels negative. I found ${negativeCount} negative words and ${positiveCount} positive words.`;
            } else {
                sentiment = 'Neutral';
                emoji = '😐';
                explanation = `This text seems neutral. I found equal positive and negative words, or no strong emotion words.`;
            }
            
            return {
                sentiment,
                emoji,
                explanation,
                positiveWords: foundPositive,
                negativeWords: foundNegative,
                confidence: Math.round(confidence)
            };
        }
        
        function highlightSentimentWords(text) {
            let highlighted = text;
            const words = text.match(/\b\w+\b/g) || [];
            
            words.forEach(word => {
                const lowerWord = word.toLowerCase();
                if (positiveWords.includes(lowerWord)) {
                    highlighted = highlighted.replace(new RegExp(`\\b${word}\\b`, 'gi'), 
                        `<span class="word-highlight" style="background: #d4edda; color: #155724;">${word}</span>`);
                } else if (negativeWords.includes(lowerWord)) {
                    highlighted = highlighted.replace(new RegExp(`\\b${word}\\b`, 'gi'), 
                        `<span class="word-highlight" style="background: #f8d7da; color: #721c24;">${word}</span>`);
                }
            });
            
            return highlighted;
        }
        
        // Advanced Analysis Functions
        function compareAnalysis(method) {
            const text = document.getElementById('advancedInput').value.trim();
            if (!text) {
                alert('Please enter some text to analyze!');
                return;
            }
            
            const resultsDiv = document.getElementById('comparisonResults');
            
            if (method === 'keyword') {
                const result = keywordBasedAnalysis(text);
                resultsDiv.innerHTML = createAnalysisDisplay('Keyword-Based Analysis', result, 'This method simply counts positive and negative words.');
            } else if (method === 'weighted') {
                const result = weightedAnalysis(text);
                resultsDiv.innerHTML = createAnalysisDisplay('Weighted Analysis', result, 'This method gives more importance to stronger emotion words.');
            } else if (method === 'both') {
                const keywordResult = keywordBasedAnalysis(text);
                const weightedResult = weightedAnalysis(text);
                resultsDiv.innerHTML = `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        ${createAnalysisDisplay('Keyword Method', keywordResult, 'Counts all emotion words equally')}
                        ${createAnalysisDisplay('Weighted Method', weightedResult, 'Gives more weight to strong emotions')}
                    </div>
                    <div style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 10px;">
                        <h5>🤔 Detective Insight:</h5>
                        <p>Notice how different methods can give different results! This is why real sentiment analysis systems often use multiple approaches.</p>
                    </div>
                `;
            }
            
            resultsDiv.classList.remove('hidden');
            exerciseCompleted[3] = true;
        }
        
        function keywordBasedAnalysis(text) {
            return performSentimentAnalysis(text);
        }
        
        function weightedAnalysis(text) {
            const words = text.toLowerCase().match(/\b\w+\b/g) || [];
            let score = 0;
            const foundWords = [];
            
            words.forEach(word => {
                if (strongPositive.includes(word)) {
                    score += 2;
                    foundWords.push(`${word} (+2)`);
                } else if (positiveWords.includes(word)) {
                    score += 1;
                    foundWords.push(`${word} (+1)`);
                } else if (strongNegative.includes(word)) {
                    score -= 2;
                    foundWords.push(`${word} (-2)`);
                } else if (negativeWords.includes(word)) {
                    score -= 1;
                    foundWords.push(`${word} (-1)`);
                }
            });
            
            let sentiment, emoji;
            if (score > 1) {
                sentiment = 'Positive';
                emoji = '😊';
            } else if (score < -1) {
                sentiment = 'Negative';
                emoji = '😢';
            } else {
                sentiment = 'Neutral';
                emoji = '😐';
            }
            
            return {
                sentiment,
                emoji,
                explanation: `Weighted score: ${score}. Found words: ${foundWords.join(', ') || 'None'}`,
                confidence: Math.min(100, Math.abs(score) * 20)
            };
        }
        
        function createAnalysisDisplay(title, result, description) {
            return `
                <div style="background: white; padding: 20px; border-radius: 10px; border: 2px solid #ddd;">
                    <h4>${title}</h4>
                    <p style="font-size: 0.9em; color: #666; margin-bottom: 15px;">${description}</p>
                    <div style="text-align: center;">
                        <div style="font-size: 2.5em; margin: 10px 0;">${result.emoji}</div>
                        <h5>${result.sentiment}</h5>
                        <p style="font-size: 0.9em;">${result.explanation}</p>
                        <div style="margin-top: 10px;">
                            <small>Confidence: ${result.confidence}%</small>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Challenge Exercise
        const challengeTexts = [
            { text: "I can't believe how good this terrible movie was!", correct: "positive", explanation: "Despite the word 'terrible', the overall meaning is positive because of 'can't believe how good'!" },
            { text: "This is not bad at all!", correct: "positive", explanation: "Double negatives ('not bad') actually create a positive meaning!" },
            { text: "I love to hate this show.", correct: "neutral", explanation: "This is tricky! 'Love' and 'hate' cancel each other out." },
            { text: "The service was okay, I guess.", correct: "neutral", explanation: "'Okay' and 'I guess' suggest lukewarm, neutral feelings." }
        ];
        
        let currentChallenge = 0;
        
        document.addEventListener('DOMContentLoaded', function() {
            const challengeCards = document.querySelectorAll('#challengeExercise .emotion-card');
            challengeCards.forEach(card => {
                card.addEventListener('click', function() {
                    challengeCards.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');
                    
                    const answer = this.getAttribute('data-challenge');
                    const feedback = document.getElementById('challengeFeedback');
                    const correct = challengeTexts[currentChallenge].correct;
                    
                    if (answer === correct) {
                        feedback.innerHTML = `🎉 Correct! ${challengeTexts[currentChallenge].explanation}`;
                        feedback.className = 'result-display result-positive';
                        exerciseCompleted[3] = true;
                        
                        // Load next challenge after a delay
                        setTimeout(() => {
                            currentChallenge = (currentChallenge + 1) % challengeTexts.length;
                            document.getElementById('challengeText').textContent = challengeTexts[currentChallenge].text;
                            challengeCards.forEach(c => c.classList.remove('selected'));
                            feedback.classList.add('hidden');
                        }, 3000);
                    } else {
                        feedback.innerHTML = `🤔 Not quite! Think about the overall meaning, not just individual words.`;
                        feedback.className = 'result-display result-neutral';
                    }
                    feedback.classList.remove('hidden');
                });
            });
        });
        
        // Real-world scenarios
        const scenarios = {
            reviews: {
                title: "🛍️ Product Review Analysis",
                text: "This phone is absolutely amazing! The camera quality is fantastic and the battery lasts all day. I'm so happy with this purchase!",
                context: "This is a typical product review. Companies use sentiment analysis to automatically categorize reviews as positive, negative, or neutral to help other customers and improve products."
            },
            social: {
                title: "📱 Social Media Post",
                text: "Ugh, stuck in traffic again! This commute is driving me crazy. Can't wait for the weekend 😤",
                context: "Social media posts often mix emotions. This post starts negative (traffic frustration) but ends with anticipation (weekend). Sentiment analysis helps platforms understand user moods."
            },
            news: {
                title: "📰 News Article Comment",
                text: "While this policy has some concerning aspects, I appreciate the government's effort to address the issue. It's a step in the right direction.",
                context: "News comments often contain nuanced opinions. This comment shows mixed sentiment - concern but also appreciation. This helps news sites understand public opinion."
            }
        };
        
        function loadScenario(type) {
            const scenario = scenarios[type];
            const contentDiv = document.getElementById('scenarioContent');
            const textDiv = document.getElementById('scenarioText');
            
            textDiv.innerHTML = `
                <h4>${scenario.title}</h4>
                <div style="background: white; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #007bff;">
                    "${scenario.text}"
                </div>
                <p style="font-size: 0.9em; color: #666;"><strong>Real-world context:</strong> ${scenario.context}</p>
            `;
            
            contentDiv.classList.remove('hidden');
            window.currentScenarioType = type;
        }
        
        function analyzeScenario() {
            const scenario = scenarios[window.currentScenarioType];
            const result = performSentimentAnalysis(scenario.text);
            const resultDiv = document.getElementById('scenarioResult');
            
            resultDiv.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 2.5em; margin-bottom: 10px;">${result.emoji}</div>
                    <h4>Analysis Result: ${result.sentiment}</h4>
                    <p>${result.explanation}</p>
                    <div style="margin-top: 15px;">
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                            <strong>Why this matters:</strong> Companies use this kind of analysis to automatically process thousands of ${window.currentScenarioType === 'reviews' ? 'reviews' : window.currentScenarioType === 'social' ? 'social posts' : 'comments'} every day!
                        </div>
                    </div>
                </div>
            `;
            resultDiv.className = `result-display result-${result.sentiment.toLowerCase()}`;
            resultDiv.classList.remove('hidden');
            
            exerciseCompleted[4] = true;
        }