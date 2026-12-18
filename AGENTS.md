# AGENTS.md

このリポジトリで作業するAI向けの固有ルールです。詳細の正本は [README.md](README.md) と `guides/` です。ここでは重複して説明せず、作業時に守る点だけを示します。

## 着手前

- 作業の前に `guides/00_policy.md` と `guides/01_ai_coding_rules.md` を読む。リポジトリの役割は README の「リポジトリの役割分担」に従い、`common/` や共通ライブラリを置かない。
- Issueの範囲を守る。要件外の再設計、成果物・ルール・テストの追加をしない（`guides/01_ai_coding_rules.md` §6、§9）。

## ガイドとSkillの更新

- ルールの正本は `guides/` と `exports/guide_context.md`。先にこれらを更新する。
- `lg-toolkit-guide/references/` と `LICENSE` の同梱コピーは手で編集しない。`guides/`、`exports/guide_context.md`、`LICENSE` を更新したら、ルートで `python3 scripts/build_skill.py` を実行して再生成し、`--check` で差がないことを確認する。
- `lg-toolkit-guide/SKILL.md` は手で管理する。参照先を示すだけにし、ルールを追加しない。

## ライセンス

- ガイド、プロンプト、記入例、`exports/`、Skill、README等の文書は CC BY 4.0（`LICENSE`）。
- `tools/` の HTML・CSS・JavaScript・SVG（文書を除く）と `scripts/` は MIT（`LICENSE-CODE`）。
- 両者を混同しない。範囲は README の「ライセンス」に従う。

## 補助ツール（`tools/`）

- 静的ファイルだけで動かす。外部通信、CDN、新規依存を追加しない。
- 通常のHTTPで開く環境でも動作を維持する。Clipboard APIなどHTTPS・localhostでしか使えないAPIに依存する場合は、従来方式への切替と、失敗時に成功と表示しない扱いを残す（`guides/01_ai_coding_rules.md` §8）。

## 記録と報告

- 主要な変更は `CHANGELOG.md` の既存の書式で新しい順に追記する。誤字修正や軽微な表現変更は記録しない。
- 日本語の文書は `guides/01_ai_coding_rules.md` §10 に従う。
- PRまで作成し、マージはしない。確認できなかった事項は、理由とともにPRに明記する。
- 本ファイルは作業用の指示であり、配備対象や利用者への配布物に含めない。
