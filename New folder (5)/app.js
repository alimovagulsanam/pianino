document.addEventListener("keydown", klaviaturaBasildi);

function klaviaturaBasildi(event) {
  let basilganKlavitura = event.key.toLowerCase();
  kuyla(basilganKlavitura);
}

function kuyla(basilganKlavitura) {
  switch (basilganKlavitura) {
    case "q":
      playPiano("q");
      addAnimation("q");
      break;
    case "w":
      playPiano('w');
      addAnimation("w");
      break;
    case "e":
      playPiano("e");
      addAnimation("e");
      break;
    case "r":
      playPiano("r");
      addAnimation("r");
      break;

    case "t":
      playPiano("t");
      addAnimation("t");
      break;
    case "y":
      playPiano("y");
      addAnimation("y");
      break;
    case "u":
      playPiano("u");
      addAnimation("u");
      break;
    case "i":
      playPiano("i");
      addAnimation("i");
      break;
    case "o":
      playPiano("o");
      addAnimation("o");
      break;
    case "p":
      playPiano("p");
      addAnimation("p");
      break;
  }

  function playPiano(pressedKey) {
    pressedKey = pressedKey.toUpperCase();
    let sounds = new Audio(`sounds/${pressedKey}.mp3`);
    sounds.play();
  }

  function addAnimation(pressedKey) {
    document.querySelector(`.${pressedKey}`).classList.add("pressed");
    setInterval(removePressed, 200);
    function removePressed() {
      document.querySelector(`.${pressedKey}`).classList.remove("pressed");
    }
  }
}
