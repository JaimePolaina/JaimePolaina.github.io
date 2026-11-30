(() => {
  const content = window.PORTFOLIO_CONTENT;
  const editorial = window.PORTFOLIO_EDITORIAL;
  const app = document.querySelector('#app');
  const navLinks = [...document.querySelectorAll('.site-header nav a')];

  const imageUrl = (key) => content.images[key];
  function routePath() {
    const raw = window.location.hash.slice(1) || '/';
    return raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  }

  function projectTitle(project) {
    if (project.slug === 'marbella') return 'Senior Living<br>Marbella';
    if (project.slug === 'castellana-a-b') return 'Castellana<br>A + B';
    return project.title;
  }

  function homeProject(project, index) {
    const layouts = ['image-left', 'image-right'];
    return `
      <article class="home-project home-project--${layouts[index % layouts.length]} reveal">
        <div class="home-project__meta">
          <span class="project-number" aria-hidden="true"></span>
          <div>
            <h2>${projectTitle(project)}</h2>
            <p class="project-location">${project.location}</p>
          </div>
          <p class="project-type">${project.subtitle}</p>
          <a class="project-link" href="#/projects/${project.slug}">VER PROYECTO <span aria-hidden="true">↗</span></a>
        </div>
        <a class="home-project__image" href="#/projects/${project.slug}" aria-label="Ver proyecto ${project.title}">
          <img src="${imageUrl(project.cover)}" alt="${project.coverLabel} — ${project.title}" loading="${index < 2 ? 'eager' : 'lazy'}">
        </a>
      </article>`;
  }

  function projectsView() {
    return `
      <section class="home-hero" aria-labelledby="home-title">
        <p class="ui-label">ARQUITECTO · SEVILLA</p>
        <h1 id="home-title">Del lugar a la materia.<br>De la idea al detalle.</h1>
        <p class="home-disciplines">ARQUITECTURA · DESARROLLO TÉCNICO · BIM</p>
      </section>
      <section class="home-projects" aria-label="Proyectos seleccionados">
        ${content.projects.map(homeProject).join('')}
      </section>
      <footer class="site-footer"><span>JAIME POLAINA · ARQUITECTO</span><a href="#/contact">CONTACTO ↗</a></footer>`;
  }

  const isasiImageSizes = {
    bilbaoDiagram: [1536, 1024],
    bilbaoPark: [1679, 937],
    'pe-emplazamiento': [1764, 1161],
    'pe-planta-baja': [3500, 1125],
    'pe-planta-tipo': [3192, 1028],
    'pe-atico-01': [3500, 1095],
    'pe-viviendas': [1802, 2377],
    'pe-seccion-patios': [3500, 1117],
    'pe-seccion-escalera': [2715, 2450],
    axonometria: [2500, 1226],
    'axonometria-posterior': [2500, 1143],
    'axonometria-seccionada': [2500, 1305],
    'axonometria-explosionada': [2159, 1900],
    'planta-tridimensional': [2500, 1346],
    'tabla-forjados': [1920, 1040],
    'cerramiento-ladrillo': [1920, 1040],
  };

  function editorialFigure(source, caption, description, className = '') {
    const src = imageUrl(source) ?? `./assets/isasi/${source}.webp`;
    const [width, height] = isasiImageSizes[source] ?? editorial.sizes[source];
    return `<figure class="isasi-figure ${className}">
      <a href="${src}" target="_blank" rel="noopener" aria-label="Ampliar ${caption}" data-isasi-image>
        <img src="${src}" alt="${description}" width="${width}" height="${height}" loading="lazy" decoding="async">
      </a>
      <figcaption>${caption}</figcaption>
    </figure>`;
  }

  function editorialOpening(project, description = project.coverLabel) {
    return `
      <section class="isasi-opening" aria-labelledby="isasi-title">
        <div class="isasi-opening__media">
          <img class="isasi-opening__image" src="${imageUrl(project.cover)}" alt="${description}" fetchpriority="high">
          <div class="isasi-opening__jump"><button class="isasi-jump" type="button" data-isasi-jump="isasi-ficha">Descubrir el proyecto <span aria-hidden="true">↓</span></button></div>
        </div>
        <div class="isasi-opening__caption">
          <p class="isasi-label">${project.location}</p>
          <h1 id="isasi-title" tabindex="-1">${project.title}</h1>
        </div>
      </section>`;
  }

  function editorialFacts(project, headline) {
    return `
      <section id="isasi-ficha" class="isasi-ficha" aria-labelledby="isasi-transformacion" tabindex="-1">
        <h2 id="isasi-transformacion">${headline}</h2>
        <dl class="isasi-facts">
          ${project.facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
        </dl>
      </section>`;
  }

  function isasiView(project, next) {
    return `
      ${editorialOpening(project, 'Render de la antigua fábrica rehabilitada y de las plantas añadidas en Calle Andrés Isasi')}
      ${editorialFacts(project, 'De fábrica a vivienda')}
      <section class="isasi-spread isasi-spread--drawings" aria-labelledby="isasi-diagramas">
        <header class="isasi-sticky">
          <h2 id="isasi-diagramas">Lo que queda de la fábrica</h2>
          <p>De la antigua fábrica se conserva únicamente la fachada. Tras ella se vacía el interior para construir 144 viviendas. Sobre la cornisa se añaden dos plantas retranqueadas y, bajo la cota de la calle, se disponen tres plantas de sótano.</p>
        </header>
        <div class="isasi-stack">
          ${editorialFigure('bilbaoDiagram', 'Diagramas de la transformación', 'Secuencia de conservación y vaciado, con planta y sección esquemáticas de la ampliación', 'isasi-diagram')}
        </div>
      </section>
      <div class="isasi-visuals">
        ${editorialFigure('bilbaoPark', 'Vista desde el parque · Render de proyecto', 'Render de la antigua fábrica desde el parque, con las nuevas plantas retranqueadas', 'isasi-panorama')}
      </div>
      <section class="isasi-spread isasi-spread--drawings" aria-labelledby="isasi-plantas">
        <header class="isasi-sticky">
          <h2 id="isasi-plantas">Cinco portales alrededor de los patios</h2>
          <p>Desde la calle se accede a cinco portales, cuyos núcleos de escalera se organizan en torno a los patios interiores. La planta baja sitúa estos accesos. En las plantas superiores, los rellanos distribuyen las viviendas entre los patios y la fachada.</p>
        </header>
        <div class="isasi-stack">
          ${editorialFigure('pe-emplazamiento', 'Situación · Plano 01', 'Implantación del edificio en la calle Andrés Isasi, junto al parque')}
          ${editorialFigure('pe-planta-baja', 'Planta baja · Plano 05', 'Planta baja del Proyecto Básico con los accesos de los portales')}
          ${editorialFigure('pe-planta-tipo', 'Plantas primera, segunda y tercera · Plano 06', 'Distribución de las plantas de vivienda y los patios interiores')}
        </div>
      </section>
      <section class="isasi-architecture" aria-labelledby="isasi-patios">
        <header class="isasi-editorial-heading">
          <h2 id="isasi-patios">Dentro de la fábrica aparecen los patios</h2>
          <p>En sección, los patios se leen como vacíos que atraviesan las plantas de vivienda. Junto a ellos, las escaleras de los portales enlazan la planta baja con los niveles superiores. La planta del portal 2 permite seguir ese recorrido desde el rellano hasta la puerta de cada vivienda.</p>
        </header>
        ${editorialFigure('pe-seccion-patios', 'Sección longitudinal por los patios · Plano 36', 'Sección de Proyecto Básico a lo largo de los patios interiores')}
        <div class="isasi-pair">
          ${editorialFigure('pe-viviendas', 'Viviendas del portal 2 · Plano 14', 'Recorte ampliado de las viviendas del portal 2 y su relación con un patio')}
          ${editorialFigure('pe-seccion-escalera', 'Sección por la escalera 4 · Plano 43', 'Corte transversal del Proyecto Básico con el núcleo de escalera y los sótanos')}
        </div>
      </section>
      <section class="isasi-architecture" aria-labelledby="isasi-atico">
        <header class="isasi-editorial-heading">
          <h2 id="isasi-atico">Por encima de la cornisa</h2>
          <p>El primer ático deja ver cómo cambia el perímetro al ganar altura. El retranqueo separa la ampliación del plano de la fachada industrial, que sigue marcando la escala del edificio desde el parque.</p>
        </header>
        ${editorialFigure('pe-atico-01', 'Primera planta de ático · Plano 08', 'Planta del primer nivel de ático del Proyecto Básico')}
        <p class="isasi-source">Dibujos extraídos del Proyecto Básico de calle Andrés Isasi, febrero de 2026.</p>
      </section>
      <section class="isasi-spread isasi-spread--model" aria-labelledby="isasi-modelo">
        <header class="isasi-sticky">
          <h2 id="isasi-modelo">Utilización de Revit</h2>
          <p>El proyecto se desarrolló en Revit durante las fases de Proyecto Básico y Proyecto de Ejecución. El trabajo en BIM abarcó el modelado del edificio, el desarrollo de plantas y tipologías de vivienda y la documentación de secciones, fachadas y detalles constructivos.</p>
          <p>Las axonometrías muestran cómo se organiza el edificio por niveles. La tabla agrupa los forjados por planta y la última vista localiza un cerramiento de ladrillo en el modelo.</p>
        </header>
        <div class="isasi-stack">
          ${editorialFigure('axonometria', 'Axonometría general · Revit', 'Vista tridimensional del conjunto residencial de Isasi')}
          <div class="isasi-pair">
            ${editorialFigure('axonometria-posterior', 'Axonometría posterior · Revit', 'Vista posterior del modelo que muestra la volumetría del conjunto')}
            ${editorialFigure('axonometria-seccionada', 'Axonometría seccionada · Revit', 'Corte tridimensional que deja visibles los niveles y espacios interiores')}
          </div>
          ${editorialFigure('planta-tridimensional', 'Planta primera tridimensional · Revit', 'Vista 3D de la distribución de la primera planta')}
          ${editorialFigure('axonometria-explosionada', 'Despiece por niveles · Revit', 'Axonometría explosionada de los niveles del modelo')}
          ${editorialFigure('tabla-forjados', 'Tabla de forjados por nivel · Revit', 'Captura de Revit con una tabla de planificación de forjados agrupados por nivel')}
          ${editorialFigure('cerramiento-ladrillo', 'Cerramiento de ladrillo seleccionado · Revit', 'Vista de Revit con un cerramiento de ladrillo seleccionado en la fachada', 'isasi-revit-viewport')}
        </div>
      </section>
      <section class="isasi-architecture" aria-labelledby="isasi-secuencia">
        <header class="isasi-editorial-heading">
          <h2 id="isasi-secuencia">De la fábrica a las viviendas</h2>
          <p>El vídeo parte del estado existente y recorre la transformación de la fábrica, desde la conservación de la fachada hasta la incorporación de las viviendas y la ampliación.</p>
        </header>
        <video class="isasi-film" controls playsinline preload="none" poster="./assets/isasi/secuencia-portada.webp" aria-label="De la fábrica a las viviendas, vídeo de Calle Isasi sin sonido">
          <source src="./assets/isasi/secuencia-constructiva.mp4" type="video/mp4">
          <a href="./assets/isasi/secuencia-constructiva.mp4">Abrir el vídeo de Calle Isasi</a>
        </video>
      </section>
      ${editorialEnding(project, next)}`;
  }

  function editorialEnding(project, next) {
    return `
      <section class="isasi-role" aria-labelledby="isasi-participacion">
        <h2 id="isasi-participacion">Mi participación</h2>
        <p>${project.action}</p>
      </section>
      <nav class="isasi-end" aria-label="Continuar explorando">
        <button class="isasi-jump" type="button" data-isasi-jump="isasi-title">Volver arriba</button>
        <a href="#/projects">Índice de proyectos</a>
        <a href="#/projects/${next.slug}">Siguiente proyecto · ${next.title}</a>
      </nav>
      <dialog class="isasi-lightbox" aria-labelledby="isasi-lightbox-caption">
        <form method="dialog"><button class="isasi-jump" type="submit" autofocus>Cerrar ampliación</button></form>
        <div class="isasi-lightbox__media"><img alt=""></div>
        <p id="isasi-lightbox-caption"></p>
      </dialog>`;
  }

  function editorialChapter(chapter, index) {
    const headingId = `project-chapter-${index + 1}`;
    const groups = chapter.groups.map((group) => {
      const images = group.map(([source, caption, className]) => editorialFigure(source, caption, caption, className)).join('');
      return group.length > 1 ? `<div class="isasi-pair">${images}</div>` : images;
    }).join('');
    const copy = `<h2 id="${headingId}">${chapter.title}</h2><p>${chapter.text}</p>`;
    if (chapter.layout) {
      return `<section class="isasi-spread isasi-spread--${chapter.layout}" aria-labelledby="${headingId}">
        <header class="isasi-sticky">${copy}</header>
        <div class="isasi-stack">${groups}</div>
      </section>`;
    }
    return `<section class="isasi-architecture" aria-labelledby="${headingId}">
      <header class="isasi-editorial-heading">${copy}</header>
      ${groups}
    </section>`;
  }

  function projectView(project) {
    const current = content.projects.findIndex((item) => item.slug === project.slug);
    const next = content.projects[(current + 1) % content.projects.length];
    if (project.slug === 'bilbao') return isasiView(project, next);
    const story = editorial.projects[project.slug];
    return `${editorialOpening(project)}
      ${editorialFacts(project, story.headline)}
      ${story.chapters.map(editorialChapter).join('')}
      ${editorialEnding(project, next)}`;
  }

  function contactView() {
    return `
      <header class="contact-heading"><p class="ui-label">CONTACTO</p><h1 id="contact-title">Hablemos.</h1></header>
      <section class="contact-layout">
        <figure class="contact-portrait"><img src="${content.images.contact}" alt="Retrato de Jaime Polaina" width="1448" height="1086"></figure>
        <div class="contact-panel">
          <p class="contact-intro">Si crees que mi perfil puede encajar en tu equipo, estaré encantado de hablar.</p>
          <div class="contact-details">
            <div class="contact-item"><span>EMAIL</span><a href="mailto:${content.profile.email}">${content.profile.email}</a></div>
            <div class="contact-item"><span>TELÉFONO</span><a href="tel:+34662695066">${content.profile.phone}</a></div>
            <div class="contact-item"><span>UBICACIÓN</span><p>${content.profile.location}</p></div>
          </div>
        </div>
      </section>`;
  }

  function cvView(embedded = false) {
    const titleHeading = embedded ? 'h2' : 'h1';
    const sectionHeading = embedded ? 'h3' : 'h2';
    const entryHeading = embedded ? 'h4' : 'h3';
    const experience = content.cv.experience.map((entry) => `
      <article class="cv-entry"><span class="cv-entry-index" aria-hidden="true"></span><div class="cv-entry-body">
        <header class="cv-entry-header"><${entryHeading}>${entry.company}<span>${entry.role}</span></${entryHeading}><p>${entry.period}<br>${entry.location}</p></header>
        <div class="cv-entry-copy">${entry.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}</div>
      </div></article>`).join('');
    const education = content.cv.education.map((entry) => `
      <article class="cv-education-entry"><div><${entryHeading}>${entry.title}</${entryHeading}><p class="cv-education-meta">${entry.institution} · ${entry.period}</p></div>${entry.description ? `<p>${entry.description}</p>` : ''}</article>`).join('');
    const software = content.cv.software.map((entry) => `<div class="cv-software-group"><${entryHeading}>${entry.level}</${entryHeading}><p>${entry.tools}</p></div>`).join('');
    const languages = content.cv.languages.map((entry) => `<div class="cv-software-group"><${entryHeading}>${entry.name}</${entryHeading}><p>${entry.description}</p></div>`).join('');
    const section = (heading, body, className = '') => `
      <section class="cv-section">
        <header class="cv-section-heading"><span aria-hidden="true"></span><${sectionHeading}>${heading}</${sectionHeading}></header>
        <div class="${className}">${body}</div>
      </section>`;
    return `
      <header class="page-heading page-heading--text"><div><p class="ui-label">CURRICULUM VITAE</p><${titleHeading} id="cv-title">Formación<br>y experiencia</${titleHeading}></div><p class="page-note">JAIME POLAINA<br>ARQUITECTO</p></header>
      ${section('Perfil profesional', `<p>${content.cv.summary}</p>`, 'cv-profile')}
      ${section('Experiencia profesional', experience)}
      ${section('Formación académica', education)}
      ${section('Competencias técnicas', software, 'cv-software-grid cv-software-grid--skills')}
      ${section('Idiomas', languages, 'cv-software-grid')}`;
  }

  function notFoundView() {
    return `<section class="not-found"><p class="ui-label">404</p><h1>Página no encontrada</h1><a href="#/">Volver al inicio →</a></section>`;
  }

  function updateNavigation(path) {
    navLinks.forEach((link) => {
      const destination = link.getAttribute('href').slice(1);
      const active = path === destination || path.startsWith(destination + '/');
      link.classList.toggle('is-active', active);
      if (path === destination) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function wireReveals() {
    const items = [...document.querySelectorAll('.reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  }

  function render() {
    const path = routePath();
    let html;
    let pageClass;
    let project;
    if (path === '/') {
      html = `<section aria-labelledby="contact-title">${contactView()}</section>
        <section class="landing-cv" aria-labelledby="cv-title">${cvView(true)}</section>`;
      pageClass = 'text-page contact-page';
    } else if (path === '/projects') {
      html = projectsView();
      pageClass = 'home-page';
    } else if (path.startsWith('/projects/')) {
      project = content.projects.find((item) => item.slug === path.split('/')[2]);
      html = project ? projectView(project) : notFoundView();
      pageClass = project ? 'project-page isasi-page' : 'text-page';
    } else if (path === '/contact') {
      html = contactView();
      pageClass = 'text-page contact-page';
    } else if (path === '/cv') {
      html = cvView();
      pageClass = 'text-page cv-page';
    } else {
      html = notFoundView();
      pageClass = 'text-page';
    }
    app.className = pageClass;
    app.innerHTML = html;
    if (project) wireIsasi(app);
    updateNavigation(path);
    wireReveals();
    document.title = path === '/' ? 'Jaime Polaina — Arquitectura' : `${project?.title ?? path.slice(1).toUpperCase()} — Jaime Polaina`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', render);
  render();
})();
