# 열방 1부 — 출석 · 통계 · 주보

중국인 유학생부 출석 체크 앱 (한국어 / 中文).

- **화면**: GitHub Pages 의 정적 페이지 (`index.html`, `app.js`, `config.js`)
- **데이터**: 구글 시트 "열방 1부 출석 데이터" (탭: students, meetings, attendance, bulletins, duties)
- **서버**: 그 시트에 붙은 Google Apps Script (`apps-script/Code.gs`)
- **주보 파일**: 구글 드라이브 "열방 1부 주보" 폴더

## 권한
- 누구나: 주보, 이번 주일 섬김(기도·성경 봉독·헌금) 보기
- 관리자(비밀번호): 출석 체크, 명단, 통계, 주보 올리기·삭제, 주일 섬김 정하기
  - 비밀번호는 `Code.gs` 의 `ADMIN_PASSWORD` 에만 있고, 페이지 코드에는 없습니다.

## 설치
1. 구글 시트 → 확장 프로그램 → Apps Script → `apps-script/Code.gs` 내용 붙여넣기
2. `ADMIN_PASSWORD` 변경
3. 배포 → 새 배포 → 웹 앱 (실행: 나 / 액세스: 모든 사용자)
4. 받은 `…/exec` 주소를 `config.js` 의 `API_URL` 에 넣기
5. GitHub 저장소 Settings → Pages → Branch: `main` / root

## 시트 직접 수정
시트에서 이름·메모를 직접 고쳐도 됩니다. 앱을 다시 열면 반영됩니다.
`students.active` 를 `false` 로 바꾸면 ‘쉼’ 상태가 됩니다.
