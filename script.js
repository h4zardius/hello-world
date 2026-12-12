const earth = document.querySelector("#earth");
const greeting = document.querySelector("#greeting");
const message = document.querySelector("#message");
const song = document.querySelector("#song");

earth.addEventListener("click", function () {
  message.lang = "en";
  message.textContent = "Happy New Year";
});

greeting.addEventListener("click", async function () {
  try {
    await song.play();
  } catch {
    message.lang = "ru";
    message.textContent = "Не удалось включить музыку. Нажми на заголовок ещё раз.";
  }
});
