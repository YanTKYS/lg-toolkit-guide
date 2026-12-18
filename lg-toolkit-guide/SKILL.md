---
name: lg-toolkit-guide
description: 閉域・庁内ネットワークで職員が使う小規模な内部業務支援ツール（JavaScriptの静的Web、PowerShell、C#）の新規開発、改修、レビュー、配布・リリース準備、README・設計・テスト・引継ぎ文書の作成で、lg-toolkit-guide の開発ガイド（開発方針、AIコーディングルール、セキュリティ・個人情報、UI/UX、テスト、リリース、Office Interop、方針逸脱レビュー等）に従うときに使う。Use when developing, modifying, reviewing or releasing small internal business tools for closed or intranet municipal environments under the lg-toolkit-guide rules.
license: CC-BY-4.0（全文は LICENSE）
metadata:
  source: https://github.com/YanTKYS/lg-toolkit-guide
---

# lg-toolkit-guide

`lg-toolkit-guide` の開発ガイドを参照して作業するための入口です。ルールの正本は `references/guides/` の各文書で、リポジトリの `guides/` を改変せずにコピーしたものです。この SKILL.md は参照先を示すだけで、ルールを追加・変更しません。内容が食い違う場合は `references/` の文書に従ってください。

## 適用範囲

- **対象**：閉域または庁内ネットワークで職員が使う、小規模な内部業務支援ツールの開発、改修、レビュー、配布・リリース準備と、その文書作成。
- **対象外**：基幹システム、公式記録の管理、法令・最終業務判断の代替（`00_policy.md` §1）。対象外の開発に、閉域・外部依存などの制約を一律に当てはめない。
- **案件の指示との関係**：案件固有の目的・要件・制約は、利用者の指示、Issue、個別プロンプト、対象リポジトリの AGENTS.md / CLAUDE.md 等に従う。恒久的なルールはガイドに従う（`00_policy.md` §2）。両者が食い違い、大きな方針変更になる場合は、実装前に理由を示して確認する（`01_ai_coding_rules.md` §11）。

## 基本の手順

1. 適用するときは、必ず [references/guides/00_policy.md](references/guides/00_policy.md) と [references/guides/01_ai_coding_rules.md](references/guides/01_ai_coding_rules.md) を読む。
2. 作業内容に該当する文書だけを、下の表から追加で読む。すべての文書を毎回読む必要はない。
3. 着手、実施から完了、報告は `01_ai_coding_rules.md` の §2・§3・§12 に従う。成果物は案件の規模と段階に応じて選び、テンプレートを機械的にすべて埋めない（`00_policy.md` §12）。

## 作業別の参照先

| 作業・論点 | 参照する文書 |
|---|---|
| 新規ツールの設計 | [02_tool_design_template.md](references/guides/02_tool_design_template.md) |
| 個人情報、外部送信、ログ、一時ファイル、上書き・削除 | [03_security_privacy_rules.md](references/guides/03_security_privacy_rules.md) |
| 画面・操作の設計、UI改善 | [04_ui_ux_rules.md](references/guides/04_ui_ux_rules.md) |
| 配布前・リリース前の確認 | [05_release_checklist.md](references/guides/05_release_checklist.md) |
| README の作成・更新 | [06_readme_template.md](references/guides/06_readme_template.md) |
| 案件プロンプトの作成 | [07_prompt_template.md](references/guides/07_prompt_template.md) |
| テストシナリオ・テスト記録 | [08_test_scenarios_template.md](references/guides/08_test_scenarios_template.md) |
| 運用引継ぎ | [09_operation_handover_template.md](references/guides/09_operation_handover_template.md) |
| ガイドの参照方式、対象リポジトリへの同梱 | [10_reference_methods.md](references/guides/10_reference_methods.md) |
| PowerShell、C# Console / WinForms など非Webツール | [11_non_web_tool_patterns.md](references/guides/11_non_web_tool_patterns.md) |
| Office Interop（Word / Excel / Outlook の操作・変換） | [12_office_interop_checklist.md](references/guides/12_office_interop_checklist.md) |
| 変更・PRのレビュー | `01_ai_coding_rules.md` §3（常に読む文書に含まれる）。方針からの逸脱が論点なら次の行も参照 |
| 第三者AIレビュー、変更申請、判断ログ | [13_policy_deviation_review.md](references/guides/13_policy_deviation_review.md) |
| GitHub Actions によるビルド、Release、配布zip | [14_github_actions_build_release.md](references/guides/14_github_actions_build_release.md) |
| ガイドを参照できない環境向けの最小ガードレール | [references/exports/guide_context.md](references/exports/guide_context.md) |

## 参照時の注意

- `references/` 内の文書に `guides/…` や `exports/…` と書かれている場合は、この Skill の `references/guides/…`、`references/exports/…` を指す。
- `reference/guide_context.md` は、対象リポジトリへ同梱する際の配置名を指す（`10_reference_methods.md`）。
- `prompts/`、`examples/`、補助ツール（`tools/`）はこの Skill に含まない。必要な場合は元のリポジトリを参照する。参照できなければ推測で補わず、参照できなかったことを報告する。
- 同梱したガイドの生成元の版は [references/SOURCE.md](references/SOURCE.md) に記録している。

## ライセンス

この Skill は CC BY 4.0 で提供します（全文は [LICENSE](LICENSE)）。出典：lg-toolkit-guide（YanTKYS）https://github.com/YanTKYS/lg-toolkit-guide 。`references/` は正本を改変せずにコピーしたものです。この Skill を改変して配布する場合は、その旨を示してください。
