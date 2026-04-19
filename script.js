const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.2
  });

  revealItems.forEach(function(item) {
    observer.observe(item);
  });
}

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicStarted = false;

/* автозапуск через первый тап */
function startMusic() {
  if (!musicStarted && bgMusic) {
    bgMusic.play().catch(() => {});
    musicBtn.classList.remove("off");
    musicStarted = true;
  }
}

/* первый клик/касание */
document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);

/* кнопка управления */
if (musicBtn && bgMusic) {
  musicBtn.addEventListener("click", function (e) {
    e.stopPropagation();

    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicBtn.classList.remove("off");
    } else {
      bgMusic.pause();
      musicBtn.classList.add("off");
    }
  });
}