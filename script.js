document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // CONFIGURAÇÃO DA PLAYLIST E HUMORES
  // =========================================
  const playlist = [
    {
      loadingText: "Escolhendo a primeira...",
      caption: "Ops... apertei no modo sofrência sem querer 😅",
      title: "Um Dia",
      artist: "Pablo",
      file: "music/Pablo - Um Dia - Pablo Oficial.mp3",
      emoji: "🍻",
      badge: "MODO SOFRÊNCIA",
      cardGradient: "linear-gradient(135deg, #1e3a8a 0%, #311042 100%)",
      orbs: ["rgba(59, 130, 246, 0.38)", "rgba(139, 92, 246, 0.32)", "rgba(30, 58, 138, 0.35)"],
      particleSpeed: 0.5,
      cover: "",
      isFinal: false
    },
    {
      loadingText: "Peraí, deixa eu trocar isso...",
      caption: "EITA, essa definitivamente não era pra estar aqui 🤘🤨",
      title: "Faint",
      artist: "Linkin Park",
      file: "music/Faint  - Linkin Park.mp3",
      emoji: "🎸",
      badge: "ERRO DE SISTEMA",
      cardGradient: "linear-gradient(135deg, #991b1b 0%, #18181b 100%)",
      orbs: ["rgba(239, 68, 68, 0.42)", "rgba(249, 115, 22, 0.32)", "rgba(153, 27, 27, 0.35)"],
      particleSpeed: 1.6,
      cover: "",
      isFinal: false
    },
    {
      loadingText: "Calma, tentando de novo...",
      caption: "Ok, a letra até faz sentido... mas o ritmo ainda não é esse 😂",
      title: "Meu Vício É Você",
      artist: "Zezo",
      file: "music/Zezo - Meu Vício É Você.mp3",
      emoji: "💃",
      badge: "BREGA RAIZ",
      cardGradient: "linear-gradient(135deg, #9d174d 0%, #4c0519 100%)",
      orbs: ["rgba(236, 72, 153, 0.4)", "rgba(192, 38, 211, 0.3)", "rgba(136, 19, 55, 0.35)"],
      particleSpeed: 0.85,
      cover: "",
      isFinal: false
    },
    {
      loadingText: "Buscando algo mais romântico...",
      caption: "Quase lá... tá ficando romântico demais, parece novela 🌹",
      title: "Back At One",
      artist: "Brian McKnight",
      file: "music/Brian McKnight - Back At One.mp3",
      emoji: "🌹",
      badge: "CLIMA DE NOVELA",
      cardGradient: "linear-gradient(135deg, #92400e 0%, #451a03 100%)",
      orbs: ["rgba(245, 158, 11, 0.35)", "rgba(217, 119, 6, 0.28)", "rgba(180, 83, 9, 0.3)"],
      particleSpeed: 0.45,
      cover: "",
      isFinal: false
    },
    {
      loadingText: "Ajustando a sintonia...",
      caption: "Bonita, vai... mas acho que falta algo mais a sua cara, pula aí pra próxima 👀",
      title: "Perfect",
      artist: "Ed Sheeran",
      file: "music/Ed Sheeran - Perfect - LatinHype.mp3",
      emoji: "✨",
      badge: "QUASE LÁ...",
      cardGradient: "linear-gradient(135deg, #831843 0%, #3b0764 100%)",
      orbs: ["rgba(244, 114, 182, 0.35)", "rgba(168, 85, 247, 0.3)", "rgba(236, 72, 153, 0.25)"],
      particleSpeed: 0.4,
      cover: "",
      isFinal: false
    },
    {
      loadingText: "Ok, agora sem erro... preparando a certa...",
      caption: "Agora sim. Essa me faz sentir algo bom enquanto penso em você🤍",
      title: "Fine Line",
      artist: "Harry Styles",
      file: "music/Harry Styles - Fine Line.mp3",
      emoji: "🤍",
      badge: "A ESCOLHIDA",
      cardGradient: "linear-gradient(135deg, #115e59 0%, #312e81 55%, #701a75 100%)",
      orbs: ["rgba(45, 212, 191, 0.32)", "rgba(168, 85, 247, 0.32)", "rgba(244, 114, 182, 0.28)"],
      particleSpeed: 0.3,
      cover: "",
      isFinal: true
    }
  ];

  // =========================================
  // CANVAS DE FUNDO & PARTÍCULAS INTERATIVAS
  // =========================================
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");

  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];
  let speedMultiplier = 0.45;
  let heartMorph = 0;
  let holdStartedAt = null;
  let heartTransitionComplete = false;
  let heartTransitionButton = null;
  const HEART_HOLD_DURATION = 1800;
  const pointer = { x: null, y: null, active: false };

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  class Particle {
    constructor(x, y, isBurst = false) {
      this.x = x ?? Math.random() * width;
      this.y = y ?? Math.random() * height;
      this.size = isBurst ? Math.random() * 3.2 + 1.5 : Math.random() * 2.2 + 0.9;
      this.baseAlpha = Math.random() * 0.55 + 0.28;
      this.alpha = this.baseAlpha;
      this.vx = isBurst ? (Math.random() - 0.5) * 3.8 : (Math.random() - 0.5) * 0.4;
      this.vy = isBurst ? (Math.random() - 0.5) * 3.8 : -Math.random() * 0.6 - 0.15;
      this.isBurst = isBurst;
      this.life = 1;
    }

    update() {
      const mult = this.isBurst ? 1 : speedMultiplier;
      this.x += this.vx * mult;
      this.y += this.vy * mult;

      if (pointer.active && pointer.x !== null) {
        const dx = pointer.x - this.x;
        const dy = pointer.y - this.y;
        const dist = Math.hypot(dx, dy);
        const maxDist = 140;

        if (dist > 0 && dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
          this.alpha = Math.min(1, this.baseAlpha + force * 0.65);
        } else {
          this.alpha += (this.baseAlpha - this.alpha) * 0.05;
        }
      } else {
        this.alpha += (this.baseAlpha - this.alpha) * 0.05;
      }

      if (this.isBurst) {
        this.life -= 0.016;
        this.vx *= 0.97;
        this.vy *= 0.97;
      } else {
        if (this.y < -10) this.y = height + 10;
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;
      }
    }

    draw() {
      const currentAlpha = this.isBurst ? Math.max(0, this.life) : this.alpha;
      const circleAlpha = currentAlpha * (1 - heartMorph);

      if (circleAlpha > 0.01) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${circleAlpha})`;
        ctx.fill();
      }

      if (heartMorph > 0.01) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.size * 0.34 * heartMorph, this.size * 0.34 * heartMorph);
        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.bezierCurveTo(-1, 1, -6, -2, -5, -6);
        ctx.bezierCurveTo(-4, -10, -1, -9, 0, -6);
        ctx.bezierCurveTo(1, -9, 4, -10, 5, -6);
        ctx.bezierCurveTo(6, -2, 1, 1, 0, 3);
        ctx.closePath();
        ctx.fillStyle = `rgba(244, 114, 182, ${currentAlpha * heartMorph})`;
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function initParticles() {
    const count = Math.max(40, Math.min(Math.floor((width * height) / 9000), 85));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function spawnBurst(x, y, amount = 5) {
    for (let i = 0; i < amount; i++) {
      particles.push(new Particle(x, y, true));
    }
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
    if (boardInitialized) resizeDrawingCanvas(true);
  });

  window.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    pointer.x = touch.clientX;
    pointer.y = touch.clientY;
    pointer.active = true;
    spawnBurst(pointer.x, pointer.y, 4);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    pointer.x = touch.clientX;
    pointer.y = touch.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener("touchend", () => {
    pointer.active = false;
  });

  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    if (holdStartedAt !== null) {
      heartMorph = Math.min((performance.now() - holdStartedAt) / HEART_HOLD_DURATION, 1);
      heartTransitionButton?.style.setProperty("--hold-progress", `${heartMorph * 100}%`);
      if (heartMorph >= 1) completeHeartTransition();
    } else if (!heartTransitionComplete) {
      heartMorph = Math.max(0, heartMorph - 0.04);
      heartTransitionButton?.style.setProperty("--hold-progress", `${heartMorph * 100}%`);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();

      if (p.isBurst && p.life <= 0) {
        particles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  resizeCanvas();
  initParticles();
  animate();

  // =========================================
  // ELEMENTOS DAS TELAS E PLAYER
  // =========================================
  const startScreen = document.getElementById("start-screen");
  const bridgeScreen = document.getElementById("bridge-screen");
  const playerScreen = document.getElementById("player-screen");
  const colorAskScreen = document.getElementById("color-ask-screen");
  const pencilPickScreen = document.getElementById("pencil-pick-screen");
  const canvasBoardScreen = document.getElementById("canvas-board-screen");
  const finalStageScreen = document.getElementById("final-stage-screen");
  const notificationScreen = document.getElementById("notification-screen");
  const letterScreen = document.getElementById("letter-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const gardenScreen = document.getElementById("garden-screen");

  const startBtn = document.getElementById("start-btn");
  const toPlayerBtn = document.getElementById("to-player-btn");
  const balloonTextEl = document.getElementById("balloon-text");
  heartTransitionButton = document.getElementById("heart-transition-btn");
  const openLetterBtn = document.getElementById("open-letter-btn");
  const letterEnvelope = document.getElementById("letter-envelope");
  const letterHint = document.getElementById("letter-hint");
  const letterPaper = document.getElementById("letter-paper");
  const letterTyped = document.getElementById("letter-typed");
  const letterCaret = document.getElementById("letter-caret");
  const letterSignature = document.getElementById("letter-signature");
  const letterContinueBtn = document.getElementById("letter-continue-btn");
  const notificationTime = document.getElementById("notification-time");
  const notificationDate = document.getElementById("notification-date");
  const quizProgress = document.querySelector(".quiz-progress");
  const quizProgressFill = document.getElementById("quiz-progress-fill");
  const quizCounter = document.getElementById("quiz-counter");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");
  const quizShell = document.querySelector(".quiz-shell");
  const compatibilityMeter = document.getElementById("compatibility-meter");
  const quizContinueBtn = document.getElementById("quiz-continue-btn");
  const garden = document.getElementById("garden");
  const gardenHint = document.getElementById("garden-hint");
  const gardenMessage = document.getElementById("garden-message");
  const plantFlowerBtn = document.getElementById("plant-flower-btn");
  const flowerCounter = document.getElementById("flower-counter");
  const gardenChoiceActions = document.getElementById("garden-choice-actions");
  const gardenContinueBtn = document.getElementById("garden-continue-btn");
  const plantMoreFlowersBtn = document.getElementById("plant-more-flowers-btn");
  const proposalScreen = document.getElementById("proposal-screen");
  const proposalTitle = document.getElementById("proposal-title");
  const proposalCopy = document.getElementById("proposal-copy");
  const proposalActions = document.getElementById("proposal-actions");
  const proposalYesBtn = document.getElementById("proposal-yes-btn");
  const proposalNoBtn = document.getElementById("proposal-no-btn");
  const proposalResponse = document.getElementById("proposal-response");
  const whatsappInvite = document.getElementById("whatsapp-invite");
  const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");

  const audioPlayer = document.getElementById("audio-player");
  const trackCounter = document.getElementById("track-counter");
  const moodCaption = document.getElementById("mood-caption");
  const artworkCard = document.getElementById("artwork-card");
  const artworkLoader = document.getElementById("artwork-loader");
  const loaderLabel = document.getElementById("loader-label");
  const artworkVisual = document.getElementById("artwork-visual");
  const artworkEmoji = document.getElementById("artwork-emoji");
  const artworkBadge = document.getElementById("artwork-badge");
  const artworkImg = document.getElementById("artwork-img");
  const trackTitles = document.getElementById("track-titles");
  const trackTitle = document.getElementById("track-title");
  const trackArtist = document.getElementById("track-artist");
  const likeBtn = document.getElementById("like-btn");
  const progressTrack = document.getElementById("progress-track");
  const progressFill = document.getElementById("progress-fill");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const prevBtn = document.getElementById("prev-btn");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const nextBtn = document.getElementById("next-btn");
  const nextPhaseBtn = document.getElementById("next-phase-btn");
  const swipeHint = document.getElementById("swipe-hint");

  let currentTrackIndex = 0;
  let isTransitioning = false;
  let experienceCompleted = false;

  // Função auxiliar para trocar telas com suavidade
  function switchScreen(fromEl, toEl, delay = 550) {
    fromEl.classList.remove("active");
    fromEl.classList.add("leaving");

    setTimeout(() => {
      fromEl.classList.add("hidden-screen");
      fromEl.classList.remove("leaving");
      fromEl.setAttribute("aria-hidden", "true");

      toEl.classList.remove("hidden-screen");
      toEl.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        toEl.classList.add("active");
      });
    }, delay);
  }

  function completeHeartTransition() {
    if (heartTransitionComplete) return;
    heartTransitionComplete = true;
    holdStartedAt = null;
    heartMorph = 1;
    heartTransitionButton.disabled = true;
    heartTransitionButton.setAttribute("aria-label", "Mágica concluída");
    heartTransitionButton.style.setProperty("--hold-progress", "100%");

    const rect = heartTransitionButton.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
    setTimeout(() => switchScreen(finalStageScreen, notificationScreen, 550), 450);
  }

  function startHeartHold(event) {
    if (heartTransitionComplete || holdStartedAt !== null) return;
    if (event.type === "pointerdown" && event.button !== 0) return;
    event.preventDefault();
    holdStartedAt = performance.now();
  }

  function finishHeartHold() {
    if (holdStartedAt !== null && performance.now() - holdStartedAt >= HEART_HOLD_DURATION) {
      completeHeartTransition();
      return;
    }
    cancelHeartHold();
  }

  function cancelHeartHold() {
    if (heartTransitionComplete) return;
    holdStartedAt = null;
  }

  heartTransitionButton.addEventListener("pointerdown", startHeartHold);
  heartTransitionButton.addEventListener("pointerup", finishHeartHold);
  heartTransitionButton.addEventListener("pointercancel", cancelHeartHold);
  window.addEventListener("pointerup", finishHeartHold);
  heartTransitionButton.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") startHeartHold(event);
  });
  heartTransitionButton.addEventListener("keyup", (event) => {
    if (event.key === " " || event.key === "Enter") finishHeartHold();
  });
  window.addEventListener("blur", cancelHeartHold);

  const now = new Date();
  notificationTime.textContent = now.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  notificationDate.textContent = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  openLetterBtn.addEventListener("click", () => {
    const rect = openLetterBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    switchScreen(notificationScreen, letterScreen, 550);
    setTimeout(() => letterEnvelope.focus(), 600);
  });

  const letterText = `Mariana,

Não sei bem como começar isso, então vou direto: você chamou a minha atenção. Parece brincadeira, e é até um pouco engraçado te contar como isso aconteceu kkk. Mas estou disposto a te mostrar como esse interesse surgiu, porque, sinceramente, foi meio do nada. Não teve planejamento, aviso prévio ou qualquer explicação científica. Simplesmente aconteceu. Acho que foi meu próprio Big Bang kkk.
Em vez de ensaiar a frase certa por semanas, resolvi construir este cantinho para te dizer isso.

Continua comigo? Ainda tem algumas surpresas.`;
  let letterOpening = false;
  let letterTypingInterval = null;

  function finishLetterTyping() {
    if (letterTypingInterval !== null) {
      clearInterval(letterTypingInterval);
      letterTypingInterval = null;
    }
    letterTyped.textContent = letterText;
    letterCaret.classList.add("hidden");
    letterSignature.classList.remove("hidden");
    letterPaper.setAttribute("aria-live", "polite");
    letterContinueBtn.classList.remove("hidden");
  }

  letterEnvelope.addEventListener("click", () => {
    if (letterOpening) return;
    letterOpening = true;
    letterEnvelope.classList.add("open");
    letterEnvelope.disabled = true;
    letterHint.textContent = "Uma mensagem escrita especialmente para você...";

    const rect = letterEnvelope.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);

    setTimeout(() => {
      letterEnvelope.classList.add("hidden");
      letterPaper.classList.add("show");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishLetterTyping();
        return;
      }

      let characterIndex = 0;
      letterTypingInterval = window.setInterval(() => {
        characterIndex += 1;
        letterTyped.textContent = letterText.slice(0, characterIndex);
        if (characterIndex >= letterText.length) finishLetterTyping();
      }, 32);
    }, 1000);
  });

  const quizQuestions = [
    {
      prompt: "Café ou chocolate quente?",
      options: ["Café, sempre", "Chocolate quente", "Depende da companhia"],
      reactions: ["Anotado. Já sei onde te levar.", "Ótima escolha, sério.", "Resposta perfeita."]
    },
    {
      prompt: "Programa ideal de sábado?",
      options: ["Cinema", "Praia ou um passeio", "Comer algo gostoso", "Tudo isso, sem pressa"],
      reactions: ["Eu levo a pipoca.", "Eu levo o protetor.", "Eu conheço um lugar.", "Concordamos de novo."]
    },
    {
      prompt: "Qual a chance de você estar sorrindo agora?",
      options: ["Pequena", "Grande", "Já estou sorrindo"],
      reactions: ["Vou me esforçar mais.", "Missão quase cumprida.", "Então valeu a pena."]
    },
    {
      prompt: "Se alguém te chamasse para um café, você…",
      options: ["Aceitaria", "Pensaria (e aceitaria)", "Diria que demorou"],
      reactions: ["Bom saber.", "Gosto de quem pensa.", "Justo, eu demorei."]
    },
    {
      prompt: "Mariana combina mais com…",
      options: ["Pôr do sol", "Música boa", "Risada alta", "Todas as anteriores"],
      reactions: ["Faz sentido.", "Faz sentido.", "Faz muito sentido.", "Resposta certa."]
    }
  ];
  let quizIndex = 0;
  let quizLocked = false;
  let compatibilityInterval = null;
  const quizAnswers = [];

  function renderQuizQuestion() {
    const question = quizQuestions[quizIndex];
    quizLocked = false;
    quizShell.classList.remove("is-result");
    quizCounter.textContent = `TESTE DE COMPATIBILIDADE · ${quizIndex + 1} DE ${quizQuestions.length}`;
    quizQuestion.textContent = question.prompt;
    quizFeedback.textContent = "";
    quizProgress.setAttribute("aria-valuenow", String(quizIndex));
    quizProgressFill.style.width = `${(quizIndex / quizQuestions.length) * 100}%`;
    quizOptions.replaceChildren();

    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (quizLocked) return;
        quizLocked = true;
        button.classList.add("selected");
        quizAnswers[quizIndex] = {
          prompt: question.prompt,
          response: option
        };
        quizOptions.querySelectorAll("button").forEach((choice) => {
          choice.disabled = true;
        });
        quizFeedback.textContent = question.reactions[optionIndex];

        setTimeout(() => {
          quizIndex += 1;
          if (quizIndex < quizQuestions.length) {
            renderQuizQuestion();
            quizOptions.querySelector("button")?.focus();
          } else {
            showQuizResult();
          }
        }, 900);
      });
      quizOptions.appendChild(button);
    });
  }

  function showQuizResult() {
    if (compatibilityInterval !== null) clearInterval(compatibilityInterval);
    quizShell.classList.add("is-result");
    quizCounter.textContent = "CALCULANDO COMPATIBILIDADE...";
    quizQuestion.textContent = "Só um instante...";
    quizProgress.setAttribute("aria-valuenow", String(quizQuestions.length));
    quizProgressFill.style.width = "100%";
    compatibilityMeter.classList.remove("hidden");
    compatibilityMeter.setAttribute("aria-live", "off");
    compatibilityMeter.textContent = "0%";
    quizOptions.replaceChildren();
    quizFeedback.textContent = "";
    quizContinueBtn.classList.add("hidden");

    let percentage = 0;
    compatibilityInterval = window.setInterval(() => {
      percentage = Math.min(100, percentage + Math.max(1, Math.ceil((100 - percentage) / 14)));
      compatibilityMeter.textContent = `${percentage}%`;

      if (percentage === 100) {
        clearInterval(compatibilityInterval);
        compatibilityInterval = null;
        quizCounter.textContent = "RESULTADO DO QUIZ";
        quizQuestion.textContent = "Acho que a gente combina muito bem. ❤️";
        quizFeedback.textContent = "E ainda tem mais uma surpresa esperando por você...";
        compatibilityMeter.setAttribute("aria-live", "polite");
        quizContinueBtn.classList.remove("hidden");
      }
    }, 70);
  }

  letterContinueBtn.addEventListener("click", () => {
    const rect = letterContinueBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    quizIndex = 0;
    quizAnswers.length = 0;
    renderQuizQuestion();
    switchScreen(letterScreen, quizScreen, 550);
    setTimeout(() => quizOptions.querySelector("button")?.focus(), 600);
  });

  quizContinueBtn.addEventListener("click", () => {
    const rect = quizContinueBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    switchScreen(quizScreen, gardenScreen, 550);
    setTimeout(() => plantFlowerBtn.focus(), 600);
  });

  const flowerColors = ["#f472b6", "#c084fc", "#60a5fa", "#f9a8d4", "#a78bfa"];
  const svgNamespace = "http://www.w3.org/2000/svg";
  let plantedFlowers = 0;

  function createFlowerElement(name, attributes) {
    const element = document.createElementNS(svgNamespace, name);
    Object.entries(attributes).forEach(([attribute, value]) => {
      element.setAttribute(attribute, value);
    });
    return element;
  }

  function plantFlower(x, y) {
    const bounds = garden.getBoundingClientRect();
    const groundY = Math.max(bounds.height * 0.58, Math.min(y, bounds.height - 4));
    const isSunflower = (plantedFlowers + 1) % 4 === 0;
    const flower = createFlowerElement("svg", {
      class: `garden-flower${isSunflower ? " sunflower" : ""}`,
      width: "90",
      height: "130",
      viewBox: "-55 -130 110 140",
      "aria-hidden": "true"
    });
    flower.style.left = `${Math.max(0, Math.min(x - 45, bounds.width - 90))}px`;
    flower.style.top = `${groundY - 130}px`;
    flower.style.zIndex = String(Math.round(groundY));

    const stemCurve = (Math.random() - 0.5) * 28;
    flower.appendChild(createFlowerElement("path", {
      class: "garden-stem",
      d: `M0 0 Q ${stemCurve} -48 0 -95`
    }));
    flower.appendChild(createFlowerElement("ellipse", {
      class: "garden-leaf",
      cx: "-9",
      cy: "-48",
      rx: "13",
      ry: "5",
      transform: "rotate(-25 -9 -48)"
    }));

    const bloomPosition = createFlowerElement("g", {
      transform: "translate(0 -105)"
    });
    const bloom = createFlowerElement("g", { class: "garden-bloom" });
    const petalColor = isSunflower ? "#facc15" : flowerColors[plantedFlowers % flowerColors.length];
    const petalCount = isSunflower ? 10 : 5;
    for (let petalIndex = 0; petalIndex < petalCount; petalIndex++) {
      bloom.appendChild(createFlowerElement("ellipse", {
        cx: "0",
        cy: "-7",
        rx: isSunflower ? "4.5" : "6",
        ry: isSunflower ? "11" : "10",
        fill: petalColor,
        transform: `rotate(${petalIndex * (360 / petalCount)})`
      }));
    }
    bloom.appendChild(createFlowerElement("circle", {
      cx: "0",
      cy: "0",
      r: isSunflower ? "7" : "5",
      fill: isSunflower ? "#78350f" : "#ffe08a"
    }));
    if (isSunflower) {
      [[-3, -2], [0, -4], [3, -2], [-2, 2], [2, 2], [0, 1]].forEach(([seedX, seedY]) => {
        bloom.appendChild(createFlowerElement("circle", {
          cx: String(seedX),
          cy: String(seedY),
          r: "1",
          fill: "#facc15"
        }));
      });
    }
    bloomPosition.appendChild(bloom);
    flower.appendChild(bloomPosition);
    garden.appendChild(flower);

    plantedFlowers += 1;
    flowerCounter.textContent = plantedFlowers < 12
      ? `${plantedFlowers} / 12 flores`
      : `${plantedFlowers} flores plantadas ✨`;
    gardenHint.classList.add("hidden-hint");

    if (plantedFlowers === 12) {
      plantFlowerBtn.classList.add("hidden");
      gardenChoiceActions.classList.remove("hidden");
      gardenMessage.textContent = "Não sabia como entregar flores, então programei algumas.";
      gardenMessage.classList.add("show");
    }
  }

  function plantFlowerInNextSpot() {
    const bounds = garden.getBoundingClientRect();
    const column = plantedFlowers % 6;
    const row = Math.floor(plantedFlowers / 6);
    const x = bounds.width * ((column + 0.5) / 6);
    const y = bounds.height * (0.63 + (row % 3) * 0.07 + (column % 2) * 0.06);
    plantFlower(x, y);
  }

  garden.addEventListener("click", (event) => {
    const bounds = garden.getBoundingClientRect();
    plantFlower(event.clientX - bounds.left, event.clientY - bounds.top);
  });

  plantFlowerBtn.addEventListener("click", plantFlowerInNextSpot);
  plantMoreFlowersBtn.addEventListener("click", plantFlowerInNextSpot);

  gardenContinueBtn.addEventListener("click", () => {
    const rect = gardenContinueBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
    switchScreen(gardenScreen, proposalScreen, 550);
    setTimeout(() => proposalYesBtn.focus(), 600);
  });

  function respondToProposal(accepted) {
    proposalTitle.textContent = accepted ? "Então está combinado! 💜" : "Tudo bem 💛";
    proposalCopy.textContent = accepted
      ? "Me responde com o dia. Eu cuido do lugar e do resto."
      : "Obrigado por responder com sinceridade. O convite fica aqui, sem pressão.";
    proposalActions.classList.add("hidden");
    proposalResponse.textContent = accepted ? "✨💜✨" : "Tudo bem, de verdade.";

    const quizSummary = quizAnswers
      .map(({ prompt, response }, index) => `${index + 1}. ${prompt}\nResposta: ${response}`)
      .join("\n\n");
    const invitationResponse = accepted ? "Sim, topo sair com você!" : "Não desta vez.";
    const message = [
      "Oi! Acabei de ver a surpresa que você preparou pra mim 😊",
      "Minhas respostas do quiz:",
      quizSummary,
      `Sobre o convite “Mariana, topa sair comigo? Um café, um passeio, o que você preferir.” Minha resposta: ${invitationResponse}`
    ].join("\n\n");

    sendWhatsappBtn.href = `https://wa.me/5582993458591?text=${encodeURIComponent(message)}`;
    whatsappInvite.classList.remove("hidden");
    sendWhatsappBtn.classList.remove("hidden");

    if (accepted) {
      for (let burstIndex = 0; burstIndex < 5; burstIndex++) {
        setTimeout(() => {
          spawnBurst(Math.random() * width, Math.random() * height * 0.8, 18);
        }, burstIndex * 220);
      }
    }
  }

  proposalYesBtn.addEventListener("click", () => respondToProposal(true));
  proposalNoBtn.addEventListener("click", () => respondToProposal(false));
  sendWhatsappBtn.addEventListener("click", () => {
    experienceCompleted = true;
  });

  // Prepara letras como balões na Tela 2
  if (balloonTextEl) {
    const rawText = balloonTextEl.dataset.text || balloonTextEl.textContent.trim();
    balloonTextEl.innerHTML = "";

    const segmenter = typeof Intl !== "undefined" && Intl.Segmenter
      ? new Intl.Segmenter("pt-BR", { granularity: "grapheme" })
      : null;

    rawText.split(" ").forEach((word, wordIdx, arr) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "balloon-word";

      const chars = segmenter
        ? Array.from(segmenter.segment(word), s => s.segment)
        : Array.from(word);

      chars.forEach((char) => {
        const charSpan = document.createElement("span");
        charSpan.className = "balloon-char";
        charSpan.textContent = char;

        charSpan.style.setProperty("--sway-1", `${((Math.random() - 0.5) * 36).toFixed(1)}px`);
        charSpan.style.setProperty("--sway-2", `${((Math.random() - 0.5) * 55).toFixed(1)}px`);
        charSpan.style.setProperty("--sway-3", `${((Math.random() - 0.5) * 70).toFixed(1)}px`);
        charSpan.style.setProperty("--rot-1", `${((Math.random() - 0.5) * 28).toFixed(1)}deg`);
        charSpan.style.setProperty("--rot-2", `${((Math.random() - 0.5) * 40).toFixed(1)}deg`);
        charSpan.style.setProperty("--rot-3", `${((Math.random() - 0.5) * 50).toFixed(1)}deg`);
        charSpan.style.setProperty("--delay", `${(Math.random() * 0.35).toFixed(2)}s`);
        charSpan.style.setProperty("--dur", `${(1.3 + Math.random() * 0.55).toFixed(2)}s`);

        wordSpan.appendChild(charSpan);
      });

      balloonTextEl.appendChild(wordSpan);
      if (wordIdx < arr.length - 1) {
        balloonTextEl.appendChild(document.createTextNode(" "));
      }
    });
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function updatePlayIcons(isPlaying) {
    if (isPlaying) {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
    } else {
      pauseIcon.classList.add("hidden");
      playIcon.classList.remove("hidden");
    }
  }

  function revealAndPlayTrack(index, autoPlay = true) {
    const track = playlist[index];
    if (!track) return;

    trackCounter.textContent = `FAIXA ${index + 1} DE ${playlist.length}`;
    moodCaption.classList.remove("suspense");
    moodCaption.textContent = track.caption;

    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    trackTitles.classList.remove("dimmed");

    if (track.cover) {
      artworkImg.src = track.cover;
      artworkImg.classList.remove("hidden");
      artworkVisual.classList.add("hidden");
    } else {
      artworkImg.classList.add("hidden");
      artworkVisual.classList.remove("hidden");
      artworkVisual.style.background = track.cardGradient;
      artworkEmoji.textContent = track.emoji;
      artworkBadge.textContent = track.badge;
    }

    artworkLoader.classList.add("hidden");
    artworkCard.classList.remove("loading-state");

    document.documentElement.style.setProperty("--orb-primary", track.orbs[0]);
    document.documentElement.style.setProperty("--orb-secondary", track.orbs[1]);
    document.documentElement.style.setProperty("--orb-tertiary", track.orbs[2]);
    speedMultiplier = track.particleSpeed;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === playlist.length - 1;

    audioPlayer.loop = false;
    if (track.isFinal) {
      likeBtn.classList.add("liked");
      nextPhaseBtn.classList.remove("hidden");
      swipeHint.classList.add("hidden");
      spawnBurst(width / 2, height * 0.42, 30);
    } else {
      likeBtn.classList.remove("liked");
      nextPhaseBtn.classList.add("hidden");
      swipeHint.classList.remove("hidden");
    }

    isTransitioning = false;

    if (autoPlay) {
      audioPlayer.play()
        .then(() => updatePlayIcons(true))
        .catch(() => updatePlayIcons(false));
    } else {
      updatePlayIcons(false);
    }
  }

  function loadTrack(index, useSuspense = true, autoPlay = true) {
    const track = playlist[index];
    if (!track || isTransitioning) return;

    audioPlayer.pause();
    updatePlayIcons(false);
    progressFill.style.width = "0%";
    currentTimeEl.textContent = "0:00";
    totalTimeEl.textContent = "0:00";

    audioPlayer.src = encodeURI(track.file);
    audioPlayer.load();

    if (!useSuspense) {
      revealAndPlayTrack(index, autoPlay);
      return;
    }

    isTransitioning = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;

    loaderLabel.textContent = track.loadingText || "Carregando próxima...";
    artworkLoader.classList.remove("hidden");
    artworkCard.classList.add("loading-state");

    moodCaption.textContent = "•••";
    moodCaption.classList.add("suspense");

    trackTitle.textContent = "Carregando...";
    trackArtist.textContent = "Aguarde";
    trackTitles.classList.add("dimmed");
    nextPhaseBtn.classList.add("hidden");

    const suspenseDuration = track.isFinal ? 3400 : 1900;

    setTimeout(() => {
      revealAndPlayTrack(index, autoPlay);
    }, suspenseDuration);
  }

  audioPlayer.addEventListener("loadedmetadata", () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
  });

  audioPlayer.addEventListener("timeupdate", () => {
    if (!audioPlayer.duration || isTransitioning) return;
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressFill.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  });

  audioPlayer.addEventListener("ended", () => {
    if (!playlist[currentTrackIndex].isFinal && currentTrackIndex < playlist.length - 1) {
      currentTrackIndex++;
      loadTrack(currentTrackIndex, true, true);
      return;
    }

    updatePlayIcons(false);
    if (playlist[currentTrackIndex].isFinal && !experienceCompleted) {
      window.location.reload();
    }
  });

  progressTrack.addEventListener("click", (e) => {
    if (!audioPlayer.duration || isTransitioning) return;
    const rect = progressTrack.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioPlayer.currentTime = clickRatio * audioPlayer.duration;
  });

  playPauseBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    if (audioPlayer.paused) {
      audioPlayer.play().then(() => updatePlayIcons(true)).catch(() => {});
    } else {
      audioPlayer.pause();
      updatePlayIcons(false);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    if (currentTrackIndex < playlist.length - 1) {
      currentTrackIndex++;
      loadTrack(currentTrackIndex, true, true);
    }
  });

  prevBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    if (currentTrackIndex > 0) {
      currentTrackIndex--;
      loadTrack(currentTrackIndex, true, true);
    }
  });

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
    const rect = likeBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
  });

  let touchStartX = 0;
  artworkCard.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  artworkCard.addEventListener("touchend", (e) => {
    if (isTransitioning) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartX;

    if (Math.abs(diffX) > 45) {
      if (diffX < 0 && currentTrackIndex < playlist.length - 1) {
        currentTrackIndex++;
        loadTrack(currentTrackIndex, true, true);
      } else if (diffX > 0 && currentTrackIndex > 0) {
        currentTrackIndex--;
        loadTrack(currentTrackIndex, true, true);
      }
    }
  }, { passive: true });

  // =========================================
  // FLUXO: TELA 1 -> TELA 2 -> PLAYER -> PERGUNTA
  // =========================================
  startBtn.addEventListener("click", () => {
    const rect = startBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    switchScreen(startScreen, bridgeScreen, 550);
  });

  toPlayerBtn.addEventListener("click", () => {
    const rect = toPlayerBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);

    toPlayerBtn.classList.add("fade-button");
    const chars = balloonTextEl.querySelectorAll(".balloon-char");
    chars.forEach((char) => char.classList.add("float-up"));

    loadTrack(0, false, true);

    setTimeout(() => {
      switchScreen(bridgeScreen, playerScreen, 250);
    }, 1250);
  });

  // Sai do Player para a Pergunta ("Você gosta de colorir?") com Fine Line tocando
  nextPhaseBtn.addEventListener("click", () => {
    const rect = nextPhaseBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
    switchScreen(playerScreen, colorAskScreen, 550);
  });

  // =========================================
  // TELA 4 -> TELA 5 (ESCOLHA DO LÁPIS)
  // =========================================
  const choiceBtns = document.querySelectorAll(".choice-btn");
  const pencilEyebrow = document.getElementById("pencil-eyebrow");
  const pencilHint = document.getElementById("pencil-hint");

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.dataset.answer;
      const rect = btn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);

      if (answer === "maybe") {
        pencilEyebrow.textContent = "ENTÃO DEIXA EU TE CONVENCER";
        pencilHint.textContent = "Escolhe o lápis certo que você vai mudar de ideia na hora 👀";
      } else {
        pencilEyebrow.textContent = "SABIA!";
        pencilHint.textContent = "Um deles foi feito especialmente pensando nas suas cores...";
      }

      switchScreen(colorAskScreen, pencilPickScreen, 500);
    });
  });

  // Interação com os 3 lápis
  const boringPencils = document.querySelectorAll(".boring-pencil");
  const specialPencilBtn = document.getElementById("special-pencil-btn");

  boringPencils.forEach((pencil) => {
    pencil.addEventListener("click", () => {
      pencil.classList.remove("shake");
      void pencil.offsetWidth; // reinicia animação
      pencil.classList.add("shake");

      pencilHint.textContent = "Esse aí tá muito sem graça pra você... pega o que tá brilhando! ✨";
    });
  });

  specialPencilBtn.addEventListener("click", () => {
    const rect = specialPencilBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);

    switchScreen(pencilPickScreen, canvasBoardScreen, 550);
    setTimeout(() => {
      initDrawingBoard();
    }, 600);
  });

  // =========================================
  // TELA 6: QUADRO BRANCO COM LÁPIS ESPECIAL
  // (Roxo, Preto, Azul + Cauda Arco-Íris)
  // =========================================
  const paperWrapper = document.getElementById("paper-wrapper");
  const drawCanvas = document.getElementById("drawing-canvas");
  const drawCtx = drawCanvas.getContext("2d");
  const strokeCanvas = document.getElementById("stroke-canvas");
  const strokeCtx = strokeCanvas.getContext("2d");
  const paperPlaceholder = document.getElementById("paper-placeholder");
  const clearBoardBtn = document.getElementById("clear-board-btn");
  const inkMeterFill = document.getElementById("ink-meter-fill");
  const drawMoreHint = document.getElementById("draw-more-hint");
  const finishArtBtn = document.getElementById("finish-art-btn");

  let boardInitialized = false;
  let isDrawing = false;
  let heartAnimating = false;
  let lastPoint = null;
  let currentStrokePoints = [];
  let strokeStep = 0;
  let totalDistanceDrawn = 0;
  let artUnlocked = false;
  const REQUIRED_DISTANCE = 20000; // Quantidade de rabisco necessária para liberar o botão

  // Paleta principal (Roxo, Preto, Azul) + cores extras na cauda arco-íris
  const favoriteCoreColors = [
    "#7e22ce", // Roxo intenso
    "#1d4ed8", // Azul royal vibrante
    "#111827", // Preto profundo
    "#9333ea", // Roxo vivo
    "#2563eb", // Azul elétrico
    "#09090b"  // Preto puro
  ];

  const rainbowTailColors = [
    "#c084fc", // Lilás luminoso
    "#38bdf8", // Azul céu / ciano
    "#f472b6", // Rosa vibrante
    "#34d399", // Verde água suave
    "#fbbf24", // Dourado quente
    "#818cf8"  // Índigo
  ];

  function resizeDrawingCanvas(preserve = false) {
    const rect = paperWrapper.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    let tempCanvas = null;
    if (preserve && drawCanvas.width > 0 && drawCanvas.height > 0) {
      tempCanvas = document.createElement("canvas");
      tempCanvas.width = drawCanvas.width;
      tempCanvas.height = drawCanvas.height;
      tempCanvas.getContext("2d").drawImage(drawCanvas, 0, 0);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    drawCanvas.width = rect.width * dpr;
    drawCanvas.height = rect.height * dpr;
    strokeCanvas.width = drawCanvas.width;
    strokeCanvas.height = drawCanvas.height;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    strokeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    strokeCtx.lineCap = "round";
    strokeCtx.lineJoin = "round";

    if (tempCanvas) {
      drawCtx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
    }
  }

  function initDrawingBoard() {
    resizeDrawingCanvas(false);
    boardInitialized = true;
  }

  function getBoardCoords(e) {
    const rect = drawCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function isHeartShape(points) {
    if (points.length < 14) return false;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let pathLength = 0;
    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      minX = Math.min(minX, point.x);
      maxX = Math.max(maxX, point.x);
      minY = Math.min(minY, point.y);
      maxY = Math.max(maxY, point.y);
      if (i > 0) {
        pathLength += Math.hypot(point.x - points[i - 1].x, point.y - points[i - 1].y);
      }
    }

    const shapeWidth = maxX - minX;
    const shapeHeight = maxY - minY;
    const diagonal = Math.hypot(shapeWidth, shapeHeight);
    if (shapeWidth < 32 || shapeHeight < 32 || diagonal === 0) return false;

    const aspectRatio = shapeWidth / shapeHeight;
    if (aspectRatio < 0.55 || aspectRatio > 1.65) return false;

    const firstPoint = points[0];
    const lastPoint = points[points.length - 1];
    if (Math.hypot(lastPoint.x - firstPoint.x, lastPoint.y - firstPoint.y) > diagonal * 0.38) {
      return false;
    }

    if (pathLength < diagonal * 2.1) return false;

    const leftLobe = points
      .filter((point) => point.x <= minX + shapeWidth * 0.38)
      .reduce((top, point) => Math.min(top, point.y), Infinity);
    const rightLobe = points
      .filter((point) => point.x >= minX + shapeWidth * 0.62)
      .reduce((top, point) => Math.min(top, point.y), Infinity);
    const centerNotch = points
      .filter((point) =>
        point.x >= minX + shapeWidth * 0.38 &&
        point.x <= minX + shapeWidth * 0.62 &&
        point.y <= minY + shapeHeight * 0.55
      )
      .reduce((bottom, point) => Math.max(bottom, point.y), -Infinity);

    if (!Number.isFinite(leftLobe) || !Number.isFinite(rightLobe) || !Number.isFinite(centerNotch)) {
      return false;
    }

    const averageLobeHeight = (leftLobe + rightLobe) / 2;
    const notchDepth = centerNotch - averageLobeHeight;
    return notchDepth >= shapeHeight * 0.04 && notchDepth <= shapeHeight * 0.48;
  }

  function clearCurrentStroke() {
    strokeCtx.clearRect(0, 0, paperWrapper.clientWidth, paperWrapper.clientHeight);
  }

  function commitCurrentStroke() {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.drawImage(strokeCanvas, 0, 0);
    drawCtx.restore();
    clearCurrentStroke();
  }

  function startStroke(e) {
    if (heartAnimating) return;
    e.preventDefault();
    isDrawing = true;
    lastPoint = getBoardCoords(e);
    currentStrokePoints = [lastPoint];
    clearCurrentStroke();
    paperPlaceholder.classList.add("hidden-hint");
  }

  function moveStroke(e) {
    if (!isDrawing || !lastPoint) return;
    e.preventDefault();

    const currentPoint = getBoardCoords(e);
    const dx = currentPoint.x - lastPoint.x;
    const dy = currentPoint.y - lastPoint.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 1) return;

    currentStrokePoints.push(currentPoint);
    strokeStep += 0.14;
    totalDistanceDrawn += dist;

    // 1. Cauda arco-íris externa (aura colorida e brilhante atrás do traço principal)
    const tailIndex = Math.floor(strokeStep * 1.4) % rainbowTailColors.length;
    const tailColor = rainbowTailColors[tailIndex];
    const offsetAngle = strokeStep * 0.9;
    const tailOffsetX = Math.cos(offsetAngle) * 4.5;
    const tailOffsetY = Math.sin(offsetAngle) * 4.5;

    strokeCtx.save();
    strokeCtx.beginPath();
    strokeCtx.moveTo(lastPoint.x + tailOffsetX, lastPoint.y + tailOffsetY);
    strokeCtx.lineTo(currentPoint.x + tailOffsetX, currentPoint.y + tailOffsetY);
    strokeCtx.strokeStyle = tailColor;
    strokeCtx.globalAlpha = 0.55;
    strokeCtx.lineWidth = 11;
    strokeCtx.shadowColor = tailColor;
    strokeCtx.shadowBlur = 10;
    strokeCtx.stroke();
    strokeCtx.restore();

    // 2. Traço principal com as cores favoritas dela (Roxo, Preto e Azul)
    const coreIndex = Math.floor(strokeStep * 0.65) % favoriteCoreColors.length;
    const coreColor = favoriteCoreColors[coreIndex];

    strokeCtx.save();
    strokeCtx.beginPath();
    strokeCtx.moveTo(lastPoint.x, lastPoint.y);
    strokeCtx.lineTo(currentPoint.x, currentPoint.y);
    strokeCtx.strokeStyle = coreColor;
    strokeCtx.globalAlpha = 0.96;
    strokeCtx.lineWidth = 5;
    strokeCtx.stroke();
    strokeCtx.restore();

    // 3. Pontinhos brilhantes ocasionais na cauda
    if (Math.random() < 0.35) {
      strokeCtx.save();
      strokeCtx.beginPath();
      const sparkX = currentPoint.x + (Math.random() - 0.5) * 16;
      const sparkY = currentPoint.y + (Math.random() - 0.5) * 16;
      strokeCtx.arc(sparkX, sparkY, Math.random() * 2 + 0.8, 0, Math.PI * 2);
      strokeCtx.fillStyle = tailColor;
      strokeCtx.globalAlpha = 0.75;
      strokeCtx.fill();
      strokeCtx.restore();
    }

    lastPoint = currentPoint;

    // Atualiza barra de progresso do rabisco
    const progressPct = Math.min(100, (totalDistanceDrawn / REQUIRED_DISTANCE) * 100);
    inkMeterFill.style.width = `${progressPct}%`;

    // Libera o botão de avançar quando ela riscar bastante
    if (!artUnlocked && totalDistanceDrawn >= REQUIRED_DISTANCE) {
      artUnlocked = true;
      drawMoreHint.classList.add("hidden");
      finishArtBtn.classList.remove("hidden");
      spawnBurst(width / 2, height - 60, 26);
    }
  }

  function endStroke() {
    if (!isDrawing) return;
    isDrawing = false;
    lastPoint = null;

    if (isHeartShape(currentStrokePoints)) {
      heartAnimating = true;
      strokeCanvas.classList.add("heart-float");
      const rect = drawCanvas.getBoundingClientRect();
      const heartCenter = currentStrokePoints.reduce(
        (center, point) => ({
          x: center.x + point.x / currentStrokePoints.length,
          y: center.y + point.y / currentStrokePoints.length
        }),
        { x: 0, y: 0 }
      );
      spawnBurst(rect.left + heartCenter.x, rect.top + heartCenter.y, 14);
    } else {
      commitCurrentStroke();
    }

    currentStrokePoints = [];
  }

  strokeCanvas.addEventListener("animationend", (e) => {
    if (e.animationName !== "heartBalloonFloat") return;
    strokeCanvas.classList.remove("heart-float");
    clearCurrentStroke();
    heartAnimating = false;
  });

  drawCanvas.addEventListener("mousedown", startStroke);
  drawCanvas.addEventListener("mousemove", moveStroke);
  window.addEventListener("mouseup", endStroke);

  drawCanvas.addEventListener("touchstart", startStroke, { passive: false });
  drawCanvas.addEventListener("touchmove", moveStroke, { passive: false });
  window.addEventListener("touchend", endStroke);

  // Botão Limpar (permite desenhar de novo sem avançar)
  clearBoardBtn.addEventListener("click", () => {
    const rect = drawCanvas.getBoundingClientRect();
    drawCtx.clearRect(0, 0, rect.width, rect.height);
    strokeCanvas.classList.remove("heart-float");
    clearCurrentStroke();
    heartAnimating = false;
    paperPlaceholder.classList.remove("hidden-hint");
  });

  // Botão Final do Quadro -> Próxima Fase
  finishArtBtn.addEventListener("click", () => {
    const rect = finishArtBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
    switchScreen(canvasBoardScreen, finalStageScreen, 550);
  });
});