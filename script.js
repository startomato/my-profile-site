// ===== 데이터 (여기만 수정하면 내용이 바뀝니다) =====
const skills = [
  { name: '인스타', icon: '📸', color: 'from-purple-500 to-pink-500' },
  { name: '유튜브', icon: '▶️', color: 'from-red-500 to-purple-600' },
  { name: '네이버', icon: '🟢', color: 'from-emerald-500 to-green-600' },
  { name: '쿠팡', icon: '🛒', color: 'from-blue-500 to-indigo-600' },
];

const projects = [
  {
    title: '인스타 감성 후기',
    desc: '사진과 어울리는 감성적인 문구와 해시태그로 피드 후기를 작성했습니다.',
    tags: ['인스타', '피드', '해시태그'],
    color: 'from-blue-500 to-purple-500',
    icon: '📸',
    image: 'images/project1.jpg',
  },
  {
    title: '네이버 블로그 리뷰',
    desc: '정보 전달과 가독성을 모두 잡은 상세 체험 후기를 작성했습니다.',
    tags: ['네이버', '블로그', 'SEO'],
    color: 'from-purple-500 to-emerald-500',
    icon: '📝',
    image: 'images/project2.jpg',
  },
  {
    title: '쿠팡 상품 후기',
    desc: '구매자가 도움받을 수 있는 솔직하고 깔끔한 상품 후기를 작성했습니다.',
    tags: ['쿠팡', '상품후기', '사진'],
    color: 'from-emerald-500 to-blue-500',
    icon: '🛒',
    image: 'images/project3.jpg',
  },
];

// ===== 렌더링 =====
document.getElementById('skills-list').innerHTML = skills.map(s => `
  <div class="card p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
    <div class="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl">${s.icon}</div>
    <p class="mt-4 font-semibold">${s.name}</p>
  </div>`).join('');

document.getElementById('projects-list').innerHTML = projects.map(p => `
  <article class="card rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
    <div class="relative h-48 bg-gradient-to-br ${p.color} flex items-center justify-center text-5xl overflow-hidden">
      <span>${p.icon}</span>
      <img src="${p.image}" alt="${p.title}" class="absolute inset-0 w-full h-full object-cover" onerror="this.remove()" />
    </div>
    <div class="p-6">
      <h3 class="text-lg font-bold">${p.title}</h3>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">${p.desc}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        ${p.tags.map(t => `<span class="px-3 py-1 text-xs rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">${t}</span>`).join('')}
      </div>
    </div>
  </article>`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

// ===== 모바일 메뉴 =====
const menu = document.getElementById('mobile-menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
  menu.classList.toggle('flex');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.add('hidden');
  menu.classList.remove('flex');
}));

// ===== 다크모드 =====
const root = document.documentElement;
const applyTheme = dark => {
  root.classList.toggle('dark', dark);
  document.getElementById('theme-toggle').textContent = dark ? '☀️' : '🌙';
};
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
const toggleTheme = () => {
  const dark = !root.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
};
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
document.getElementById('theme-toggle-m').addEventListener('click', toggleTheme);

// ===== 스크롤 등장 효과 =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== 현재 섹션 네비게이션 강조 =====
const links = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => navObserver.observe(s));
