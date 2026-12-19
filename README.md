# Chungho의 웹 포트폴리오

대전 코디세이 본 과정에서 HTML, CSS, JavaScript로 만든 반응형 포트폴리오입니다. 낮과 밤이 바뀌는 픽셀 풍경과 함께 자기소개, 기술 목록, GitHub 프로젝트, 문의 폼을 제공합니다.

[배포 사이트](https://20222002-ch.github.io/codyssey-portfolio/) · [GitHub 저장소](https://github.com/20222002-ch/codyssey-portfolio)

## 실행과 구조

VS Code에서 저장소 폴더를 열고 Live Server 확장으로 index.html을 실행합니다. 설치할 패키지나 빌드 단계는 없습니다. GitHub Pages는 main 브랜치의 루트에서 배포합니다.

- [index.html](index.html)에서 header와 nav로 탐색 영역을 구분하고 main 안에 주제별 section을 배치했습니다. 각 저장소는 독립적인 링크와 정보를 담은 article입니다.
- [css/style.css](css/style.css)에서 한 줄로 정렬하는 메뉴에는 Flexbox를, 여러 행과 열에 걸친 카드에는 Grid와 auto-fit, minmax를 사용했습니다. 모바일을 기본으로 768px부터 가로 메뉴를 표시하고 1024px부터 간격과 버튼 크기를 늘립니다.
- [js/main.js](js/main.js)는 defer로 불러옵니다. querySelector로 요소 하나를 찾고 querySelectorAll로 여러 요소를 선택합니다. addEventListener로 클릭이나 입력이 발생할 때 실행할 함수를 연결합니다.
- images에는 직접 구성한 픽셀 이미지, fonts에는 Space Grotesk와 Press Start 2P 웹 폰트 및 라이선스가 있습니다.

## 이벤트에서 화면까지

| 이벤트 | 변경하는 상태 | 화면 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | theme을 변경하고 localStorage에 저장 | renderTheme이 data-theme을 설정하면 CSS 변수로 색과 풍경이 바뀝니다. 저장값이 없으면 시스템 설정을 따릅니다. |
| 첫 접속 또는 재시도 | projects.status가 loading에서 success, empty, error 중 하나로 변경 | renderProjects가 로딩 문구, 카드, 빈 목록 또는 재시도 버튼을 표시합니다. |
| 언어 버튼 클릭 | projects.language 변경 | filter로 언어가 일치하는 저장소를 고르고 map으로 카드 HTML을 만듭니다. |
| 폼 입력과 제출 | errors에 필드별 오류를 기록하고 전송 중에는 제출 버튼을 비활성화 | 필드 아래 오류와 aria-invalid를 갱신합니다. submit에서 preventDefault로 페이지 이동을 막고 Formspree에 전송합니다. 접수에 성공하면 폼을 비우고 실패하면 입력값을 유지합니다. |

loadProjects는 async 함수로 [GitHub 공개 저장소 API](https://api.github.com/users/20222002-ch/repos?sort=updated&per_page=100)를 fetch로 요청합니다. await로 응답과 JSON 변환을 차례로 기다리며 최근 수정한 저장소를 최대 100개 표시합니다. HTTP 403 같은 실패 응답은 response.ok로 확인하고 오류를 던져 네트워크 오류와 함께 catch에서 처리합니다. 인증 없는 요청은 시간당 60회로 제한될 수 있습니다.

projectCard에서는 구조분해 할당으로 이름과 언어 등 필요한 값만 꺼냅니다. 화살표 함수는 배열 각 항목의 처리나 이벤트에 사용할 짧은 함수를 정의할 때 사용합니다. forEach는 각 필드에 입력 이벤트를 연결하는 등 새 배열이 필요 없는 작업에 사용합니다.

## 동작 확인

- 60px 이상 스크롤하면 헤더 배경이 바뀌고 300px 이상에서 맨 위로 버튼이 표시됩니다.
- Intersection Observer의 threshold는 0.2입니다. 제목과 프로필 등이 보일 때 등장 효과를 적용합니다. 동작 줄이기 설정에서는 타이핑과 등장 효과를 생략합니다.
- 작은 화면에서 메뉴를 열고 Projects로 이동합니다. 언어를 선택한 뒤 전체를 누르면 원래 목록이 복원됩니다.
- 빈 폼을 제출하거나 이메일에 a@b를 입력하면 오류가 표시됩니다. 수신 주소가 설정되면 유효한 입력은 FormData로 묶어서 fetch로 전송합니다. 성공 문구는 Formspree의 접수를 뜻하며 메일 도착은 수신함에서 확인합니다.

## 문의 수신 설정

Formspree에서 수신 이메일을 인증하고 폼을 만듭니다. Integration에 표시된 공개 주소를 index.html에 있는 form의 action 속성에 지정합니다. 비밀번호나 비공개 API 키는 넣지 않습니다. 현재는 주소가 연결되지 않아 입력 검증만 시연합니다. 위에 설명한 전송 동작은 주소를 지정하면 활성화됩니다.

## 화면

### 데스크톱
![데스크톱 첫 화면](screenshots/desktop.png)

### 모바일
<img src="screenshots/mobile.png" width="390" alt="모바일 첫 화면">

### 다크 모드
![야간 풍경과 다크 모드](screenshots/dark.png)
