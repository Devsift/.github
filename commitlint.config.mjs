// 커밋 메시지와 PR 제목 규칙. 설명: https://github.com/Devsift/.github/blob/main/CONTRIBUTING.md
// 이 파일은 Devsift/.github 저장소 루트에만 둔다. 다른 저장소에는 복사하지 않는다.
// 같은 저장소의 공용 워크플로(.github/workflows/commit-convention.yml)가 이 파일을 읽어 모든 저장소를 검사한다.
export default {
  extends: ["@commitlint/config-conventional"],
  helpUrl: "https://github.com/Devsift/.github/blob/main/CONTRIBUTING.md",

  // Dependabot의 버전 올림 커밋만 건너뛴다. 제목 꼴과 Dependabot 서명 꼬리말이 둘 다 있어야 한다.
  ignores: [
    (message) =>
      /^(build|ci)(\(deps(-dev)?\))?: (\[security\] )?bump /i.test(message) &&
      /^Signed-off-by: dependabot\[bot\] <support@github\.com>$/m.test(message),
  ],

  plugins: [
    {
      rules: {
        "header-no-card-id": ({ header }) => [
          !/DEV-\d+/i.test(header ?? ""),
          "카드 번호는 제목에 넣지 않고 꼬리말 `Refs: DEV-005`로 적는다",
        ],
        "subject-korean": ({ subject }) => [
          /[가-힣]/.test(subject ?? ""),
          "요약은 한국어로 쓴다",
        ],
        "subject-noun-ending": ({ subject }) => [
          !/다$/.test(subject ?? ""),
          "요약은 '추가', '수정'처럼 명사형으로 끝낸다 ('~한다'로 끝내지 않는다)",
        ],
      },
    },
  ],

  rules: {
    "subject-case": [0], // 한국어 요약에는 대소문자가 없어서 끈다
    "header-no-card-id": [2, "always"], // 카드 번호는 꼬리말 Refs:로
    "subject-korean": [2, "always"], // 요약은 한국어
    "subject-noun-ending": [2, "always"], // '다'로 끝나면 실패
  },
};
