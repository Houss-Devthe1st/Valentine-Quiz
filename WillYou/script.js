const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "I KNEW IT. Now...let's play";
  gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzBhdGJ1a2Z6Mzk2aXM4ZGhvcW84ZXN5N3BzazA1cGhyOXRzZGx5MSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/hpXdBwehOB36E/giphy.gif";
  
  // Transition to FindLove game after 5 seconds
  setTimeout(() => {
    window.location.href = "../FindLove/FindLove.html";
  }, 5000);
});

//https://media.giphy.com/media/UMon0fuimoAN9ueUNP/giphy.gif

noBtn.addEventListener("mouseover", () => {
  const noBtnRect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - noBtnRect.width;
  const maxY = window.innerHeight - noBtnRect.height;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});