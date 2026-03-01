// // чорна/біла тема
const theme = document.getElementById("theme");
const icon = document.getElementById("theme-icon");

let toogleTheme = false;

theme.addEventListener("click", function() {
  document.body.classList.toggle("dark-theme");

  toogleTheme = !toogleTheme;

  icon.style.opacity = "0";

  setTimeout(() => {
      icon.src = toogleTheme ? "./img/moon.png" : "./img/sun.png";
      icon.style.opacity = "1";
  }, 150);
})

//модалки
const firstModal = document.getElementById("firstModal");
const secondModal = document.getElementById("secondModal");
const saveBtn = document.getElementById("saveBtn");
const nameInput = document.getElementById("nameInput");
const username = document.getElementById("username");

const closeFirst = document.getElementById("closeFirst");
const closeSecond = document.getElementById("closeSecond");

window.addEventListener("DOMContentLoaded", function () {
  firstModal.style.display = "flex";
})

saveBtn.addEventListener("click", function () {
  const enteredName = nameInput.value.trim();

  if (enteredName === "") {
    alert("Будь ласка, введіть ім’я");
    return;
  }
  
  username.textContent = enteredName;

  firstModal.style.display = "none";
  secondModal.style.display = "flex";
})

closeFirst.addEventListener("click", function () {
  firstModal.style.display = "none";
})

closeSecond.addEventListener("click", function () {
  secondModal.style.display = "none";
})

//відкривающаюся штука 
const btn = document.getElementById("interactiveBtn");
const menu = document.getElementById("interactiveMenu");
const headDiv = document.querySelector(".head_div");

btn.addEventListener("click", function () {
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

const themeBtn = document.getElementById("themeToggle");

theme.addEventListener("click", function() {
    headDiv.classList.toggle("dark-mode");
})




//гра 1: високосний або не рік
const yearInput = document.getElementById('yearInput');
const checkBtn = document.getElementById('checkBtn');
const resultText = document.getElementById('resultText');

checkBtn.addEventListener('click', function() {
    const year = parseInt(yearInput.value);

    if (!yearInput.value) {
        resultText.innerText = "Введіть рік!";
        resultText.style.color = "black";
        return;
    }

    // Формула: ділиться на 4 і (не ділиться на 100 або ділиться на 400)
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

    if (isLeap) {
        resultText.innerText = "Ви народилися у високосний рік!";
        resultText.style.color = "green";
    } else {
        resultText.innerText = "Ви народилися не у високосний рік!";
        resultText.style.color = "red";
    }
});

yearInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkBtn.click();
})


//
