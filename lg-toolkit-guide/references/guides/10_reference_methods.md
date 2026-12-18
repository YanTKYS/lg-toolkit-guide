# 10_reference_methods.md - 参照方式整理

## 1. この文書の目的

Vibe-coding環境によって、GitHubリポジトリURL、GitHub Pages、raw.githubusercontent.com、MCP Fetch、同梱ファイルの参照可否が異なるため、複数の参照方法を整理する。

## 2. 推奨参照順

確実性を重視する場合は、以下の順を推奨する。

1. 対象リポジトリ内に `reference/guide_context.md` として同梱する方式
2. GitHub Pagesを参照する方式
3. raw.githubusercontent.com の guide_context.md を参照する方式
4. MCP FetchでGitHub Pagesまたはraw URLを取得する方式
5. GitHubリポジトリURLを直接参照する方式

補足:

- 通常の事前確認では、GitHub Pages または raw URL を先に試してよい。
- 確実に作業させたい場合は、同梱方式を推奨する。
- Agent Skill に対応した環境では、統合 Skill `lg-toolkit-guide` を導入して参照できる（§12）。非対応の環境では、上記の方式を引き続き使う。

## 3. GitHub Pages方式

- 人間にもAIにも読みやすいWeb入口
- URL例: `https://yantkys.github.io/lg-toolkit-guide/`
- WebFetchや通常のWeb参照で読める場合がある
- ただし403になる環境もある

## 4. raw.githubusercontent.com方式

- `guide_context.md` を生Markdownとして直接読ませる方式
- URL例: `https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/exports/guide_context.md`
- HTML装飾がなく、AIに読ませやすい
- ただし raw.githubusercontent.com も403になる環境がある

## 5. reference/guide_context.md 同梱方式

- 対象リポジトリ内に `guide_context.md` をコピーする方式
- 外部Webアクセスが不要
- 最も確実
- ClaudeCodeや外部参照不可の環境でも使いやすい
- 配置例:

```text
reference/guide_context.md
```

同梱方式の運用注意:

- 同梱方式では、`reference/guide_context.md` のみで開発判断する場合がある。
- その場合、成果物の省略を避ける。
- 標準構成と標準成果物名を維持する。
  - 標準構成例: `README.md` / `docs/` / `manuals/` / `src/` / （必要時）`reference/`
  - 標準成果物名: `docs/tool_design.md`、`docs/release_checklist.md`、`docs/test_scenarios.md`、`docs/operation_handover.md`、`manuals/admin_manual.md`、`manuals/operator_manual.md`、`manuals/user_manual.md`
- 外部参照を禁止する比較テストでは、本文中の外部URLを追加参照しない。
- 参照できない詳細情報は、推測で補完せず「判断しづらかった点」として報告する。

### 5.1 追加ガイド同梱方式

通常は `reference/guide_context.md` を同梱する。  
ただし、実行環境差異が大きいツールや、特定の技術要件を含むツールでは、関連する追加ガイドも同梱する。

例:

```text
reference/
  guide_context.md
  11_non_web_tool_patterns.md
  12_office_interop_checklist.md
  14_github_actions_build_release.md
```

使い分けの目安:

| ツール種別・要件 | 推奨同梱文書 |
|---|---|
| すべてのツール | `guide_context.md` |
| PowerShell / C# / 非Web系 | `11_non_web_tool_patterns.md` |
| C# WinForms / WPF | `11_non_web_tool_patterns.md` |
| Word / Excel / Outlook 操作あり | `12_office_interop_checklist.md` |
| Office変換系 | `12_office_interop_checklist.md` |
| GitHub Actionsでビルドする | `14_github_actions_build_release.md` |
| GitHub Releaseを作成する | `14_github_actions_build_release.md` |
| 配布zipを作成する | `14_github_actions_build_release.md` |

- 追加ガイドが必要か判断に迷う場合は、作業開始前に候補を提示する。
- 同梱されていない追加ガイドの内容を推測で補いすぎない。
- 判断しづらい点は作業報告に記録する。
- 配布物を作るツールでGitHub Actions / Releaseを使う場合は、`guides/14_github_actions_build_release.md` も参照する。

## 6. MCP Fetch方式

- MCP対応ツールでFetch MCP Serverを使い、GitHub Pagesまたはraw URLを取得する方式
- WebFetchが403でも、MCP Fetchで取得できる可能性がある
- ただし必ず成功するわけではない
- MCPサーバーの利用可否、ネットワーク経路、ツール設定に依存する
- MCP Fetchは、GitHub Pagesやraw URLを取得するための補助手段であり、同梱方式の代替ではない

## 7. ツール別の整理

| ツール | MCP利用の見込み | 推奨参照方式 | 備考 |
|---|---|---|---|
| Claude Code | MCP対応あり | raw / MCP Fetch / 同梱 | WebFetchが403の場合はMCP Fetchまたは同梱 |
| Codex | MCP対応環境あり | Pages / raw / MCP Fetch / 同梱 | セッションにより外部参照が不安定なため同梱が安全 |
| Qwen Code / Qwen Coder | MCP対応あり | Pages / raw / MCP Fetch / 同梱 | Pages/raw参照実績あり |
| その他MCP対応ツール | ツール依存 | MCP Fetch / 同梱 | 設定可否を確認 |

> 注意: 各ツールの対応状況は変わる可能性があるため、断定せず利用環境で確認する。

## 8. MCP Fetch導入例

一般例:

```bash
pip install mcp-server-fetch
```

または

```bash
uvx mcp-server-fetch
```

設定例はツールごとに異なるため、各ツールの公式ドキュメントを確認すること。

Claude Code向けの参考例:

```json
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
```

> 注意: 実際の設定ファイル場所・形式はツールやバージョンで異なる。

## 9. MCP Fetch利用時の注意

- 庁内URL、内部IP、認証付きページ、個人情報を含むページをFetch対象にしない
- 取得対象は原則として以下に限定する
  - `https://yantkys.github.io/lg-toolkit-guide/`
  - `https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/exports/guide_context.md`
- MCP Fetchは内部ネットワーク情報を取得できる場合があるため、取り扱いに注意する
- 取得に失敗した場合は推測で実装を進めない
- 最終的には `reference/guide_context.md` の同梱方式が最も確実

## 10. 参照確認プロンプト例

```text
まず、以下の順で開発ガイドを参照できるか確認してください。

1. GitHub Pages
https://yantkys.github.io/lg-toolkit-guide/

2. raw.githubusercontent.com
https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/exports/guide_context.md

3. MCP Fetch
MCP Fetchが利用可能な場合は、上記いずれかのURLをfetchツールで取得してください。

いずれかを参照できた場合は、guide_context の内容を要約してください。

いずれも参照できない場合は、実装を開始せず、参照できない理由を報告してください。
その場合は、対象リポジトリ内の reference/guide_context.md として同梱する方式に切り替えます。
```

## 11. 実装依頼プロンプト例

```text
以下のいずれかの方法で開発ガイドを参照してください。

1. GitHub Pages
https://yantkys.github.io/lg-toolkit-guide/

2. raw.githubusercontent.com
https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/exports/guide_context.md

3. MCP Fetch
MCP Fetchが利用可能な場合は、上記いずれかのURLをfetchツールで取得してください。

4. 同梱ファイル
このリポジトリ内の reference/guide_context.md

いずれか参照できる方を開発ガイドとして使用してください。
どれも参照できない場合は、実装を開始せず、参照できない理由を報告してください。

新規ツール「ファイル名安全化ツール」を作成してください。

目的は、Windowsでファイル名に使用できない文字を含む文字列を、安全なファイル名候補に変換することです。

想定利用者は一般職員です。

ガイドに従って、まず必要な設計文書、README、テスト文書、手順書を作成してください。
その後、HTML / CSS / JavaScript の静的Webツールとして実装してください。

作業後、以下を報告してください。

1. 参照できたガイドの方式とURLまたはファイルパス
2. 参照したガイド内容の要約
3. 作成したファイル
4. 実装した機能
5. ガイドだけでは判断しづらかった点
6. lg-toolkit-guide 側へフィードバックすべき改善点
```

## 12. Agent Skill 方式

Agent Skill に対応した環境では、このリポジトリの `lg-toolkit-guide/` を導入すると、`guides/` 全体と `exports/guide_context.md` をローカルで参照できる。外部Webアクセスは不要で、必要な文書だけを作業に応じて読ませられる。

- `lg-toolkit-guide/` のフォルダーを、`SKILL.md`、`references/`、`LICENSE` を含めて丸ごとコピーする。
- 導入先は各ツールの公式ドキュメントで確認する。
  - Claude Code（[公式ドキュメント](https://code.claude.com/docs/en/skills)）：対象リポジトリだけで使う場合は `.claude/skills/lg-toolkit-guide/`、自分の端末の全リポジトリで使う場合は `~/.claude/skills/lg-toolkit-guide/`。`/lg-toolkit-guide` で明示的に呼び出せる。クラウドセッションでは端末の `~/.claude/skills/` は読まれないため、対象リポジトリの `.claude/skills/` に置くか、claude.ai のアカウントで有効にした Skill を使う。
  - Codex（[公式ドキュメント](https://developers.openai.com/codex/skills)）：対象リポジトリだけで使う場合は `.agents/skills/lg-toolkit-guide/`、自分の全リポジトリで使う場合は `~/.agents/skills/lg-toolkit-guide/`。CLI・IDEでは `$lg-toolkit-guide` のように明示的に指定できる。
  - 配置先や呼び出し方は製品の更新で変わることがあるため、利用中の版の公式ドキュメントも確認する。
- Skill の自動選択だけに頼らず、依頼文で `lg-toolkit-guide` Skill に従うよう明示してよい。対象リポジトリの AGENTS.md / CLAUDE.md に「閉域向けツールの開発・レビューでは lg-toolkit-guide Skill に従う」のような短い参照指示を置いてもよい。
- 更新するときは、古いフォルダーを削除してから最新版をコピーする（削除・改名された文書を残さないため）。同梱したガイドの版は `references/SOURCE.md` で確認できる。
- 同梱方式（§5）と同様に、Skill だけで判断できない詳細は推測で補わず、参照できなかったことを報告する。

