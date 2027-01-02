# CHANGELOG

`lg-toolkit-guide` の開発・保守ガイドと補助ツールについて、主要な変更を新しい順に記録します。現行の利用方法は [README.md](README.md) と各ガイドを参照してください。ここには、現行の記述を繰り返さず、いつ何が加わった・変わったかだけを残します。

- このリポジトリにはバージョン番号、タグ、GitHub Releasesがありません。そのため、バージョンは付けず、マージされたPRの日付で記録します。
- 日付はPRの主なコミット日です。PR番号は、`main` へのマージ履歴で確認できたものです。PR #1〜#39 はGitHub上のPR説明を参照せず、コミットの件名・変更ファイルから要約しています。
- 誤字修正、軽微な表現変更、リンク修正は記録していません。
- 主要な変更をマージするときは、この文書も更新します。

## 2027-01

- **2027-01-02** 図表と印刷の視認性について、設計と確認の原則を `guides/04_ui_ux_rules.md` §4、§5、§7 に追記。色以外の手掛かりの併用、模様を使う場面の限定、背景を印刷しない設定や白黒での判読、スクロール領域の途中切れ、SVGの模様が印刷PDFで粗い画像になった事例。特定の書体・配色・実装方法は指定しない。`exports/guide_context.md` に要点を1行追加し、Skill の同梱版を再生成。（PR #91、Issue #90）

## 2026-12

- **2026-12-31** 開発・保守・リリース運用を簡素化する方針を反映。`guides/14_github_actions_build_release.md` は、版番号の手動入力と同一版の再実行・既存Releaseの更新を標準としていた記述を改め、版は既存の正本から取得する、公開前の復旧と公開済みの版の変更を区別し、公開済みの版は原則変更しない、専用のリリースノートを必須としない方針とした（サンプルと `guides/05_release_checklist.md` §13 も整合）。最新版の固定入口の利用（`guides/06_readme_template.md`）、実装済み機能の縮小・廃止と既存データへの配慮、文書の区分と正本（`guides/00_policy.md` §7、§9）、IssueとPRの関連付け、保存データの再読込の確認（`guides/01_ai_coding_rules.md` §3、§9）を追記。`exports/guide_context.md` に要点を追加し、Skill の同梱版を再生成。（PR #89、Issue #88）
- **2026-12-29** 最近の実開発で得た知見を補足。既存アプリケーションで使える成果物を生成する提供方式の比較、機能開発の休止と保守・提供の終了の区別（`guides/00_policy.md` §5、§10）。生成・変換ファイルの品質確認、同梱ライブラリが実行時に読み込む資産の確認（`guides/01_ai_coding_rules.md` §8、§9、`guides/05_release_checklist.md`）。マスキング・墨消しと情報の除去の区別、設定値と業務データの区別（`guides/03_security_privacy_rules.md` §3、§15）。補足説明の分離、未保存内容の保護、読込み中の誤編集防止（`guides/04_ui_ux_rules.md`）。`exports/guide_context.md` に要点を追加し、Skill の同梱版を再生成。（PR #87、Issue #86）
- **2026-12-27** 公開トップと、Jekyllで生成されるガイド・プロンプト・記入例等のページにfaviconを設定。テーマ（primer）の差し込み口 `_includes/head-custom.html` を追加し、補助ツールと同じ `tools/favicon.svg` を参照する。テーマ、レイアウト、ガイドの内容、補助ツールは変更なし。（PR #85、Issue #84）
- **2026-12-19** `guides/14_github_actions_build_release.md` の推奨Actionバージョンを更新（checkout・setup-node・setup-python v7、setup-dotnet・cache v6、upload-artifact v7、download-artifact v8。いずれもNode 24）し、Action自体とアプリ対象SDKの版が別であることを明記。あわせて、`persist-credentials: false`、固定方法は組織の方針に従うこと、未信頼の入力を `run:` に直接展開しないことを追記し、サンプルを修正。`guides/05_release_checklist.md` に確認項目を1行追加し、Skill の同梱版を再生成。（PR #83、Issue #82）
- **2026-12-18** リポジトリ名の変更（`lg_toolkit_guide` → `lg-toolkit-guide`、`lg_toolkit` → `lg-toolkit`）に合わせ、README、`index.md`、ガイド、`exports/guide_context.md`、Skill、再生成スクリプトの出典表示、補助ツール（プロンプトビルダーの生成プロンプトとリンク、変換ツール、favicon）にある名称とGitHub・raw・Pages の URL を更新し、Skill の同梱版を再生成。Skill 名・配置・ライセンス、ガイドの内容、補助ツールの機能・データ形式は変更なし。（PR #81、Issue #80）
- **2026-12-18** ルートに `AGENTS.md` を新設し、このリポジトリで作業するAI向けの固有ルール（正本とSkill同梱コピーの更新手順、ガイドとコードのライセンスの区別、補助ツールの通常HTTP対応、変更履歴・報告の運用）を短く明文化。詳細は README とガイドを参照する形とし、ガイド・Skill・補助ツールの内容は変更なし。（PR #79、Issue #78）
- **2026-12-17** デジタル庁「AI駆動開発実践ガイドブック（DS-930）」を参照し、2点を補足。テストの期待結果を要求・仕様から定め、実装の出力を正解にしない（`guides/01_ai_coding_rules.md` §9）。AIを使う開発作業そのものの情報管理・認証情報・権限・外部コンテンツの扱い・記録（同 §5）。`exports/guide_context.md` に要点を追加し、Skill の同梱版を再生成。（PR #77、Issue #76）
- **2026-12-13** プロンプトビルダーに「入力の道しるべ」を追加。表示中のモードの入力欄を状態・要約つきで並べ、「ここから入力」「ここを修正」で該当欄へ移動・フォーカスする。生成後も道しるべへ戻って修正できる。生成プロンプト、モード切替、クリア、コピー、推奨文書は変更なし。（PR #75、Issue #74）
- **2026-12-07** 補助ツール2種のコピー処理を修正。通常のHTTP（Clipboard APIが使えない環境）でも従来方式でコピーし、成功時だけ成功と表示する。失敗時は出力欄を選択して手動コピーを案内し、例外時も一時要素を残さない。`guides/01_ai_coding_rules.md` §8（Web）と `exports/guide_context.md` に、セキュアコンテキスト限定APIへの依存確認と通常HTTPでの確認を追記し、Skill の同梱版を再生成。（PR #73、Issue #72）
- **2026-12-04** 統合 Skill を `skills/lg-toolkit-guide/` からリポジトリ直下の `lg-toolkit-guide/` へ移動（単一の Skill として維持するため `skills/` 階層を省略）。再生成スクリプト、README、`guides/10_reference_methods.md` §12 のパスを更新。Skill の名前・内容と、導入先（`.claude/skills/`、`.agents/skills/` 等）は変更なし。（PR #71、Issue #70）
- **2026-12-04** 統合 Agent Skill `lg-toolkit-guide`（`skills/lg-toolkit-guide/`）を追加。`guides/` と `exports/guide_context.md` を改変せずに同梱し、再生成スクリプト `scripts/build_skill.py` を用意。README と `guides/10_reference_methods.md` §12 に導入・更新・使い分けを追記。（PR #69、Issue #68）
- **2026-12-02** `guides/00_policy.md` §5 に、PoCや専用ツールで先行検証した成果を別のツールへ選択的に採用する場合の原則を追記（検証の成功と正式採用の区別、必要な機能だけの採用、検証元・版・制約の記録、検証元の独立維持）。`exports/guide_context.md` にも要点を1行追加。（PR #67、Issue #66）
- **2026-12-01** 最近の実開発事例（庁内照会PoC、文書変換ツール、Agent Skill）をもとにガイドを再評価し、3点を補足。業務上の状態判定を1か所にまとめて表示・処理・出力で共有する。評価・調査の依頼では報告までとし、指示なく実装を始めない。自動テストの成功やマージ、過去の版での確認を、対象環境・現行版の確認の代わりにしない。`guides/01_ai_coding_rules.md` と `exports/guide_context.md` を更新。（PR #65、Issue #64）

## 2026-11

- **2026-11-27** ライセンスを整備。ガイド・テンプレート・プロンプト等を CC BY 4.0、`tools/` の実装コードを MIT とし、全文（`LICENSE`、`LICENSE-CODE`）と適用範囲をREADMEに記載。（PR #61、Issue #60）
- **2026-11-14** `guides/01_ai_coding_rules.md` に、レビューの指摘優先順位と、バージョン依存の外部仕様の根拠確認を追記。（PR #59、Issue #58）
- **2026-11-12** `guides/01_ai_coding_rules.md` §8（Web）に、標準機能の優先と対象ブラウザでの対応確認の考え方を追記。（PR #57、Issue #56）
- **2026-11-10** 補助ツールとガイドの改訂。
  - プロンプトビルダーに、推奨同梱文書の原本リンクと、生成プロンプトへの文書の取得URLを追加。（PR #51、Issue #50）
  - プロンプトビルダーの推薦を、`main` に実在する文書に限定。`guides/03_security_privacy_rules.md` を、条件に応じて推薦。（PR #53、Issue #52）
  - 補助ツール2種にfaviconを追加し、スタイルを改善（フォーカス表示、ボタンの優先順位、狭幅表示）。（PR #55、Issue #54）
  - リファクタリングでの既存動作の維持、段階的な変更、複雑さの評価を `guides/01_ai_coding_rules.md` §6 に追記。（PR #49、Issue #48）
- **2026-11-08** テスト方針を改訂。件数や形式を目的とした低価値なテストを避け、意味のある最小限の回帰確認を残す。（PR #47）
- **2026-11-07** `guides/04_ui_ux_rules.md` に、操作・閲覧状態を画面の切替後も保つ観点を追記。（PR #45）
- **2026-11-04** 長期・高難度の技術検証を判断する観点を `guides/00_policy.md` 等に追記。（PR #43）
- **2026-11-01** UI、日本語の記述、実装原則を明確化。`guides/01_ai_coding_rules.md`、`guides/04_ui_ux_rules.md`、`exports/guide_context.md` を更新。（PR #41）

## 2026-10

- **2026-10-21** 実開発で得た知見を反映。PoCを採否の判断として扱う、UI変更でも既存動作とデータ互換性を守る、PRを用いる案件ではPR作成までを作業に含める、デザインシステムは選択的に参考にする。`guides/00_policy.md`、`01`、`04`、`08`、`exports/guide_context.md` を更新。（PR #39）

## 2026-09

- **2026-09-08** ガイド全体を現行の開発方針に合わせて整理。README、`exports/guide_context.md`、`guides/00_policy.md`、`01`、`04`、`06`、`07` を大きく書き直し、`exports/guide_context.md` を単独で使う場合の安全策を復元。（PR #38）

## 2026-05

- **2026-05-17** GitHub Actionsによるビルド・リリースのガイド（`guides/14_github_actions_build_release.md`）を追加。リリース前チェックリストと参照方式を更新。（PR #37）
- **2026-05-12** 方針逸脱の第三者レビュー・変更申請・判断ログのガイド（`guides/13_policy_deviation_review.md`）と `prompts/review/` を追加。（PR #35）プロンプトビルダーに、第三者AIレビュー、変更申請、判断ログの各生成モードを追加。（PR #36）
- **2026-05-09** Markdownプロンプトを HTML/XML風の構造化プロンプトへ変換する補助ツール（`tools/prompt-html-converter/`）を追加。（PR #33、#34）
- **2026-05-05〜06** 非Webツールの標準構成（`guides/11_non_web_tool_patterns.md`）と、Office Interopの確認チェックリスト（`guides/12_office_interop_checklist.md`）を追加し、C# WinFormsとOffice Interopの引継ぎ文書、リリースと報告の整合を強化。（PR #26、#27、#31、#32）プロンプトビルダーに、同梱ガイドの推奨機能を追加。（PR #29、#30）READMEにリポジトリの役割分担を追加。（PR #25）
- **2026-05-04** 参照制限のある環境向けの整備と、`guides/` への統一。
  - `exports/guide_context.md` と、同梱による参照方式を追加。（PR #9、#10）
  - GitHub Pagesの入口（`index.md`）、raw URL、MCP Fetchによる参照方法を追加。（PR #11〜#14）
  - ドキュメントのディレクトリを `docs/` から `guides/` に統一。（PR #15〜#17）
  - 整形確認、UI・テスト・バージョンの最小限の指針を追加。（PR #18〜#20）
  - プロンプトビルダー（`tools/prompt-builder/`）の初版を公開し、`examples/02_filename_sanitizer_context_result/` を追加。（PR #21〜#24）
- **2026-05-03** 初期整備。閉域・自治体向けのガイド（方針、AI実装ルール、設計、セキュリティ・個人情報、UI/UX、リリース、README、プロンプト）、テスト・運用引継ぎのテンプレート、`prompts/`（開発・マニュアル作成・レビュー）、`examples/01_filename_sanitizer/`、READMEの導線を追加。（PR #1〜#7）
