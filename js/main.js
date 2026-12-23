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

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = select('#motion');
const motionKey = 'codyssey-portfolio-motion';
let motionEnabled = false;
const revealObserver = new IntersectionObserver(entries => {
  let cardIndex = 0;
  entries.forEach(({target, intersectionRatio}) => {
    if (intersectionRatio < 0.2) return;
    revealObserver.unobserve(target);
    // 동시에 들어온 카드만 순서대로 표시한다. 한 장씩 스크롤할 때는 바로 시작한다.
    const delay = target.matches('article') ? Math.min(cardIndex++, 3) * 150 : 0;
    const show = () => target.classList.add('visible');
    if (delay) setTimeout(show, delay);
    else show();
  });
}, {threshold:0.2});

function revealOnFocus(event) {
  event.currentTarget.classList.add('visible', 'skip-motion');
}

function observeReveals(elements) {
  if (!motionEnabled) return;
  elements.forEach(element => {
    element.classList.add('reveal');
    if (element.matches('form, article')) {
      element.addEventListener('focusin', revealOnFocus, {once:true});
    }
    revealObserver.observe(element);
  });
}

// GitHub 응답은 텍스트로 이스케이프한 뒤 카드에 삽입한다.
const results = select('#results');
const filters = select('#filters');
const notice = select('#project-notice');
const cacheKey = 'codyssey-20222002-ch-missions-v2';
const githubUrl = 'https://api.github.com/users/20222002-ch/repos?sort=updated&direction=desc&per_page=100';
let retryCount = 0;
const projects = {status:'idle', repos:[], language:'전체'};

// GitHub 저장소 이름과 미션에서 실제로 구현한 내용을 연결한다.
const missions = {
  'codyssey-portfolio': {
    label: 'WEB',
    title: '반응형 웹 포트폴리오',
    summary: 'HTML, CSS, JavaScript로 지금 보고 있는 사이트를 만들었습니다. GitHub에서 프로젝트를 불러오고 선택한 언어에 따라 카드를 다시 그립니다.'
  },
  'codyssey-mission_3': {
    label: 'MISSION 03',
    title: '미니 NPU 시뮬레이터',
    summary: '십자가와 X 모양을 숫자 배열로 표현했습니다. 각 필터와 대응하는 값을 곱해 더한 점수(MAC)를 비교해 패턴을 구분합니다.'
  },
  'codyssey_mission2': {
    label: 'MISSION 02',
    title: 'Python 콘솔 퀴즈 게임',
    summary: '원하는 수만큼 문제를 중복 없이 뽑아 퀴즈를 풉니다. 직접 추가한 문제와 최고 점수를 JSON 파일에 저장해 다음 실행 때 불러옵니다.'
  },
  'codyssey_mission1': {
    label: 'MISSION 01',
    title: 'Docker 개발 환경 구성',
    summary: 'NGINX 웹 서버를 Docker 컨테이너로 실행했습니다. 포트 충돌을 해결하고 로컬에서 수정한 HTML이 서버에 반영되는지 확인했습니다.'
  }
};

function codysseyRepos(repos) {
  return repos.filter(({name}) => /^codyssey(?:[-_]|$)/i.test(name));
}

function escapeText(value) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}

function projectCard({name, description, language, stargazers_count}) {
  const {label = 'CODYSSEY', title = name, summary = description} = missions[name.toLowerCase()] || {};
  return `<article>
    <small>${escapeText(label)}</small>
    <h3><a href="https://github.com/20222002-ch/${encodeURIComponent(name)}">${escapeText(title)} ↗</a></h3>
    ${summary ? `<p>${escapeText(summary)}</p>` : ''}
    <span>${escapeText(language)} · ☆ ${Number(stargazers_count)}</span>
  </article>`;
}

function renderProjects() {
  const {status, repos, language} = projects;
  results.querySelectorAll('article').forEach(card => revealObserver.unobserve(card));
  if (status === 'loading') {
    filters.replaceChildren();
    results.textContent = retryCount ? 'GitHub에 다시 요청하는 중…' : '프로젝트 로딩 중...';
  } else if (status === 'error') {
    results.replaceChildren();
  } else if (status === 'empty') {
    results.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    const visible = repos.filter(repo => language === '전체' || repo.language === language);
    results.innerHTML = visible.map(projectCard).join('');
    observeReveals(results.querySelectorAll('article'));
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

function failureReason(response, error) {
  if (error.name === 'TimeoutError') return 'GitHub 응답 시간이 초과됐습니다.';
  if (!response) return 'GitHub에 연결할 수 없습니다. 네트워크 연결을 확인해 주세요.';
  const remaining = response.headers.get('X-RateLimit-Remaining');
  if (response.status === 429 || (response.status === 403 && remaining === '0')) {
    const reset = Number(response.headers.get('X-RateLimit-Reset')) * 1000;
    const when = reset > Date.now() ? new Date(reset).toLocaleTimeString('ko-KR') + ' 이후' : '잠시 후';
    return `GitHub API 요청 한도에 도달했습니다. ${when} 다시 시도해 주세요.`;
  }
  if (!response.ok) return `GitHub에서 요청을 처리하지 못했습니다 (HTTP ${response.status}).`;
  return 'GitHub 응답을 읽을 수 없습니다.';
}

function showNotice(message) {
  notice.innerHTML = '<p></p><button type="button" class="btn">다시 시도</button><a href="https://github.com/20222002-ch?tab=repositories">GitHub에서 보기 ↗</a>';
  notice.querySelector('p').textContent = message;
  notice.querySelector('button').addEventListener('click', () => {
    retryCount++;
    loadProjects();
  });
}

async function loadProjects() {
  if (projects.status === 'loading') return;
  notice.replaceChildren();
  projects.status = 'loading';
  projects.language = '전체';
  projects.repos = [];
  renderProjects();
  let cached;
  let response;
  try {
    cached = JSON.parse(localStorage.getItem(cacheKey));
    if (Array.isArray(cached?.repos)) cached.repos = codysseyRepos(cached.repos);
    else cached = null;
  } catch { cached = null; }

  try {
    // 짧은 시간에 새로고침해도 API 한도를 소모하지 않는다.
    if (!retryCount && cached && Date.now() - cached.savedAt < 600000) {
      projects.repos = cached.repos;
    } else {
      response = await fetch(githubUrl, {cache:'no-store', signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
      const data = await response.json();
      projects.repos = codysseyRepos(data).map(({name, language, description, stargazers_count}) =>
        ({name, language, description, stargazers_count}));
      try {
        localStorage.setItem(cacheKey, JSON.stringify({savedAt:Date.now(), repos:projects.repos}));
      } catch { /* 저장 공간이 부족해도 받은 목록은 표시한다. */ }
    }
    projects.status = projects.repos.length ? 'success' : 'empty';
  } catch (error) {
    try {
      const backup = await fetch('./projects.json', {signal:AbortSignal.timeout(4000)});
      if (backup.ok) {
        const snapshot = await backup.json();
        snapshot.repos = codysseyRepos(snapshot.repos);
        if (Array.isArray(snapshot.repos) && snapshot.repos.length &&
            (!cached?.repos.length || snapshot.savedAt > cached.savedAt)) cached = snapshot;
      }
    } catch { /* 오프라인에서는 브라우저에 저장된 목록만 사용한다. */ }
    if (cached?.repos.length) {
      projects.repos = cached.repos;
      projects.status = 'success';
    } else {
      projects.status = 'error';
      const reason = failureReason(response, error);
      const attempts = retryCount ? `재시도 ${retryCount}회 실패. ` : '';
      showNotice('프로젝트를 불러올 수 없습니다. ' + attempts + reason);
    }
  }
  projects.repos = projects.repos.map(repo => ({...repo, language:repo.language || '기타'}));
  if (projects.repos.length) createFilters();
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

// 전체 문장은 h1의 접근성 이름으로 유지하고, 화면의 두 줄만 순서대로 채운다.
const title = select('.hero h1');
const greeting = title.querySelector('b');
const heroName = title.querySelector('span');
const firstLine = greeting.textContent;
const secondLine = heroName.textContent;
let typingTimer;
let titleVisible = false;

function playTyping() {
  clearTimeout(typingTimer);
  let count = 0;
  function typeNext() {
    count++;
    const nameLength = Math.max(0, count - firstLine.length);
    greeting.textContent = firstLine.slice(0, count);
    heroName.textContent = secondLine.slice(0, nameLength);
    greeting.classList.toggle('cursor', nameLength === 0);
    heroName.classList.toggle('cursor', nameLength > 0);
    if (nameLength < secondLine.length) {
      typingTimer = setTimeout(typeNext, count === firstLine.length ? 380 : 145);
    }
  }
  typeNext();
}

select('#replay').addEventListener('click', playTyping);
select('#links a[href="#home"]').addEventListener('click', () => {
  if (titleVisible && motionEnabled) playTyping();
});
const heroObserver = new IntersectionObserver(([entry]) => {
  titleVisible = entry.intersectionRatio >= 0.6;
  if (titleVisible && motionEnabled) playTyping();
}, {threshold:0.6});

// 시스템에서 동작을 줄인 경우에만 이 사이트의 자동 재생을 따로 선택한다.
function applyMotion() {
  motionEnabled = !reducedMotion.matches || localStorage.getItem(motionKey) === 'on';
  document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
  motionButton.hidden = !reducedMotion.matches;
  motionButton.textContent = motionEnabled ? '애니메이션 끄기' : '애니메이션 켜기';
  revealObserver.disconnect();
  const targets = document.querySelectorAll('h2, #about img, #skills ul, form, #results article');
  targets.forEach(element => element.classList.remove('reveal', 'visible', 'skip-motion'));
  if (motionEnabled) {
    observeReveals(targets);
    if (titleVisible) playTyping();
  } else {
    clearTimeout(typingTimer);
    greeting.textContent = firstLine;
    heroName.textContent = secondLine;
    greeting.classList.remove('cursor');
    heroName.classList.remove('cursor');
  }
}

motionButton.addEventListener('click', () => {
  if (motionEnabled) localStorage.removeItem(motionKey);
  else localStorage.setItem(motionKey, 'on');
  applyMotion();
});
reducedMotion.addEventListener('change', applyMotion);
applyMotion();
heroObserver.observe(title);
