# 커밋과 PR 규칙

Devsift 조직의 저장소에 적용한다. 자동 검사(`commit-convention`)가 있는 저장소(7개): .github, CORE-BE, CORE-FE, SSO, GATEWAY, INFRA, SYSTEM-TEST.

- 검사는 `.github` 저장소의 공용 워크플로가 한다.
- 검사 설정(`commitlint.config.mjs`)도 `.github`에만 있다.
- 다른 저장소에는 공용 워크플로를 부르는 파일 하나만 둔다.
  - 위치: `.github/workflows/commit-convention.yml`
- 규칙을 바꿀 때는 `.github`에서 PR로 고친다. 병합하면 모든 저장소에 함께 적용된다.

CONTENT-BE·STREAM은 지금 범위 밖이라 검사가 없다.
범위에 들어오면 그 저장소를 처음 채우는 작업에서 같은 호출 파일을 넣는다.

- 기반: [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/), commitlint 표준 규칙(`@commitlint/config-conventional`), git의 제목 관례(짧게, 마침표 없음, 빈 줄 뒤 본문).
- 팀이 더한 규칙: 한국어 명사형 요약, 제목에 카드 번호 금지(꼬리말 `Refs:`로), `BREAKING-CHANGE` 하이픈 표기, main 직접 push 금지.

## 커밋 메시지

```
<type>: <요약>

<본문: 왜 바꿨는지, 무엇을 바꿨는지>

Refs: DEV-005
Co-Authored-By: <이름> <이메일>
```

- type은 아래 11개 중 하나를 소문자로 쓴다. scope(괄호)는 필요할 때만 쓴다(예: `fix(sso): …`).
- 요약은 한국어로 쓰고 명사형으로 끝낸다(“… 추가”, “… 수정”, “… 구분”). 영문 식별자는 섞어도 된다. 짧게 쓴다. 제목 전체가 100자를 넘으면 검사가 실패한다. 끝에 마침표를 찍지 않는다.
- 제목에 카드 번호, 저장소 이름, 이모지, `[WIP]`를 넣지 않는다. 작업 중인 PR은 Draft로 연다.
- 다른 저장소(예: CORE-FE)나 이미 쓰고 있는 클라이언트가 같이 바꿔야 하는 변경(주소, 응답 형식, 설정 이름)과 기존 clone에 새 준비 단계(새 저장소 clone, 새 `.env` 값, 새 키 파일)가 생기는 변경은 `feat!:`처럼 `!`를 붙이고 꼬리말에 `BREAKING-CHANGE: …`를 쓴다.
- 본문은 제목 다음 한 줄을 비우고 쓴다. 왜 바꿨는지를 먼저, 바꾼 내용을 목록으로 쓴다. 한 줄은 100자 이하. 작은 변경은 본문을 생략한다.
- 본문 줄을 `X-Forwarded-Prefix: …`처럼 `이름: 값` 꼴로 시작하지 않는다. 그 줄부터 꼬리말로 읽혀 경고가 뜬다. 필요하면 백틱으로 감싼다.
- 꼬리말은 마지막 문단에 빈 줄 없이 쓴다. 순서는 `BREAKING-CHANGE:`(있을 때), `Refs: DEV-005`(카드가 있을 때), `Co-Authored-By:`(함께 작성한 사람이 있을 때).
- 한 커밋에 여러 종류의 변경을 섞지 않는다.
- 기능과 그 기능을 증명하는 테스트는 한 커밋에 둔다.

| type | 쓰는 경우 |
|---|---|
| feat | 새 기능이나 동작 |
| fix | 버그 수정 |
| docs | 문서만. README, CONTRIBUTING |
| style | 동작이 그대로인 코드 서식(화면 CSS 아님) |
| refactor | 동작이 그대로인 구조 변경 |
| perf | 성능 개선 |
| test | 테스트만 |
| build | Gradle, 의존성, Dockerfile, Compose, 이미지 |
| ci | GitHub Actions 워크플로와 검사 설정 |
| chore | 그 밖의 정리. 저장소 골격 첫 커밋은 `chore: 프로젝트 초기 구성` |
| revert | 되돌리기 |

## 브랜치와 PR

- main에는 직접 push하지 않는다. 모든 변경은 브랜치와 PR로 한다. GitHub 웹에서 파일을 고칠 때도 새 브랜치를 만들고 PR을 여는 쪽을 고른다.
- 브랜치는 `type/dev-005-short-slug`로 짓는다(카드가 없으면 `type/short-slug`). 영문 소문자, 숫자, 하이픈만 쓴다.
- 한 변경을 여러 저장소에 나눠 넣으면 저장소마다 같은 브랜치 이름을 쓴다.
- PR 제목은 커밋 제목과 같은 형식으로 쓴다. type은 PR 전체를 대표하는 것을 고른다. `chore: 프로젝트 초기 구성`은 새 저장소의 골격 첫 커밋에만 쓴다.
- PR 제목은 병합 커밋의 제목이 되어 main push 때 다시 검사를 받는다. 그래서 PR 제목에 “ (#번호)”를 붙여도 100자 안이어야 한다.
- PR 본문은 PR 템플릿을 채운다. “관련 작업”에 카드 번호와 링크를 단다. 공개 저장소인 `.github`의 PR에는 카드 번호만(번호가 없으면 카드 제목만) 적는다.
- 리뷰 화면에서 제안을 커밋할 때는 커밋 메시지 칸을 이 규칙대로 고쳐 쓴다. 기본 메시지는 검사에 걸린다.
- 병합은 메인테이너가 merge commit으로 한다. 메시지는 저장소 설정의 기본값(PR 제목과 빈 본문)을 그대로 쓴다.
- `commit-convention` 검사가 빨간색이거나 없으면 병합하지 않는다.

## 검사가 빨간색일 때

- PR 제목이 틀리면 제목만 고친다. 검사가 다시 돈다.
- 마지막 커밋이 틀리면 `git commit --amend` 뒤 `git push --force-with-lease`.
- 앞선 커밋이 틀리면 `git rebase -i origin/main`에서 reword 뒤 `git push --force-with-lease`. `fixup!` 커밋도 이때 합친다(`--autosquash`).
- force push는 자기 PR 브랜치에만 한다. main에는 하지 않는다.
- 검사는 PR에 새로 들어온 커밋만 본다. main에 이미 있는 커밋 때문에 빨간색이 되지는 않는다.

## push 전에 미리 보기 (선택)

- `.github` 저장소를 옆 폴더에 받아 두고, 그 설정으로 검사를 돌린다.
- Node 22.12 이상이 필요하다.
- 명령의 버전과 날짜는 공용 워크플로의 값과 같다.

```sh
# 처음 한 번
git clone https://github.com/Devsift/.github.git ../devsift-github

# 미리 볼 때마다 (작업 중인 저장소에서)
git -C ../devsift-github pull --ff-only
NPM_CONFIG_IGNORE_SCRIPTS=true NPM_CONFIG_BEFORE=2026-11-29T00:00:00Z \
  npx --yes -p @commitlint/cli@21.3.0 -p @commitlint/config-conventional@21.3.0 \
  commitlint --config ../devsift-github/commitlint.config.mjs --from origin/main
```

## 검사가 보지 않는 것

- PR 본문의 카드 링크와 `Refs:` 꼬리말은 검사하지 않는다. 리뷰에서 본다.
- 제목의 저장소 이름·이모지·`[WIP]`, `~함`·`~했음` 끝맺음도 리뷰에서 본다.
- Dependabot이 만든 버전 올림 커밋은 검사하지 않는다.
  - 제목이 `build: bump …`나 `ci: bump …` 꼴이다.
  - Dependabot의 `Signed-off-by:` 꼬리말이 있다.
  - 둘 다 맞는 커밋만 건너뛴다. 사람이 같은 제목으로 쓴 커밋은 검사한다.
- Dependabot이 연 PR의 제목도 검사하지 않는다.

## 예

```
feat: 업체 주소 이름과 업체 경로 소속 확인 추가
fix: 로그인 자격 거부와 계정 확인 장애 구분
test: 테스트용 DB 컨테이너 기동을 최대 3회 재시도
feat!: 주소 접두사를 /api/v1, /auth/v1로 변경
chore: 프로젝트 초기 구성
```
