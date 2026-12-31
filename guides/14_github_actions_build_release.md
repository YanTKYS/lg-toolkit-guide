# 14_github_actions_build_release.md - GitHub Actionsビルド・リリース方針

## 1. この文書の目的

この文書は、C# WinFormsなどの配布物を作る内部ツールで、GitHub Actionsによる通常ビルドとリリースビルドの標準方針を整理するための任意ガイドです。

`lg-toolkit-guide` 全体をCI/CD前提にするものではありません。配布zip、GitHub Release、リリースノートの管理が必要な個別ツールで、必要に応じて参照してください。

目的:

- C# WinFormsなどの配布物を作る内部ツールで、ビルドとリリースビルドの標準方針を整理する。
- `main` ブランチへのマージ後に通常ビルドを行う。
- 版と変更内容を既存の正本から取得し、手入力や二重管理を減らしてリリースする。
- 公開前の復旧と、公開済みの版の変更を区別し、配布済みの版の整合性と再現性を保つ。
- 配布zipの命名と構成を標準化する。

## 2. 適用範囲

このガイドを使う対象:

- C# WinFormsなど、実行ファイルや付随ファイルを配布する内部ツール。
- `dotnet publish` の出力を利用者向けzipとして配布するツール。
- GitHub Releaseに配布zipを添付して管理するツール。
- リリースごとに、版、変更内容、配布物を対応付けて管理したいツール。

このガイドを必須にしない対象:

- HTML / CSS / JavaScriptのみでGitHub Pagesや庁内Webサーバに配置する小規模ツール。
- PowerShellスクリプトなど、単体ファイル配布でGitHub Releaseを使わないツール。
- 試作段階で配布zipやRelease管理が不要なツール。

## 3. 通常ビルド方針

通常ビルドは、リポジトリの `main` ブランチに取り込まれた内容が最低限ビルドできることを確認するためのものです。

方針:

- `main` ブランチへのpushをトリガーにする。
- PRブランチでは実行しない。
- 実務上はPR merge後の `main` 更新で動く想定にする。
- `main` への直接pushを防ぎたい場合は、GitHubのブランチ保護で制御する。
- 手動での確認や再実行が必要な場合は、`workflow_dispatch` を追加する。自動起動だけで足りる場合は不要である。

最小例:

```yaml
on:
  push:
    branches:
      - main
  workflow_dispatch: # 任意
```

補足:

- PR作成時にビルドを必須にしたい場合は、個別ツールの運用方針として別途検討する。
- 閉域向け内部ツールでは、CIでの確認だけでなく、実行端末やOffice環境などの実機確認を省略しない。

## 4. リリースビルド方針

リリースビルドは、利用者へ配布するzipを作り、GitHub Releaseとして公開するためのものです。

以下は考え方であり、特定の実装方式や、複雑な復旧の自動化を求めるものではありません。必要なテスト、権限の最小化、配布物の整合性は、手順を減らす場合も省きません。

### 起動方法と版情報

- 手動実行（`workflow_dispatch`）と、マージやタグを契機とする自動公開のどちらでもよい。リリースの頻度、公開前に人が確認すべき内容に応じて選ぶ。
- 版情報の正本が既にある場合（`.csproj` の `Version`、`package.json`、`VERSION` ファイル等）は、そこから版を取得し、起動時に版番号を再入力させない。
- 正本の追加や、全ツール共通の版管理方式は求めない。正本がない、過去のコミットから特定の版を作るなど、合理的な理由があれば手動入力でもよい。正本もある場合は、入力値との一致を確認する。
- 版を取得できない場合や、形式が合わない場合は失敗させる。
- タグ名は `v1.0.0` のように `v` 付きで統一する。
- 版の更新、変更内容の記載などのリリース準備は、可能なら本体の変更と同じPRに含め、定型的な後続PRを減らす。

正本から版を取得する場合の最小例:

```yaml
on:
  workflow_dispatch:
```

手動入力にする場合の例:

```yaml
on:
  workflow_dispatch:
    inputs:
      version:
        description: "Release version, for example v1.0.0"
        required: true
        type: string
```

### 公開前の確認

- タグ、配布物、リリースノート、アプリ内の版表示（ある場合）が、同じコミット・同じ版に対応している。
- 同じ版のタグが既にある場合は、対象のコミットを指している。一致しない場合は公開を止め、タグを自動で付け替えない。
- 対象の版が、まだ公開されていない。
- 必要なテストと、配布物の内容の確認が済んでいる。
- 対象の版の変更内容が記載されている。

公開前に人の確認が必要な場合は、ドラフトのReleaseに配布物をそろえ、確認後に公開する方法があります。

### 再実行と公開済みの版

同じ版での再実行は、公開前の復旧に限って使います。

| 状態 | 扱い |
| --- | --- |
| 未公開（ビルドの失敗、途中の生成物、ドラフトのRelease） | 原因を直し、同じ版で再実行してよい。ドラフトや途中の生成物は、作り直すか差し替える。タグが既にある場合は、対象のコミットとの一致を確認する。 |
| 公開済みの正式なReleaseとタグ | 原則として変更しない。Releaseの削除、タグの強制更新、配布物の差し替えを、再実行の処理に含めない。修正は新しい版で配布する。 |

- 公開済みの版と同じ版で起動された場合は、上書きせずに終了または失敗させる。
- 機密情報の混入など、公開済みの版をやむを得ず変更・削除する場合は、理由、利用者への影響、承認、変更内容を記録し、必要に応じて利用者へ知らせる。
- 失敗時の復旧方法は、ツールの規模に応じて決める。手動での復旧手順で足りる場合は、自動化しなくてよい。

### 最新版の案内

- READMEなどで最新版を案内するだけの場合は、適切であれば `https://github.com/<所有者>/<リポジトリ>/releases/latest` のような固定の入口を使い、リリースのたびにリンクを書き換えない。この入口はドラフトとプレリリースを対象にしないため、正式なReleaseを公開してから案内する。
- 特定版の導入手順、互換性、再現性のために版を固定しているリンクは残す。

## 5. リリースノート

リリースノートの内容は、既存の `CHANGELOG.md` などで足りる場合はそれを使います。専用のファイルを追加して、同じ内容を二重に管理する必要はありません。

- 対象の版の変更内容を、利用者または保守者が確認できるようにする。
- ファイルから自動で取り出す場合は、版の見出しなどの形式をそろえ、対象の版が見つからないときや本文が空のときは失敗させる。

専用の `docs/release-note.md` を使う場合は、機械的にtitleと本文を取り出せる次の形式が使えます。

形式例:

```md
# Release Notes

## v1.0.0

title: 初回安定版

### Notes

- 初回リリース
- MarkdownからWordへの変換に対応
```

この形式を使う場合のルール:

- バージョン見出しは `## vX.Y.Z` とする。
- title行は `title: ...` とする。
- `### Notes` 以下をリリース本文とする。
- 同じバージョンを複数記載しない。
- `title:` がない場合、release buildは失敗させるか、明示的な既定値を使う方針を個別ツールで決める。

複数バージョンを管理する例:

```md
# Release Notes

## v1.1.0

title: Word変換設定の改善

### Notes

- 変換オプションを追加
- エラー表示を改善

## v1.0.0

title: 初回安定版

### Notes

- 初回リリース
```

## 6. 配布zip方針

Source code以外に出力する配布物は、利用者向けのzipにまとめます。

方針:

- Source code以外に出力する配布物はzipにまとめる。
- zip名は `[リポジトリ名]_[バージョン].zip` とする。
- 例: `md2doc_v1.0.0.zip`
- ユーザーが使いやすい構成にする。
- 実行ファイルはzip直下に置くことを検討する。
- dllやruntimeconfigなどの付随ファイルは `bin/` 配下にまとめることを検討する。
- READMEや利用手順を同梱することを検討する。
- 実際の.NET publish出力に応じて調整する。

構成例:

```text
md2doc_v1.0.0.zip
  md2doc.exe
  bin/
    *.dll
    *.deps.json
    *.runtimeconfig.json
  README.txt
```

補足:

- .NETのsingle-file publishを使う場合は、zip直下の構成が変わる可能性がある。
- 利用者が最初に実行すべきファイルをREADMEやzip内ファイル名で分かりやすく示す。
- 生成物に不要な中間ファイル、ログ、個人情報、開発者端末固有のパスを含めない。

## 7. Node.js 24対応

GitHub Actionsで利用するJavaScript Actionは、GitHub側のNode.jsランタイム更新の影響を受けます。

方針:

- GitHub Actionsで利用するactionsは、可能な限りNode 24対応版を使う。
- Node.js 20非推奨警告が出る場合がある。
- 必要に応じてワークフローの `env` に `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24=true` を設定する。
- ただし、この設定で警告が完全に消えることを保証しない。
- 警告が残る場合は、利用しているActionのバージョン更新を確認する。

例:

```yaml
env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true
```

補足:

- 利用するActionは、利用時点の最新の安定版（メジャー版）を公式のリリースで確認する。2026-12-19時点で確認したメジャー版は次のとおり。いずれもNode 24で動作する。

| Action | 推奨メジャー版 |
| --- | --- |
| `actions/checkout` | v7 |
| `actions/setup-node` | v7 |
| `actions/setup-python` | v7 |
| `actions/setup-dotnet` | v6 |
| `actions/cache` | v6 |
| `actions/upload-artifact` | v7 |
| `actions/download-artifact` | v8 |

- `actions/setup-dotnet` のバージョンは、Action自体の版である。ビルド対象のSDK・ランタイムは、`with: dotnet-version` で別に指定し、アプリの対象に合わせる。
- 旧版（`checkout@v4`、`setup-dotnet@v4` など）を使い続ける場合は、警告への対応方針を個別ツールで判断する。
- セルフホストランナーでは、Node 24対応のActionを動かせるrunnerの版を確認する。
- 版を更新するときは、各Actionのリリースノートで、入力や出力の変更がないかを確認する。
- 警告を無視してよいかは、個別ツールの保守方針とGitHub Actionsのサポート状況を確認して判断する。

## 8. permissions

GitHub Releaseを作成・更新する場合は、GitHub ActionsにRelease更新権限が必要です。

例:

```yaml
permissions:
  contents: write
```

補足:

- 通常ビルドだけでReleaseを作成しないworkflowでは、より狭い権限（`contents: read`）にできるか検討する。
- Release作成・更新を行うjobだけに必要権限を付与する構成も検討する。
- `actions/checkout` は、既定でトークンをローカルのgit設定に残す。後続でpushしないjobでは、`persist-credentials: false` を指定する。
- Actionの固定方法（メジャー版のタグか、コミットSHAか）は、組織の方針と個別ツールの保守方針に従う。SHAで固定する場合は、更新時に対応する版をコメントなどで追えるようにする。

### 未信頼の入力の扱い

`workflow_dispatch` の入力、PRのタイトル・ブランチ名・本文、issueの内容などは、実行者や外部の者が自由に決められる値である。`run:` の中に `${{ ... }}` で直接展開すると、値がシェルのコマンドとして解釈されるおそれがある。

- 一度 `env:` に渡し、スクリプトでは環境変数として参照する。
- 手動入力の版のように形式が決まっている入力は、使う前に形式（例: `v1.0.0`）を検査し、合わない場合は失敗させる。

## 9. C# WinForms向けの最小フロー例

C# WinFormsツールでは、次の流れを基本にします。

- `dotnet restore`
- `dotnet build`
- `dotnet publish`
- publish出力を配布用フォルダへ整理
- zip作成
- artifactアップロード
- Release作成（未公開のドラフトがある場合は更新）

最小サンプル:

```yaml
name: release-build

on:
  workflow_dispatch:

permissions:
  contents: write

env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true

jobs:
  release-build:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: actions/setup-dotnet@v6
        with:
          dotnet-version: "8.0.x"
      - name: Read version from project file
        run: |
          $nodes = @(Select-Xml -Path src/YourApp/YourApp.csproj -XPath '/Project/PropertyGroup/Version')
          if ($nodes.Count -ne 1) { throw "Version must be defined exactly once" }
          $version = "v" + $nodes[0].Node.InnerText.Trim()
          if ($version -notmatch '^v\d+\.\d+\.\d+$') { throw "Invalid version: $version" }
          "VERSION=$version" >> $env:GITHUB_ENV
      - run: dotnet restore
      - run: dotnet build --configuration Release --no-restore
      - run: dotnet publish src/YourApp/YourApp.csproj --configuration Release --output publish
      - name: Prepare distribution folder
        run: |
          New-Item -ItemType Directory -Force dist/bin
          Copy-Item publish/YourApp.exe dist/YourApp.exe
          Copy-Item publish/*.dll dist/bin/ -ErrorAction SilentlyContinue
          Copy-Item publish/*.json dist/bin/ -ErrorAction SilentlyContinue
      - name: Create zip
        run: Compress-Archive -Path dist/* -DestinationPath "YourRepo_$env:VERSION.zip" -Force
```

注意:

- 上記は汎用サンプルであり、完全なworkflowではありません。
- 版は `.csproj` に `<Version>1.0.0</Version>` と記載されている前提で取得している。`Directory.Build.props` など別の場所を正本にしている場合は、取得元を変える。手動入力にする場合は、§8のとおり `env:` に渡し、形式を検査する。
- Release作成・更新でトークンを使う場合、`persist-credentials: false` のままでよいかは、利用するActionやスクリプトの認証方法に合わせて確認する。
- 実際のプロジェクト名、Target Framework、Runtime Identifier、self-contained設定、single-file設定、zip構成は個別ツールで調整する。
- リリースノートの抽出、artifactアップロード、公開済みの版の確認、Releaseの作成処理は、§4の方針に沿って、利用するActionやスクリプトに合わせて個別に実装する。
- GitHub Actionsの成功だけで、利用端末での動作確認が完了した扱いにしない。

## 10. 作業報告に含める項目

GitHub Actions / Releaseを導入した個別ツールでは、作業報告に次を含めます。

- 通常ビルドのトリガー。
- リリースの起動方法（手動・自動）と、公開前に人が確認する内容。
- 版の取得元（手動入力にした場合はその理由と形式）。
- リリースノートの取得元。
- 公開前に失敗した場合の復旧方法と、公開済みの版を上書きしないための扱い。
- 配布zip名と構成。
- 利用しているActionの版と、固定方法。
- GitHub ActionsのNode.js警告への対応状況。
- Release作成・更新に必要なpermissions。
- 今回あえて自動化しなかった作業。
