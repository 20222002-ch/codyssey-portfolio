# Chungho의 코디세이 포트폴리오

대전 코디세이에서 만든 프로젝트를 모은 사이트입니다. 카드를 누르면 각 미션의 코드와 작업 기록을 볼 수 있습니다.

**[사이트 열기](https://20222002-ch.github.io/codyssey-portfolio/)** · [프로젝트 바로 보기](https://20222002-ch.github.io/codyssey-portfolio/#projects) · [문제 해결 과정](#트러블슈팅)

[![낮 풍경과 인사말이 있는 포트폴리오 첫 화면](screenshots/desktop.png)](https://20222002-ch.github.io/codyssey-portfolio/)

## 직접 해 보기

| 해 볼 일 | 화면에서 확인할 수 있는 변화 |
| --- | --- |
| Projects에서 **Python** 선택 | 퀴즈 게임과 미니 NPU 시뮬레이터만 남습니다. **전체**를 누르면 모든 미션이 다시 보입니다. |
| 오른쪽 위 **달 버튼** 클릭 | 배경이 밤 풍경으로 바뀝니다. 새로고침해도 선택이 유지됩니다. |
| 모바일에서 **☰** 누르기 | 원하는 섹션으로 바로 이동할 수 있는 메뉴가 열립니다. |
| Contact에서 이메일을 잘못 입력하기 | 입력란 아래에 오류가 표시됩니다. 올바르게 고치면 안내가 사라집니다. |

**문의 보내기**를 누르면 입력한 이름, 이메일, 메시지가 Formspree를 통해 실제로 전달됩니다.

<details>
<summary>모바일, 다크 모드, 자기소개 화면 보기</summary>

| 모바일 첫 화면 | 메뉴를 연 화면 | 동작 줄이기 설정이 켜진 화면 |
| --- | --- | --- |
| ![모바일 첫 화면](screenshots/mobile.png) | ![모바일 메뉴](screenshots/mobile-menu.png) | ![애니메이션 켜기 버튼](screenshots/motion.png) |

![밤 풍경으로 바뀐 첫 화면](screenshots/dark.png)
![대학과 코디세이 과정을 병행하는 Chungho의 소개](screenshots/about.png)

</details>

## 어떻게 만들었나요?

외부 라이브러리 없이 **HTML, CSS, JavaScript**로 만들고 GitHub Pages에 배포했습니다.

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 제목, 메뉴, 프로젝트 목록, 문의 폼의 자리를 정합니다. |
| [css/style.css](css/style.css) | 화면 크기와 테마에 맞게 배치와 색상을 바꿉니다. |
| [js/main.js](js/main.js) | 버튼 클릭을 처리하고 GitHub에서 가져온 프로젝트를 보여 줍니다. |

내 컴퓨터에서 보려면 VS Code에서 폴더를 열고 `index.html`을 **Live Server**로 실행합니다. 복제한 사이트에서 문의를 받으려면 `form`의 `action`을 본인 Formspree 주소로 바꾸세요.

<details>
<summary>Python 버튼을 누르면 카드가 어떻게 바뀌나요? · DOM과 이벤트</summary>

**DOM**은 브라우저가 HTML을 읽고 제목, 버튼, 카드 등을 부모와 자식 관계로 정리한 구조입니다. JavaScript는 이 구조에서 필요한 부분을 찾아 바꿉니다.

| 전체를 선택하면 4개 | Python을 선택하면 2개 |
| --- | --- |
| ![코디세이 전체 목록](screenshots/projects.png) | ![Python 프로젝트 두 개](screenshots/python-filter.png) |

1. **클릭** · 버튼을 누르면 부모인 `#filters`가 클릭을 감지합니다.
2. **상태 변경** · 선택한 언어를 기억하는 `projects.language`가 `Python`으로 바뀝니다.
3. **화면 변경** · `renderProjects()`가 `filter()`로 Python 저장소를 고르고 `map()`으로 카드를 만듭니다. `#results`의 `innerHTML`을 교체하고 선택한 버튼만 강조합니다.

원본 목록은 그대로 남아 있어 **전체**를 누를 때 GitHub에 다시 요청할 필요가 없습니다.

**버튼에 동작을 연결하는 두 가지 방법**

- 테마 버튼은 처음부터 있으므로 `querySelector()`로 찾아 `addEventListener()`로 직접 연결합니다. HTML에 `onclick`을 쓰지 않아 버튼 모양과 동작을 따로 관리할 수 있습니다.
- 언어 버튼은 데이터를 받은 뒤 생깁니다. 클릭이 부모까지 전달되는 성질을 이용해 부모에 한 번만 연결합니다. 이를 **이벤트 위임**이라고 합니다.

</details>

<details>
<summary>어떤 HTML 태그를 쓰고, 화면 크기에 따라 어떻게 배치했나요?</summary>

| 태그 | 선택한 기준 |
| --- | --- |
| `header`, `nav` | 모든 화면에서 쓰는 상단 영역과 그 안의 이동 메뉴를 구분합니다. |
| `main`, `section` | 본문을 한곳에 두고 소개, 기술, 프로젝트, 문의처럼 주제가 바뀌면 나눕니다. |
| `article` | 카드 하나만 따로 읽어도 어떤 프로젝트인지 알 수 있어 독립된 글로 표시합니다. |
| `footer` | 페이지 전체에 해당하는 저작권과 GitHub 링크를 담습니다. |

**모바일 퍼스트** · `width=device-width, initial-scale=1`로 기기 너비에 맞춰 시작합니다. 작은 화면은 기본 한 열을 써서 데스크톱용 배치를 다시 덮어쓰는 규칙을 줄였습니다.

- **375px 미만**에서는 버튼 간격을 줄입니다. **768px부터** 가로 메뉴와 두 열짜리 소개·문의 영역을 표시합니다. **1024px부터** 헤더와 버튼을 키웁니다.
- **Flexbox**는 메뉴를 한 줄로 정렬할 때 씁니다. **Grid**는 여러 줄의 카드가 같은 열에 맞춰지도록 합니다. `auto-fit`과 `minmax`로 기술 목록은 215px, 프로젝트는 320px을 기준으로 열을 나눕니다. 1024px부터 프로젝트의 최소 열 너비는 40%입니다.
- **CSS 변수**는 반복되는 색, 글꼴, 간격을 `:root`에 모아 둡니다. `renderTheme()`이 `data-theme`을 바꾸면 색과 풍경이 함께 바뀝니다. 저장한 선택이 있으면 우선 적용하고 없으면 시스템 설정을 따릅니다.

</details>

<details>
<summary>GitHub가 응답하지 않으면 어떻게 되나요?</summary>

`loadProjects()`는 `fetch`와 `await`로 [공개 저장소](https://api.github.com/users/20222002-ch/repos?sort=updated&direction=desc&per_page=100)를 최근 업데이트 순으로 최대 100개 받습니다. 이름이 `codyssey`이거나 `codyssey-`, `codyssey_`로 시작하는 저장소만 남깁니다. 대소문자는 구분하지 않습니다.

| 상황 | 화면에 보이는 내용 |
| --- | --- |
| 요청 중 | 처음에는 “프로젝트 로딩 중...”, 재시도할 때는 “GitHub에 다시 요청하는 중…” |
| 목록을 받음 | 언어 필터와 프로젝트 카드 |
| 응답에 코디세이 저장소가 없음 | “표시할 프로젝트가 없습니다.” |
| 요청 실패 | 브라우저 또는 [저장 파일](projects.json)의 목록을 표시합니다. 둘 다 없으면 오류와 **다시 시도** 버튼을 표시합니다. |

HTTP 403 등은 `response.ok`로 확인하고 `catch`에서 연결 오류와 함께 처리합니다. 요청 상태, 원본 목록, 선택 언어를 `projects`에 모아 두고 요청 시작과 종료, 필터 선택 때마다 `renderProjects()`로 화면을 갱신합니다.

</details>

<details>
<summary>스크롤과 타이핑 효과는 언제 시작되나요?</summary>

- **60px** 내려가면 헤더 배경이 바뀌고, **300px**부터 맨 위로 가는 버튼이 나타납니다.
- **Intersection Observer**로 요소가 **20%** 이상 보이는지 확인합니다. 제목, 프로필, 기술 목록, 프로젝트 카드, 문의 폼이 0.8초 동안 나타납니다. 함께 보이는 카드는 0.15초 간격으로 등장합니다.
- 첫 화면 제목이 **60%** 이상 보이면 타이핑이 시작됩니다. **↻**로 다시 볼 수 있습니다.
- 시스템에서 동작 줄이기를 켰다면 자동 재생을 생략합니다. **애니메이션 켜기**를 누르면 이 사이트에서만 효과를 켤 수 있습니다.

</details>

<details>
<summary>문의 폼은 입력값을 어떻게 검사하나요?</summary>

입력할 때는 수정한 칸만, 제출할 때는 세 칸 모두 검사합니다. 앞뒤 공백을 빼고 이름은 문자를 포함해 50자 이내, 이메일은 `name@example.com` 형식, 메시지는 5~2,000자여야 합니다.

| 입력 오류 | 접수 성공 예시 · 모의 응답 |
| --- | --- |
| ![입력란 아래 오류 안내](screenshots/contact-validation.png) | ![접수 후 비워진 입력란](screenshots/contact-success.png) |

`submit`에서 `preventDefault()`로 페이지 이동을 막습니다. 전송 중에는 버튼을 잠그고, 성공하면 폼을 비웁니다. 실패하면 작성한 내용을 유지합니다.

</details>

## 트러블슈팅

증상을 누르면 수정 전후 화면과 해결 과정을 볼 수 있습니다.

<details>
<summary>프로젝트가 사라지고 다시 시도를 눌러도 같은 오류가 떴어요</summary>

| 수정 전 · 오류만 표시 | 수정 후 · 저장한 카드 표시 |
| --- | --- |
| ![오류만 표시](screenshots/troubleshooting/api-before.png) | ![저장한 카드 표시](screenshots/troubleshooting/api-after.png) |

GitHub 요청 한도를 모두 써서 다시 눌러도 HTTP 403이 돌아왔습니다. 성공한 목록을 10분간 재사용하고, 요청이 막히면 저장된 목록을 보여 주도록 바꿨습니다. 저장 목록에는 최근 변경이 늦게 반영될 수 있습니다.

같은 403 응답을 재현했을 때 카드가 0개에서 4개로 늘었습니다. [수정 코드 보기](https://github.com/20222002-ch/codyssey-portfolio/commit/95c626c)

</details>

<details>
<summary>새로고침해도 첫 화면의 글자가 움직이지 않았어요</summary>

| 수정 전 · 글자가 한 번에 표시됨 | 수정 후 · 애니메이션을 켠 직후 |
| --- | --- |
| ![글자가 한 번에 표시됨](screenshots/troubleshooting/motion-before.png) | ![애니메이션을 켠 직후](screenshots/troubleshooting/motion-after.png) |

PC의 동작 줄이기 설정 때문에 자동 재생이 꺼져 있었습니다. 시스템 설정은 유지하고 사이트에서만 효과를 켜는 버튼을 추가했습니다.

390px 화면에서 버튼을 누르면 타이핑이 시작되고 새로고침 후에도 선택이 유지됐습니다. [수정 코드 보기](https://github.com/20222002-ch/codyssey-portfolio/commit/2be850c)

</details>

<details>
<summary>코디세이 미션 사이에 개인 프로젝트가 섞였어요</summary>

| 수정 전 · 개인 저장소 study와 C# 필터 | 수정 후 · 코디세이 미션만 표시 |
| --- | --- |
| ![개인 저장소 study와 C# 필터](screenshots/troubleshooting/filter-before.png) | ![코디세이 미션만 표시](screenshots/troubleshooting/filter-after.png) |

GitHub에서 받은 모든 저장소를 그대로 표시하고 있었습니다. 코디세이 저장소를 먼저 고른 뒤 그 목록으로 카드와 필터를 함께 만듭니다.

같은 저장소 8개를 넣어 비교하니 코디세이 4개만 남고 C#과 기타 버튼이 사라졌습니다. [수정 코드 보기](https://github.com/20222002-ch/codyssey-portfolio/commit/805cd9c)

</details>

<details>
<summary>작은 화면에서 ‘프로젝트 보기’만 두 줄로 접혔어요</summary>

| 수정 전 · 버튼 높이 74px와 50px | 수정 후 · 두 버튼 모두 50px |
| --- | --- |
| ![버튼 높이 74px와 50px](screenshots/troubleshooting/buttons-before.png) | ![두 버튼 모두 50px](screenshots/troubleshooting/buttons-after.png) |

너비 320px에서 버튼 여백 때문에 긴 문구가 두 줄이 됐습니다. 375px 미만에서 간격을 줄이고 같은 줄의 두 버튼 높이를 맞췄습니다.

320px와 375px에서 두 버튼 모두 한 줄로 표시됐습니다. [수정 코드 보기](https://github.com/20222002-ch/codyssey-portfolio/commit/91079c4)

</details>

## 테스트 결과

Chrome에서 모바일과 데스크톱 화면을 확인했습니다. GitHub와 문의 폼의 오류는 모의 응답으로 재현했습니다.

<details>
<summary>확인한 항목과 결과 보기</summary>

| 확인한 항목 | 결과 |
| --- | --- |
| 280~1440px, 11개 화면 너비 | 가로 넘침 없이 표시됐고 768px부터 가로 메뉴가 나타났습니다. |
| 메뉴와 스크롤 | Esc로 메뉴가 닫히고 60px와 300px에서 각각 배경과 버튼이 바뀌었습니다. |
| 테마와 애니메이션 | 새로고침 후에도 선택이 유지됐습니다. |
| 프로젝트 필터 | 전체 4개, Python 2개, HTML 1개, JavaScript 1개가 표시됐습니다. |
| GitHub 오류 | 저장된 목록이 없을 때 재시도 버튼이 나타났고 정상 응답 후 카드가 복원됐습니다. |
| 문의 폼 | 잘못된 입력과 중복 제출을 막았습니다. 모의 429 응답에서는 내용을 유지하고 200에서는 비웠습니다. |

별도 실제 전송 테스트에서 Formspree의 접수 응답과 Gmail 받은편지함에 도착한 메일 한 건을 확인했습니다.

</details>

## 배운 점

다시 시도를 눌러도 같은 화면이 보였을 때, 버튼 클릭부터 서버 응답까지 차례로 확인했습니다. 요청은 정상적으로 나갔고 GitHub가 다시 거절한 것이었습니다. 이 경험을 통해 **사용자 행동 → 데이터 변화 → 화면 갱신**을 나눠 살펴보는 방법을 배웠습니다.
