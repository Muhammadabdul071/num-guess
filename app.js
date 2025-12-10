 // GAME SETTINGS
    const min = 1;
    const max = 100;
    const maxAttempts = 7;

    // DOM elements
    const guessInput = document.getElementById("guessInput");
    const guessBtn = document.getElementById("guessBtn");
    const msg = document.getElementById("msg");
    const attemptsEl = document.getElementById("attempts");
    const playAgainBtn = document.getElementById("playAgain");

    // GAME STATE
    let target;
    let attempts;
    let won;

    // Start the game
    function startGame() {
      target = Math.floor(Math.random() * (max - min + 1)) + min;
      attempts = 0;
      won = false;
      attemptsEl.textContent = attempts;
      msg.textContent = "Game started! Enter your guess.";
      msg.className = "text-gray-700 mb-4 min-h-[24px] transition-all duration-500";
      playAgainBtn.classList.add("hidden");
      guessInput.disabled = false;
      guessBtn.disabled = false;
      guessInput.value = "";
      guessInput.focus();
      console.log("Target (dev):", target); // Remove later
    }

    // Function to handle a guess
    function handleGuess() {
      if (won) return;

      const raw = guessInput.value;
      const guess = Number(raw.trim());

      if (!Number.isFinite(guess) || guess < min || guess > max) {
        msg.textContent = `Please enter a valid number between ${min} and ${max}.`;
        msg.className = "text-red-500 mb-4 min-h-[24px] transition-all duration-500 animate-pulse";
        return;
      }

      attempts++;
      attemptsEl.textContent = attempts;

      if (guess === target) {
        msg.textContent = `🎉 Correct! The number was ${target}.`;
        msg.className = "text-green-500 mb-4 min-h-[24px] transition-all duration-500 font-bold";
        won = true;
        endGame();
        return;
      }

      if (guess < target) {
        msg.textContent = "⬆️ Too low! Try a higher number.";
        msg.className = "text-yellow-500 mb-4 min-h-[24px] transition-all duration-500 animate-pulse";
      } else {
        msg.textContent = "⬇️ Too high! Try a lower number.";
        msg.className = "text-yellow-500 mb-4 min-h-[24px] transition-all duration-500 animate-pulse";
      }

      if (attempts >= maxAttempts) {
        msg.textContent = `❌ Out of attempts! The number was ${target}.`;
        msg.className = "text-red-500 mb-4 min-h-[24px] transition-all duration-500 font-bold";
        endGame();
      }

      guessInput.value = ""; // clear input
      guessInput.focus();    // focus for next guess
    }

    // End the game
    function endGame() {
      guessInput.disabled = true;
      guessBtn.disabled = true;
      playAgainBtn.classList.remove("hidden");
    }

    // Event listeners
    guessBtn.addEventListener("click", handleGuess);
    guessInput.addEventListener("keydown", function(event) {
      if (event.key === "Enter") handleGuess();
    });
    playAgainBtn.addEventListener("click", startGame);

    // Start automatically
    startGame();