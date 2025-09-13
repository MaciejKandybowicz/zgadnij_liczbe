let maxNumber = 10;
let randomNumber;
let attempts = 0;
let maxAttempts = 10;
let previousGuesses = [];

const userGuess = document.getElementById("userGuess");
const feedback = document.getElementById("feedback");
const attemptsDisplay = document.getElementById("attempts");
const rangeText = document.getElementById("rangeText");
const attemptList = document.getElementById("attemptList");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const messageBox = document.getElementById("message");

// **Dodanie dźwięku kliknięcia**
const clickSound = new Audio("user-interface-click-234656.mp3");
function playClickSound() {
    clickSound.currentTime = 0; // start od początku
    clickSound.play();
}

// Funkcja resetująca grę
function resetGame() {
    randomNumber = Math.floor(Math.random() * maxNumber) + 1;
    attempts = 0;
    previousGuesses = [];
    feedback.textContent = "";
    attemptsDisplay.textContent = maxAttempts;
    userGuess.value = "";
    userGuess.disabled = false;
    rangeText.textContent = `Zgadnij liczbę od 1 do ${maxNumber}`;
    updateHistory();
}

// Aktualizacja historii ostatnich 5 prób
function updateHistory() {
    attemptList.innerHTML = "";
    const lastFive = previousGuesses.slice(-5).reverse();
    lastFive.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.number} próba: ${item.value} ${item.hint}`;
        if (index === 0) li.classList.add("lastAttempt");
        attemptList.appendChild(li);
    });
    for (let i = lastFive.length; i < 5; i++) {
        const li = document.createElement("li");
        li.textContent = "";
        attemptList.appendChild(li);
    }
}

// Wyświetlanie krótkiego komunikatu
function showMessage(text, duration = 3000) {
    messageBox.textContent = text;
    messageBox.classList.add("show");
    setTimeout(() => {
        messageBox.classList.remove("show");
        messageBox.textContent = "";
    }, duration);
}

// Sprawdzanie zgadywanej liczby
function checkGuess() {
    const guess = Number(userGuess.value);
    if (!guess || guess < 1 || guess > maxNumber) {
        showMessage(`Podaj liczbę od 1 do ${maxNumber}`);
        return;
    }
    if (previousGuesses.some(item => item.value === guess)) {
        showMessage("Już podałeś tę liczbę w tej rundzie!");
        userGuess.value = "";
        userGuess.focus();
        return;
    }

    attempts++;
    attemptsDisplay.textContent = maxAttempts - attempts;

    let hint = "", message = "";

    if (guess < randomNumber) {
        hint = "↑";
        message = `Większa od ${guess}`;
    } else if (guess > randomNumber) {
        hint = "↓";
        message = `Mniejsza od ${guess}`;
    } else {
        hint = "✓";
        message = `Brawo! Zgadłeś ${randomNumber} w ${attempts} próbach!`;
        userGuess.disabled = true;
        maxNumber += 10;
        setTimeout(resetGame, 2000);
    }

    previousGuesses.push({value: guess, hint, number: attempts});
    feedback.textContent = message;
    updateHistory();

    if (attempts >= maxAttempts && guess !== randomNumber) {
        feedback.textContent = `Koniec prób! Liczba to ${randomNumber}.`;
        userGuess.disabled = true;
        setTimeout(resetGame, 2000);
    }

    userGuess.value = "";
    userGuess.focus();
}

// Obsługa przycisków z dźwiękiem
checkBtn.addEventListener("click", () => {
    playClickSound();
    checkGuess();
});

resetBtn.addEventListener("click", () => {
    playClickSound();
    resetGame();
});

// Obsługa Enter (bez dźwięku)
userGuess.addEventListener("keydown", e => {
    if (e.key === "Enter") checkGuess();
});

// Start gry
resetGame();




















