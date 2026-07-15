// ===========================
// ELEMENTS
// ===========================

const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const testPage = document.getElementById("testPage");
const resultPage = document.getElementById("resultPage");

const username = document.getElementById("username");
const password = document.getElementById("password");
const loginError = document.getElementById("loginError");
const displayName = document.getElementById("displayName");

const quote = document.getElementById("quote");
const input = document.getElementById("input");

const time = document.getElementById("time");
const wpm = document.getElementById("wpm");
const cpm = document.getElementById("cpm");
const accuracy = document.getElementById("accuracy");
const mistakes = document.getElementById("mistakes");

const progressBar = document.getElementById("progressBar");

const finalWpm = document.getElementById("finalWpm");
const finalCpm = document.getElementById("finalCpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalMistakes = document.getElementById("finalMistakes");
const highScore = document.getElementById("highScore");
const rating = document.getElementById("rating");

// ===========================
// QUOTES
// ===========================

const quotes = [
"The quick brown fox jumps over the lazy dog.",
"Practice makes perfect. Keep typing every day.",
"Success comes to those who never stop learning.",
"JavaScript makes websites interactive and dynamic.",
"Coding improves logical thinking and creativity.",
"Dream big. Start small. Act now.",
"Typing quickly requires patience and consistency.",
"Programming is the art of solving problems.",
"Learning never exhausts the mind.",
"Hard work beats talent when talent doesn't work hard."
];

// ===========================
// VARIABLES
// ===========================

let timer = 60;
let totalTime = 60;
let interval = null;
let started = false;

let correctChars = 0;
let wrongChars = 0;

// ===========================
// AUTO LOGIN
// ===========================

window.onload = () => {

    const user = localStorage.getItem("typingUser");

    if(user){
        displayName.innerText = user;
        loginPage.classList.add("hidden");
        dashboard.classList.remove("hidden");
    }

}

// ===========================
// LOGIN
// ===========================

function login(){

    if(username.value.trim()==="" || password.value.trim()===""){

        loginError.innerText="Please enter username and password.";

        return;

    }

    localStorage.setItem("typingUser",username.value);

    displayName.innerText=username.value;

    loginPage.classList.add("hidden");

    dashboard.classList.remove("hidden");

}

// ===========================
// LOGOUT
// ===========================

function logout(){

    localStorage.removeItem("typingUser");

    clearInterval(interval);

    loginPage.classList.remove("hidden");

    dashboard.classList.add("hidden");

    testPage.classList.add("hidden");

    resultPage.classList.add("hidden");

    username.value="";
    password.value="";
    input.value="";

    started=false;

}

// ===========================
// DARK MODE
// ===========================


// START TEST
// ===========================

function startTest(seconds){

    totalTime = seconds;

    timer = seconds;

    dashboard.classList.add("hidden");

    resultPage.classList.add("hidden");

    testPage.classList.remove("hidden");

    restartTest();

}

// ===========================
// LOAD RANDOM QUOTE
// ===========================

function loadQuote(){

    const randomQuote = quotes[Math.floor(Math.random()*quotes.length)];

    quote.innerHTML="";

    randomQuote.split("").forEach(letter=>{

        const span=document.createElement("span");

        span.innerText=letter;

        quote.appendChild(span);

    });

}

loadQuote();
// ===========================
// TYPING ENGINE
// ===========================

input.addEventListener("input", () => {

    // Start timer on first key press
    if (!started) {
        started = true;
        interval = setInterval(countDown, 1000);
    }

    const quoteLetters = quote.querySelectorAll("span");
    const typedLetters = input.value.split("");

    correctChars = 0;
    wrongChars = 0;

    quoteLetters.forEach((letter, index) => {

        if (typedLetters[index] == null) {

            letter.classList.remove("correct", "wrong");

        }

        else if (typedLetters[index] === letter.innerText) {

            letter.classList.add("correct");
            letter.classList.remove("wrong");

            correctChars++;

        }

        else {

            letter.classList.add("wrong");
            letter.classList.remove("correct");

            wrongChars++;

        }

    });

    // Mistakes
    mistakes.innerText = wrongChars;

    // Accuracy
    let totalTyped = correctChars + wrongChars;

    if (totalTyped > 0) {

        accuracy.innerText =
            Math.round((correctChars / totalTyped) * 100);

    } else {

        accuracy.innerText = 100;

    }

    // Characters Per Minute (CPM)
    let elapsed = totalTime - timer;

    if (elapsed <= 0) elapsed = 1;

    cpm.innerText = Math.round(
        (input.value.length / elapsed) * 60
    );

    // Words Per Minute (WPM)
    const words = input.value
        .trim()
        .split(/\s+/)
        .filter(word => word.length > 0);

    wpm.innerText = Math.round(
        (words.length / elapsed) * 60
    );

    // Progress Bar
    const progress =
        (typedLetters.length / quoteLetters.length) * 100;

    progressBar.style.width = progress + "%";

    // Auto finish if completed
    if (typedLetters.length >= quoteLetters.length) {

        clearInterval(interval);

        finishTest();

    }

});
// ===========================
// TIMER
// ===========================

function countDown() {

    timer--;

    time.innerText = timer;

    // Progress based on time
    const percent = ((totalTime - timer) / totalTime) * 100;
    progressBar.style.width = percent + "%";

    if (timer <= 0) {

        clearInterval(interval);

        finishTest();

    }

}

// ===========================
// FINISH TEST
// ===========================

function finishTest() {

    clearInterval(interval);

    input.disabled = true;

    finalWpm.innerText = wpm.innerText;
    finalCpm.innerText = cpm.innerText;
    finalAccuracy.innerText = accuracy.innerText + "%";
    finalMistakes.innerText = mistakes.innerText;

    // High Score
    let best = localStorage.getItem("highScore") || 0;

    if (Number(wpm.innerText) > Number(best)) {

        best = wpm.innerText;

        localStorage.setItem("highScore", best);

    }

    highScore.innerText = best;

    // Rating
    const score = Number(wpm.innerText);

    if (score >= 70) {

        rating.innerText = "🏆 Excellent";

    }

    else if (score >= 50) {

        rating.innerText = "😊 Very Good";

    }

    else if (score >= 30) {

        rating.innerText = "👍 Good";

    }

    else {

        rating.innerText = "📚 Keep Practicing";

    }

    testPage.classList.add("hidden");
    resultPage.classList.remove("hidden");

}

// ===========================
// RESTART TEST
// ===========================

function restartTest() {

    clearInterval(interval);

    timer = totalTime;

    started = false;

    correctChars = 0;
    wrongChars = 0;

    time.innerText = timer;
    wpm.innerText = "0";
    cpm.innerText = "0";
    accuracy.innerText = "100";
    mistakes.innerText = "0";

    progressBar.style.width = "0%";

    input.value = "";
    input.disabled = false;
    input.focus();

    loadQuote();

}

// ===========================
// PLAY AGAIN
// ===========================

function playAgain() {

    resultPage.classList.add("hidden");
    testPage.classList.remove("hidden");

    restartTest();

}

// ===========================
// GO TO DASHBOARD
// ===========================

function goDashboard() {

    clearInterval(interval);

    resultPage.classList.add("hidden");
    testPage.classList.add("hidden");
    dashboard.classList.remove("hidden");

}

// ===========================
// ENTER KEY LOGIN
// ===========================

password.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        login();

    }

});

// ===========================
// SAVE THEME
// ===========================

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

}

function toggleTheme(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

}