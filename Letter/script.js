const scenes = [
  {
    text: "Hey kamu.",
    visual: "👇",
    button: "Halo",
    images: [
      { at: 1, src: "img_point.jpg" }
    ]
    
  },
  {
    text: "Gw pen bikin sesuatu spesial buat lu.\n\nAwalnya pengen buat sesuatu yang DIY...\ntapi gw gabisa bikin apa-apa yg DIY.\n\nJadi gw bikin sesuatu yg 'gw' banget\ndan akhirnya membuat website buat lu",
    visual: "🤍",
    button: "Oke, lanjut",
    images: [
      { at: 1, src: "thinking.jpg" },
      { at: 120, src: "coding.jpg" }
    ]
  },
  {
    text: "I love you.\n\nDan gw bakal ngomong itu di tahun depan,\ndan tahun depannya lagi,\ndan tahun depannya lagi...\nsampe lu dah cape dengerin w ngomong itu :)\n\nSemoga di tahun depan ini w masih bisa bersamamu\ndan menjadi versi tersenang dan terbaik gw.",
    visual: "🤍",
    button: "Oke, trus?",
    images: [
      { at: 1, src: "love.jpg" },
    ]
  },
  {
    text: "Merry late Christmas, \nand Happy New Year sayangku...",
    visual: "🎆",
    button: "Iyaaa samaaa ya Sproy",
    images: [
      { at: 1, src: "hny.jpg"}
    ]
  },
  {
    type: "final",
    image: "final.png"
  }

];

const typedEl = document.getElementById("typed");
const cursorEl = document.getElementById("cursor");
const visualEl = document.getElementById("visual");
const nextBtn = document.getElementById("nextBtn");
const bgImage = document.getElementById("bgImage");
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");
const card = document.querySelector(".card");

let musicStarted = false;
bgm.volume = 0.4;


let sceneIndex = 0;
let charIndex = 0;
let imageIndex = 0;
const typingSpeed = 45;

function startScene() {
  nextBtn.hidden = true;
  typedEl.innerHTML = "";
  cursorEl.style.visibility = "hidden";

  const scene = scenes[sceneIndex];

  // 🎞️ FINAL SCENE
  if (scene.type === "final") {
    card.style.opacity = 0;
    bgImage.style.backgroundImage = `url(${scene.image})`;
    bgImage.style.opacity = 0.6;
    bgImage.classList.add("final-bg");
    return;
  }

  // Normal scenes
  bgImage.classList.remove("final-bg");
  bgImage.style.opacity = 0;

  nextBtn.textContent = scene.button || "Next";
  cursorEl.style.visibility = "visible";
  charIndex = 0;
  imageIndex = 0;

  typeChar(scene);
}

function typeChar(scene) {
  if (charIndex < scene.text.length) {

    // 🖼️ Image trigger during typing
    if (scene.images && scene.images[imageIndex]) {
      if (charIndex === scene.images[imageIndex].at) {
        bgImage.style.backgroundImage =
          `url(${scene.images[imageIndex].src})`;
        bgImage.style.opacity = 0.35;

        imageIndex++; // ← REQUIRED
      }
    }


    const char = scene.text.charAt(charIndex);
    typedEl.innerHTML += char === "\n" ? "<br>" : char;
    charIndex++;

    setTimeout(() => typeChar(scene), typingSpeed);
  } else {
    cursorEl.style.visibility = "hidden";
    setTimeout(() => {
      nextBtn.hidden = false;
    }, 400);
  }
}

nextBtn.addEventListener("click", () => {
  // 🎵 Start music on first interaction
  if (!musicStarted) {
    bgm.play().catch(() => {});
    musicStarted = true;
  }

  sceneIndex++;
  if (sceneIndex < scenes.length) {
    startScene();
  } else {
    nextBtn.hidden = true;
  }
});

musicToggle.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play();
    musicToggle.textContent = "🔊";
  } else {
    bgm.pause();
    musicToggle.textContent = "🔇";
  }
});

startScene();