# lg-toolkit-guide（GitHub Pages入口）

このページは、`lg-toolkit-guide` をVibe-coding環境から参照しやすくするための入口です。  
リポジトリURLを直接読めない環境でも、Webページとして主要文書へ到達できるように構成しています。

---

## 1. このサイトの目的

- 閉域自治体向け内部ツール開発ガイドを、Webから参照しやすくする。
- guides / prompts / examples / exports への導線を1ページに集約する。
- URL参照不可時の代替手順を明確にする。

## 2. lg-toolkit-guide の概要

`lg-toolkit-guide` は、閉域または庁内ネットワークで利用する小規模内部ツールを、Vibe-codingで安全・継続的に開発するためのドキュメント基盤です。

- `guides/`: 方針・ルール・テンプレート・チェックリスト
- `prompts/`: AIへ投入する実行用プロンプト
- `examples/`: 望ましい記入例
- `exports/`: 参照制限環境向け最小ガイド

## 3. Vibe-coding時の参照方法

1. まず `guides/00_policy.md` と `guides/01_ai_coding_rules.md` を読む。
2. 次に目的に応じて `guides/` と `prompts/` を参照する。
3. 新規開発は `prompts/development/01_start_new_tool_from_docs.md` を起点にする。
4. 配布前はチェックリストとテストシナリオを埋める。

## 4. GitHubリポジトリを直接読めない場合の代替手段

- 代替手段A: `exports/guide_context.md` をプロンプトへ貼り付ける。
- 代替手段B: 対象リポジトリに `reference/guide_context.md` として同梱する。
- 代替手段C: MCP Fetchが使える場合は、Pagesまたはraw URLの取得を試す。
- 代替手段D: 必要な `guides/` / `prompts/` の抜粋だけ追加提示する。

## 5. exports/guide_context.md

- 最小ガイド: [exports/guide_context.md](./exports/guide_context.md)
- raw参照: https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/exports/guide_context.md

## 6. guides 配下の主要文書

- [guides/00_policy.md](./guides/00_policy.md)
- [guides/01_ai_coding_rules.md](./guides/01_ai_coding_rules.md)
- [guides/02_tool_design_template.md](./guides/02_tool_design_template.md)
- [guides/05_release_checklist.md](./guides/05_release_checklist.md)
- [guides/06_readme_template.md](./guides/06_readme_template.md)
- [guides/08_test_scenarios_template.md](./guides/08_test_scenarios_template.md)
- [guides/09_operation_handover_template.md](./guides/09_operation_handover_template.md)
- [guides/13_policy_deviation_review.md](./guides/13_policy_deviation_review.md)
- [guides/14_github_actions_build_release.md](./guides/14_github_actions_build_release.md)

## 7. prompts 配下の主要プロンプト

- [プロンプトビルダー](./tools/prompt-builder/) - 新規内部ツール作成、第三者AIレビュー、変更申請作成、判断ログ作成用プロンプトをフォーム入力から生成するページ
- [Markdownプロンプト → HTML/XML風プロンプト変換ツール](./tools/prompt-html-converter/) - Markdown形式プロンプトをHTML/XML風の構造化プロンプトへ変換するページ

- [prompts/README.md](./prompts/README.md)
- [prompts/development/01_start_new_tool_from_docs.md](./prompts/development/01_start_new_tool_from_docs.md)
- [prompts/development/02_review_generated_tool.md](./prompts/development/02_review_generated_tool.md)
- [prompts/development/03_prepare_release_documents.md](./prompts/development/03_prepare_release_documents.md)
- [prompts/review/01_third_party_review.md](./prompts/review/01_third_party_review.md)
- [prompts/review/02_policy_deviation_request.md](./prompts/review/02_policy_deviation_request.md)
- [prompts/review/03_create_decision_log.md](./prompts/review/03_create_decision_log.md)
- [prompts/manuals/01_create_admin_manual.md](./prompts/manuals/01_create_admin_manual.md)
- [prompts/manuals/02_create_operator_manual.md](./prompts/manuals/02_create_operator_manual.md)
- [prompts/manuals/03_create_user_manual.md](./prompts/manuals/03_create_user_manual.md)
- [prompts/manuals/04_review_manuals.md](./prompts/manuals/04_review_manuals.md)

## 8. examples 配下の記入例

- [examples/01_filename_sanitizer/tool_design.md](./examples/01_filename_sanitizer/tool_design.md)
- [examples/01_filename_sanitizer/readme.md](./examples/01_filename_sanitizer/readme.md)
- [examples/01_filename_sanitizer/release_checklist.md](./examples/01_filename_sanitizer/release_checklist.md)
- [examples/01_filename_sanitizer/test_scenarios.md](./examples/01_filename_sanitizer/test_scenarios.md)
- [examples/01_filename_sanitizer/operation_handover.md](./examples/01_filename_sanitizer/operation_handover.md)
- [examples/01_filename_sanitizer/admin_manual.md](./examples/01_filename_sanitizer/admin_manual.md)
- [examples/01_filename_sanitizer/operator_manual.md](./examples/01_filename_sanitizer/operator_manual.md)
- [examples/01_filename_sanitizer/user_manual.md](./examples/01_filename_sanitizer/user_manual.md)

## 9. 別リポジトリで使う場合の推奨手順

1. `exports/guide_context.md` を `reference/guide_context.md` としてコピー。
2. Vibe-coding開始時に `reference/guide_context.md` を参照させる。
3. 必要に応じて `guides/` と `prompts/` の関連文書を追加提示。
4. 案件に必要な文書を選び、実装・確認・テスト・文書整合まで完了する。

## 10. 注意事項

- このサイトは参照入口であり、アプリ実装コードは提供しません。
- 外部CDN、外部API、外部フォントは使用していません。
- 最終的な業務判断・記録確定は所管部署と利用者が行ってください。


## 11. 実行環境差分への対応（403 / スコープ外）

実行環境によっては、同じURLでも結果が異なる場合があります。

- ケースA: 参照可能 → このページを起点に `guides/` / `prompts/` / `examples/` を参照
- ケースB: 403 Forbidden → `exports/guide_context.md` を `reference/guide_context.md` として同梱
- ケースC: リポジトリがスコープ外 → 同梱方式へ切替え、必要文書を個別提示

共通ルール: ガイド未参照状態で推測実装を開始しない。

## 12. ライセンス

ガイド、文書テンプレート、プロンプト、記入例は [CC BY 4.0](./LICENSE)、補助ツール（`tools/`）の実装コードは [MIT](./LICENSE-CODE) です。対象の詳細とクレジット表示の例は [README](./README.md#ライセンス) を参照してください。
