
/* =====================================
   BIRTHDAY WEBSITE - JAVASCRIPT
===================================== */

// Elements
const welcomeScreen = document.getElementById("welcome-screen");
const birthdayScreen = document.getElementById("birthday-screen");
const friendsScreen = document.getElementById("friends-screen");
const finalScreen = document.getElementById("final-screen");

const birthdayNameInput = document.getElementById("birthday-name");
const openButton = document.getElementById("open-celebration");
const displayName = document.getElementById("display-name");
const nameError = document.getElementById("name-error");

const blowButton = document.getElementById("blow-button");
const cutButton = document.getElementById("cut-button");

const candles = document.getElementById("candles");
const cake = document.getElementById("cake");
const cakeSlice = document.getElementById("cake-slice");

const cakeInstruction = document.getElementById("cake-instruction");
const wishMessage = document.getElementById("wish-message");

const friendNameInput = document.getElementById("friend-name");
const addFriendButton = document.getElementById("add-friend");
const friendError = document.getElementById("friend-error");
const friendsList = document.getElementById("friends-list");

const shareCakeButton = document.getElementById("share-cake");
const distributionContainer = document.getElementById("distribution-container");
const restartButton = document.getElementById("restart-button");


// State
let birthdayPerson = "";
let friends = [];

let candlesBlown = false;
let cakeCut = false;
let isCutting = false;
let cakeShared = false;


// =====================================
// SCREEN TRANSITIONS
// =====================================

function showScreen(screen) {

    const screens = [
        welcomeScreen,
        birthdayScreen,
        friendsScreen,
        finalScreen
    ];

    screens.forEach(function (item) {
        item.classList.remove("active");
    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// OPEN CELEBRATION
// =====================================

openButton.addEventListener("click", function () {

    const name = birthdayNameInput.value.trim();

    if (name === "") {
        nameError.textContent = "Please enter your name first ❤️";
        birthdayNameInput.focus();
        return;
    }

    birthdayPerson = name;

    nameError.textContent = "";

    displayName.textContent = birthdayPerson;

    showScreen(birthdayScreen);

});


// Press Enter to open celebration
birthdayNameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        openButton.click();
    }

});


// Clear name error when typing
birthdayNameInput.addEventListener("input", function () {
    nameError.textContent = "";
});


// =====================================
// BLOW THE CANDLES
// =====================================

blowButton.addEventListener("click", function () {

    if (candlesBlown) {
        return;
    }

    candlesBlown = true;

    candles.classList.add("blown");

    blowButton.disabled = true;

    wishMessage.textContent =
        "May all your wishes come true! ✨❤️";

    cakeInstruction.textContent =
        "Your wishes are in the universe! Now cut your cake.";

    cutButton.disabled = false;

});


// =====================================
// CUT THE CAKE
// =====================================

cutButton.addEventListener("click", function () {

    if (!candlesBlown || cakeCut || isCutting) {
        return;
    }

    isCutting = true;
    cakeCut = true;

    cutButton.disabled = true;

    cakeSlice.classList.remove("cut");

    // Restart animation
    void cakeSlice.offsetWidth;

    cakeSlice.classList.add("cut");

    cakeInstruction.textContent =
        "A sweet little slice just for you! 🍰";

    wishMessage.textContent =
        "Enjoy your special birthday cake! ❤️";

    setTimeout(function () {

        isCutting = false;

        showScreen(friendsScreen);

    }, 2800);

});


// =====================================
// ADD FRIENDS
// =====================================

function addFriend() {

    const name = friendNameInput.value.trim();

    if (name === "") {

        friendError.textContent =
            "Please enter your friend's name.";

        friendNameInput.focus();

        return;
    }

    if (friends.length >= 30) {

        friendError.textContent =
            "You can add up to 30 friends.";

        return;
    }

    const duplicate = friends.some(function (friend) {
        return friend.toLowerCase() === name.toLowerCase();
    });

    if (duplicate) {

        friendError.textContent =
            "This friend is already added.";

        return;
    }

    friends.push(name);

    friendNameInput.value = "";

    friendError.textContent = "";

    renderFriends();

    friendNameInput.focus();

}


// Add friend button
addFriendButton.addEventListener("click", addFriend);


// Press Enter to add friend
friendNameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addFriend();
    }

});


// =====================================
// DISPLAY FRIENDS
// =====================================

function renderFriends() {

    friendsList.innerHTML = "";

    friends.forEach(function (friend, index) {

        const friendItem = document.createElement("div");

        friendItem.className = "friend-item";

        const friendName = document.createElement("span");

        friendName.className = "friend-name-text";

        friendName.textContent = "❤️ " + friend;

        const removeButton = document.createElement("button");

        removeButton.className = "remove-friend";

        removeButton.textContent = "Remove ✕";

        removeButton.addEventListener("click", function () {

            friends.splice(index, 1);

            renderFriends();

        });

        friendItem.appendChild(friendName);
        friendItem.appendChild(removeButton);

        friendsList.appendChild(friendItem);

    });

}


// =====================================
// SHARE THE CAKE
// =====================================

shareCakeButton.addEventListener("click", function () {

    if (friends.length === 0) {

        friendError.textContent =
            "Add at least one friend to share the cake! 🎂";

        friendNameInput.focus();

        return;
    }

    if (cakeShared) {
        return;
    }

    cakeShared = true;

    shareCakeButton.disabled = true;

    friendError.textContent = "";

    distributionContainer.innerHTML = "";

    showScreen(finalScreen);

    // Create a cake slice for each friend
    friends.forEach(function (friend, index) {

        const card = document.createElement("div");

        card.className = "distribution-card";

        const slice = document.createElement("span");

        slice.className = "cake-piece";

        slice.textContent = "🍰";

        const friendTitle = document.createElement("h3");

        friendTitle.textContent = friend;

        const message = document.createElement("p");

        message.textContent =
            "A sweet slice of birthday happiness! ❤️";

        card.appendChild(slice);
        card.appendChild(friendTitle);
        card.appendChild(message);

        distributionContainer.appendChild(card);

        // Stagger each friend's cake arrival
        setTimeout(function () {

            card.classList.add("show");

        }, index * 350);

    });

    // Final celebration
    setTimeout(function () {

        createBurst();

    }, friends.length * 350 + 500);

});


// =====================================
// CONFETTI AND HEARTS
// =====================================

const effectsContainer =
    document.getElementById("celebration-effects");

const confettiColors = [
    "#ff6fae",
    "#ffd6e8",
    "#f5d58a",
    "#9b7bff",
    "#ffffff",
    "#ffb86c"
];


// Create falling confetti
function createConfetti() {

    const confetti = document.createElement("div");

    confetti.className = "confetti";

    confetti.style.left =
        Math.random() * 100 + "%";

    confetti.style.backgroundColor =
        confettiColors[
            Math.floor(Math.random() * confettiColors.length)
        ];

    confetti.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    confetti.style.animationDelay =
        Math.random() * 2 + "s";

    confetti.style.width =
        (Math.random() * 6 + 5) + "px";

    confetti.style.height =
        (Math.random() * 10 + 6) + "px";

    effectsContainer.appendChild(confetti);

    setTimeout(function () {

        confetti.remove();

    }, 12000);

}


// Create falling hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const hearts = ["❤️", "💗", "💕", "💖", "💝"];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.animationDuration =
        (Math.random() * 6 + 6) + "s";

    heart.style.animationDelay =
        Math.random() * 2 + "s";

    heart.style.fontSize =
        (Math.random() * 12 + 12) + "px";

    effectsContainer.appendChild(heart);

    setTimeout(function () {

        heart.remove();

    }, 14000);

}


// Continuous falling effects
setInterval(createConfetti, 250);

setInterval(createHeart, 700);


// =====================================
// FINAL CELEBRATION BURST
// =====================================

function createBurst() {

    for (let i = 0; i < 60; i++) {

        setTimeout(function () {

            createConfetti();

        }, i * 20);

    }

    for (let i = 0; i < 30; i++) {

        setTimeout(function () {

            createHeart();

        }, i * 40);

    }

}


// =====================================
// RESTART CELEBRATION
// =====================================

restartButton.addEventListener("click", function () {

    birthdayPerson = "";
    friends = [];

    candlesBlown = false;
    cakeCut = false;
    isCutting = false;
    cakeShared = false;

    birthdayNameInput.value = "";
    friendNameInput.value = "";

    displayName.textContent = "";

    candles.classList.remove("blown");

    blowButton.disabled = false;
    cutButton.disabled = true;
    shareCakeButton.disabled = false;

    cakeSlice.classList.remove("cut");

    cakeInstruction.textContent =
        "Make a wish and blow your candles.";

    wishMessage.textContent = "";

    nameError.textContent = "";
    friendError.textContent = "";

    friendsList.innerHTML = "";
    distributionContainer.innerHTML = "";

    showScreen(welcomeScreen);

});

