// ===============================
// APP CONTROLLER
// ===============================
const App = (() => {

  // -----------------------------
  // ELEMENTOS
  // -----------------------------
  const elements = {
    startBtn: document.getElementById("start-loading"),
    loader: document.getElementById("loader"),
    intro: document.getElementById("intro"),
    mainContent: document.getElementById("main-content"),
    progressBar: document.getElementById("progress"),
    percentText: document.getElementById("percent"),
    loadingText: document.getElementById("loading-text"),
    btnSim: document.getElementById("btn-sim"),
    btnNao: document.getElementById("btn-nao"),
  };

  // -----------------------------
  // CONFIG
  // -----------------------------
  const config = {
    messages: ["INICIANDO...", "CARREGANDO...", "PREPARANDO...", "FINALIZANDO..."],
    naoPositions: [
      { top: "120%", left: "0%" },
      { top: "0%", left: "100%" },
      { top: "-120%", left: "0%" }
    ]
  };

  // -----------------------------
  // STATE
  // -----------------------------
  const state = {
    progress: 0,
    interval: null,
    isLoading: false,
    naoIndex: 0
  };

  // -----------------------------
  // PRIVATE FUNCTIONS
  // -----------------------------

  function updateProgress(value) {
    state.progress = Math.min(value, 100);

    elements.progressBar.style.width = state.progress + "%";
    elements.percentText.textContent = Math.floor(state.progress) + "%";

    if (state.progress > 75)
      elements.loadingText.textContent = config.messages[3];
    else if (state.progress > 50)
      elements.loadingText.textContent = config.messages[2];
    else if (state.progress > 25)
      elements.loadingText.textContent = config.messages[1];
    else
      elements.loadingText.textContent = config.messages[0];

    if (state.progress >= 100) finishLoading();
  }

  function finishLoading() {
    clearInterval(state.interval);

    setTimeout(() => {
      elements.loader.classList.add("hidden");
      elements.intro.style.display = "none";
      elements.mainContent.classList.remove("hidden");
      document.body.style.overflow = "auto";

      state.isLoading = false;
    }, 600);
  }

  function startLoading() {
    if (state.isLoading) return;

    state.isLoading = true;

    elements.loader.classList.remove("hidden");
    elements.startBtn.disabled = true;
    elements.startBtn.classList.remove("pulse");

    state.interval = setInterval(() => {
      if (state.progress < 90)
        updateProgress(state.progress + Math.random() * 8);
      else
        updateProgress(state.progress + 1);
    }, 200);
  }

function handleSimClick() {
  elements.mainContent.innerHTML = ""; // limpa conteúdo

  // ================================
  // Defina seus slides aqui
  // ================================
  const slides = [
    { text: "Passe", img: "1.webp" },
    { text: "Mais uma vez...", img: "2.webp" },
    { text: "Vem ai...", img: "3.webp" },
    { text: "Está Quase...", img: "4.webp" },
    { text: "Aproveita!", img: "5.webp" }
  ];

  // ================================
  // Container visível do carrossel
  // ================================
  const slideWrapper = document.createElement("div");
  slideWrapper.classList.add("slide-wrapper");
  elements.mainContent.appendChild(slideWrapper);

  // ================================
  // Inner que vai deslizar horizontalmente
  // ================================
  const slideInner = document.createElement("div");
  slideInner.classList.add("slide-inner");
  slideWrapper.appendChild(slideInner);

  // ================================
  // Cria cada slide
  // ================================
  slides.forEach(slide => {
    const slideDiv = document.createElement("div");
    slideDiv.classList.add("slide");
    
    const img = document.createElement("img");
    img.src = slide.img;
    img.alt = slide.text;
    img.classList.add("slide-image"); // Alterar tamanho no CSS

    const text = document.createElement("p");
    text.textContent = slide.text;
    text.classList.add("slide-text");

    // Adiciona imagem e texto ao slide
    slideDiv.appendChild(img);
    slideDiv.appendChild(text);
    slideInner.appendChild(slideDiv);
  });

  let currentSlide = 0;

  // ================================
  // Avança para o próximo slide quando usuário clicar
  // ================================
slideWrapper.addEventListener("click", () => {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
    } else {
      currentSlide = 0; // volta para o primeiro slide
    }

    const offset = -currentSlide * 100; // cada slide ocupa 100% da largura do container
    slideInner.style.transform = `translateX(${offset}%)`;
  });
}

  function handleNaoClick() {
    if (!elements.btnNao.classList.contains("moveable")) {
      elements.btnNao.classList.add("moveable");
    }

    const pos = config.naoPositions[state.naoIndex];

    elements.btnNao.style.top = pos.top;
    elements.btnNao.style.left = pos.left;

    state.naoIndex = (state.naoIndex + 1) % config.naoPositions.length;
  }

  function bindEvents() {
    elements.startBtn.addEventListener("click", startLoading);
    elements.btnSim.addEventListener("click", handleSimClick);
    elements.btnNao.addEventListener("click", handleNaoClick);
  }

  

  // -----------------------------
  // PUBLIC API
  // -----------------------------
  function init() {
    bindEvents();
  }

  return { init };

})();


// Inicializa aplicação
App.init();