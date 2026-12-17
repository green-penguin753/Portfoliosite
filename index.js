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
