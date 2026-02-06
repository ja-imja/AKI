const messages = [
    "kawawa naman ako :((",
    "WAAAAHHHHHHHHH",
    "di na ba mababago?",
    "kahit ngayon lang...",
    "oki pag-isipan mo muna",
    "lah kah :((",
    "luhod na ba ko...",
    "pleasee...",
    "ok sige wag na",
    "joke, please...."
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}