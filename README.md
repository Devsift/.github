# .github

## README 템플릿

[공통 README 템플릿](README_TEMPLATE.md)을 대상 저장소의 `README.md`로 복사하고 `{{…}}`를 실제 내용으로 채운다. 기존 README를 정리할 때는 필요한 부분만 가져온다.

프로젝트 소개 한 문장 뒤에 퀵 스타트를 두고, 첫 실행 명령과 성공을 확인하는 방법을 함께 적는다. 설정과 종료는 해당하는 경우에만 남긴다. [GATEWAY 작성 예시](https://github.com/Devsift/WEDING-GATEWAY-SERVER/blob/7857d560a364d7eb3c3dfd9afbac78259d54bf19/README.md)

## PR 템플릿

[공통 PR 템플릿](PULL_REQUEST_TEMPLATE.md)을 사용할 저장소의 기본 브랜치에 `.github/PULL_REQUEST_TEMPLATE.md`로 복사한다. 이 저장소는 비공개이므로 GitHub에서 다른 저장소로 양식을 자동 적용하지 않는다.

PR에는 완료 기준, 원인과 변경 내용, 검증 명령과 실제 결과를 적는다. 검토할 준비가 되면 일반 PR로 열거나 기존 Draft를 Ready for review로 전환한다. 게시 후에는 GitHub 리뷰와 인라인 의견을 확인하고 반영한 커밋을 연결한다.
