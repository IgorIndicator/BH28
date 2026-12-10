/* ============================================================
   Black Hoods 28 MC — Moscow
   Чистый JavaScript: SPA-роутинг по hash, рендер разделов
   ============================================================ */

/* ============================================================
   МАССИВЫ ДАННЫХ — редактируйте здесь
   ============================================================ */

const NEWS = [
  {
    date: "[Дата]",
    title: "[Заголовок новости]",
    image: "images/team-front.jpg",
    text: "[Краткий текст новости. Опишите, что произошло, кто участвовал и почему это важно для клуба.]"
  },
  {
    date: "[Дата]",
    title: "[Заголовок новости]",
    image: "images/team-back.jpg",
    text: "[Краткий текст новости. Ещё одно событие из жизни Black Hoods 28.]"
  },
  {
    date: "[Дата]",
    title: "[Заголовок новости]",
    image: "images/team-front.jpg",
    text: "[Краткий текст новости. Можно добавить сколько угодно карточек — просто допишите объект в массив NEWS.]"
  }
];

const EVENTS = {
  upcoming: [
    {
      date: "[Дата]",
      place: "[Место, город]",
      description: "[Описание предстоящего мероприятия: встреча, поездка, праздник клуба.]"
    },
    {
      date: "[Дата]",
      place: "[Место, город]",
      description: "[Описание предстоящего мероприятия.]"
    }
  ],
  past: [
    {
      date: "[Дата]",
      place: "[Место, город]",
      description: "[Описание прошедшего мероприятия: как прошло, впечатления, итоги.]"
    },
    {
      date: "[Дата]",
      place: "[Место, город]",
      description: "[Описание прошедшего мероприятия.]"
    },
    {
      date: "[Дата]",
      place: "[Место, город]",
      description: "[Описание прошедшего мероприятия.]"
    }
  ]
};

const MEMBERS = [
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Full Member" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Full Member" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Full Member" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Full Member" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Road Captain" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Sergeant-at-Arms" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Probationary" },
  { photo: "images/team-front.jpg", nickname: "[Прозвище]", status: "Probationary" }
];

const RIDES = [
  {
    route: "[Название маршрута, например: Москва — Тверь — Валдай]",
    date: "[Дата]",
    distance: "[Километраж, км]",
    gallery: [
      "images/team-front.jpg",
      "images/team-back.jpg",
      "images/team-front.jpg",
      "images/team-back.jpg"
    ]
  },
  {
    route: "[Название маршрута]",
    date: "[Дата]",
    distance: "[Километраж, км]",
    gallery: [
      "images/team-back.jpg",
      "images/team-front.jpg"
    ]
  },
  {
    route: "[Название маршрута]",
    date: "[Дата]",
    distance: "[Километраж, км]",
    gallery: [
      "images/team-front.jpg",
      "images/team-back.jpg",
      "images/team-front.jpg"
    ]
  }
];

/* ============================================================
   ШАБЛОНЫ РАЗДЕЛОВ
   ============================================================ */

function renderAbout(){
  return `
  <section class="about">
    <h2 class="section__title">О клубе</h2>
    <p class="section__subtitle">Black Hoods 28 — Moscow MC</p>

    <p class="about__intro">
      «Support your local Outlaws». Мы — братство людей, объединённых дорогой,
      уважением и верностью своему клубу. Black Hoods 28 существует в Москве
      и придерживается традиций мотокультуры.
    </p>

    <div class="frame">
      <div class="about__grid">
        <div class="about__block">
          <h3>История</h3>
          <p>[Год] основания клуба в Москве. Несколько единомышленников, первая
          поездка, первый клубный дом. С тех пор состав вырос, традиции
          укрепились, а дорога стала длиннее.</p>
          <p>Цифра «28» в названии — [значение числа для клуба]. Чёрные капюшоны
          (Black Hoods) — символ сдержанности и единства: мы не ищем славы, мы
          ищем дорогу и своих.</p>
        </div>
        <div class="about__block">
          <h3>Принципы</h3>
          <ul class="about__principles">
            <li>Верность клубу и братьям — прежде всего.</li>
            <li>Уважение к мотокультуре и её традициям.</li>
            <li>Дорога важнее пункта назначения.</li>
            <li>Сдержанность в словах, надёжность в делах.</li>
            <li>Support your local Outlaws.</li>
          </ul>
        </div>
      </div>
    </div>

    <h3 class="section__title" style="margin-top:48px; font-size:26px">Наш состав</h3>
    <p class="section__subtitle">Команда Black Hoods 28</p>
    <div class="about__photos">
      <figure class="about__photo">
        <img src="images/team-front.jpg" alt="Команда Black Hoods 28 — анфас">
        <figcaption>Команда — анфас</figcaption>
      </figure>
      <figure class="about__photo">
        <img src="images/team-back.jpg" alt="Команда Black Hoods 28 — со спины">
        <figcaption>Команда — цвета</figcaption>
      </figure>
    </div>
  </section>`;
}

function renderNews(){
  const cards = NEWS.map(n => `
    <article class="card">
      <img class="card__img" src="${n.image}" alt="${escapeHtml(n.title)}">
      <div class="card__body">
        <div class="card__date">${escapeHtml(n.date)}</div>
        <h3 class="card__title">${escapeHtml(n.title)}</h3>
        <p class="card__text">${escapeHtml(n.text)}</p>
      </div>
    </article>`).join("");
  return `
  <section class="news">
    <h2 class="section__title">Новости</h2>
    <p class="section__subtitle">Жизнь клуба</p>
    <div class="cards">${cards}</div>
  </section>`;
}

function renderEvents(){
  const upc = EVENTS.upcoming.map(e => `
    <div class="event-row">
      <div class="event-row__date">${escapeHtml(e.date)}</div>
      <div class="event-row__place">${escapeHtml(e.place)}</div>
      <div class="event-row__desc">${escapeHtml(e.description)}</div>
    </div>`).join("");
  const past = EVENTS.past.map(e => `
    <div class="event-row">
      <div class="event-row__date">${escapeHtml(e.date)}</div>
      <div class="event-row__place">${escapeHtml(e.place)}</div>
      <div class="event-row__desc">${escapeHtml(e.description)}</div>
    </div>`).join("");
  return `
  <section class="events">
    <h2 class="section__title">Мероприятия</h2>
    <p class="section__subtitle">Афиша и архив</p>

    <div class="events__group frame">
      <h3 class="events__group-title">Предстоящие</h3>
      ${upc}
    </div>

    <div class="events__group frame">
      <h3 class="events__group-title">Архив</h3>
      ${past}
    </div>
  </section>`;
}

function renderMembers(){
  const cards = MEMBERS.map(m => {
    const cls = m.status.toLowerCase().includes("probationary") ? "member__status--probationary" : "member__status--full";
    return `
    <div class="member">
      <img class="member__photo" src="${m.photo}" alt="${escapeHtml(m.nickname)}">
      <div class="member__nickname">${escapeHtml(m.nickname)}</div>
      <div class="member__status ${cls}">${escapeHtml(m.status)}</div>
    </div>`;
  }).join("");
  return `
  <section class="members">
    <h2 class="section__title">Состав</h2>
    <p class="section__subtitle">Братья клуба</p>
    <div class="members__grid">${cards}</div>
  </section>`;
}

function renderRides(){
  const list = RIDES.map(r => {
    const km = r.distance.replace(/[^\d]/g, "") || "—";
    const gallery = r.gallery.map((src, i) =>
      `<div class="gallery__item" data-full="${src}"><img src="${src}" alt="Фото ${i+1} из рейда"></div>`
    ).join("");
    return `
    <div class="ride">
      <div class="ride__info">
        <h4>${escapeHtml(r.route)}</h4>
        <div class="ride__meta">
          <span>Дата:<strong>${escapeHtml(r.date)}</strong></span>
          <span>Километраж:<strong>${escapeHtml(r.distance)}</strong></span>
        </div>
      </div>
      <div class="ride__km">${escapeHtml(km)}<small>км</small></div>
    </div>`;
  }).join("");

  // галерея — собираем все фото из всех рейдов
  const galleryAll = RIDES.flatMap(r => r.gallery)
    .map((src, i) => `<div class="gallery__item" data-full="${src}"><img src="${src}" alt="Фото ${i+1}"></div>`).join("");

  return `
  <section class="rides">
    <h2 class="section__title">Наши рейды</h2>
    <p class="section__subtitle">Дорога, километры, братья</p>

    <div class="frame">
      <div class="rides__list">${list}</div>
    </div>

    <h3 class="section__title" style="margin-top:48px; font-size:26px">Фотогалерея</h3>
    <p class="section__subtitle">Кликните по фото для увеличения</p>
    <div class="gallery">${galleryAll}</div>
  </section>`;
}

/* ============================================================
   РОУТЕР
   ============================================================ */

const ROUTES = {
  about:   { title:"О клубе",       render:renderAbout   },
  news:    { title:"Новости",       render:renderNews    },
  events:  { title:"Мероприятия",   render:renderEvents  },
  members: { title:"Состав",        render:renderMembers },
  rides:   { title:"Наши рейды",    render:renderRides   }
};

const DEFAULT_ROUTE = "about";

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function getRouteFromHash(){
  const h = (location.hash || "").replace(/^#/, "");
  return ROUTES[h] ? h : DEFAULT_ROUTE;
}

function navigate(route){
  const main = document.getElementById("main");
  const def = ROUTES[route] || ROUTES[DEFAULT_ROUTE];
  main.innerHTML = def.render();
  // плавный фейд
  main.style.animation = "none";
  void main.offsetWidth;
  main.style.animation = "";

  // подсветка активного пункта меню
  document.querySelectorAll(".nav__link").forEach(a => {
    a.classList.toggle("active", a.dataset.route === route);
  });

  // прокрутка к началу контента (но не выше зафиксированного меню)
  window.scrollTo({ top: 0, behavior: "smooth" });

  // закрыть мобильное меню
  const navList = document.getElementById("navList");
  const burger = document.getElementById("burger");
  navList.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");

  // навесить обработчики на галерею (если есть)
  bindGallery();
}

function bindGallery(){
  document.querySelectorAll(".gallery__item").forEach(item => {
    item.addEventListener("click", () => {
      const full = item.getAttribute("data-full");
      openLightbox(full);
    });
  });
}

/* ---- Lightbox ---- */
function openLightbox(src){
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  img.src = src;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}
function closeLightbox(){
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.getElementById("lightboxImg").src = "";
}

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // Бургер-меню
  const burger = document.getElementById("burger");
  const navList = document.getElementById("navList");
  burger.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Клик по пункту меню
  document.querySelectorAll(".nav__link").forEach(a => {
    a.addEventListener("click", () => {
      // hashchange сам вызовет navigate, но на всякий случай закроем меню
      navList.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  // Lightbox: закрытие
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", e => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });

  // Роутинг
  window.addEventListener("hashchange", () => navigate(getRouteFromHash()));
  navigate(getRouteFromHash());
});
