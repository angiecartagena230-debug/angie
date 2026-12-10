// Barra de progreso al hacer scroll y menú móvil
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  document.getElementById("scroll-progress").style.width = `${progress}%`;
});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Frases aleatorias 
const frasesMarie = [
  "«En la vida no hay nada que temer, solo hay que comprender.»",
  "«La ciencia es de una gran belleza. Un científico en su laboratorio no es solo un técnico, es también un niño colocado ante fenómenos naturales que le impresionan como un cuento de hadas.»",
  "«Nunca se ve lo que se ha hecho; solo se ve lo que queda por hacer.»",
  "«Soy de las que piensan que la ciencia tiene una gran belleza.»"
];

const randomQuoteBtn = document.getElementById("random-quote-btn");
const quoteBanner = document.getElementById("quote-banner");

randomQuoteBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * frasesMarie.length);
  quoteBanner.textContent = frasesMarie[randomIndex];
  quoteBanner.classList.remove("hidden");
});

//Biografía interactiva por etapas
const etapasBiografia = [
  {
    titulo: "Infancia y Sed de Conocimiento en Varsovia",
    etiqueta: "1867 – 1890",
    parrafos: [
      "Maria Salomea Skłodowska nació el 7 de noviembre de 1867 en Varsovia, Polonia. Desde niña destacó por su memoria prodigiosa y su amor por las matemáticas y la física, heredado de su padre, profesor de ciencias.",
      "Como en aquella época las mujeres no podían asistir a la universidad en Polonia, estudió en secreto en la llamada «Universidad Volante» y trabajó como institutriz para financiar sus futuros estudios en Francia."
    ]
  },
  {
    titulo: "Llegada a París y Estudios en la Sorbona",
    etiqueta: "1891 – 1895",
    parrafos: [
      "En 1891 se mudó a París, donde vivió con muy pocos recursos en una buhardilla, dedicando cada hora del día al estudio. Se graduó como la número uno de su promoción en Física (1893) y obtuvo también la licenciatura en Matemáticas (1894).",
      "En 1894 conoció al físico Pierre Curie, con quien compartió no solo un profundo amor, sino también una alianza científica histórica."
    ]
  },
  {
    titulo: "El Nacimiento de la Radiactividad",
    etiqueta: "1896 – 1911",
    parrafos: [
      "Inspirada por los rayos de uranio descubiertos por Henri Becquerel, Marie demostró que la radiación provenía del propio átomo y acuñó el término «radiactividad».",
      "En un cobertizo precario, procesando toneladas de pechblenda, Marie y Pierre descubrieron el Polonio y el Radio en 1898, cambiando la física y la medicina para siempre."
    ]
  },
  {
    titulo: "Servicio Humanitario y Legado Eterno",
    etiqueta: "1914 – 1934",
    parrafos: [
      "Durante la Primera Guerra Mundial, diseñó y condujo unidades móviles de rayos X llamadas «Petites Curies» hasta el frente de batalla, ayudando a salvar la vida de miles de soldados heridos.",
      "Fundó el Instituto del Radio en París y dejó un legado inmortal en la ciencia moderna, siendo la primera mujer enterrada por méritos propios en el Panteón de París."
    ]
  }
];

const bioShowcase = document.getElementById("bio-showcase");
const timelineButtons = document.querySelectorAll(".timeline-btn");

function renderBioStage(index) {
  const stage = etapasBiografia[index];
  bioShowcase.innerHTML = `
    <div class="bio-showcase-header">
      <h3>${stage.titulo}</h3>
      <span class="bio-tag">${stage.etiqueta}</span>
    </div>
    ${stage.parrafos.map((p) => `<p>${p}</p>`).join("")}
  `;
}

timelineButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    timelineButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderBioStage(Number(btn.dataset.stage));
  });
});

renderBioStage(0);

//Principales Logros 
const logros = [
  {
    titulo: "Primera Mujer Laureada con el Nobel",
    icono: "🥇",
    anio: "1903",
    descripcion: "Recibió el Premio Nobel de Física por sus investigaciones conjuntas sobre los fenómenos de la radiación."
  },
  {
    titulo: "Doble Premio Nobel en Dos Ciencias",
    icono: "🧪",
    anio: "1911",
    descripcion: "Obtuvo el Nobel de Química tras lograr aislar el radio en estado puro y estudiar sus propiedades químicas."
  },
  {
    titulo: "Primera Catedrática en la Sorbona",
    icono: "🎓",
    anio: "1906",
    descripcion: "Se convirtió en la primera mujer en impartir clases como profesora titular en la Universidad de París."
  },
  {
    titulo: "Creación del Instituto del Radio",
    icono: "🏥",
    anio: "1914",
    descripcion: "Fundó uno de los centros de investigación médica y científica más importantes de Europa en París."
  }
];

const cardsContainer = document.getElementById("cards-container");

logros.forEach((logro) => {
  const card = document.createElement("article");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-title-badge">${logro.titulo}</div>
    <div class="card-icon">${logro.icono}</div>
    <span class="card-year">${logro.anio}</span>
    <p class="card-description">${logro.descripcion}</p>
  `;
  cardsContainer.appendChild(card);
});

//Características
const caracteristicas = [
  {
    emoji: "🔬",
    titulo: "Perseverancia Inquebrantable",
    detalle: "Procesó manualmente más de una tonelada de mineral de pechblenda durante cuatro años en condiciones extremas para aislar una décima de gramo de radio."
  },
  {
    emoji: "💜",
    titulo: "Generosidad Científica",
    detalle: "Se negó a patentar el proceso de aislamiento del radio para que toda la comunidad científica y médica pudiera investigar libremente sin barreras económicas."
  },
  {
    emoji: "🚲",
    titulo: "Amante de la Naturaleza",
    detalle: "Junto a Pierre Curie disfrutaba recorrer la campiña francesa en bicicleta, desconectándose del laboratorio para observar los bosques y las estrellas."
  },
  {
    emoji: "🚑",
    titulo: "Valentía y Solidaridad",
    detalle: "Aprendió anatomía, mecánica automotriz y radiología para manejar ella misma las ambulancias con rayos X («Petites Curies») durante la guerra."
  }
];

const traitsGrid = document.getElementById("traits-grid");

caracteristicas.forEach((item) => {
  const card = document.createElement("div");
  card.classList.add("flip-card");
  card.innerHTML = `
    <div class="flip-card-inner">
      <div class="flip-card-front">
        <div class="trait-emoji">${item.emoji}</div>
        <h3>${item.titulo}</h3>
        <span>↻ Haz clic para voltear</span>
      </div>
      <div class="flip-card-back">
        <p>${item.detalle}</p>
      </div>
    </div>
  `;
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
  traitsGrid.appendChild(card);
});

//Comparador Polonio vs. Radio
const elementosData = {
  polonio: {
    simbolo: "Po",
    numero: 84,
    nombre: "Polonio",
    descubrimiento: "Julio de 1898",
    intensidad: "95%",
    nivelTexto: "Extremadamente alta (emisor alfa puro)",
    descripcion: "Primer elemento químico descubierto por los Curie. Marie lo nombró en honor a Polonia para recordar al mundo la lucha de su país natal por su independencia.",
    masa: "209 u",
    aplicacion: "Generadores termoeléctricos en satélites espaciales y dispositivos antiestáticos."
  },
  radio: {
    simbolo: "Ra",
    numero: 88,
    nombre: "Radio",
    descubrimiento: "Diciembre de 1898",
    intensidad: "85%",
    nivelTexto: "Muy alta (un millón de veces más radiactivo que el uranio)",
    descripcion: "Metal alcalinotérreo que emitía un resplandor azulado en la oscuridad. Su aislamiento en estado puro le otorgó a Marie su segundo Premio Nobel en 1911.",
    masa: "226 u",
    aplicacion: "Origen de la radioterapia moderna contra el cáncer (curieterapia)."
  }
};

const elementDisplay = document.getElementById("element-display");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderElementView(mode) {
  if (mode === "comparar") {
    elementDisplay.innerHTML = `
      <h3 style="color: #4c1d95; margin-bottom: 12px;">Comparación Directa: Polonio vs. Radio</h3>
      <table class="comparison-table">
        <thead>
          <tr>
            <th>Propiedad</th>
            <th>Polonio (Po)</th>
            <th>Radio (Ra)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Número Atómico</strong></td>
            <td>84</td>
            <td>88</td>
          </tr>
          <tr>
            <td><strong>Fecha de anuncio</strong></td>
            <td>18 de julio de 1898</td>
            <td>26 de diciembre de 1898</td>
          </tr>
          <tr>
            <td><strong>Origen del nombre</strong></td>
            <td>Polonia (país natal de Marie)</td>
            <td>Del latín <em>radius</em> (rayo)</td>
          </tr>
          <tr>
            <td><strong>Luminiscencia</strong></td>
            <td>Excita el aire con un brillo azul suave</td>
            <td>Brillo azul-verdoso intenso en la oscuridad</td>
          </tr>
          <tr>
            <td><strong>Impacto principal</strong></td>
            <td>Física nuclear y fuentes térmicas espaciales</td>
            <td>Medicina oncológica y radioterapia</td>
          </tr>
        </tbody>
      </table>
    `;
    return;
  }

  const el = elementosData[mode];
  elementDisplay.innerHTML = `
    <div class="element-header">
      <div class="element-symbol">
        <span>${el.numero}</span>
        ${el.simbolo}
      </div>
      <div>
        <h3 style="color: #4c1d95; font-size: 1.4rem;">${el.nombre}</h3>
        <small style="color: #db2777; font-weight: 700;">Descubierto en ${el.descubrimiento}</small>
      </div>
    </div>
    <p style="color: #5b4675;">${el.descripcion}</p>
    <div class="radioactivity-meter">
      <div class="meter-label">
        <span>Potencia Radiactiva Relativa</span>
        <span>${el.nivelTexto}</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill" style="width: ${el.intensidad};"></div>
      </div>
    </div>
    <div class="element-grid">
      <div class="element-stat">
        <strong>Masa Atómica</strong>
        <span>${el.masa}</span>
      </div>
      <div class="element-stat">
        <strong>Aplicación Científica</strong>
        <span>${el.aplicacion}</span>
      </div>
    </div>
  `;
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderElementView(btn.dataset.element);
  });
});

renderElementView("polonio");

//Galería
const fotosGaleria = [
  {
    src: "img/curie-1.jpg",
    titulo: "Retrato Oficial de Marie Curie (c. 1920)",
    anio: "Década de 1920",
    descripcion: "Icónico retrato de Marie Curie en su madurez científica, tras haber recibido sus dos Premios Nobel y consolidar el Instituto del Radio en París."
  },
  {
    src: "img/curie-2.jpg",
    titulo: "Marie y Pierre Curie en su Laboratorio",
    anio: "c. 1903",
    descripcion: "Fotografía histórica de Marie y Pierre Curie trabajando juntos en París durante sus investigaciones sobre la radiactividad natural."
  },
  {
    src: "img/curie-3.jpg",
    titulo: "Fotografía del Premio Nobel de Física",
    anio: "1903",
    descripcion: "Retrato oficial tomado en 1903, año en que se convirtió en la primera mujer en la historia en recibir un Premio Nobel."
  },
  {
    src: "img/curie-4.jpg",
    titulo: "Al volante de una «Petite Curie»",
    anio: "c. 1915",
    descripcion: "Marie Curie conduciendo una de las unidades móviles de radiología que equipó para asistir a los médicos en los hospitales de campaña."
  }
];

const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let currentPhotoIndex = 0;

function openLightbox(index) {
  currentPhotoIndex = index;
  const foto = fotosGaleria[currentPhotoIndex];
  lightboxImg.src = foto.src;
  lightboxTitle.textContent = `${foto.titulo} (${foto.anio})`;
  lightboxDesc.textContent = foto.descripcion;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

function showNextPhoto(step) {
  currentPhotoIndex = (currentPhotoIndex + step + fotosGaleria.length) % fotosGaleria.length;
  openLightbox(currentPhotoIndex);
}

fotosGaleria.forEach((foto, index) => {
  const item = document.createElement("div");
  item.classList.add("gallery-item");
  item.innerHTML = `
    <img src="${foto.src}" alt="${foto.titulo}" loading="lazy">
    <div class="gallery-overlay">
      <h3>${foto.titulo}</h3>
      <span>🔍 Clic para ampliar • ${foto.anio}</span>
    </div>
  `;
  item.addEventListener("click", () => openLightbox(index));
  galleryGrid.appendChild(item);
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => showNextPhoto(-1));
lightboxNext.addEventListener("click", () => showNextPhoto(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNextPhoto(1);
  if (e.key === "ArrowLeft") showNextPhoto(-1);
});

// Fondo de partículas
const canvas = document.getElementById("hero-particles-canvas");
const heroSection = document.querySelector(".hero");

if (canvas && heroSection) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  const colors = [
    "rgba(255, 255, 255, 0.75)",
    "rgba(249, 168, 212, 0.8)",
    "rgba(233, 213, 255, 0.75)",
    "rgba(244, 114, 182, 0.7)"
  ];
  const pointer = { x: null, y: null, radius: 110 };

  function resizeCanvas() {
    canvas.width = heroSection.clientWidth;
    canvas.height = heroSection.clientHeight;
  }

  class Particle {
    constructor(x, y, burst = false) {
      this.x = x ?? Math.random() * canvas.width;
      this.y = y ?? Math.random() * canvas.height;
      const speed = burst ? 3.5 : 0.7;
      this.vx = (Math.random() - 0.5) * speed * 2;
      this.vy = (Math.random() - 0.5) * speed * 2;
      this.size = burst ? Math.random() * 4 + 2 : Math.random() * 3.2 + 1.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = 1;
      this.burst = burst;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (pointer.x !== null && pointer.y !== null) {
        const dx = this.x - pointer.x;
        const dy = this.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < pointer.radius && dist > 0) {
          const force = (pointer.radius - dist) / pointer.radius;
          this.x += (dx / dist) * force * 2.2;
          this.y += (dy / dist) * force * 2.2;
        }
      }

      if (this.burst) {
        this.alpha -= 0.025;
      } else {
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.alpha, 0);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    resizeCanvas();
    const count = Math.min(65, Math.floor((canvas.width * canvas.height) / 14000));
    particles = Array.from({ length: count }, () => new Particle());
  }

  heroSection.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  heroSection.addEventListener("mouseleave", () => {
    pointer.x = null;
    pointer.y = null;
  });

  heroSection.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    for (let i = 0; i < 16; i++) {
      particles.push(new Particle(clickX, clickY, true));
    }
  });

  window.addEventListener("resize", initParticles);
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.burst && p.alpha <= 0) {
        particles.splice(i, 1);
      }
    }
    requestAnimationFrame(animateParticles);
  }

  animateParticles();
}

// Cuaderno 
const notasSecretas = [
  {
    titulo: "Nota #01 • Radiación atómica",
    visible: "La intensidad de los rayos depende solo de la cantidad de elemento presente...",
    secreto: "...y no de su combinación química. ¡La propiedad nace dentro del propio átomo!"
  },
  {
    titulo: "Nota #02 • Nuevo elemento (84)",
    visible: "Separado de la bismutita/pechblenda en julio de 1898...",
    secreto: "Bautizado Polonio (Po) en honor a Polonia; su actividad es muy superior al uranio."
  },
  {
    titulo: "Nota #03 • Resplandor en la oscuridad",
    visible: "El residuo de radio muestra una actividad extraordinaria...",
    secreto: "Emite un tenue brillo azulado en la oscuridad del laboratorio y permite aislar Ra (88)."
  }
];

const notebookWrapper = document.getElementById("notebook-wrapper");
const notebookUvLayer = document.getElementById("notebook-uv-layer");
const notebookNotes = document.getElementById("notebook-notes");
const notebookUvNotes = document.getElementById("notebook-uv-notes");

if (notebookWrapper && notebookUvLayer && notebookNotes && notebookUvNotes) {
  notasSecretas.forEach((nota) => {
    const baseCard = document.createElement("div");
    baseCard.className = "note-card";
    baseCard.innerHTML = `
      <h3>${nota.titulo}</h3>
      <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 6px;">${nota.visible}</p>
      <p class="dim-text">${nota.secreto}</p>
    `;
    notebookNotes.appendChild(baseCard);

    const uvCard = document.createElement("div");
    uvCard.className = "note-card";
    uvCard.innerHTML = `
      <h3>${nota.titulo}</h3>
      <p style="font-size: 0.88rem; color: #f5d0fe; margin-bottom: 6px;">${nota.visible}</p>
      <p class="secret-reveal">${nota.secreto}</p>
    `;
    notebookUvNotes.appendChild(uvCard);
  });

  function updateSpotlight(clientX, clientY) {
    const rect = notebookWrapper.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height));
    notebookUvLayer.style.setProperty("--uv-x", `${x}px`);
    notebookUvLayer.style.setProperty("--uv-y", `${y}px`);
  }

  notebookWrapper.addEventListener("mousemove", (e) => {
    updateSpotlight(e.clientX, e.clientY);
  });

  notebookWrapper.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
}