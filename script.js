const sectionOrder = ["inicio", "concepto", "fundamentos", "areas", "herramientas", "pantallazos", "preparacion", "escape-room"];
const TOTAL_LEVELS = 5;
const FINAL_CODE = "NEXARA";

const sections = Array.from(document.querySelectorAll("main section"));
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navLinks");
const progressBar = document.getElementById("progressBar");
const toast = document.getElementById("toast");
const objectLayer = document.querySelector(".multimedia-objects");
const floatingObjects = Array.from(document.querySelectorAll(".floating-object"));

const escapeScreens = {
  mission: document.getElementById("screen-mission"),
  level1: document.getElementById("screen-level-1"),
  level2: document.getElementById("screen-level-2"),
  level3: document.getElementById("screen-level-3"),
  level4: document.getElementById("screen-level-4"),
  level5: document.getElementById("screen-level-5"),
  victory: document.getElementById("screen-victory"),
};

const feedbackNodes = {
  1: document.getElementById("feedback-1"),
  2: document.getElementById("feedback-2"),
  3: document.getElementById("feedback-3"),
  4: document.getElementById("feedback-4"),
  5: document.getElementById("feedback-5"),
};

const extraPanels = Array.from(document.querySelectorAll(".world-extra"));
const extraPuzzles = new Map(
  extraPanels.map((panel) => {
    const level = Number(panel.dataset.level);
    return [
      level,
      {
        panel,
        inputs: Array.from(panel.querySelectorAll(".extra-input")),
        button: panel.querySelector(".check-extra-btn"),
        feedback: panel.querySelector(".extra-feedback"),
      },
    ];
  })
);

const storyText = document.getElementById("storyText");
const avatarGuide = document.getElementById("avatarGuide");
const avatarStatus = document.getElementById("avatarStatus");
const siteAvatar = document.getElementById("siteAvatar");
const siteAvatarBody = document.getElementById("siteAvatarBody");
const siteAvatarHead = document.getElementById("siteAvatarHead");
const siteAvatarBubble = document.getElementById("siteAvatarBubble");
const avatarVideoBtn = document.getElementById("avatarVideoBtn");
const avatarAiBtn = document.getElementById("avatarAiBtn");
const avatarAiHelper = document.getElementById("avatarAiHelper");
const videoModal = document.getElementById("videoModal");
const videoPlayer = document.getElementById("videoPlayer");
const videoList = document.getElementById("videoList");
const codeInput = document.getElementById("codeInput");
const codeCard = document.getElementById("codeCard");
const codeAccessNote = document.getElementById("codeAccessNote");
const keypadButtons = Array.from(document.querySelectorAll(".keypad-btn"));
const finalLevels = document.getElementById("finalLevels");
const finalAttempts = document.getElementById("finalAttempts");
const finalTime = document.getElementById("finalTime");
const coreFusion = document.getElementById("coreFusion");
const fusionStatus = document.getElementById("fusionStatus");
const restorationWave = document.getElementById("restorationWave");
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");
const missionAiInput = document.getElementById("missionAiInput");
const missionAiAskBtn = document.getElementById("missionAiAskBtn");
const missionAiHintBtn = document.getElementById("missionAiHintBtn");
const missionAiResponse = document.getElementById("missionAiResponse");
const missionAiStatus = document.getElementById("missionAiStatus");
const missionAiHistory = document.getElementById("missionAiHistory");
const missionAiChips = Array.from(document.querySelectorAll(".mission-ai-chip"));
const missionAiPanel = document.getElementById("missionAiPanel");
const missionAiCloseBtn = document.getElementById("missionAiCloseBtn");

const videoLibrary = {
  intro: {
    title: "Videos recomendados: fundamentos multimedia",
    videos: [
      {
        label: "Que es Ingenieria Multimedia",
        embed: "https://www.youtube-nocookie.com/embed/Rf3M5f5M8E8",
      },
      {
        label: "Fundamentos de UX para educacion",
        embed: "https://www.youtube-nocookie.com/embed/Ovj4hFxko7c",
      },
      {
        label: "Diseno visual y jerarquia",
        embed: "https://www.youtube-nocookie.com/embed/9BzRwVQ7M0Y",
      },
    ],
  },
  tools: {
    title: "Videos recomendados: herramientas en accion",
    videos: [
      {
        label: "Figma para prototipos",
        embed: "https://www.youtube-nocookie.com/embed/FTFaQWZBqQ8",
      },
      {
        label: "Blender basico para 3D",
        embed: "https://www.youtube-nocookie.com/embed/nIoXOplUvAw",
      },
      {
        label: "Premiere para edicion",
        embed: "https://www.youtube-nocookie.com/embed/VlB8-Bb8GfQ",
      },
    ],
  },
};

let currentVideoTopic = "intro";

const missionStory =
  "Has sido seleccionado para ingresar a NEXARA. Un fallo fragmento el sistema en cinco mundos: imagen, sonido, animacion, codigo y nucleo. En los cuatro primeros mundos deberas resolver quiz y puzzles con pistas para recuperar energia. En el nucleo final, el panel esta desordenado y necesitaras logica y precision para restaurarlo.";

const navGroups = {
  inicio: ["inicio"],
  concepto: ["concepto", "fundamentos", "areas", "herramientas", "pantallazos"],
  preparacion: ["preparacion", "escape-room"],
};

const worldNameMap = {
  1: "Mundo Imagen",
  2: "Mundo Sonido",
  3: "Mundo Animacion",
  4: "Mundo Codigo",
  5: "Mundo Nucleo",
};

const aiHintsByLevel = {
  1: {
    clues: {
      1: ["Clave 1: se relaciona con contraste y emociones visuales.", "Tiene 5 letras y empieza por C."],
      2: ["Clave 2: define el estilo de letras para legibilidad.", "Tiene 10 letras y termina en FIA."],
      3: ["Clave 3: organiza elementos en pantalla.", "Tiene 11 letras y empieza por COM."],
    },
  },
  2: {
    clues: {
      1: ["Clave 1: componente principal del mundo sonoro.", "Tiene 5 letras y empieza por A."],
      2: ["Clave 2: proceso clave de Premiere y DaVinci.", "Tiene 7 letras y termina en CION."],
      3: ["Clave 3: ajuste usado para priorizar la voz.", "Tiene 7 letras y empieza por B."],
    },
  },
  3: {
    clues: {
      1: ["Clave 1: tecnica central en After Effects.", "Tiene 9 letras y termina en CION."],
      2: ["Clave 2: ultima etapa de guion -> storyboard -> animacion -> ?", "Tiene 11 letras y empieza por EX."],
      3: ["Clave 3: proceso final visual usado en 3D.", "Tiene 6 letras y empieza por R."],
    },
  },
  4: {
    clues: {
      1: ["Clave 1: siglas de experiencia de usuario.", "Son 2 letras."],
      2: ["Clave 2: lenguaje base para estructurar web.", "Tiene 4 letras y empieza por H."],
      3: ["Clave 3: en programacion interactiva se manejan estos.", "Tiene 7 letras y empieza por E."],
    },
  },
  5: {
    clues: {
      1: ["En el mundo 5 no hay crucigrama: valida el codigo maestro.", "Pista final: es el nombre del sistema con 6 letras."],
    },
  },
};

let toastTimer;
let storyTimer;
let wheelLock = false;
let fusionTimer;
let restorationWaveTimer;
let missionAiAutoHideTimer;
let missionAiEnabled = true;
let avatarExpanded = false;
const aiHintProgress = new Map();
const missionAiMemory = {
  log: [],
  lastHint: null,
};
let escapeState = {
  currentLevel: 0,
  attempts: 0,
  startedAt: 0,
  completed: new Set(),
  quizSolved: new Set(),
  extrasCompleted: new Set(),
};

function showToast(message, type = "info") {
  if (!toast) return;
  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "i";
  toast.innerHTML = `<span class="toast-icon">${icon}</span>${message}`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function normalizeAnswer(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

function normalizeQuestion(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getActiveEscapeLevel() {
  const activeScreen = document.querySelector("#escape-room .escape-screen.active");
  const id = activeScreen?.id || "";
  const levelMatch = id.match(/screen-level-(\d+)/);
  if (levelMatch) return Number(levelMatch[1]);
  if (id === "screen-victory") return 5;
  return Math.max(1, escapeState.currentLevel || 1);
}

function renderMissionAiHistory() {
  if (!missionAiHistory) return;

  missionAiHistory.innerHTML = missionAiMemory.log
    .map(
      (entry) =>
        `<div class="mission-ai-msg ${entry.role === "user" ? "user" : "assistant"}">` +
        `<span class="mission-ai-msg-role">${entry.role === "user" ? "Tu" : "AX-5"}</span>` +
        `<p>${entry.text}</p>` +
        `</div>`
    )
    .join("");

  missionAiHistory.scrollTop = missionAiHistory.scrollHeight;
}

function pushMissionAiMessage(role, text) {
  missionAiMemory.log.push({ role, text });
  if (missionAiMemory.log.length > 12) {
    missionAiMemory.log.shift();
  }
  renderMissionAiHistory();
}

function setMissionAiThinking(thinking) {
  if (!missionAiStatus) return;

  if (!thinking) {
    updateMissionAiStatus();
    return;
  }

  missionAiStatus.textContent = "AX-5 analizando contexto de la mision...";
}

function setMissionAiMessage(text) {
  if (!missionAiResponse) return;
  missionAiResponse.textContent = text;
  pushMissionAiMessage("assistant", text);

  setAvatarMode("talking");
  window.setTimeout(() => setAvatarMode("idle"), 900);
}

function setMissionAiEnabled(enabled, options = {}) {
  const { silent = false } = options;
  missionAiEnabled = enabled;

  const interactiveNodes = [missionAiInput, missionAiAskBtn, missionAiHintBtn, ...missionAiChips].filter(Boolean);
  interactiveNodes.forEach((node) => {
    node.disabled = !enabled;
    node.classList.toggle("mission-ai-disabled", !enabled);
  });

  if (missionAiPanel) {
    missionAiPanel.classList.toggle("offline", !enabled);
  }

  if (enabled) {
    if (missionAiInput) missionAiInput.focus();
    if (!silent) showToast("AX-5 activado. Puedes hacer preguntas.", "success");
  } else if (missionAiResponse) {
    missionAiResponse.textContent = "AX-5 temporalmente inactivo. Intenta de nuevo en unos segundos.";
  }

  updateMissionAiStatus();
}

function updateMissionAiStatus() {
  if (!missionAiStatus) return;

  if (!missionAiEnabled) {
    missionAiStatus.textContent = "AX-5 reconectando...";
    return;
  }

  const level = getActiveEscapeLevel();
  const worldName = worldNameMap[level] || "Mundo actual";

  if (level <= 4 && !isQuizSolved(level)) {
    missionAiStatus.textContent = `${worldName}: resuelve el quiz para desbloquear el crucigrama.`;
    return;
  }

  if (level <= 4 && !escapeState.extrasCompleted.has(level)) {
    missionAiStatus.textContent = `${worldName}: crucigrama activo, pide pistas por clave.`;
    return;
  }

  if (level === 5) {
    missionAiStatus.textContent = "Mundo Nucleo: analiza el teclado desordenado y valida el codigo.";
    return;
  }

  missionAiStatus.textContent = `${worldName}: fragmento recuperado.`;
}

function inferTargetLevel(questionText) {
  const question = normalizeQuestion(questionText);
  if (question.includes("mundo 1") || question.includes("imagen")) return 1;
  if (question.includes("mundo 2") || question.includes("sonido") || question.includes("audio")) return 2;
  if (question.includes("mundo 3") || question.includes("animacion")) return 3;
  if (question.includes("mundo 4") || question.includes("codigo") || question.includes("ux")) return 4;
  if (question.includes("mundo 5") || question.includes("nucleo")) return 5;
  return getActiveEscapeLevel();
}

function inferTargetClue(questionText) {
  const question = normalizeQuestion(questionText);
  if (question.includes("clave 1") || question.includes("primera")) return 1;
  if (question.includes("clave 2") || question.includes("segunda")) return 2;
  if (question.includes("clave 3") || question.includes("tercera")) return 3;
  return 1;
}

function getHintFor(level, clue) {
  const hints = aiHintsByLevel[level]?.clues?.[clue];
  if (!hints?.length) return "No tengo esa pista registrada. Prueba con otra clave.";

  const key = `${level}-${clue}`;
  const currentIndex = aiHintProgress.get(key) || 0;
  const hint = hints[Math.min(currentIndex, hints.length - 1)];
  aiHintProgress.set(key, currentIndex + 1);
  return hint;
}

function resetMissionAi() {
  aiHintProgress.clear();
  missionAiMemory.log = [];
  missionAiMemory.lastHint = null;
  renderMissionAiHistory();

  if (missionAiResponse) {
    missionAiResponse.textContent =
      "AX-5 listo. Escribe tu duda o usa los botones de pista para recibir ayuda inmediata.";
  }
  if (missionAiHistory) {
    missionAiHistory.innerHTML = "";
  }
  // Arranca encendida para que el usuario no dependa de un boton oculto o cacheado.
  setMissionAiEnabled(true, { silent: true });
  if (missionAiResponse) {
    missionAiResponse.textContent =
      "AX-5 listo. Escribe tu duda o usa los botones de pista para recibir ayuda inmediata.";
  }
  updateMissionAiStatus();
}

function buildMissionProgressSummary() {
  const level = getActiveEscapeLevel();
  const worldName = worldNameMap[level] || "Mundo actual";

  if (level <= 4) {
    const quiz = isQuizSolved(level) ? "completado" : "pendiente";
    const crossword = escapeState.extrasCompleted.has(level) ? "completado" : "pendiente";
    return `${worldName}: quiz ${quiz}, crucigrama ${crossword}. Fragmentos: ${escapeState.completed.size}/${TOTAL_LEVELS}.`;
  }

  return `Mundo Nucleo activo. Fragmentos recuperados: ${escapeState.completed.size}/${TOTAL_LEVELS}.`;
}

function getMissionAiAnswer(rawQuestion) {
  const question = normalizeQuestion(rawQuestion);
  const level = inferTargetLevel(rawQuestion);
  const worldName = worldNameMap[level] || "mundo";

  if (!question.trim()) {
    return "Escribe tu duda y te ayudare con una pista concreta.";
  }

  if (question.includes("hola") || question.includes("buenas")) {
    return "Hola, soy AX-5. Pideme una pista por mundo o por clave del crucigrama.";
  }

  if (question.includes("estado") || question.includes("progreso") || question.includes("como voy")) {
    return buildMissionProgressSummary();
  }

  if (question.includes("recuerda") || question.includes("que te pregunte") || question.includes("historial")) {
    const recentUserMessages = missionAiMemory.log
      .filter((entry) => entry.role === "user")
      .slice(-3)
      .map((entry) => entry.text);

    if (!recentUserMessages.length) {
      return "Aun no tengo preguntas tuyas guardadas. Hazme una y la recordare en esta mision.";
    }

    return `Recuerdo tus ultimas dudas: ${recentUserMessages.join(" | ")}`;
  }

  if (question.includes("desbloque") || question.includes("activar") || question.includes("habilitar")) {
    if (level <= 4 && !isQuizSolved(level)) {
      return `Para desbloquear el crucigrama de ${worldName}, primero responde correctamente el quiz de ese mundo.`;
    }
    if (level <= 4) {
      return `El crucigrama de ${worldName} ya esta activo. Puedes pedirme pista de clave 1, 2 o 3.`;
    }
    return "En Mundo Nucleo debes validar el codigo final de 6 letras.";
  }

  if (question.includes("respuesta") || question.includes("solucion")) {
    return "No doy la respuesta completa de inmediato, pero si puedo darte pistas progresivas para cada clave.";
  }

  if (question.includes("crucigrama") || question.includes("pista") || question.includes("clave") || question.includes("ayuda")) {
    if (level <= 4 && !isQuizSolved(level)) {
      return `Antes del crucigrama en ${worldName}, debes resolver el quiz.`;
    }

    const clue = inferTargetClue(rawQuestion);
    const hint = getHintFor(level, clue);
    missionAiMemory.lastHint = { level, clue, hint };
    return `${worldName}, clave ${clue}: ${hint}`;
  }

  if (question.includes("repite") || question.includes("ultima pista")) {
    if (!missionAiMemory.lastHint) {
      return "Aun no he dado una pista en esta sesion. Pideme una por clave y mundo.";
    }
    const last = missionAiMemory.lastHint;
    return `${worldNameMap[last.level]}, clave ${last.clue}: ${last.hint}`;
  }

  if (level === 5) {
    return "Estas en el Nucleo: observa el teclado, ignora letras distractoras y forma el nombre del sistema.";
  }

  return "Puedo ayudarte mejor si indicas mundo y clave. Ejemplo: 'pista clave 2 mundo 3'.";
}

function askMissionAi(rawPrompt) {
  if (!missionAiEnabled) {
    setMissionAiEnabled(true);
  }

  const prompt = (rawPrompt || "").trim();
  if (!prompt) {
    setMissionAiMessage("Escribe una pregunta concreta. Ejemplo: pista clave 2 mundo 3.");
    return;
  }

  pushMissionAiMessage("user", prompt);
  setMissionAiThinking(true);
  const response = getMissionAiAnswer(prompt);

  window.setTimeout(() => {
    setMissionAiThinking(false);
    setMissionAiMessage(response);
  }, 280);
}

function setAvatarMode(mode) {
  if (!avatarGuide || !avatarStatus) return;
  const talking = mode === "talking";
  avatarGuide.classList.toggle("talking", talking);
  if (siteAvatarBody) siteAvatarBody.classList.toggle("talking", talking);
  avatarStatus.textContent = talking ? "AX-5 transmitiendo briefing" : "AX-5 en linea";
}

function setAvatarExpanded(expanded) {
  avatarExpanded = expanded;
  if (siteAvatar) {
    siteAvatar.classList.toggle("expanded", expanded);
  }
  if (siteAvatarHead) {
    siteAvatarHead.setAttribute("aria-expanded", expanded ? "true" : "false");
    siteAvatarHead.setAttribute("aria-label", expanded ? "Reducir avatar" : "Expandir avatar");
  }
}

function updateSiteAvatar(activeId) {
  if (!siteAvatar || !siteAvatarBubble) return;

  const fullBodySections = new Set(["inicio", "preparacion", "escape-room"]);
  siteAvatar.classList.toggle("head-only", !fullBodySections.has(activeId));

  const messages = {
    inicio: "AX-5: Inicia el recorrido por NEXARA.",
    concepto: "AX-5: Revisa el concepto base.",
    fundamentos: "AX-5: Estos pilares salen en los retos.",
    areas: "AX-5: Cada area conecta con un mundo.",
    herramientas: "AX-5: Estas herramientas se usan en la mision.",
    pantallazos: "AX-5: Observa trabajos en desarrollo.",
    preparacion: "AX-5: Preparando restauracion del nucleo.",
    "escape-room": "AX-5: Modo mision activo.",
  };

  siteAvatarBubble.textContent = messages[activeId] || "AX-5: Sistema estable.";

  // Hide avatar quick video action in Concepto to avoid duplicate CTAs in reading sections.
  if (avatarVideoBtn) {
    const shouldHideVideoAction = activeId === "concepto";
    avatarVideoBtn.toggleAttribute("hidden", shouldHideVideoAction);
    avatarVideoBtn.disabled = shouldHideVideoAction;
  }

  if (avatarAiBtn) {
    const canOpenAi = activeId === "escape-room" || activeId === "preparacion";
    avatarAiBtn.toggleAttribute("hidden", !canOpenAi);
    avatarAiBtn.disabled = !canOpenAi;

    if (!canOpenAi) {
      avatarAiBtn.textContent = "Necesito ayuda de AX-5";
    }
  }

  if (avatarAiHelper) {
    const shouldShowHelper = activeId === "escape-room" || activeId === "preparacion";
    avatarAiHelper.toggleAttribute("hidden", !shouldShowHelper);
  }
}

function updateObjectLayer(activeId) {
  if (!objectLayer) return;

  const heroSections = new Set(["inicio", "escape-room"]);
  const readingSections = new Set(["concepto", "fundamentos", "areas", "herramientas", "pantallazos"]);

  objectLayer.classList.toggle("dimmed", !heroSections.has(activeId));
  objectLayer.classList.toggle("minimal", readingSections.has(activeId));
  setSectionObjects(activeId);
}

function setSectionObjects(activeId) {
  if (!floatingObjects.length) return;

  floatingObjects.forEach((object) => {
    const sections = (object.dataset.sections || "")
      .split(" ")
      .map((token) => token.trim())
      .filter(Boolean);

    const shouldShow = sections.includes(activeId);
    object.classList.toggle("active", shouldShow);

    if (!shouldShow) {
      object.classList.remove("glow");
    }
  });
}

function closeVideoModal() {
  if (!videoModal || !videoPlayer) return;
  videoModal.classList.remove("active");
  videoModal.setAttribute("aria-hidden", "true");
  videoPlayer.src = "";
}

function removeConceptVideoCTA() {
  const conceptoSection = document.getElementById("concepto");
  if (!conceptoSection) return;

  const staleButtons = Array.from(
    conceptoSection.querySelectorAll('.video-topic-btn, [data-open-videos][data-video-topic="intro"]')
  );

  staleButtons.forEach((button) => {
    const wrapper = button.closest(".video-trigger-wrap");
    if (wrapper) {
      wrapper.remove();
      return;
    }
    button.remove();
  });

  // Safety cleanup for stale cached markup with the old intro CTA text.
  document.querySelectorAll("button").forEach((button) => {
    if (button.textContent?.trim().toLowerCase() === "ver videos recomendados del tema") {
      const wrapper = button.closest(".video-trigger-wrap");
      if (wrapper) {
        wrapper.remove();
      } else {
        button.remove();
      }
    }
  });
}

function setActiveVideoButton(videoIndex) {
  if (!videoList) return;
  const buttons = Array.from(videoList.querySelectorAll(".video-list-btn"));
  buttons.forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.videoIndex) === videoIndex);
  });
}

function playTopicVideo(topicKey, videoIndex) {
  if (!videoPlayer) return;
  const topic = videoLibrary[topicKey];
  if (!topic) return;
  const selectedVideo = topic.videos[videoIndex];
  if (!selectedVideo) return;

  videoPlayer.src = `${selectedVideo.embed}?rel=0&modestbranding=1`;
  setActiveVideoButton(videoIndex);
}

function renderVideoList(topicKey) {
  if (!videoList || !videoModal) return;
  const topic = videoLibrary[topicKey] || videoLibrary.intro;
  currentVideoTopic = topicKey;

  const modalTitle = document.getElementById("videoModalTitle");
  if (modalTitle) modalTitle.textContent = topic.title;

  videoList.innerHTML = topic.videos
    .map(
      (video, index) =>
        `<button class="video-list-btn" data-video-index="${index}" type="button">${video.label}</button>`
    )
    .join("");

  videoList.querySelectorAll(".video-list-btn").forEach((button) => {
    button.addEventListener("click", () => {
      playTopicVideo(topicKey, Number(button.dataset.videoIndex));
    });
  });
}

function openVideoModal(topicKey = "intro") {
  if (!videoModal) return;
  const safeTopic = videoLibrary[topicKey] ? topicKey : "intro";
  renderVideoList(safeTopic);
  playTopicVideo(safeTopic, 0);
  videoModal.classList.add("active");
  videoModal.setAttribute("aria-hidden", "false");
}

function typeMissionStory() {
  if (!storyText) return;
  clearInterval(storyTimer);
  setAvatarMode("talking");
  storyText.textContent = "";
  let index = 0;

  storyTimer = setInterval(() => {
    storyText.textContent = missionStory.slice(0, index);
    index += 2;
    if (index > missionStory.length) {
      clearInterval(storyTimer);
      storyText.textContent = missionStory;
      setAvatarMode("idle");
    }
  }, 16);
}

function updateNavAndProgress(activeId) {
  const activeMenuKey = Object.keys(navGroups).find((key) => navGroups[key].includes(activeId)) || activeId;

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === activeMenuKey);
  });

  const index = sectionOrder.indexOf(activeId);
  const progress = ((index + 1) / sectionOrder.length) * 100;
  if (progressBar) progressBar.style.width = `${progress}%`;
}

function openSection(targetId, scrollTop = true) {
  sections.forEach((section) => {
    const isActive = section.id === targetId;
    section.classList.toggle("active", isActive);
    section.classList.toggle("hidden", !isActive);
  });

  // El panel IA de mision solo aparece cuando el usuario lo solicita desde el boton AX-5.
  if (targetId !== "escape-room") {
    setMissionAiPanelVisible(false);
  }

  updateNavAndProgress(targetId);
  updateSiteAvatar(targetId);
  updateObjectLayer(targetId);
  if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  triggerVisibleAnimations();
}

function getActiveSectionId() {
  return document.querySelector("section.active")?.id || sectionOrder[0];
}

function goToRelativeSection(step) {
  const currentId = getActiveSectionId();
  const currentIndex = sectionOrder.indexOf(currentId);
  if (currentIndex < 0) return;

  const nextIndex = Math.min(Math.max(currentIndex + step, 0), sectionOrder.length - 1);
  if (nextIndex === currentIndex) return;
  goToSection(sectionOrder[nextIndex]);
}

function canNavigateWithWheel(deltaY) {
  const scrollTop = window.scrollY;
  const viewportHeight = window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  const nearTop = scrollTop <= 8;
  const nearBottom = scrollTop + viewportHeight >= pageHeight - 8;

  if (deltaY > 0) return nearBottom;
  if (deltaY < 0) return nearTop;
  return false;
}

function closeMobileMenu() {
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("active");
}

function closeToolCard(card) {
  const button = card.querySelector(".tool-summary");
  const details = card.querySelector(".tool-details");
  const icon = card.querySelector(".tool-expand-icon");
  card.classList.remove("open");
  if (button) button.setAttribute("aria-expanded", "false");
  if (details) {
    details.setAttribute("hidden", "");
    details.hidden = true;
  }
  if (icon) icon.textContent = "+";
}

function openToolCard(card) {
  const button = card.querySelector(".tool-summary");
  const details = card.querySelector(".tool-details");
  const icon = card.querySelector(".tool-expand-icon");
  card.classList.add("open");
  if (button) button.setAttribute("aria-expanded", "true");
  if (details) {
    details.removeAttribute("hidden");
    details.hidden = false;
  }
  if (icon) icon.textContent = "-";
}

function setupToolAccordions() {
  const toolCards = Array.from(document.querySelectorAll(".tool-accordion"));
  if (!toolCards.length) return;

  // Sincroniza estado visual inicial del icono + / - en cada tarjeta.
  toolCards.forEach((card) => {
    const isOpen = card.classList.contains("open");
    if (isOpen) {
      openToolCard(card);
    } else {
      closeToolCard(card);
    }
  });

  function toggleFromButton(button) {
    const card = button.closest(".tool-accordion");
    if (!card) return;

    const willOpen = !card.classList.contains("open");
    toolCards.forEach((openCard) => closeToolCard(openCard));
    if (willOpen) openToolCard(card);
  }

  // Listener directo: evita fallas por capas superpuestas o cambios en el DOM.
  toolCards.forEach((card) => {
    const button = card.querySelector(".tool-summary");
    if (!button) return;

    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleFromButton(button);
    });
  });

  // Fallback por delegacion para clicks en elementos internos.
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest(".tool-summary");
    if (!button) return;
    toggleFromButton(button);
  });
}

function goToSection(id) {
  openSection(id);
  closeMobileMenu();
}

function setMissionAiPanelVisible(visible) {
  if (!missionAiPanel) return;

  clearTimeout(missionAiAutoHideTimer);
  missionAiPanel.hidden = !visible;
  missionAiPanel.setAttribute("aria-hidden", visible ? "false" : "true");

  if (avatarAiBtn) {
    avatarAiBtn.textContent = visible ? "Ocultar ayuda de AX-5" : "Necesito ayuda de AX-5";
  }

  if (visible) {
    missionAiAutoHideTimer = window.setTimeout(() => {
      setMissionAiPanelVisible(false);
      showToast("AX-5 ocultado automaticamente.", "info");
    }, 14000);
  }
}

function focusMissionAiPanel() {
  if (!missionAiPanel) return;

  const activeSection = getActiveSectionId();
  if (activeSection !== "escape-room") {
    goToSection("escape-room");
    window.setTimeout(focusMissionAiPanel, 420);
    return;
  }

  setMissionAiPanelVisible(true);
  missionAiPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    missionAiInput?.focus();
  }, 320);
}

function buildObserver() {
  const animated = document.querySelectorAll(".animate-in");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );

  animated.forEach((node) => observer.observe(node));
}

function triggerVisibleAnimations() {
  const activeSection = document.querySelector("section.active");
  if (!activeSection) return;

  activeSection.querySelectorAll(".animate-in").forEach((node, index) => {
    node.classList.remove("visible");
    setTimeout(() => node.classList.add("visible"), 70 * index);
  });
}

function setupCustomCursor() {
  if (!cursorDot || !cursorRing) return;

  const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!supportsFinePointer) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interactiveSelector =
    'a, button, input, textarea, select, .option-btn, .tool-summary, .keypad-btn, [role="button"], [data-go], [data-open-videos], .video-list-btn';

  document.body.classList.add("custom-cursor");

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ringX = pointerX;
  let ringY = pointerY;
  let rafId;

  const setInteractiveState = (target) => {
    const interactiveNode = target?.closest?.(interactiveSelector);
    cursorDot.classList.toggle("hover", Boolean(interactiveNode));
    cursorRing.classList.toggle("hover", Boolean(interactiveNode));
  };

  const showCursor = () => {
    cursorDot.classList.add("active");
    cursorRing.classList.add("active");
  };

  const hideCursor = () => {
    cursorDot.classList.remove("active", "hover", "pressed");
    cursorRing.classList.remove("active", "hover", "pressed");
  };

  const renderCursor = () => {
    cursorDot.style.transform = `translate(${pointerX}px, ${pointerY}px) translate(-50%, -50%)`;

    if (reduceMotion) {
      ringX = pointerX;
      ringY = pointerY;
    } else {
      ringX += (pointerX - ringX) * 0.2;
      ringY += (pointerY - ringY) * 0.2;
    }

    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    rafId = window.requestAnimationFrame(renderCursor);
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    showCursor();
    setInteractiveState(event.target);
  });

  window.addEventListener("pointerdown", () => {
    cursorDot.classList.add("pressed");
    cursorRing.classList.add("pressed");
  });

  window.addEventListener("pointerup", () => {
    cursorDot.classList.remove("pressed");
    cursorRing.classList.remove("pressed");
  });

  window.addEventListener("pointerleave", hideCursor);
  window.addEventListener("blur", hideCursor);

  document.addEventListener("mouseover", (event) => {
    setInteractiveState(event.target);
  });

  if (!rafId) {
    rafId = window.requestAnimationFrame(renderCursor);
  }
}

function setupAnimatedObjects() {
  const objects = floatingObjects;
  if (!objects.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const updateObjects = (clientX, clientY) => {
    const ratioX = clientX / window.innerWidth - 0.5;
    const ratioY = clientY / window.innerHeight - 0.5;

    objects.forEach((object, index) => {
      const factor = (index + 1) * 2;
      object.style.setProperty("--mx", `${ratioX * factor}px`);
      object.style.setProperty("--my", `${ratioY * factor}px`);

      if (!object.classList.contains("active")) {
        object.classList.remove("glow");
        return;
      }

      const rect = object.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(clientX - centerX, clientY - centerY);
      object.classList.toggle("glow", distance < 180);
    });
  };

  window.addEventListener("pointermove", (event) => {
    updateObjects(event.clientX, event.clientY);
  });

  window.addEventListener("pointerleave", () => {
    objects.forEach((object) => {
      object.style.setProperty("--mx", "0px");
      object.style.setProperty("--my", "0px");
      object.classList.remove("glow");
    });
  });
}

function updateEscapeDots(level) {
  document.querySelectorAll(".level-progress").forEach((progress) => {
    progress.querySelectorAll(".progress-dot").forEach((dot) => {
      const step = Number(dot.dataset.step);
      dot.classList.remove("active", "completed");
      if (step < level) dot.classList.add("completed");
      if (step === level) dot.classList.add("active");
    });
  });
}

function updateFragmentsRack() {
  document.querySelectorAll("[data-fragment]").forEach((node) => {
    const fragmentId = Number(node.dataset.fragment);
    const isRecovered = escapeState.completed.has(fragmentId);
    node.textContent = isRecovered ? "💎" : "◇";
    node.style.opacity = isRecovered ? "1" : "0.5";
  });
}

function showEscapeScreen(name) {
  Object.values(escapeScreens).forEach((screen) => {
    if (screen) screen.classList.remove("active");
  });

  if (escapeScreens[name]) escapeScreens[name].classList.add("active");

  if (name.startsWith("level")) {
    escapeState.currentLevel = Number(name.replace("level", "")) || escapeState.currentLevel;
  }

  if (name === "mission") {
    typeMissionStory();
    resetCoreFusionAnimation();
  } else if (name === "victory") {
    setAvatarMode("idle");
    runCoreFusionAnimation();
  } else {
    setAvatarMode("idle");
    resetCoreFusionAnimation();
  }

  updateMissionAiStatus();
}

function resetCoreFusionAnimation() {
  clearTimeout(fusionTimer);
  clearTimeout(restorationWaveTimer);
  if (restorationWave) restorationWave.classList.remove("active");
  if (!coreFusion) return;
  coreFusion.classList.remove("fusion-active", "fusion-complete");
  if (fusionStatus) fusionStatus.textContent = "Sincronizando fragmentos...";
}

function triggerRestorationWave() {
  if (!restorationWave) return;

  restorationWave.classList.remove("active");
  void restorationWave.offsetWidth;
  restorationWave.classList.add("active");

  clearTimeout(restorationWaveTimer);
  restorationWaveTimer = window.setTimeout(() => {
    restorationWave.classList.remove("active");
  }, 1500);
}

function runCoreFusionAnimation() {
  if (!coreFusion) return;
  resetCoreFusionAnimation();

  // Reinicia la animacion forzando reflow antes de volver a activar la clase.
  void coreFusion.offsetWidth;
  coreFusion.classList.add("fusion-active");
  if (fusionStatus) fusionStatus.textContent = "Fusionando energia en el nucleo...";

  fusionTimer = window.setTimeout(() => {
    coreFusion.classList.add("fusion-complete");
    if (fusionStatus) fusionStatus.textContent = "Nucleo reconstruido y estable.";
    triggerRestorationWave();
  }, 1400);
}

function setFeedback(level, success, message) {
  const node = feedbackNodes[level];
  if (!node) return;
  node.className = `feedback ${success ? "success" : "error"}`;
  node.innerHTML = `<span class="feedback-icon">${success ? "✓" : "!"}</span>${message}`;
}

function clearFeedback(level) {
  const node = feedbackNodes[level];
  if (!node) return;
  node.className = "feedback hidden";
  node.textContent = "";
}

function setExtraFeedback(level, success, message) {
  const extra = extraPuzzles.get(level);
  if (!extra?.feedback) return;
  extra.feedback.className = `feedback extra-feedback ${success ? "success" : "error"}`;
  extra.feedback.innerHTML = `<span class="feedback-icon">${success ? "✓" : "!"}</span>${message}`;
}

function clearExtraFeedback(level) {
  const extra = extraPuzzles.get(level);
  if (!extra?.feedback) return;
  extra.feedback.className = "feedback hidden extra-feedback";
  extra.feedback.textContent = "";
}

function setExtraEnabled(level, enabled) {
  const extra = extraPuzzles.get(level);
  if (!extra) return;

  extra.inputs.forEach((input) => {
    input.disabled = !enabled;
  });

  if (extra.button) extra.button.disabled = !enabled;
}

function resetExtraPuzzle(level) {
  const extra = extraPuzzles.get(level);
  if (!extra) return;

  extra.inputs.forEach((input) => {
    input.value = "";
  });

  setExtraEnabled(level, false);
  clearExtraFeedback(level);
}

function resetAllExtraPuzzles() {
  extraPuzzles.forEach((_, level) => resetExtraPuzzle(level));
}

function isQuizSolved(level) {
  return escapeState.quizSolved.has(level);
}

function lockOptions(group, lock) {
  group.querySelectorAll(".option-btn").forEach((button) => {
    button.classList.toggle("btn-disabled", lock);
  });
}

function resetOptionStyles(group) {
  group.querySelectorAll(".option-btn").forEach((button) => {
    button.classList.remove("correct", "incorrect");
  });
}

function setCodeEntryEnabled(enabled) {
  if (codeInput) {
    codeInput.disabled = !enabled;
    if (!enabled) codeInput.value = "";
  }

  keypadButtons.forEach((button) => {
    button.disabled = !enabled;
  });

  if (codeCard) codeCard.classList.toggle("locked", !enabled);
  if (codeAccessNote) {
    codeAccessNote.textContent = enabled
      ? "Panel activo: el orden de teclas esta alterado, piensa antes de validar."
      : "Avanza hasta el Mundo 5 para habilitar este panel.";
  }
}

function startMission() {
  resetCoreFusionAnimation();
  setMissionAiPanelVisible(false);
  escapeState.currentLevel = 1;
  escapeState.attempts = 0;
  escapeState.startedAt = Date.now();
  escapeState.completed = new Set();
  escapeState.quizSolved = new Set();
  escapeState.extrasCompleted = new Set();

  document.querySelectorAll(".options-grid").forEach((group) => {
    lockOptions(group, false);
    resetOptionStyles(group);
  });

  for (let level = 1; level <= TOTAL_LEVELS; level += 1) {
    clearFeedback(level);
  }

  resetAllExtraPuzzles();
  setCodeEntryEnabled(false);
  updateFragmentsRack();
  updateEscapeDots(1);
  resetMissionAi();
  showEscapeScreen("level1");
  showToast("Mision iniciada. Mundo Imagen activo.", "success");
}

function advanceToNextLevel(currentLevel) {
  const nextLevel = currentLevel + 1;
  if (nextLevel <= TOTAL_LEVELS) {
    escapeState.currentLevel = nextLevel;
    updateEscapeDots(nextLevel);
    showEscapeScreen(`level${nextLevel}`);

    if (nextLevel === 5) {
      setCodeEntryEnabled(true);
      showToast("Nucleo desbloqueado. Ingresa el codigo maestro.", "info");
    }

    updateMissionAiStatus();
  }
}

function tryCompleteLevel(level) {
  if (!escapeState.quizSolved.has(level) || !escapeState.extrasCompleted.has(level)) return;

  if (!escapeState.completed.has(level)) {
    escapeState.completed.add(level);
    updateFragmentsRack();
  }

  setFeedback(level, true, "Quiz y puzzle extra completados. Fragmento recuperado.");
  showToast(`Mundo ${level} estabilizado`, "success");
  updateMissionAiStatus();

  setTimeout(() => advanceToNextLevel(level), 900);
}

function handleOptionSelection(button, level) {
  const group = button.closest(".options-grid");
  if (!group || button.classList.contains("btn-disabled")) return;

  const isCorrect = button.dataset.correct === "true";
  resetOptionStyles(group);

  if (!isCorrect) {
    escapeState.attempts += 1;
    button.classList.add("incorrect");
    setFeedback(level, false, "Respuesta incorrecta. Revisa la pista del mundo e intenta de nuevo.");
    showToast("Respuesta incorrecta", "error");
    return;
  }

  button.classList.add("correct");
  lockOptions(group, true);
  escapeState.quizSolved.add(level);
  setExtraEnabled(level, true);
  clearExtraFeedback(level);

  setFeedback(level, true, "Quiz correcto. Ahora resuelve el crucigrama para recuperar el fragmento.");
  showToast("Puzzle extra activado", "info");

  const extra = extraPuzzles.get(level);
  if (extra?.inputs[0]) extra.inputs[0].focus();
}

function validateExtraPuzzle(level) {
  const extra = extraPuzzles.get(level);
  if (!extra) return;

  if (level <= 4 && !isQuizSolved(level)) {
    setExtraFeedback(level, false, "Primero debes resolver el quiz de este mundo.");
    showToast("Resuelve primero el quiz", "error");
    return;
  }

  const isCorrect = extra.inputs.every((input) => normalizeAnswer(input.value) === input.dataset.answer);
  if (!isCorrect) {
    escapeState.attempts += 1;
    setExtraFeedback(level, false, "Pistas incorrectas o incompletas. Intenta nuevamente.");
    showToast("Puzzle no resuelto", "error");
    updateMissionAiStatus();
    return;
  }

  escapeState.extrasCompleted.add(level);
  setExtraEnabled(level, false);
  setExtraFeedback(level, true, "Puzzle resuelto correctamente.");

  if (level <= 4) {
    tryCompleteLevel(level);
    return;
  }

  setCodeEntryEnabled(true);
  showToast("Panel final desbloqueado", "success");
  if (codeInput) codeInput.focus();
  updateMissionAiStatus();
}

function validateCode() {
  if (!codeInput || codeInput.disabled) return;

  const value = normalizeAnswer(codeInput.value).slice(0, 6);
  codeInput.value = value;

  if (value !== FINAL_CODE) {
    escapeState.attempts += 1;
    setFeedback(5, false, "Codigo invalido. El teclado esta desordenado: revisa el orden exacto.");
    showToast("Codigo incorrecto", "error");
    updateMissionAiStatus();
    return;
  }

  escapeState.completed.add(5);
  updateFragmentsRack();
  setFeedback(5, true, "Codigo correcto. Nucleo central reactivado.");

  const seconds = Math.max(1, Math.floor((Date.now() - escapeState.startedAt) / 1000));
  if (finalLevels) finalLevels.textContent = `${escapeState.completed.size}/${TOTAL_LEVELS}`;
  if (finalAttempts) finalAttempts.textContent = String(escapeState.attempts);
  if (finalTime) finalTime.textContent = `${seconds}s`;

  showToast("NEXARA restaurado", "success");
  updateMissionAiStatus();
  setTimeout(() => showEscapeScreen("victory"), 900);
}

function resetEscapeRoom() {
  resetCoreFusionAnimation();
  setMissionAiPanelVisible(false);
  escapeState = {
    currentLevel: 0,
    attempts: 0,
    startedAt: 0,
    completed: new Set(),
    quizSolved: new Set(),
    extrasCompleted: new Set(),
  };

  document.querySelectorAll(".options-grid").forEach((group) => {
    lockOptions(group, false);
    resetOptionStyles(group);
  });

  for (let level = 1; level <= TOTAL_LEVELS; level += 1) {
    clearFeedback(level);
  }

  resetAllExtraPuzzles();
  setCodeEntryEnabled(false);
  updateFragmentsRack();
  updateEscapeDots(1);
  resetMissionAi();
  showEscapeScreen("mission");
  showToast("Mision reiniciada. Esperando tu comando.", "info");
}

function bindEvents() {
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      goToSection(link.dataset.section);
    });
  });

  document.querySelectorAll("[data-go]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      goToSection(trigger.dataset.go);
    });
  });

  document.querySelectorAll("[data-open-videos]").forEach((button) => {
    button.addEventListener("click", () => {
      openVideoModal(button.dataset.videoTopic || "intro");
    });
  });

  document.querySelectorAll("[data-close-videos]").forEach((button) => {
    button.addEventListener("click", closeVideoModal);
  });

  if (avatarVideoBtn) {
    avatarVideoBtn.addEventListener("click", () => {
      const activeId = getActiveSectionId();
      const topic = activeId === "herramientas" ? "tools" : activeId === "pantallazos" ? "tools" : "intro";
      openVideoModal(topic);
    });
  }

  if (avatarAiBtn) {
    avatarAiBtn.addEventListener("click", () => {
      if (!missionAiPanel) return;

      if (!missionAiPanel.hidden) {
        setMissionAiPanelVisible(false);
        showToast("AX-5 ocultado.", "info");
        return;
      }

      focusMissionAiPanel();
      showToast("AX-5 listo para responder tus dudas.", "info");
    });
  }

  if (siteAvatarHead) {
    const toggleAvatarSize = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setAvatarExpanded(!avatarExpanded);
    };

    siteAvatarHead.addEventListener("click", toggleAvatarSize);
    siteAvatarHead.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      toggleAvatarSize(event);
    });

    // Cierra el modo ampliado al tocar fuera del avatar.
    document.addEventListener("pointerdown", (event) => {
      if (!avatarExpanded || !siteAvatar) return;
      if (siteAvatar.contains(event.target)) return;
      setAvatarExpanded(false);
    });
  }

  if (missionAiAskBtn && missionAiInput) {
    missionAiAskBtn.addEventListener("click", () => {
      askMissionAi(missionAiInput.value);
      missionAiInput.value = "";
    });

    missionAiInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      askMissionAi(missionAiInput.value);
      missionAiInput.value = "";
    });
  }

  if (missionAiPanel) {
    // Si la IA aparece bloqueada por cache o estado viejo, cualquier click en el panel la reactiva.
    missionAiPanel.addEventListener("pointerdown", () => {
      if (missionAiEnabled) return;
      setMissionAiEnabled(true, { silent: true });
      setMissionAiMessage("AX-5 reactivado. Ya puedes preguntar por pistas y progreso.");
    });

    // Mantiene visible el panel mientras hay interaccion y reinicia el autocierre.
    missionAiPanel.addEventListener("pointerdown", () => {
      if (missionAiPanel.hidden) return;
      setMissionAiPanelVisible(true);
    });

    missionAiPanel.addEventListener("keydown", () => {
      if (missionAiPanel.hidden) return;
      setMissionAiPanelVisible(true);
    });
  }

  if (missionAiCloseBtn) {
    missionAiCloseBtn.addEventListener("click", () => {
      setMissionAiPanelVisible(false);
      showToast("AX-5 ocultado.", "info");
    });
  }

  if (missionAiHintBtn) {
    missionAiHintBtn.addEventListener("click", () => {
      const level = getActiveEscapeLevel();
      askMissionAi(`dame pista clave 1 mundo ${level}`);
    });
  }

  missionAiChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.dataset.aiPrompt || "Dame una pista";
      askMissionAi(prompt);
    });
  });

  menuToggle.addEventListener("click", () => {
    const willOpen = !menuToggle.classList.contains("active");
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  // Permite avanzar entre secciones con teclado sin usar el menu.
  document.addEventListener("keydown", (event) => {
    const targetTag = event.target?.tagName;
    const isTypingField = targetTag === "INPUT" || targetTag === "TEXTAREA";
    if (isTypingField) return;

    if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      goToRelativeSection(1);
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      goToRelativeSection(-1);
    }
  });

  // Solo cambia de seccion con rueda al llegar al borde (arriba/abajo),
  // para permitir leer contenido largo con scroll normal.
  window.addEventListener(
    "wheel",
    (event) => {
      if (wheelLock) return;
      const activeSection = getActiveSectionId();
      if (activeSection === "escape-room") return;
      if (Math.abs(event.deltaY) < 30) return;
      if (!canNavigateWithWheel(event.deltaY)) return;

      wheelLock = true;
      event.preventDefault();
      goToRelativeSection(event.deltaY > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLock = false;
      }, 550);
    },
    { passive: false }
  );

  document.getElementById("startMissionBtn").addEventListener("click", startMission);

  document.querySelectorAll(".options-grid .option-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const level = Number(button.closest(".options-grid")?.dataset.level);
      if (!level) return;
      handleOptionSelection(button, level);
    });
  });

  extraPuzzles.forEach((extra, level) => {
    extra.inputs.forEach((input) => {
      input.addEventListener("input", () => {
        input.value = normalizeAnswer(input.value).slice(0, input.maxLength || 10);
      });

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          validateExtraPuzzle(level);
        }
      });
    });

    if (extra.button) {
      extra.button.addEventListener("click", () => validateExtraPuzzle(level));
    }
  });

  if (codeInput) {
    codeInput.addEventListener("input", () => {
      codeInput.value = normalizeAnswer(codeInput.value).slice(0, 6);
    });

    codeInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        validateCode();
      }
    });
  }

  keypadButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!codeInput || codeInput.disabled) return;
      const key = button.dataset.key;
      const action = button.dataset.action;

      if (action === "clear") {
        codeInput.value = "";
        clearFeedback(5);
        return;
      }

      if (action === "submit") {
        validateCode();
        return;
      }

      if (!key || key === "-") return;
      if (codeInput.value.length < 6) {
        codeInput.value += key;
      }
    });
  });

  document.getElementById("restartEscape").addEventListener("click", resetEscapeRoom);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeVideoModal();
  });
}

function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  removeConceptVideoCTA();
  setupCustomCursor();
  buildObserver();
  setupAnimatedObjects();
  setupToolAccordions();
  bindEvents();
  openSection("inicio", false);
  updateSiteAvatar("inicio");
  setAvatarExpanded(false);
  updateFragmentsRack();
  updateEscapeDots(1);
  resetAllExtraPuzzles();
  setCodeEntryEnabled(false);
  resetMissionAi();
  setMissionAiPanelVisible(false);
  setMissionAiEnabled(true, { silent: true });
  showEscapeScreen("mission");
}

init();