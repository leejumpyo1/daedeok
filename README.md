# 열방 출석 · 통계 · 주보

교회 열방 1부·2부·3부 출석 체크 앱 (한국어 / 中文). 한 사이트를 모든 부서가 함께 씁니다.

- **주소**: `?d=1` (1부, 한국어·中文), `?d=2` (2부, 한국어·English), `?d=3` (3부, 한국어·English)
- 부서별 두 번째 언어는 ch_departments.langs 에서 정합니다 (예: `{ko,en}`, `{ko,zh}`).
- **화면**: GitHub Pages 정적 페이지 (`index.html`, `app.js`, `config.js`)
- **데이터**: Supabase 공용 프로젝트 “mini apps” (예전 이름 garage, 서울 리전) — 교회 앱 테이블·함수는 모두 `ch_` 로 시작
  - 테이블: ch_departments, ch_students, ch_meetings, ch_attendance, ch_duties, ch_bulletins
  - 브라우저는 테이블에 직접 접근하지 않고, 비밀번호를 확인하는 함수(RPC)만 부릅니다.
  - 각 부서는 자기 데이터만 보고 고칠 수 있습니다.
- **주보 파일**: Supabase Storage `church-bulletins` 버킷, 올리기·지우기는 Edge Function `church-bulletin`

## 권한
- 누구나: 그 부서의 주보, 이번 주일 섬김(기도·성경봉독·헌금)
- 관리자(부서 비밀번호, 숫자 4자리 — 15분에 10번 틀리면 잠시 잠김): 출석, 명단·학생 정보, 통계, 주보 올리기, 섬김 정하기
- 비밀번호(4자리)는 ‘명단’ 탭 맨 아래에서 바꿀 수 있습니다.

## 새 부서 추가 (예: 4부)
Supabase SQL 편집기에서:
```sql
insert into ch_departments(id, name, pw_hash, langs)
values ('4', '열방 4부', extensions.crypt('1234', extensions.gen_salt('bf')), array['ko','en']);
```
그다음 `?d=4` 주소를 쓰면 됩니다.

`legacy-apps-script/` 는 예전 구글 시트 버전(보관용)입니다.

## 앱으로 설치 (PWA)
- 안드로이드(Chrome): 사이트를 열면 아래에 ‘앱으로 설치’ 안내가 나옵니다 → 설치.
- 아이폰(Safari): 공유 버튼 → ‘홈 화면에 추가’.
- 부서마다 따로 설치됩니다 (`manifest-1.json`, `-2`, `-3`): 1부 주소에서 설치하면 1부가 열립니다.
