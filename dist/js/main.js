const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
gsap.registerPlugin(ScrollTrigger);
const lenis = motion ? new Lenis({ autoRaf: true }) : null;
lenis?.on("scroll", ScrollTrigger.update);
const sections = all("main section"),
  names = [
    "Bosh sahifa",
    "Dunyo",
    "Qahramonlar",
    "Titanlar",
    "Korpus",
    "Galereya",
    "Fasllar",
  ];
$("nav").innerHTML = sections
  .map((s, i) => `<a href="#${s.id}">${names[i]}</a>`)
  .join("");
$("#menu").onclick = () => $("nav").classList.toggle("open");
$("header").onclick = (e) => {
  let a = e.target.closest("a");
  if (a) {
    e.preventDefault();
    $("nav").classList.remove("open");
    go(a.hash);
  }
};
function go(id) {
  let y = $(id).getBoundingClientRect().top + scrollY;
  if (id === "#odamlar" && pin) y = pin.scrollTrigger.start;
  lenis ? lenis.scrollTo(y, { force: true }) : scrollTo(0, y);
}
$("#full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $("#full").hidden = true;
  }
};
if (!document.fullscreenEnabled) $("#full").hidden = true;
let last = 0;
function update() {
  let y = scrollY,
    active =
      sections.filter(
        (s) => s.getBoundingClientRect().top <= innerHeight * 0.42,
      ).length - 1;
  $("header").classList.toggle(
    "away",
    y > last && y > 100 && !$("nav").classList.contains("open"),
  );
  $("header").classList.toggle("solid", y > 80);
  all("nav a").forEach((a, i) => a.classList.toggle("active", i === active));
  last = y;
  $("#progress").style.width =
    (100 * y) / (document.documentElement.scrollHeight - innerHeight) + "%";
}
addEventListener("scroll", update, { passive: true });
update();
const img = "assets/images/",
  heroes = [
    [
      "eren",
      "Eren Yeager",
      15,
      170,
      "Hujumchi va Asoschi titan",
      "Qat’iyat",
      "Eren bolaligidan devor ortidagi dunyoni ko‘rishni orzu qiladi. Shiganshina qulagan kuni uning hayoti o‘zgaradi. Ozodlik istagi uni eng og‘ir tanlovlar sari yetaklaydi.",
      90,
      70,
      85,
      73,
    ],
    [
      "mikasa",
      "Mikasa Ackerman",
      15,
      170,
      "",
      "Sadoqat",
      "Mikasa ilk mashg‘ulotlardayoq tengdoshlaridan o‘zib ketadi. Qizil sharf unga topgan oilasini eslatadi. U Eren va Arminni asrash uchun har qanday xavfga yuz tutadi.",
      98,
      85,
      99,
      75,
    ],
    [
      "armin",
      "Armin Arlert",
      15,
      163,
      "Ulkan titan",
      "Zukkolik",
      "Arminning kitobida cheksiz dengiz tasviri bor. U shu manzarani do‘stlari bilan ko‘rishga ahd qiladi. Boshqalar boshi berk ko‘chani ko‘rganda, Armin yangi yo‘l topadi.",
      48,
      99,
      67,
      90,
    ],
    [
      "levi",
      "Levi Ackerman",
      "30 dan oshgan",
      160,
      "",
      "Intizom",
      "Levi yerosti shahrida ulg‘aygan. U razvedka korpusining eng mahoratli sardorlaridan biri. Har bir qarorda halok bo‘lgan safdoshlarining ishonchini yodda tutadi.",
      100,
      89,
      100,
      93,
    ],
    [
      "erwin",
      "Erwin Smith",
      "35–39",
      188,
      "",
      "Yetakchilik",
      "Erwin bolalikdan tarix kitoblaridagi bo‘shliqlarga qiziqadi. Korpus qo‘mondoni sifatida haqiqatni izlaydi. U o‘z orzusi va askarlari oldidagi burchi orasida tanlov qiladi.",
      84,
      97,
      78,
      100,
    ],
    [
      "hange",
      "Hange Zoë",
      "Taxminan 30",
      170,
      "",
      "Izlanuvchanlik",
      "Hange titanlar haqidagi har bir taxminni sinab ko‘radi. Uning savollari safdoshlarini ko‘pincha hayratga soladi. Bu qiziquvchanlik korpusga kutilmagan kashfiyotlar olib keladi.",
      77,
      98,
      86,
      91,
    ],
  ],
  titans = [
    [
      "attack",
      "Hujumchi",
      "Eren Yeager",
      "Kelajakdagi vorislar xotiralarini ko‘ra oladi.",
    ],
    [
      "colossal",
      "Ulkan",
      "Armin Arlert",
      "Ulkan gavdasidan qaynoq bug‘ chiqaradi.",
    ],
    ["armored", "Zirhli", "Reiner Braun", "Tanasini mustahkam zirh qoplaydi."],
    [
      "female",
      "Ayol",
      "Annie Leonhart",
      "Boshqa titanlarni chaqiradi va terisini qotira oladi.",
    ],
    [
      "beast",
      "Hayvonsimon",
      "Zeke Yeager",
      "Hayvon qiyofasiga kiradi. Zeke maymunga o‘xshaydi.",
    ],
    [
      "jaw",
      "Jag‘dor",
      "Porco Galliard",
      "Juda chaqqon, jag‘i kristallni ham maydalaydi.",
    ],
    [
      "cart",
      "Aravakash",
      "Pieck Finger",
      "Titan qiyofasini uzoq saqlab, og‘ir yuk tashiydi.",
    ],
    [
      "hammer",
      "Bolg‘ador",
      "Lara Tybur",
      "Qotgan moddadan turli shakllar yaratadi.",
    ],
    [
      "founding",
      "Asoschi",
      "Eren Yeager",
      "Ymir avlodlarining xotiralarini o‘zgartira oladi.",
    ],
  ];
const pic = (src, alt) =>
  `<img loading="lazy" src="assets/images/${src}" alt="${alt}">`;
$(".track").innerHTML = heroes
  .map(
    ([id, name, age, height, form, key, bio, ...stats], i) =>
      `<article class="card"><button class="portrait" aria-label="${name} rasmlarini ochish">${pic("characters/" + id + ".jpg", name)}</button><div><small>0${i + 1} / 06 · Razvedka korpusi</small><h3>${name}</h3><strong>${age} yosh · ${height} sm · ${key}</strong><p>${form ? form + ". " : ""}${bio}</p><div class="stats">${stats.map((v, n) => `${["Kuch", "Zakovat", "Chaqqonlik", "Yetakchilik"][n]}<i><b style="width:${v}%"></b></i>`).join("")}</div><p style="font-size:14px">850-yil · Muxlislar bahosi</p></div></article>`,
  )
  .join("");
const titanGallery = titans.map(([id, n, h, a]) => [
  "titans/" + id + ".webp",
  n + " titan",
  h + " — " + a,
]);
$(".grid").innerHTML = titans
  .map(
    ([id, n, h, a], i) => `
<button class="flip" aria-haspopup="dialog" aria-label="${n} titan rasmini ochish">
${pic(titanGallery[i][0], n + " titan")}
<span class="expand" aria-hidden="true">⤢</span>
<span class="caption"><b>${n} titan</b><span class="facts"><span><strong>${h}</strong>${a}</span></span></span>
</button>`,
  )
  .join("");
all(".flip").forEach(
  (b, i) => (b.onclick = () => openGallery(titanGallery, i)),
);
const photos = [
  ["hero.webp", "Shiganshina ustidagi titan", 3],
  ...heroes.map((x) => ["characters/" + x[0] + "-action.webp", x[1], 1]),
  ["forest.webp", "O‘rmondagi parvoz", 3],
  ...titans
    .slice(0, 3)
    .map((x) => ["titans/" + x[0] + ".webp", x[1] + " titan", 2]),
  ["sunset.webp", "Jangdan so‘ng", 3],
];
const modal = $("dialog");
let gallery, index;
function show(n) {
  index = (n + gallery.length) % gallery.length;
  let [file, label, detail] = gallery[index];
  $("#screen").innerHTML =
    (file.endsWith(".mp4")
      ? `<video controls playsinline src="${file}"></video>`
      : pic(file, label)) +
    `<div>${label} · ${index + 1} / ${gallery.length}</div>${typeof detail === "string" ? "<p>" + detail + "</p>" : ""}`;
}
function openGallery(items, n = 0) {
  gallery = items;
  show(n);
  modal.showModal();
  lenis?.stop();
  fade();
}
$("#close").onclick = () => modal.close();
modal.onclose = () => {
  $("#screen").replaceChildren();
  lenis?.start();
  fade();
};
$("#prev").onclick = () => show(index - 1);
$("#next").onclick = () => show(index + 1);
modal.onkeydown = (e) => {
  if (e.target.tagName === "VIDEO") return;
  if (e.key === "ArrowRight") show(index + 1);
  if (e.key === "ArrowLeft") show(index - 1);
};
let start;
modal.ontouchstart = (e) => (start = e.touches[0].clientX);
modal.ontouchend = (e) => {
  let d = start - e.changedTouches[0].clientX;
  if (Math.abs(d) > 48) show(index + Math.sign(d));
};
const clips = [];
all(".portrait").forEach((b, i) => {
  const [id, n] = heroes[i];
  b.onclick = () =>
    openGallery([
      ["characters/" + id + ".jpg", n],
      ["characters/" + id + "-action.webp", n],
      ...(clips.includes(id) ? [["assets/video/" + id + ".mp4", n]] : []),
    ]);
  if (motion) {
    b.onpointermove = (e) => {
      if (e.pointerType === "mouse") {
        let r = b.getBoundingClientRect();
        b.style.transform =
          "perspective(900px) rotateY(" +
          ((e.clientX - r.left) / r.width - 0.5) * 12 +
          "deg) rotateX(" +
          (0.5 - (e.clientY - r.top) / r.height) * 10 +
          "deg)";
      }
    };
    b.onpointerleave = () => (b.style.transform = "");
  }
});
["Hammasi", "Qahramonlar", "Titanlar", "Jang sahnalari"].forEach((n, i) => {
  let b = document.createElement("button");
  b.textContent = n;
  $(".filters").append(b);
  b.onclick = () => {
    all(".filters button").forEach((x) =>
      x.classList.toggle("active", x === b),
    );
    let list = photos.filter((x) => !i || x[2] === i);
    $(".photos").innerHTML = list
      .map((x) => "<button>" + pic(...x) + "</button>")
      .join("");
    all(".photos button").forEach(
      (x, j) => (x.onclick = () => openGallery(list, j)),
    );
    ScrollTrigger.refresh();
  };
});
$(".filters button").click();
$(".videos").innerHTML = ["MGRm4IzK1SQ", "M_OauHnAFc8"]
  .map(
    (id, i) =>
      `<iframe loading="lazy" title="${i + 1}-treyler" src="https://www.youtube-nocookie.com/embed/${id}" allowfullscreen></iframe>`,
  )
  .join("");
$(".timeline").insertAdjacentHTML(
  "beforeend",
  [
    [
      "2013",
      "Devorning qulashi",
      "Shiganshina vayron bo‘ladi. Eren va do‘stlari harbiy tayyorgarlikni boshlaydi.",
      "Trost darvozasi yopiladi.",
    ],
    [
      "2017",
      "Yashirin haqiqat",
      "Roza devori ichida titanlar paydo bo‘ladi. Safdoshlar orasidagi ishonch sinovdan o‘tadi.",
      "Reiner va Bertholdt o‘z sirini ochadi.",
    ],
    [
      "2018–2019",
      "Dengiz sari",
      "Korpus qirollik sirlarini ochib, Shiganshinaga qaytadi.",
      "Armin ilk bor dengizni ko‘radi.",
    ],
    [
      "2020–2023",
      "So‘nggi fasl",
      "Dengiz ortidagi dunyo bilan to‘qnashuv eski dushmanlarni birlashishga majbur qiladi.",
      "Mikasa hal qiluvchi qarorni qabul qiladi.",
    ],
  ]
    .map(
      ([y, t, d, k], i) =>
        `<article><small>${i + 1}-fasl · ${y}</small><h3>${t}</h3><p>${d}</p><strong>${k}</strong></article>`,
    )
    .join(""),
);
const music = new Audio(),
  sound = $("#sound"),
  vol = $("input");
music.preload = "none";
music.src = "assets/audio/theme.mp3";
music.loop = true;
music.volume = 0;
try {
  music.muted = localStorage.getItem("jim") === "1";
} catch {}
function sync() {
  sound.classList.toggle(
    "playing",
    !music.paused && !music.muted && +vol.value > 0,
  );
  $("#play").textContent = music.paused ? "Ijro etish" : "Pauza";
  $("#mute").textContent = music.muted ? "Ovozni yoqish" : "Ovozni o‘chirish";
}
function fade() {
  gsap.to(music, {
    volume: +vol.value * (modal.open ? 0.45 : 1),
    duration: 1.2,
    overwrite: true,
  });
}
function play() {
  music
    .play()
    .then(fade)
    .catch(() => ($("#play").textContent = "Qayta urinish"));
}
music.onplay = music.onpause = sync;
sync();
sound.onclick = () => {
  let c = $("#controls");
  c.hidden = !c.hidden;
  sound.setAttribute("aria-expanded", !c.hidden);
};
$("#play").onclick = () => (music.paused ? play() : music.pause());
$("#mute").onclick = () => {
  music.muted = !music.muted;
  try {
    localStorage.setItem("jim", +music.muted);
  } catch {}
  sync();
};
vol.oninput = () => {
  fade();
  sync();
};
document.addEventListener("click", (e) => {
  if (!e.target.closest("aside")) {
    $("#controls").hidden = true;
    sound.setAttribute("aria-expanded", false);
  }
});
let slide = 0;
const scenes = ["hero.webp", "wall.webp", "sunset.webp"],
  video = $("#scene video");
function scene(n) {
  slide = (n + 3) % 3;
  let el = $("#scene img");
  el.src = img + scenes[slide];
  el.alt = [
    "Devor ustidagi titan",
    "Devorlar ichidagi shahar",
    "Quyosh botishidagi razvedkachi",
  ][slide];
  $(".slides b").textContent = "0" + (slide + 1);
  $(".slides i").style.setProperty("--pos", ((slide + 1) / 3) * 100 + "%");
  if (video.src) {
    video.hidden = !!slide;
    slide ? video.pause() : video.play().catch(() => {});
  }
  if (motion)
    gsap.fromTo("#scene", { opacity: 0.25 }, { opacity: 1, duration: 0.6 });
}
all(".slides button").forEach(
  (b, i) => (b.onclick = () => scene(slide + (i ? 1 : -1))),
);
const useHeroVideo = false;
if (useHeroVideo && motion) {
  video.src = "assets/video/hero.mp4";
  video.onplaying = () => (video.hidden = !!slide);
  video.play().catch(() => {});
}
function letters(el) {
  let t = el.textContent;
  el.setAttribute("aria-label", t);
  el.innerHTML = t
    .trim()
    .split(/\s+/)
    .map(
      (word) =>
        '<span class="word">' +
        [...word].map((c) => "<b>" + c + "</b>").join("") +
        "</span>",
    )
    .join(" ");
}
function intro() {
  if (!motion) return;
  gsap.fromTo(
    "h1 b",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.042, duration: 0.45, overwrite: true },
  );
  gsap.fromTo(
    "h1",
    { x: -4, opacity: 0.65 },
    {
      x: 0,
      opacity: 1,
      repeat: 3,
      yoyo: true,
      duration: 0.055,
      delay: 0.63,
      onComplete: () => gsap.set("h1", { x: 0, opacity: 1 }),
    },
  );
}
all("h1 span").forEach(letters);
let entered = false;
$("#enter").onclick = () => {
  if (entered) {
    go("#dunyo");
    return;
  }
  entered = true;
  play();
  $("#enter").firstChild.textContent = "DUNYO ";
  if (!motion) {
    go("#dunyo");
    return;
  }
  let crack =
    "50% 0,48% 14%,52% 23%,49% 31%,54% 49%,47% 61%,51% 79%,48% 86%,50% 100%";
  for (let i of [0, 100]) {
    let wall = document.createElement("div");
    wall.style.cssText =
      "position:fixed;inset:0;z-index:22;background:linear-gradient(#0008,#0008),url(assets/images/wall.webp) center/cover;clip-path:polygon(" +
      i +
      "% 0," +
      crack +
      "," +
      i +
      "% 100%)";
    document.body.append(wall);
    gsap.from(wall, { opacity: 0, duration: 0.16 });
    gsap.to(wall, {
      xPercent: i ? 55 : -55,
      delay: 0.33,
      duration: 1.25,
      ease: "power3.inOut",
      onComplete: () => wall.remove(),
    });
  }
  gsap.fromTo("#bosh", { x: -5 }, { x: 0, repeat: 8, duration: 0.05 });
  gsap.delayedCall(0.78, intro);
};
$(".down").onclick = (e) => {
  e.preventDefault();
  go("#dunyo");
};
let pin;
if (motion) {
  gsap.to("#scene", {
    yPercent: 23,
    scale: 1.09,
    scrollTrigger: {
      trigger: "#bosh",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
  all("h2").forEach((h) => {
    letters(h);
    gsap.from(h.querySelectorAll("b"), {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.035,
      scrollTrigger: { trigger: h, start: "top 94%" },
    });
  });
  all(".map circle").forEach((c, i) => {
    let l = c.getTotalLength();
    gsap.fromTo(
      c,
      { strokeDasharray: l, strokeDashoffset: l },
      {
        strokeDashoffset: 0,
        duration: 1.6,
        delay: i * 0.25,
        scrollTrigger: { trigger: c, start: "top 88%" },
      },
    );
  });
  gsap.matchMedia().add("(min-width:951px) and (min-height:721px)", () => {
    pin = gsap.to(".track", {
      x: () => -5 * innerWidth,
      ease: "none",
      scrollTrigger: {
        trigger: "#odamlar",
        start: "top top",
        pin: true,
        scrub: 0.45,
        end: () => "+=" + innerWidth * 4,
        invalidateOnRefresh: true,
      },
    });
    return () => (pin = null);
  });
  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: t, isIntersecting: v }) => {
        if (!v) return;
        obs.unobserve(t);
        if (t.matches(".card")) {
          gsap.from(t.querySelectorAll(".stats b"), {
            scaleX: 0,
            stagger: 0.1,
            duration: 0.9,
          });
          t = t.querySelector(".portrait");
        }
        gsap.from(t, { clipPath: "inset(0 100% 0 0)", duration: 0.85 });
      }),
    { threshold: 0.15 },
  );
  all(".card").forEach((t) => obs.observe(t));
  function watch() {
    all(".photos button").forEach((t) => obs.observe(t));
  }
  new MutationObserver(watch).observe($(".photos"), { childList: true });
  watch();
  ScrollTrigger.batch(".flip", {
    start: "top 95%",
    once: true,
    onEnter: (cards) =>
      gsap.fromTo(
        cards,
        { y: 48, opacity: 0.3 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      ),
  });
  const journey = gsap.timeline({
    scrollTrigger: {
      trigger: "#korpus",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.55,
    },
  });
  journey
    .fromTo(
      ".flight",
      { scale: 1.22, xPercent: -5, yPercent: 6 },
      { scale: 1.16, xPercent: 4, yPercent: -6, ease: "none" },
      0,
    )
    .fromTo(
      ".wind",
      { xPercent: -24, yPercent: 16 },
      { xPercent: 25, yPercent: -16, ease: "none" },
      0,
    )
    .fromTo(".mission", { y: 55 }, { y: -45, ease: "none" }, 0);
  gsap.from(".mission .eyebrow,.mission>p,.gear", {
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.8,
    scrollTrigger: { trigger: ".mission", start: "top 85%" },
  });
  gsap.from(".timeline i", {
    scaleY: 0,
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 75%",
      end: "bottom 70%",
      scrub: true,
    },
  });
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    gsap.set("#dot", { x: e.clientX + 60, y: e.clientY });
    gsap.to("#ring", {
      x: e.clientX + 60,
      y: e.clientY,
      duration: 0.16,
      overwrite: true,
    });
    $("#ring").style.scale = e.target.closest("button,a,input") ? 1.6 : 1;
  });
  const c = $("canvas"),
    ctx = c.getContext("2d"),
    rand = Math.random,
    ash = Array.from({ length: 65 }, () => [rand(), rand(), rand() * 2 + 0.4]);
  function resize() {
    c.width = innerWidth;
    c.height = innerHeight;
  }
  resize();
  addEventListener("resize", resize);
  let then = 0;
  function draw(t) {
    requestAnimationFrame(draw);
    if (t - then < 32) return;
    then = t;
    ctx.clearRect(0, 0, c.width, c.height);
    for (let a of ash) {
      a[1] -= 0.0007 * a[2];
      a[0] += 0.00028 * a[2];
      if (a[1] < 0) a[1] = 1;
      ctx.fillStyle =
        "rgba(255,113,42," +
        (0.4 + 0.3 * Math.sin(t * 0.002 + a[0] * 31)) +
        ")";
      ctx.fillRect((a[0] % 1) * c.width, a[1] * c.height, a[2], a[2] * 1.6);
    }
  }
  requestAnimationFrame(draw);
}
let count = 0,
  timer = setInterval(() => {
    $("#loading b").textContent = (count = Math.min(95, count + 5)) + "%";
  }, 30);
Promise.race([
  Promise.all([
    document.fonts?.ready,
    $("#scene img")
      .decode()
      .catch(() => {}),
    new Promise((r) => setTimeout(r, 650)),
  ]),
  new Promise((r) => setTimeout(r, 3500)),
]).then(() => {
  clearInterval(timer);
  $("#loading b").textContent = "100%";
  gsap.to("#loading", {
    opacity: 0,
    duration: motion ? 0.32 : 0,
    onComplete: () => {
      $("#loading").remove();
      intro();
      ScrollTrigger.refresh();
    },
  });
});
