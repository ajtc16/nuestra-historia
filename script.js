// ==========================================
// Corazones flotantes de fondo
// ==========================================
function createFloatingHearts() {
  const container = document.getElementById("heartsBg");
  if (!container) return;

  const hearts = ["❤", "💕", "💖", "💗", "💓", "💘", "💝"];
  const heartCount = 15;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    // Posición horizontal aleatoria
    heart.style.left = Math.random() * 100 + "%";

    // Tamaño aleatorio
    const size = 14 + Math.random() * 20;
    heart.style.fontSize = size + "px";

    // Delay aleatorio para que no todos empiecen igual
    heart.style.animationDelay = Math.random() * 8 + "s";

    // Duración aleatoria
    heart.style.animationDuration = 6 + Math.random() * 6 + "s";

    container.appendChild(heart);
  }
}

// Iniciar corazones flotantes
createFloatingHearts();

// ==========================================
// Reveal on scroll con IntersectionObserver
// ==========================================
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");

      // Efecto especial: crear corazones al revelar cada panel
      if (entry.target.classList.contains("panel")) {
        createPanelHearts(entry.target);
      }
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});

// ==========================================
// Mini corazones al revelar cada panel
// ==========================================
function createPanelHearts(panel) {
  const rect = panel.getBoundingClientRect();
  const count = 5;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.textContent = "❤";
    heart.style.cssText = `
      position: fixed;
      left: ${rect.left + Math.random() * rect.width}px;
      top: ${rect.top + rect.height / 2}px;
      font-size: ${10 + Math.random() * 8}px;
      pointer-events: none;
      z-index: 1000;
      opacity: 1;
      transition: all 1.5s ease-out;
    `;
    document.body.appendChild(heart);

    // Animar hacia arriba y desvanecer
    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${60 + Math.random() * 40}px) scale(0.5)`;
      heart.style.opacity = "0";
    });

    // Remover después de la animación
    setTimeout(() => heart.remove(), 1500);
  }
}

// ==========================================
// Control de música
// ==========================================
const bgm = document.getElementById("bgm");
const audioBtn = document.getElementById("audioBtn");

let isPlaying = false;
let musicStarted = false;

// Función para iniciar música
async function startMusic() {
  if (musicStarted) return;

  try {
    await bgm.play();
    isPlaying = true;
    musicStarted = true;
    audioBtn.textContent = "Música: ON";
    audioBtn.style.background = "linear-gradient(135deg, rgba(255,107,157,0.4) 0%, rgba(255,71,119,0.3) 100%)";
  } catch (err) {
    console.log("Esperando interacción para música...");
  }
}

// Intentar reproducir inmediatamente
startMusic();

// Si no funcionó, iniciar con el primer scroll
window.addEventListener("scroll", () => startMusic(), { once: true });

// O con el primer click/touch en cualquier parte
document.addEventListener("click", () => startMusic(), { once: true });
document.addEventListener("touchstart", () => startMusic(), { once: true });

// Botón para pausar/reanudar
audioBtn?.addEventListener("click", async (e) => {
  e.stopPropagation(); // Evitar que dispare el listener de click del document

  try {
    if (!isPlaying) {
      await bgm.play();
      isPlaying = true;
      musicStarted = true;
      audioBtn.textContent = "Música: ON";
      audioBtn.style.background = "linear-gradient(135deg, rgba(255,107,157,0.4) 0%, rgba(255,71,119,0.3) 100%)";
    } else {
      bgm.pause();
      isPlaying = false;
      audioBtn.textContent = "Música: OFF";
      audioBtn.style.background = "";
    }
  } catch (err) {
    console.log("Audio playback blocked:", err);
  }
});

// ==========================================
// Botón de compartir
// ==========================================
const shareBtn = document.getElementById("shareBtn");

shareBtn?.addEventListener("click", async () => {
  const shareData = {
    title: "Nuestra Historia de Amor",
    text: "Te hice un cómic especial para San Valentín. Míralo aquí:",
    url: location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(location.href);
      shareBtn.textContent = "Link copiado";
      shareBtn.style.background = "linear-gradient(135deg, #4ade80 0%, #22c55e 100%)";

      setTimeout(() => {
        shareBtn.textContent = "Compartir";
        shareBtn.style.background = "";
      }, 2000);
    }
  } catch (err) {
    // Usuario canceló o error
  }
});

// ==========================================
// Botón de reiniciar/volver a ver
// ==========================================
const restartBtn = document.getElementById("restartBtn");

restartBtn?.addEventListener("click", () => {
  // Quitar clase show de todos los paneles
  document.querySelectorAll(".reveal.show").forEach((el) => {
    el.classList.remove("show");
  });

  // Scroll suave al inicio
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // Después del scroll, volver a observar
  setTimeout(() => {
    document.querySelectorAll(".reveal").forEach((el) => {
      revealObserver.observe(el);
    });
  }, 800);
});

// ==========================================
// Efecto de brillo al hacer scroll
// ==========================================
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrolled = window.scrollY;
      const heartsBg = document.getElementById("heartsBg");

      if (heartsBg) {
        // Parallax suave en los corazones
        heartsBg.style.transform = `translateY(${scrolled * 0.1}px)`;
      }

      ticking = false;
    });
    ticking = true;
  }
});

// ==========================================
// Efecto de corazones al tocar la pantalla (móvil)
// ==========================================
document.addEventListener("touchstart", (e) => {
  const touch = e.touches[0];
  createTouchHeart(touch.clientX, touch.clientY);
});

function createTouchHeart(x, y) {
  const hearts = ["❤", "💕", "💖"];
  const heart = document.createElement("span");
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    font-size: 24px;
    pointer-events: none;
    z-index: 9999;
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
    transition: all 0.8s ease-out;
  `;
  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = "translate(-50%, -100%) scale(1.5)";
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 800);
}

// ==========================================
// Precargar imágenes para experiencia fluida
// ==========================================
function preloadImages() {
  const images = document.querySelectorAll("img[loading='lazy']");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          observer.unobserve(img);
        }
      });
    },
    { rootMargin: "200px" }
  );

  images.forEach((img) => observer.observe(img));
}

// Inicializar
preloadImages();

// ==========================================
// Console love message (Easter egg)
// ==========================================
console.log(
  "%c❤ Hecho con amor para ti ❤",
  "color: #ff6b9d; font-size: 20px; font-weight: bold;"
);
