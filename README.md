# Chungho의 웹 포트폴리오

![HTML5](https://img.shields.io/badge/HTML5-B83E1D?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-5041A5?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-24292F?style=flat-square)

대전 코디세이 본 과정에서 HTML, CSS, JavaScript로 만든 반응형 포트폴리오입니다. 낮과 밤이 바뀌는 픽셀 풍경과 함께 자기소개, 기술 목록, GitHub 프로젝트, 문의 폼을 제공합니다.

[배포 사이트](https://20222002-ch.github.io/codyssey-portfolio/) · [GitHub 저장소](https://github.com/20222002-ch/codyssey-portfolio)

[화면 보기](#화면) · [트러블슈팅](#트러블슈팅) · [테스트 결과](#테스트-결과) · [학습 회고](#학습-회고)

**직접 확인하기** · [Projects](https://20222002-ch.github.io/codyssey-portfolio/#projects)에서 Python을 선택하면 미니 NPU 시뮬레이터와 퀴즈 게임만 남습니다. 전체를 누르면 추가 요청 없이 원래 목록이 복원됩니다.

## 실행과 파일별 역할

VS Code에서 저장소 폴더를 열고 `index.html`을 Live Server로 실행합니다. 별도 빌드 없이 GitHub Pages가 `main` 브랜치의 루트에서 사이트를 배포합니다.

```text
codyssey-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── projects.json       # API 요청 실패 시 사용할 공개 저장소 목록
├── images/             # 낮과 밤 풍경, 프로필
├── fonts/              # 웹 폰트와 라이선스
├── screenshots/        # README 화면 예시
├── .vscode/
│   └── extensions.json # Live Server 추천 설정
├── .nojekyll
└── README.md
```

- [index.html](index.html) — 콘텐츠의 의미와 읽는 순서, 메뉴의 이동 대상, 폼의 입력 항목을 정의합니다.
- [css/style.css](css/style.css) — 화면 너비와 테마에 따라 배치, 색상, 글꼴과 애니메이션을 조정합니다.
- [js/main.js](js/main.js) — 사용자 이벤트와 API 응답을 처리하고 변경된 상태를 화면에 반영합니다.
- [images](images)에는 픽셀 풍경과 프로필을, [fonts](fonts)에는 Space Grotesk와 Press Start 2P 글꼴 및 라이선스를 담았습니다.

### 파일 연결과 기능 분담

`index.html`은 `link`로 스타일시트를 연결하고 `script defer`로 HTML 파싱이 끝난 뒤 자바스크립트를 실행합니다. 예를 들어 HTML에 있는 `#links`에 JS의 `setMenu()`가 `active` 클래스를 붙이면 CSS의 `#links.active`가 세로 메뉴를 표시합니다.

`main.js` 안에서 테마는 `renderTheme()`, 탐색은 `setMenu()`와 `updateScroll()`, 저장소 요청과 표시는 `loadProjects()`와 `renderProjects()`, 문의 검증과 전송 상태는 `validate()`와 `setSending()`이 맡습니다.

## HTML 구조를 선택한 기준

첫 화면의 Hero는 `#home.hero`입니다. 인사말과 자기소개 아래에서 프로젝트 보기와 연락하기 버튼으로 해당 섹션에 바로 이동합니다.

콘텐츠가 페이지 전체에 속하는지, 한 주제를 이루는지, 따로 읽어도 의미가 통하는지를 기준으로 시맨틱 태그를 골랐습니다. 이렇게 구분하면 스크린 리더 사용자가 주요 탐색 영역과 본문을 구별하고 제목을 따라 이동할 수 있습니다.

| 태그 | 이 페이지에서 선택한 이유 |
| --- | --- |
| `header` | 로고와 테마 버튼은 모든 섹션에서 공통으로 쓰므로 페이지 상단에 모았습니다. |
| `nav` | Hero부터 Contact까지 이어지는 링크가 페이지의 주요 이동 경로이므로 탐색 영역으로 표시했습니다. |
| `main` | 반복해서 쓰는 메뉴와 하단 정보를 건너뛰고 포트폴리오 본문으로 바로 이동할 수 있도록 핵심 콘텐츠를 한 곳에 담았습니다. |
| `section` | 인사말, 소개, 기술, 프로젝트, 문의는 각각 제목과 목적이 있는 주제이므로 구분하고 메뉴에서 바로 찾도록 `id`를 부여했습니다. |
| `article` | 저장소 카드 하나만 따로 읽어도 이름과 링크, 언어, 스타 수를 이해할 수 있어 독립된 글로 표시했습니다. |
| `footer` | 저작권과 GitHub 링크는 특정 프로젝트가 아닌 페이지 전체에 관한 정보이므로 본문 뒤에 두었습니다. |

예를 들어 Projects 전체는 하나의 주제인 `section`입니다. 그 안에서 GitHub 응답을 받은 뒤 `projectCard()`가 만드는 각 카드는 목록 밖에서도 해당 저장소로 이동할 수 있어 독립된 `article`입니다. 버튼을 나란히 놓는 `.actions`처럼 배치만 필요한 곳은 `div`를 사용합니다.

## 반응형 설계와 테마

`width=device-width, initial-scale=1`은 초기 레이아웃 너비를 기기 화면의 CSS 픽셀 너비에 맞추고 배율을 1로 설정합니다. 따라서 너비가 390px인 휴대폰에서는 768px 미디어 쿼리가 적용되지 않고 모바일 기본 화면이 보입니다.

**모바일 퍼스트**로 좁은 화면의 기본 CSS를 간결하게 유지했습니다. 작은 화면에서 데스크톱 배치를 다시 덮어쓰는 중복 규칙을 줄이고, 첫 렌더링 때 넓은 화면용 배치 규칙은 적용하지 않습니다. 같은 스타일시트를 내려받으므로 미디어 쿼리만으로 전송량이 줄어들지는 않습니다.

| 뷰포트 너비 | 화면 변화 |
| --- | --- |
| 375px 미만 | 모바일 기본 배치에서 좌우 여백을 1rem, 첫 화면 버튼 간격을 10px로 조정합니다. 두 버튼이 들어갈 공간이 부족하면 다음 줄로 넘깁니다. |
| 375~767px | 햄버거 버튼으로 세로 메뉴를 열고 소개와 문의 영역을 한 열로 읽습니다. |
| 768~1023px | 가로 메뉴를 표시하고 소개와 문의 영역을 두 열로 나눕니다. |
| 1024px 이상 | 헤더 높이를 80px로 늘리고 메뉴 간격과 버튼 안쪽 여백을 넓힙니다. |

**초기 렌더링 예시** — Chrome에서 너비 320px일 때 문의 영역은 288px 한 열, 768px일 때는 약 273px와 355px 두 열로 표시됩니다. 소개와 문의는 기본 Grid의 자동 배치로 한 열을 구성하므로 모바일에서 두 영역을 각각 한 열로 되돌리는 CSS 선언이 필요 없습니다. 첫 화면의 열 수는 CSS가 결정하므로 자바스크립트로 화면 폭을 읽고 배치를 다시 변경하는 과정도 없습니다. 이 수치는 배치 측정값이며 로딩 시간은 측정하지 않았습니다.

- **Flexbox**는 한 축의 정렬에 적합합니다. 상단 메뉴는 한 줄이므로 로고의 오른쪽 여백을 `auto`로 두면 남는 공간을 흡수해 메뉴가 오른쪽에 정렬됩니다.
- **Grid**는 여러 줄의 카드가 같은 열 경계를 공유하도록 맞춥니다. `auto-fit`은 공간에 맞는 열 수를 정합니다. 공통 `.grid`의 285px 기준은 아래의 영역별 규칙으로 덮어씁니다.
  - Skills의 `ul.grid`는 `minmax(min(100%, 215px), 1fr)`을 사용합니다.
  - Projects의 `#results`는 뷰포트 너비가 1024px 미만일 때 `minmax(min(100%, 320px), 1fr)`을 사용합니다. 카드 영역이 320px보다 좁으면 그 너비에 맞춰 한 열로 표시합니다.
  - 1024px 이상에서는 Projects에 `minmax(40%, 1fr)`을 적용합니다. 카드가 2개 이상이면 두 열로 배치하고 한 개만 남으면 카드 너비를 최대 550px로 제한합니다.
- **CSS 변수**는 `:root`에 색상, 글꼴, 간격을 한 번 정의해 여러 곳에서 재사용합니다. `[data-theme="dark"]`에서 색상과 배경 이미지 변수만 바꾸면 같은 레이아웃에 야간 풍경을 적용할 수 있습니다.

| 적용 위치 | 배치와 변수의 역할 |
| --- | --- |
| 헤더와 첫 화면 | Flexbox로 메뉴와 버튼을 정렬합니다. `--header`는 헤더 높이와 앵커 이동 여백을 일치시키고 `--font`는 기본 글꼴을 정합니다. |
| Skills와 Projects | Grid로 기술 목록과 저장소 카드를 배치합니다. `--gap`은 카드 사이 간격, `--edge`는 테두리 색입니다. |
| Projects 필터 | Flexbox의 `flex-wrap`으로 버튼을 줄바꿈하고 `--accent`로 선택한 언어를 강조합니다. |
| Contact | Grid로 소개 문구와 폼을 배치합니다. `--error`는 오류 문구와 잘못 입력한 필드의 테두리에 함께 사용합니다. |

## 이벤트에서 화면까지

### Python 버튼으로 이해하는 DOM

DOM(Document Object Model)은 브라우저가 HTML을 읽어 만든 문서의 객체 구조입니다. [index.html](index.html)의 `#results`는 처음에 비어 있습니다. [js/main.js](js/main.js)의 `renderProjects()`가 여기에 프로젝트별 `article`을 넣으면 브라우저가 카드를 보여 줍니다.

현재 [전체 목록](screenshots/projects.png)에서 [Python 필터](screenshots/python-filter.png)를 누르면 다음 순서로 화면이 바뀝니다.

1. **선택** — `projects.language`가 `'전체'`에서 `'Python'`으로 바뀝니다.
2. **계산** — `filter()`가 원본 4개를 유지한 채 Python 프로젝트 2개를 새 배열에 담습니다.
3. **DOM 변경** — `results.innerHTML = visible.map(projectCard).join('')`이 기존 카드 4개를 새 카드 2개로 교체합니다. `setAttribute()`는 Python 버튼의 `aria-pressed`를 `true`로 바꿉니다.

개발자 도구의 Elements에서 `#results`를 펼친 뒤 전체와 Python을 번갈아 누르면 `article` 개수가 달라집니다. 이때 저장소의 HTML 파일은 그대로입니다.

### 이벤트를 연결하는 방법

`defer`로 HTML 파싱이 끝난 뒤 스크립트를 실행합니다. `querySelector`는 첫 번째 일치 요소를, `querySelectorAll`은 모든 일치 요소를 선택합니다.

**이벤트 리스너 분리** — HTML에 인라인 `onclick`을 넣지 않고 `addEventListener`로 동작을 연결합니다. 버튼 문구나 배치를 바꿔도 처리 코드는 `js/main.js`에서 관리할 수 있고, 같은 이벤트에 다른 동작을 추가해도 기존 리스너를 덮어쓰지 않습니다.

**직접 바인딩** — 처음부터 존재하는 테마 버튼과 햄버거 버튼에는 각각 `click` 리스너를 연결합니다. 세 입력란에는 `input` 리스너를 직접 연결해 수정한 필드만 검사합니다.

**이벤트 위임** — 언어 버튼은 API 응답에 따라 달라집니다. 클릭 이벤트가 부모로 전파되는 버블링을 이용해 `#filters`에 리스너 하나만 등록합니다. `event.target.closest('button[data-language]')`로 누른 버튼을 찾고 빈 공간 클릭은 무시합니다. 재시도 후 새 버튼이 생겨도 리스너를 다시 연결할 필요가 없습니다.

| 이벤트 | 상태 변경 | 화면을 바꾸는 함수 |
| --- | --- | --- |
| 테마 버튼 클릭 | `theme`을 전환하고 선택값을 `localStorage`에 저장 | `renderTheme()`이 `data-theme`과 버튼의 `aria-pressed`를 갱신합니다. |
| 첫 접속 또는 다시 시도 | `loadProjects()`가 `projects.status`를 요청 전후로 변경 | `renderProjects()`를 요청 직전과 처리 후에 호출해 진행 상황과 결과를 보여 줍니다. |
| 언어 버튼 클릭 | `projects.language`에 선택 언어를 저장 | `renderProjects()`가 카드 목록과 선택된 버튼을 함께 갱신합니다. |
| 문의 폼 입력 | `errors`에 해당 필드의 오류를 기록 | `validate()`가 필드 아래 문구와 `aria-invalid`를 갱신합니다. |

**테마 우선순위** — 직접 선택해 `localStorage`에 저장한 값이 시스템 설정보다 우선합니다. 저장값이 없으면 `prefers-color-scheme`을 따르고 시스템 변경도 즉시 반영합니다. 예를 들어 시스템이 어두운 모드여도 사용자가 밝은 모드를 선택하면 `renderTheme()`이 루트 요소에 `data-theme="light"`, 테마 버튼에 `aria-pressed="false"`를 설정합니다. 이후 새로고침하거나 시스템 테마를 바꿔도 밝은 모드가 유지됩니다.

## 프로젝트 요청과 상태 관리

Projects에는 대전 코디세이 관련 저장소만 표시합니다. GitHub 응답과 저장 목록에서 이름이 `codyssey-` 또는 `codyssey_`로 시작하거나 `codyssey`인 저장소를 대소문자 구분 없이 고릅니다. 이후 언어 필터를 만들기 때문에 전체 버튼도 코디세이 프로젝트만 보여 줍니다.

| 프로젝트 | 구현 내용 |
| --- | --- |
| [미션 01 · 개발 환경 구성](https://github.com/20222002-ch/Codyssey_mission1) | Docker에서 NGINX 실행, 포트와 파일 변경 확인 |
| [미션 02 · 콘솔 퀴즈 게임](https://github.com/20222002-ch/Codyssey_mission2) | 무작위 출제와 JSON 기록 저장 |
| [미션 03 · 미니 NPU 시뮬레이터](https://github.com/20222002-ch/Codyssey-mission_3) | 숫자 배열과 필터의 MAC 점수 비교 |
| [반응형 웹 포트폴리오](https://github.com/20222002-ch/codyssey-portfolio) | GitHub API와 언어 필터를 활용한 미션 목록 |

카드 제목과 설명은 `js/main.js`의 `missions`에 정리했습니다. 새 프로젝트의 설명을 아직 작성하지 않았다면 GitHub 이름과 설명을 사용합니다. 언어 필터는 GitHub가 집계한 대표 언어를 기준으로 합니다.

`projects` 객체에 요청 상태(`status`), 원본 목록(`repos`), 선택 언어(`language`)를 모았습니다. 화면에서 값을 다시 추측하지 않아도 되고, 같은 상태라면 `renderProjects()`가 같은 카드와 버튼을 표시합니다. 예를 들어 Python을 선택한 뒤 전체를 누르면 원본 목록에서 다시 그리므로 추가 요청이 없습니다.

`loadProjects()`는 `try`에서 `fetch`로 [GitHub 공개 저장소 API](https://api.github.com/users/20222002-ch/repos?sort=updated&direction=desc&per_page=100)를 호출하고 `await`로 응답과 JSON 변환을 기다립니다.

- **성공** — 응답에서 `codysseyRepos()`로 코디세이 저장소를 먼저 고릅니다. 한 개 이상 남으면 언어 필터와 카드를 만들고, 하나도 남지 않으면 빈 상태를 표시합니다.
- **실패** — HTTP 403 등은 `response.ok`로 감지해 오류를 던집니다. 요청이나 JSON 변환에 실패하면 브라우저와 [배포 시 저장한 공개 목록](projects.json) 중 더 최근에 저장된 비어 있지 않은 목록을 사용합니다.

### 화면을 다시 그리는 시점

상태를 바꾼 코드에서 직접 `renderProjects()`를 호출합니다. 요청할 때는 시작과 종료 시점에 각각 한 번, 언어를 선택할 때는 한 번 호출합니다.

```text
첫 접속 / 다시 시도 → loadProjects() → loading → renderProjects()
  ├─ 코디세이 저장소 있음 → success → createFilters() → renderProjects()
  ├─ 코디세이 저장소 없음 → empty   → renderProjects()
  └─ 요청 실패 → 저장 목록이 있으면 success, 없으면 error → renderProjects()

Python 클릭 → language = 'Python' → renderProjects()
  └─ #results 안의 article 교체 + Python 버튼만 aria-pressed="true"
```

| `status` | 조건과 화면 |
| --- | --- |
| `loading` | 선택 언어를 전체로 되돌리고 저장소 배열과 기존 필터 버튼을 비웁니다. 첫 요청에는 “프로젝트 로딩 중...”, 다시 시도할 때는 “GitHub에 다시 요청하는 중…”을 표시합니다. |
| `success` | 실시간 응답이나 저장된 목록으로 카드를 표시할 수 있으면 오류 안내 없이 언어 필터와 카드만 표시합니다. |
| `empty` | GitHub가 빈 배열을 반환하거나 다른 저장소만 반환해 코디세이 저장소가 0개이면 필터와 카드 없이 “표시할 프로젝트가 없습니다.”를 표시합니다. |
| `error` | API 요청에 실패하고 저장된 카드도 없을 때만 “프로젝트를 불러올 수 없습니다.”와 실패 원인, **다시 시도** 버튼, GitHub 링크를 표시합니다. |

새로고침할 때는 성공한 응답을 10분 동안 재사용합니다. 오류 화면에서는 GitHub가 알려 준 한도 초기화 시각을 현지 시간으로 표시합니다. 다시 시도를 누르면 새로 요청하고 카드를 표시할 수 있게 되면 오류 안내를 지웁니다.

### 선택한 언어로 카드를 그리는 순서

GitHub에 `sort=updated&direction=desc&per_page=100`으로 요청해 최근 업데이트 순으로 최대 100개를 받습니다. 언어가 없는 저장소는 기타로 분류합니다. 언어를 선택하면 이 목록에서 일치하는 항목만 추려서 기존 순서를 유지합니다.

1. `renderProjects()`에서 `filter`가 선택 언어에 맞는 저장소를 새 배열 `visible`에 담습니다. 전체를 선택하면 모든 항목을 통과시킵니다.
2. `visible.map(projectCard)`가 저장소별로 카드 HTML을 만듭니다. `projectCard`는 구조분해 할당으로 이름과 설명 등을 꺼내고 텍스트를 이스케이프한 뒤 템플릿 리터럴에 넣습니다.
3. `join('')`으로 합친 문자열을 `results.innerHTML`에 한 번에 반영합니다. 버튼 선택 상태는 새 배열이 필요 없으므로 `forEach`로 순회하며 갱신합니다.

## 메뉴와 스크롤 동작

- **햄버거 버튼** — `setMenu()`가 `active` 클래스와 `aria-expanded`를 함께 전환합니다. 다시 누르거나 메뉴 링크를 선택하거나 Esc를 누르면 닫힙니다.
- **섹션 이동** — 메뉴의 앵커 링크로 부드럽게 이동합니다. 고정 헤더 높이만큼 위쪽 여백을 두고 현재 섹션의 링크를 강조합니다.
- **헤더 배경** — 60px 이상 스크롤하면 배경색이 바뀌고 그림자가 생깁니다.
- **맨 위로 버튼** — 300px 이상에서 나타나며 누르면 첫 화면으로 이동합니다.
- **등장 효과** — Intersection Observer로 각 요소가 20% 이상 보이면 0.8초 동안 20px 위로 이동하며 선명해집니다. About 제목과 프로필 이미지는 0.2초 뒤에 시작합니다. Skills의 제목과 기술 목록, Projects의 제목과 카드, Contact의 제목과 폼도 각각 한 번씩 나타납니다. 시스템에서 동작 줄이기를 사용하면 기본적으로 자동 재생을 생략합니다.
- **애니메이션 켜기** — 동작 줄이기가 켜진 환경에서는 Hero 제목 아래에 이 버튼이 나타납니다. 누르면 타이핑과 스크롤 등장 효과가 켜지고 이 브라우저에 선택이 저장됩니다. 애니메이션 끄기를 누르면 다시 시스템 설정을 따릅니다.
- **프로젝트 카드** — 동시에 화면에 들어온 카드는 0.15초 간격으로 등장합니다(최대 지연 0.45초). 언어 필터를 바꾸면 새로 만든 카드에도 효과가 적용됩니다.
- **Hero 타이핑** — 제목의 60% 이상이 보이면 인사말과 이름을 한 글자씩 약 2.6초 동안 씁니다. 다른 섹션에서 돌아오면 다시 재생합니다. DAEJEON 옆 ↻ 버튼으로 언제든 직접 재생할 수 있습니다.

## 문의 폼 검사와 전송

세 필드 모두 앞뒤 공백을 제거한 뒤 검사하고 전송합니다. 공백만 있는 값은 필수 입력 오류로 처리합니다.

| 필드 | 검사 기준 |
| --- | --- |
| 이름 | 한글·영문 등 유니코드 문자 한 글자 이상을 포함하고 최대 50자까지 허용합니다. 숫자나 기호만 입력하면 오류를 표시합니다. |
| 이메일 | 브라우저의 이메일 형식 검사와 도메인에 점이 있는지 확인하는 정규식을 함께 적용합니다. |
| 메시지 | 5자부터 2,000자까지 허용합니다. 이름과 메시지는 `Array.from`으로 유니코드 코드 포인트를 셉니다. |

- **입력 중** — `input` 이벤트마다 화살표 함수가 수정한 필드만 `validate(field)`로 검사합니다. 예를 들어 `a@b`를 입력하면 이메일 아래 오류가 나타나고 `a@b.com`으로 고치면 즉시 사라집니다.
- **제출 시** — `submit`에서 `preventDefault()`로 페이지 이동을 막고 모든 필드를 다시 검사합니다. 공백만 입력한 필드나 잘못된 이메일이 있으면 첫 오류로 초점을 옮기고 전송을 중단합니다.
- **전송 중과 완료 후** — 유효한 값만 `FormData`로 묶어 Formspree로 보냅니다. `setSending(true)`로 중복 제출을 막고 접수 성공 시 폼을 비웁니다. 실패하면 입력값을 유지하고 `finally`에서 다시 입력할 수 있게 합니다. 성공 문구는 Formspree 접수를 뜻하며 메일 도착은 수신함에서 확인합니다.


## 문의 수신 설정

문의 폼은 Formspree의 Codyssey Portfolio에 연결되어 있습니다. 이름, 이메일, 메시지를 제출하면 인증된 수신 주소로 알림이 발송됩니다. 이 저장소를 복제해 사용할 때는 index.html의 form action을 본인 Formspree 폼의 공개 주소로 교체하세요.

## 트러블슈팅

아래는 이전 버전과 [수정된 버전](https://github.com/20222002-ch/codyssey-portfolio/tree/a77a201)을 Chrome에서 실행해 다시 촬영한 화면입니다. 사진을 누르면 원본 크기로 볼 수 있습니다.

### 1. Projects에서 카드가 사라지고 ‘다시 시도’를 눌러도 같은 오류가 나타남

**문제** · 방문자가 Projects를 열면 프로젝트 대신 “프로젝트를 불러올 수 없습니다.”라는 안내만 보였습니다. **다시 시도**를 눌러도 같은 화면으로 돌아와 어떤 프로젝트도 열 수 없었습니다.

| 수정 전 · 오류만 표시 | 수정 후 · 저장한 목록으로 카드 표시 |
| --- | --- |
| ![카드 없이 오류 문구와 다시 시도 버튼만 남은 Projects](screenshots/troubleshooting/api-before.png) | ![같은 403 응답에서도 언어 필터와 프로젝트 카드가 표시되는 화면](screenshots/troubleshooting/api-after.png) |

**원인 확인** · 실제 장애 당시 GitHub가 HTTP 403을 반환했고, 남은 요청 횟수를 나타내는 `X-RateLimit-Remaining` 값이 0이었습니다. [이전 버전](https://github.com/20222002-ch/codyssey-portfolio/tree/91079c4)에 같은 조건의 모의 응답을 적용했더니 첫 요청과 재시도 요청이 모두 발생했지만 두 번 다 거절됐습니다.

**수정과 검증** · 성공한 응답을 10분간 재사용하고, 요청이 실패하면 브라우저와 [저장 파일](projects.json)에서 가장 최근의 비어 있지 않은 목록을 찾도록 했습니다. 같은 모의 403에서 카드가 **0개에서 4개**로 늘었습니다. 위 사진은 첫 줄만 보여 줍니다. 저장 목록은 최신 변경 사항이 늦게 반영될 수 있습니다. 저장된 카드도 없을 때는 오류와 재시도 버튼을 표시합니다.

[저장 목록과 재시도 구현](https://github.com/20222002-ch/codyssey-portfolio/commit/6e86c40) · [오류 표시 조건 수정](https://github.com/20222002-ch/codyssey-portfolio/commit/95c626c)

### 2. 첫 화면의 인사말과 스크롤 애니메이션이 재생되지 않음

**문제** · 사이트를 열자마자 “Hello, I'm Chungho”가 완성된 채로 보였습니다. 아래로 스크롤해도 카드가 순서대로 나타나지 않았고, 강력 새로고침을 해도 같았습니다. 기존 ↻ 버튼으로는 인사말만 다시 재생할 수 있었습니다.

| 수정 전 · 자동 재생을 켤 방법이 없음 | 수정 후 · 자동 재생을 켜고 이름이 입력되는 순간 |
| --- | --- |
| ![인사말이 처음부터 완성돼 있고 자동 재생 설정이 없는 화면](screenshots/troubleshooting/motion-before.png) | ![애니메이션을 켠 직후 이름이 Ch까지 입력되고 끄기 버튼이 보이는 화면](screenshots/troubleshooting/motion-after.png) |

**원인 확인** · 이 PC의 Chrome에서 `matchMedia('(prefers-reduced-motion: reduce)').matches`가 `true`였습니다. [이전 버전](https://github.com/20222002-ch/codyssey-portfolio/tree/ddf43a3)은 시스템의 동작 줄이기 설정을 감지해 두 효과를 모두 생략했습니다. 자동 재생을 허용한 환경에서만 테스트할 때는 이 차이가 드러나지 않았습니다.

**수정과 검증** · 시스템 설정은 유지하고 [애니메이션 켜기](screenshots/motion.png) 버튼을 추가했습니다. 두 사진 모두 동작 줄이기를 켠 390px 화면입니다. 오른쪽은 버튼을 누른 직후라서 **애니메이션 끄기**가 보입니다. 새로고침 후에도 선택이 유지되고, 끄면 다시 자동 재생이 멈추는 것을 확인했습니다. [관련 변경](https://github.com/20222002-ch/codyssey-portfolio/commit/2be850c)

### 3. 코디세이 미션 사이에 개인 저장소와 무관한 언어 필터가 섞임

**문제** · Projects에서 **전체**를 선택하면 개인 학습용 `study`와 게임 저장소까지 보였습니다. 코디세이 미션에 없는 C# 버튼도 나타나 방문자가 어떤 작업이 교육 과정의 결과물인지 구분하기 어려웠습니다.

| 수정 전 · 첫 줄 오른쪽에 개인 저장소 study 표시 | 수정 후 · 코디세이 프로젝트 4개만 표시 |
| --- | --- |
| ![수정 전 8개 중 앞의 네 카드와 C# 및 기타 필터](screenshots/troubleshooting/filter-before.png) | ![포트폴리오, NPU 시뮬레이터, 퀴즈 게임, 개발 환경 구성 카드와 해당 언어 필터](screenshots/troubleshooting/filter-after.png) |

**원인 확인** · [이전 버전](https://github.com/20222002-ch/codyssey-portfolio/tree/95c626c)은 GitHub 사용자 API가 반환한 모든 공개 저장소에서 카드와 언어 버튼을 만들었습니다.

**수정과 검증** · `codysseyRepos()`로 코디세이 이름 규칙에 맞는 저장소를 먼저 고른 뒤, 그 목록으로 카드와 언어 버튼을 함께 만듭니다. 두 버전에 [동일한 공개 저장소 8개](https://github.com/20222002-ch/codyssey-portfolio/blob/95c626c/projects.json)를 모의 응답으로 제공했습니다. 수정 후에는 **8개 중 4개**만 남았고, C#과 기타 버튼도 사라졌습니다. [관련 변경](https://github.com/20222002-ch/codyssey-portfolio/commit/805cd9c)

### 4. 작은 휴대폰 화면에서 ‘프로젝트 보기’만 두 줄로 접힘

**문제** · 너비 320px에서 첫 화면의 ‘프로젝트 보기’는 두 줄, ‘연락하기’는 한 줄로 표시됐습니다. 왼쪽 버튼만 24px 더 높아 두 버튼의 위아래 경계가 어긋났습니다.

| 수정 전 · 74px와 50px | 수정 후 · 두 버튼 모두 50px |
| --- | --- |
| ![프로젝트 보기 문구가 두 줄로 접혀 왼쪽 버튼만 높아진 화면](screenshots/troubleshooting/buttons-before.png) | ![두 버튼 모두 한 줄로 표시되고 위아래가 정렬된 화면](screenshots/troubleshooting/buttons-after.png) |

**원인 확인** · [이전 버전](https://github.com/20222002-ch/codyssey-portfolio/tree/0afda62)에서는 좁은 화면에서도 버튼 안쪽 여백과 버튼 사이 간격이 그대로였습니다. 긴 문구가 먼저 줄바꿈되면서 두 버튼 높이가 달라졌습니다.

**수정과 검증** · 375px 미만에서는 버튼 사이 간격을 14px에서 10px로 줄이고 좌우 여백을 좁혔습니다. `align-items: stretch`로 같은 줄의 높이를 맞추고, 공간이 더 좁아지면 버튼 자체를 다음 줄로 넘깁니다. 320px와 375px에서 모두 두 버튼의 높이가 50px로 일치했습니다. [관련 변경](https://github.com/20222002-ch/codyssey-portfolio/commit/91079c4)

## 테스트 결과

Chrome 159에서 [배포본 a77a201](https://github.com/20222002-ch/codyssey-portfolio/tree/a77a201)을 열고 확인했습니다. 화면 너비는 브라우저 뷰포트를 조절해 재현했습니다. 외부 서비스의 응답을 모의로 제공한 항목은 표에 표시했습니다.

| 항목 | 확인한 조건 | 결과 |
| --- | --- | --- |
| 반응형 | 280, 320, 360, 374, 375, 390, 767, 768, 1023, 1024, 1440px | 11개 너비에서 가로 넘침 없음. 768px부터 가로 메뉴 표시 |
| 탐색 | 390px에서 메뉴 열기와 Esc, 스크롤 59→60px 및 299→300px | 메뉴 닫힘, 헤더 배경과 맨 위로 버튼이 각 경계에서 전환됨 |
| 테마 | 시스템 다크 모드 적용 후 사이트에서 밝은 모드를 선택하고 새로고침 | 시스템 변경 반영 후 사용자 선택 유지 |
| 애니메이션 | PC 기본 설정과 동작 줄이기 켜짐·꺼짐, 사이트에서 켜기와 끄기 | 타이핑 진행, 카드의 투명도 변화, 선택 저장 및 해제 확인 |
| 필터와 캐시 | 코디세이 4개와 무관한 저장소 1개가 섞인 모의 응답 | 전체 4개, Python 2개, HTML 1개, JavaScript 1개. 필터 변경과 즉시 새로고침 때 추가 API 요청 없음 |
| 장애 복구 | 모의 403과 저장 목록 유무, 재시도 후 정상 응답 | 저장 목록이 있으면 카드 4개 표시. 없으면 오류 표시 후 재시도로 복구 |
| 빈 상태 | 코디세이와 무관한 저장소만 담은 모의 응답 | “표시할 프로젝트가 없습니다.” 표시 |
| 입력 검사 | 빈 폼, 숫자만 있는 이름, 이름 50·51자, 이메일 형식, 메시지 4·5·2,000·2,001자 | 각 경계에서 유효성 상태 전환 확인. 빈 폼 전송 요청 0건 |
| 문의 전송 | 모의 429와 200 응답, 처리 중 중복 제출 | 429에서 입력 유지, 200에서 초기화. 두 시도에 요청은 총 2건 |

**실제 메일 수신 기록** · 이전 연동 테스트에서 배포된 문의 폼으로 한 건을 보냈습니다. Formspree의 HTTP 200 응답과 Gmail 받은편지함의 `New submission from Codyssey Portfolio` 메일을 각각 확인했습니다. 이번 재검사에서는 모의 응답을 사용해 추가 메일을 보내지 않았습니다.

## 학습 회고

**같은 화면에도 여러 원인이 있을 수 있습니다.** 재시도 버튼을 눌렀는데 화면이 그대로라면 클릭이 전달되지 않았거나 요청이 다시 실패했을 수 있습니다. 이번에는 클릭 후 요청이 발생했는지, 서버가 어떤 응답을 보냈는지, 마지막에 어떤 상태를 화면에 그렸는지 순서대로 확인해 원인을 찾았습니다.

**원본 데이터와 선택 상태를 분리하면 화면을 되돌리기 쉽습니다.** Python을 선택할 때 원본 배열은 그대로 두고 `projects.language`만 바꿉니다. `renderProjects()`가 같은 상태에서 카드와 선택 버튼을 함께 갱신하므로 전체를 다시 눌러도 서버에 요청할 필요가 없습니다.

**다음 개선점** · 저장 목록은 API 장애 중에도 카드를 보여 주지만 새 미션이 늦게 반영될 수 있습니다. 마지막 갱신 시각을 확인할 수 있게 하면 사용자가 목록의 최신 여부를 판단할 수 있습니다.

## 화면

### 데스크톱
![데스크톱 첫 화면](screenshots/desktop.png)

### 모바일
<img src="screenshots/mobile.png" width="390" alt="모바일 첫 화면">

### 다크 모드
![야간 풍경과 다크 모드](screenshots/dark.png)

### About Me

![대학교와 대전 코디세이 본 과정을 병행하는 Chungho의 자기소개](screenshots/about.png)

### 동작 줄이기 환경의 첫 화면

<img src="screenshots/motion.png" width="390" alt="시스템에서 동작 줄이기를 켰을 때 Hero 아래에 나타나는 애니메이션 켜기 버튼">

### 코디세이 프로젝트 전체

![전체 필터에서 보이는 코디세이 프로젝트 네 개](screenshots/projects.png)

### Python 필터 적용

![Python을 선택하면 미니 NPU 시뮬레이터와 콘솔 퀴즈 게임만 남는 화면](screenshots/python-filter.png)

### 모바일 메뉴

<img src="screenshots/mobile-menu.png" width="390" alt="햄버거 버튼으로 Hero부터 Contact까지 다섯 개의 링크를 펼친 화면">

### 문의 폼 유효성 검사

![빈 이름과 메시지, 이메일 형식 오류를 각 입력란 아래 표시한 화면](screenshots/contact-validation.png)

### 문의 접수 성공

아래 화면은 Formspree의 성공 응답을 모의로 재현해 촬영했습니다. 입력란이 비워지고 접수 안내가 표시됩니다.

![문의 접수 성공 문구와 초기화된 입력란](screenshots/contact-success.png)
