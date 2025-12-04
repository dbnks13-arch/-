/* فقاعات الحب */
function createBubble() {
const bubble = document.createElement("div");
bubble.classList.add("bubble");
bubble.textContent = "💖";
bubble.style.left = Math.random() * window.innerWidth + "px";
bubble.style.fontSize = 15 + Math.random()*20 + "px";
document.getElementById("bubblesContainer").appendChild(bubble);
setTimeout(() => bubble.remove(), 5000);
}
setInterval(createBubble, 500);

/* المرحلة 1: تسجيل الدخول */
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", () => {
const password = document.getElementById("passwordInput").value.trim();
if (password === "احبك الحواري") {
document.getElementById("loginPage").style.display = "none";
document.getElementById("welcomePage").style.display = "block";
document.body.style.background = "linear-gradient(to right, #ffb6b9, #fae3d9)";
} else {
document.getElementById("loginMessage").textContent = "كلمة السر خاطئة!";
}
});

/* المرحلة 2: اختيار الحرف */
const letterButtons = document.querySelectorAll(".letterBtn");
letterButtons.forEach(btn => {
btn.addEventListener("click", () => {
const letter = btn.getAttribute("data-letter");
if (letter === "ر") {
document.getElementById("welcomePage").style.display = "none";
document.getElementById("carGamePage").style.display = "block";
document.body.style.background = "linear-gradient(to right, #ffd1dc, #ffe0f0)";
} else {
document.getElementById("letterMessage").textContent = "اختيار خاطئ!";
}
});
});

/* المرحلة 3: لعبة السيارات */
let carPosition = 0;
const carBtn = document.getElementById("moveCarBtn");
const car = document.getElementById("car");
carBtn.addEventListener("click", () => {
carPosition += 50;
car.style.left = carPosition + "px";
if (carPosition >= 250) {
document.getElementById("carGamePage").style.display = "none";
document.getElementById("surprisePage").style.display = "block";
document.body.style.background = "linear-gradient(to right, #ffecb3, #ffe0b2)";
}
});

/* المرحلة 3.5: اختيار مفاجأة */
const surpriseButtons = document.querySelectorAll(".surpriseBtn");
surpriseButtons.forEach(btn => {
btn.addEventListener("click", () => {
document.getElementById("surpriseMessage").textContent = "مفاجأة جميلة! 🎉";
setTimeout(() => {
document.getElementById("surprisePage").style.display = "none";
document.getElementById("questionPage").style.display = "block";
document.body.style.background = "linear-gradient(to right, #c1f0f6, #a0e7e5)";
}, 1000);
});
});

/* المرحلة 4: السؤال */
const monthButtons = document.querySelectorAll(".monthBtn");
monthButtons.forEach(btn => {
btn.addEventListener("click", () => {
const month = btn.getAttribute("data-month");
if (month === "2") {
document.getElementById("questionPage").style.display = "none";
document.getElementById("loveMessagePage").style.display = "block";
document.body.style.background = "linear-gradient(to right, #ffb6c1, #ffc0cb)";
} else {
document.getElementById("questionMessage").textContent = "اختيار خاطئ!";
}
});
});
