// QUESTIONS DATABASE
const questions = [
  {
    questionTemplate: "A luz da injeção eletrônica acende no painel do carro. Qual a atitude imediata de {nameTwo}?",
    options: [
      { key: "A", textTemplate: "Ignorar totalmente ou colar um adesivo fofo por cima para não ver a luz", comment: "Resolução estética de problemas! Se a gente não vê a luz, ela não existe. 😂🚗" },
      { key: "B", textTemplate: "Ligar desesperada para {nameOne} pedindo socorro mecânico imediato", comment: "O verdadeiro significado de compartilhar a vida é compartilhar os perrengues mecânicos! ☎️❤️" },
      { key: "C", textTemplate: "Abrir o capô e encarar o motor com cara de especialista", comment: "A pose é tudo! O motor se conserta sozinho pelo poder da intimidação visual. 🛠️😎" },
      { key: "D", textTemplate: "Dirigir rezando para ser apenas um bug passageiro do sistema", comment: "Fé mecânica! O carro anda na base do otimismo e da oração. 🕯️🚗" }
    ],
    emoji: "🚗"
  },
  {
    questionTemplate: "Se o {nameOne} virasse um verme nojento por causa de um feitiço, o que {nameTwo} faria?",
    options: [
      { key: "A", textTemplate: "Cuidar dele num potinho com terra úmida e folhas frescas de alface", comment: "Amor verdadeiro nível internacional! Ela realmente ama o {nameOne} até se ele for um anelídeo. 🪱❤️" },
      { key: "B", textTemplate: "Levar no bolso do casaco para passear no shopping todos os dias", comment: "Um verme de estimação de sucesso! Companheirismo puro nas atividades diárias. 🪱💼" },
      { key: "C", textTemplate: "Usar ele como isca na pescaria do final de semana", comment: "Parceira até na pescaria! Pelo menos o {nameOne} seria muito útil para o jantar. 🎣😂" },
      { key: "D", textTemplate: "Gritar de susto e esmagar com o chinelo achando que era uma barata", comment: "E assim acaba a nossa história de amor. Descanse em paz, {nameOne}! 🪦💀" }
    ],
    emoji: "🪱"
  },
  {
    questionTemplate: "É quarta-feira de futebol ou dia de jogar videogame do {nameOne}. Qual é a estratégia de {nameTwo}?",
    options: [
      { key: "A", textTemplate: "Sentar do lado no sofá stalkeando fofocas ou comprando online na Shopee", comment: "Parceria moderna! Cada um no seu próprio universo digital, mas coladinhos. 📱🛍️" },
      { key: "B", textTemplate: "Ficar perguntando 'o que é impedimento?' a cada 2 minutos só para irritar de leve", comment: "Terrorismo psicológico leve! Uma tática infalível para ganhar atenção. 😂⚽" },
      { key: "C", textTemplate: "Fazer cara de abandonada no deserto até ele desistir do jogo e dar atenção", comment: "Atriz de Hollywood dramática! A chantagem emocional com carinha de choro é imbatível. 🥺" },
      { key: "D", textTemplate: "Preparar pipoca e gritar mais alto que ele na hora do gol, sem entender nada", comment: "Torcedora de mentira, mas parceira de verdade! {nameOne} se sente no próprio estádio. 📣🍿" }
    ],
    emoji: "🎮"
  },
  {
    questionTemplate: "O pedido de café gelado ou doce favorito de {nameTwo} veio errado. Como ela reage?",
    options: [
      { key: "A", textTemplate: "Silêncio absoluto e cara de emburrada (o {nameOne} que lute!)", comment: "A clássica 'fome dramática'. O mundo está prestes a acabar por causa de um canudinho. 🌪️☕" },
      { key: "B", textTemplate: "Beber o pedido errado quase chorando para não falar com o garçom", comment: "A ansiedade social venceu! Mas o importante é evitar a fadiga da conversa. 🥺" },
      { key: "C", textTemplate: "Mandar o {nameOne} ir trocar educadamente enquanto espera sentada", comment: "Liderança e delegação de tarefas! {nameOne} é o seu relações públicas oficial. 🤝" },
      { key: "D", textTemplate: "Fazer um barraco digno de reality show e exigir falar com o dono", comment: "Diva cheia de atitude! Ninguém mexe com o açúcar do dia dela. 💅🔥" }
    ],
    emoji: "☕"
  },
  {
    questionTemplate: "Quando {nameTwo} diz 'Estou pronta em 5 minutos', qual o estado real dela?",
    options: [
      { key: "A", textTemplate: "De toalha na cabeça escolhendo a roupa entre 50 opções", comment: "Os 5 minutos mais longos da física moderna! Albert Einstein tentou explicar essa distorção e falhou. ⏳😂" },
      { key: "B", textTemplate: "Só falta calçar o sapato (e fazer a maquiagem toda do zero)", comment: "Apenas um detalhe de 45 minutos! {nameOne} já aproveitou para tirar um cochilo. 🛌" },
      { key: "C", textTemplate: "Pronta de verdade, sentada esperando com cara de tédio", comment: "Uma lenda urbana! Cientistas nunca comprovaram esse fenômeno no mundo real. 🦄" },
      { key: "D", textTemplate: "Esqueceu do compromisso e ainda está de pijama vendo série", comment: "Foco total na maratona! {nameOne} que reagende outra data na agenda. 📺🍿" }
    ],
    emoji: "⏳"
  },
  {
    questionTemplate: "Na hora de decidir o jantar de domingo, qual o 'prato' favorito dela?",
    options: [
      { key: "A", textTemplate: "Abrir o delivery e garimpar cupons de desconto por 40 minutos", comment: "Economista gastronômica nata! O cupom de frete grátis é a maior prova de amor. 📱🍕" },
      { key: "B", textTemplate: "Fazer uma receita complexa do TikTok que suja todas as panelas da casa", comment: "Chef profissional! A comida fica incrível, mas a pia parece cenário de um desastre natural. 🍽️🧼" },
      { key: "C", textTemplate: "Miojo gourmet com requeijão e batata palha para se sentir no MasterChef", comment: "Alta gastronomia universitária! Rápido, prático e enche o estômago de alegria. 🍜👑" },
      { key: "D", textTemplate: "Olhar para a geladeira vazia esperando a comida aparecer magicamente", comment: "Física quântica culinária! Quem sabe o universo manifesta um hambúrguer na prateleira? 🌌🍔" }
    ],
    emoji: "🍕"
  },
  {
    questionTemplate: "Chega mais uma encomenda da Shopee/Shein em casa. Como {nameTwo} justifica isso para o {nameOne}?",
    options: [
      { key: "A", textTemplate: "Digo com a maior cara lavada: 'Isso aqui? Nossa, comprei faz meses, só entregaram agora!'", comment: "A clássica mentira de atraso logístico! O correio é o seu cúmplice oficial. 📦🤫" },
      { key: "B", textTemplate: "Explico cientificamente que era uma promoção imperdível e que na verdade economizei", comment: "Mestre das finanças! Gastar R$ 200 para economizar R$ 5 é inteligência matemática. 💸📈" },
      { key: "C", textTemplate: "Escondo a caixa embaixo da cama antes dele ver e finjo demência absoluta", comment: "Agente secreta! Se não há provas físicas, o crime nunca aconteceu. 🕵️‍♀️" },
      { key: "D", textTemplate: "Abro na frente dele e digo que metade das coisas são presentes para ele (mentira!)", comment: "Generosidade fingida! Mas vale a intenção... ou não. 😂🎁" }
    ],
    emoji: "📦"
  },
  {
    questionTemplate: "Vocês vão viajar para passar apenas um final de semana na praia. Como é a preparação de bagagem de {nameTwo}?",
    options: [
      { key: "A", textTemplate: "Levo 3 malas gigantes, 5 sapatos extras e 10 looks reservas, 'vai que o clima muda'", comment: "Preparada para todas as catástrofes climáticas e eventos sociais imaginários! 🧳👗" },
      { key: "B", textTemplate: "Consigo enfiar tudo na mala dele para ele carregar o peso sozinho", comment: "Logística inteligente! O moletom do {nameOne} que lute para dar espaço para o secador. 🔌🏋️‍♂️" },
      { key: "C", textTemplate: "Faço uma mala super compacta (e depois passo a viagem inteira reclamando que esqueci tudo)", comment: "O clássico arrependimento pós-embarque. Pelo menos a mala foi leve! ✈️" },
      { key: "D", textTemplate: "Deixo para fazer a mala 10 minutos antes de sair e entro em pânico completo", comment: "Adrenalina pura! Viajar sem meias ou sem biquíni faz parte da aventura. 🌪️" }
    ],
    emoji: "🧳"
  },
  {
    questionTemplate: "Você quer comer uma laranja, mas odeia descascar. Qual a reação de {nameTwo} ao pedir para o {nameOne} descascar?",
    options: [
      { key: "A", textTemplate: "Ele descasca na hora com o maior sorriso e ainda tira as sementes para mim", comment: "A Teoria da Casca de Laranja foi validada com sucesso! Esse homem é para casar. 🍊✨" },
      { key: "B", textTemplate: "Ele faz cara de tédio, mas descasca reclamando que sou muito mimada", comment: "Descasca resmungando, mas faz! O amor também sobrevive de pequenos sacrifícios. 😂" },
      { key: "C", textTemplate: "Ele diz 'descasca você' e eu desisto de comer a laranja na hora por puro orgulho", comment: "Guerra de egos! Ninguém cede por uma vitamina C. 🍊🙅‍♀️" },
      { key: "D", textTemplate: "Ele inventa uma técnica maluca de cortar com a colher e acaba destruindo a fruta", comment: "Falta de habilidade mecânica, mas sobra criatividade e boa intenção! 🛠️🍊" }
    ],
    emoji: "🍊"
  },
  {
    questionTemplate: "O {nameOne} pega um resfriado leve (uma gripe boba). Qual é a atitude imediata de {nameTwo}?",
    options: [
      { key: "A", textTemplate: "Trato ele como um bebê em estado terminal, trago sopinha e meço a temperatura", comment: "Enfermeira do ano! O {nameOne} realmente faz parecer que é o fim dos tempos. 🤒👶" },
      { key: "B", textTemplate: "Mando ele parar de drama, tomar um remédio e ir lavar a louça", comment: "Amor duro! Sem espaço para o famoso 'resfriado masculino' na sua casa. 🧼" },
      { key: "C", textTemplate: "Fujo de perto para não pegar a gripe e ficar doente também", comment: "Instinto de sobrevivência! Um de nós precisa continuar de pé para pedir o delivery. 🏃‍♀️" },
      { key: "D", textTemplate: "Faço drama junto e digo que também estou doente para ele cuidar de mim", comment: "Contra-ataque dramático! Se é para sofrer, sofremos juntos em dupla. 😂🎭" }
    ],
    emoji: "🤒"
  }
];


// STATE VARIABLES
let nameOne = "Isidoro";
let nameTwo = "Amor";
let currentQuestionIndex = 0;

// DOM ELEMENTS
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const nameTwoInput = document.getElementById("name-two");
const startBtn = document.getElementById("start-btn");

const questionIndicator = document.getElementById("question-indicator");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const feedbackOverlay = document.getElementById("feedback-overlay");
const feedbackMessage = document.getElementById("feedback-message");
const feedbackEmoji = document.querySelector(".feedback-emoji");
const nextBtn = document.getElementById("next-btn");

const percentageVal = document.getElementById("percentage-val");
const circleProgress = document.getElementById("circle-progress");
const loveMessageText = document.getElementById("love-message-text");
const loveShowerBtn = document.getElementById("love-shower-btn");
const couplePhoto = document.getElementById("couple-photo");
const loaderScreen = document.getElementById("loader-screen");
const loaderText = document.getElementById("loader-text");

// BACKGROUND FLOATING HEARTS SYSTEM
const heartContainer = document.getElementById("heart-container");
const heartEmojis = ["❤️", "💖", "💕", "💘", "💌", "💗"];

function spawnHeart(isExplosion = false) {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  
  // Random sizing and positioning
  const size = isExplosion 
    ? Math.random() * 1.5 + 1.2 + "rem"
    : Math.random() * 1.2 + 0.6 + "rem";
    
  heart.style.fontSize = size;
  heart.style.left = Math.random() * 100 + "vw";
  
  // Speed
  const duration = isExplosion
    ? Math.random() * 2.5 + 1.5 + "s"
    : Math.random() * 4 + 4 + "s";
  heart.style.animationDuration = duration;
  
  heartContainer.appendChild(heart);
  
  // Remove element after animation ends
  setTimeout(() => {
    heart.remove();
  }, parseFloat(duration) * 1000);
}

// Start continuous ambient hearts
setInterval(() => {
  spawnHeart(false);
}, 450);

// Photo Fallback Loader (detects custom uploaded files)
function detectCustomPhoto() {
  // Try loading JPEG first (explicitly requested)
  const imgJpeg = new Image();
  imgJpeg.src = "foto_casal.jpeg";
  imgJpeg.onload = () => {
    couplePhoto.src = "foto_casal.jpeg";
  };
  imgJpeg.onerror = () => {
    // Try JPG fallback
    const imgJpg = new Image();
    imgJpg.src = "foto_casal.jpg";
    imgJpg.onload = () => {
      couplePhoto.src = "foto_casal.jpg";
    };
    imgJpg.onerror = () => {
      // Try PNG fallback
      const imgPng = new Image();
      imgPng.src = "foto_casal.png";
      imgPng.onload = () => {
        couplePhoto.src = "foto_casal.png";
      };
    };
  };
}

// INITIALIZATION
startBtn.addEventListener("click", () => {
  // Read names or fallback to defaults
  const inputTwo = nameTwoInput.value.trim();
  
  nameOne = "Isidoro";
  if (inputTwo) nameTwo = inputTwo;
  
  // Try loading customized photo if present
  detectCustomPhoto();
  
  // Transition to Quiz Screen
  welcomeScreen.classList.remove("active");
  setTimeout(() => {
    quizScreen.classList.add("active");
    loadQuestion();
  }, 400);
});

// LOAD QUIZ QUESTION
function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  
  // Update header indicator and progress
  questionIndicator.textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
  const progressPct = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progressPct}%`;
  
  // Personalize question text
  questionText.textContent = replaceTokens(currentQuestion.questionTemplate);
  
  // Render options
  optionsContainer.innerHTML = "";
  currentQuestion.options.forEach((opt) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    
    // Custom template structure
    button.innerHTML = `
      <span class="option-letter">${opt.key}</span>
      <span class="option-label-text">${replaceTokens(opt.textTemplate)}</span>
    `;
    
    // Add click handler
    button.addEventListener("click", () => {
      // Add slight wiggling animation for dynamic response
      button.classList.add("wiggle");
      setTimeout(() => button.classList.remove("wiggle"), 400);
      
      // Trigger feedback popup
      showFeedback(replaceTokens(opt.comment), currentQuestion.emoji);
    });
    
    optionsContainer.appendChild(button);
  });
}

// HELPERS
function replaceTokens(text) {
  return text
    .replace(/{nameOne}/g, nameOne)
    .replace(/{nameTwo}/g, nameTwo);
}

function showFeedback(message, emoji) {
  feedbackEmoji.textContent = emoji;
  feedbackMessage.textContent = message;
  feedbackOverlay.classList.add("active");
}

// LOADER RUNNER
function runLoaderSequence() {
  const steps = [
    "Avaliando tolerância de {nameTwo} a piadas ruins...",
    "Calculando velocidade de reação a baratas voadoras...",
    "Verificando encomendas da Shopee escondidas debaixo da cama...",
    "Pesando as 3 malas gigantes para o final de semana na praia...",
    "Medindo tempo real de atraso em '5 minutinhos'...",
    "Calculando compatibilidade cósmica de almas gêmeas..."
  ];
  
  let currentStep = 0;
  loaderText.textContent = replaceTokens(steps[0]);
  
  const stepInterval = setInterval(() => {
    currentStep++;
    if (currentStep < steps.length) {
      loaderText.textContent = replaceTokens(steps[currentStep]);
    } else {
      clearInterval(stepInterval);
      // Transition from Loader to Result Screen
      loaderScreen.classList.remove("active");
      setTimeout(() => {
        resultScreen.classList.add("active");
        triggerFinalReveal();
      }, 400);
    }
  }, 950); // Show each fun status message for ~950ms
}

// NEXT QUESTION EVENT
nextBtn.addEventListener("click", () => {
  feedbackOverlay.classList.remove("active");
  
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    // Transition to Loader Screen
    quizScreen.classList.remove("active");
    setTimeout(() => {
      loaderScreen.classList.add("active");
      runLoaderSequence();
    }, 400);
  }
});

// FINAL REVEAL ANIMATION (SINTONIA COUNTER)
function triggerFinalReveal() {
  // Animate compatibility score from 0 to 100%
  let currentPercentage = 0;
  const targetPercentage = 100;
  
  // Personalized love message injection
  const customizedLoveMessage = `Parabéns, ${nameTwo}! Você passou no teste definitivo com 100% de sintonia! 🏆✨ Ficou cientificamente comprovado que você é a mulher da vida do ${nameOne}. Afinal, quem mais aguentaria as piadas ruins dele, faria o maior drama quando ele está jogando videogame, tentaria esconder as encomendas da Shopee e levaria 3 malas de viagem para passar só um final de semana? 🧳❤️ Entre baratas voadoras, indecisões sobre o jantar e pias cheias de louça, não há dúvidas de que vocês formam o casal mais perfeito (e engraçado) do universo. O seu amor é único, leve e feito para durar a vida toda! Amo você hoje e sempre! ❤️`;
  loveMessageText.textContent = customizedLoveMessage;
  
  // WhatsApp link assignment
  loveShowerBtn.href = `https://wa.me/5527999434004?text=${encodeURIComponent(nameOne + ', aqui é a ' + nameTwo + '! Fiz o nosso teste de sintonia e deu 100% de compatibilidade! Te amo demais! ❤️')}`;
  
  const timer = setInterval(() => {
    currentPercentage++;
    percentageVal.textContent = `${currentPercentage}%`;
    
    // Circle progress mapping: stroke-dasharray="percent, 100"
    circleProgress.setAttribute("stroke-dasharray", `${currentPercentage}, 100`);
    
    if (currentPercentage >= targetPercentage) {
      clearInterval(timer);
      // Trigger initial love explosion
      triggerLoveShower();
    }
  }, 20);
}

// LOVE SHOWER EXPLOSION
function triggerLoveShower() {
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      spawnHeart(true);
    }, i * 40);
  }
}

loveShowerBtn.addEventListener("click", (e) => {
  e.preventDefault();
  triggerLoveShower();
  const url = `https://wa.me/5527999434004?text=${encodeURIComponent(nameOne + ', aqui é a ' + nameTwo + '! Fiz o nosso teste de sintonia e deu 100% de compatibilidade! Te amo demais! ❤️')}`;
  window.open(url, "_blank");
});
