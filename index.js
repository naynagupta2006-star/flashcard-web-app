let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    {question: "What is HTML?", answer: "HyperText Markup Language"},
    {question: "What is CSS?", answer: "Cascading Style Sheets"}
];

let currentIndex = 0;

function saveToLocal() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function displayCard() {
    if (flashcards.length === 0) {
        document.getElementById("question").innerText = "No Flashcards Available";
        document.getElementById("answer").innerText = "";
        return;
    }

    document.getElementById("question").innerText = flashcards[currentIndex].question;
    document.getElementById("answer").innerText = flashcards[currentIndex].answer;

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";
    document.getElementById("card").classList.remove("flip");
}

function flipCard() {
    document.getElementById("card").classList.toggle("flip");
}

function nextCard() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
}

function addOrUpdateCard() {
    let q = document.getElementById("newQuestion").value;
    let a = document.getElementById("newAnswer").value;

    if (q === "" || a === "") {
        alert("Please fill both fields!");
        return;
    }

    flashcards.push({question: q, answer: a});
    currentIndex = flashcards.length - 1;
    saveToLocal();
    displayCard();
}

function deleteCard() {
    if (flashcards.length > 0) {
        flashcards.splice(currentIndex, 1);
        if (currentIndex > 0) currentIndex--;
        saveToLocal();
        displayCard();
    }
}
    function toggleDarkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

window.onload = function() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}

displayCard();