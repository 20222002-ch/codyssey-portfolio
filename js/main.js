const select = selector => document.querySelector(selector);
const themeButton = select('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'codyssey-portfolio-theme';
let theme = localStorage.getItem(themeKey);

function renderTheme() {
  const dark = theme ? theme === 'dark' : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', dark);
}

themeButton.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  localStorage.setItem(themeKey, theme);
});
systemTheme.addEventListener('change', renderTheme);
renderTheme();

// 모바일 메뉴와 현재 섹션
const menu = select('#menu');
const links = select('#links');
const anchors = links.querySelectorAll('a');
const header = select('header');
const topLink = select('#top');

function setMenu(open) {
  links.classList.toggle('active', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
}

menu.addEventListener('click', () => setMenu(!links.classList.contains('active')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('active')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));

function updateScroll() {
  header.classList.toggle('scrolled', scrollY >= 60);
  topLink.hidden = scrollY < 300;
  let current = anchors[0];
  anchors.forEach(link => {
    if (select(link.hash).getBoundingClientRect().top <= header.offsetHeight + 45) current = link;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
    current = anchors[anchors.length - 1];
  }
  const previous = links.querySelector('.current');
  if (previous !== current) {
    previous?.classList.remove('current');
    current.classList.add('current');
  }
}

window.addEventListener('scroll', updateScroll, {passive:true});
updateScroll();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (isIntersecting) {
        target.classList.add('visible');
        observer.unobserve(target);
      }
    });
  }, {threshold:0.2});
  document.querySelectorAll('h2, #about img, #skills ul, form').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}

// GitHub 응답은 텍스트로 이스케이프한 뒤 카드에 삽입한다.
const results = select('#results');
const filters = select('#filters');
const projects = {status:'loading', repos:[], language:'전체'};

function escapeText(value) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}

function projectCard({name, description, language, stargazers_count}) {
  return `<article>
    <h3><a href="https://github.com/20222002-ch/${encodeURIComponent(name)}">${escapeText(name)} ↗</a></h3>
    ${description ? `<p>${escapeText(description)}</p>` : ''}
    <span>${escapeText(language)} · ☆ ${Number(stargazers_count)}</span>
  </article>`;
}

function renderProjects() {
  const {status, repos, language} = projects;
  if (status === 'loading') {
    filters.replaceChildren();
    results.textContent = '프로젝트 로딩 중...';
  } else if (status === 'error') {
    results.innerHTML = '<div><p>프로젝트를 불러올 수 없습니다.</p><button class="btn">다시 시도</button></div>';
    results.querySelector('button').addEventListener('click', loadProjects);
  } else if (status === 'empty') {
    results.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    const visible = repos.filter(repo => language === '전체' || repo.language === language);
    results.innerHTML = visible.map(projectCard).join('');
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.language === language);
    });
  }
}

function createFilters() {
  const languages = new Set(projects.repos.map(repo => repo.language));
  ['전체', ...languages].forEach(language => {
    const button = document.createElement('button');
    button.textContent = language;
    button.dataset.language = language;
    filters.append(button);
  });
}

// 버튼이 다시 만들어져도 부모에 등록한 리스너 하나로 클릭을 처리한다.
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-language]');
  if (!button || !filters.contains(button)) return;
  projects.language = button.dataset.language;
  renderProjects();
});

async function loadProjects() {
  projects.status = 'loading';
  projects.language = '전체';
  projects.repos = [];
  renderProjects();
  try {
    const response = await fetch('https://api.github.com/users/20222002-ch/repos?sort=updated&direction=desc&per_page=100');
    if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
    const data = await response.json();
    projects.repos = data.map(repo => ({...repo, language:repo.language || '기타'}));
    projects.status = projects.repos.length ? 'success' : 'empty';
    if (projects.status === 'success') createFilters();
  } catch (error) {
    console.error(error);
    projects.status = 'error';
  }
  renderProjects();
}
loadProjects();

// 입력 중에는 해당 필드만, 제출할 때는 전체를 검사한다.
const form = select('form');
const fields = [...form.querySelectorAll('input, textarea')];
const feedback = form.querySelector('[role=status]');
const errors = {};

function validate(field) {
  const value = field.value.trim();
  const length = Array.from(value).length;
  let error = '';
  if (!value) error = '필수 입력 항목입니다.';
  else if (field.id === 'name' && (length > 50 || !/\p{L}/u.test(value))) {
    error = '이름은 문자를 한 글자 이상 포함해 50자 이내로 입력해 주세요.';
  }
  else if (field.id === 'message' && (length < 5 || length > 2000)) {
    error = '메시지는 5자 이상 2,000자 이하로 입력해 주세요.';
  }
  else if (field.type === 'email' && (field.validity.typeMismatch || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))) {
    error = '올바른 이메일 주소를 입력해 주세요.';
  }
  errors[field.id] = error;
  field.setAttribute('aria-invalid', Boolean(errors[field.id]));
  select(`#${field.id}-error`).textContent = errors[field.id];
}

fields.forEach(field => field.addEventListener('input', () => {
  feedback.textContent = '';
  validate(field);
}));

const sendButton = form.querySelector('button');

function setSending(sending) {
  sendButton.disabled = sending;
  sendButton.textContent = sending ? '전송 중…' : '문의 보내기 →';
  fields.forEach(field => { field.readOnly = sending; });
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (sendButton.disabled) return;
  feedback.textContent = '';
  fields.forEach(validate);
  const invalid = fields.find(field => errors[field.id]);
  if (invalid) {
    invalid.focus();
    return;
  }

  setSending(true);
  try {
    const data = new FormData(form);
    fields.forEach(field => data.set(field.name, field.value.trim()));
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      feedback.textContent = response.status === 429
        ? '전송 요청이 많습니다. 잠시 후 다시 시도해 주세요.'
        : '문의를 보내지 못했습니다. 입력 내용을 확인하고 다시 시도해 주세요.';
      return;
    }
    form.reset();
    feedback.textContent = '문의가 접수되었습니다. 감사합니다!';
  } catch {
    feedback.textContent = '전송 결과를 확인할 수 없습니다. 네트워크 연결을 확인해 주세요.';
  } finally {
    setSending(false);
  }
});

// 이름 전체를 접근성 이름으로 유지하고 시각적 텍스트만 순차적으로 표시한다.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const title = select('h1');
  const name = title.querySelector('span');
  const fullName = name.textContent;
  title.setAttribute('aria-label', "Hello, I'm " + fullName);
  let length = 1;
  name.textContent = fullName.slice(0, length);
  const timer = setInterval(() => {
    length += 1;
    name.textContent = fullName.slice(0, length);
    if (length === fullName.length) clearInterval(timer);
  }, 100);
}
