// ===== ハンバーガーメニュー（スマホ幅） =====
const menuBtn = document.querySelector(".menu-btn");
const headerNav = document.getElementById("header-nav");

// メニューの開閉と、読み上げソフト向けの状態（aria-expanded・aria-label）をまとめて切り替える
const setMenuOpen = (isOpen) => {
  menuBtn.classList.toggle("is-open", isOpen);
  headerNav.classList.toggle("is-open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
};

menuBtn.addEventListener("click", () => {
  setMenuOpen(!headerNav.classList.contains("is-open"));
});

// メニューのリンクを押したら、移動と同時にメニューを閉じる
headerNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// const menuBtn = document.getElementById("menu-btn");
// const hamburgerNav = document.getElementById("hamburger-nav");

// menuBtn.addEventListener("click", () => {
//   hamburgerNav.classList.toggle("open");
//   menuBtn.classList.toggle("open");
// });

// const hoverBorders = document.querySelectorAll(".hover-border");

// hoverBorders.forEach((hoverBorder) => {
//   hoverBorder.addEventListener("mouseover", () => {
//     hoverBorder.classList.add("hovered");
//   });

//   hoverBorder.addEventListener("mouseout", () => {
//     hoverBorder.classList.remove("hovered");
//   });
// });

// const skillDetailsList = document.querySelectorAll(".skill-details-container");
// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add("is-visible");

//         observer.unobserve(entry.target);
//       }
//     });
//   },
//   { threshold: 0.5 }
// );

// skillDetailsList.forEach((container) => observer.observe(container));
