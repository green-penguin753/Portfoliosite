// ===== ハンバーガーメニュー（スマホ幅） =====
const menuBtn = document.querySelector('.menu-btn');
const headerNav = document.getElementById('header-nav');

// メニューの開閉と、読み上げソフト向けの状態（aria-expanded・aria-label）をまとめて切り替える
const setMenuOpen = (isOpen) => {
  menuBtn.classList.toggle('is-open', isOpen);
  headerNav.classList.toggle('is-open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.setAttribute(
    'aria-label',
    isOpen ? 'メニューを閉じる' : 'メニューを開く',
  );
};

menuBtn.addEventListener('click', () => {
  setMenuOpen(!headerNav.classList.contains('is-open'));
});

// メニューのリンクを押したら、移動と同時にメニューを閉じる
headerNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// ===== スクロールで表示（IntersectionObserver） =====
const fadeInTargets = document.querySelectorAll('.project-card');

// 監視しているProjectsカードが画面に入ったら fade-in を付ける
const fadeInObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    });
  },
  {
    // 画面の下から10%の位置を超えたら表示する
    rootMargin: '0px 0px -10% 0px',
  },
);

fadeInTargets.forEach((target) => fadeInObserver.observe(target));
