#!/usr/bin/env python3
"""Agent Skill `lg-toolkit-guide` の参照資料を正本から再生成する。

正本（guides/、exports/guide_context.md、LICENSE）を
lg-toolkit-guide/ 配下へ改変せずにコピーし、
生成元のコミットと各ファイルの SHA-256 を references/SOURCE.md に記録する。
SKILL.md は手で管理するため、このスクリプトは変更しない。

使い方（リポジトリのルートで実行）:
    python3 scripts/build_skill.py          # 再生成
    python3 scripts/build_skill.py --check  # 正本との差だけを確認（変更しない）
"""

import argparse
import hashlib
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL_DIR = ROOT / "lg-toolkit-guide"
REF_DIR = SKILL_DIR / "references"

# (正本, Skill 内の配置先)
SOURCES = [(p, REF_DIR / "guides" / p.name) for p in sorted((ROOT / "guides").glob("*.md"))]
SOURCES += [
    (ROOT / "exports" / "guide_context.md", REF_DIR / "exports" / "guide_context.md"),
    (ROOT / "LICENSE", SKILL_DIR / "LICENSE"),
]
SOURCE_MD = REF_DIR / "SOURCE.md"


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def source_commit() -> str:
    """正本を最後に変更したコミット。取得できない場合は不明と記録する。"""
    paths = ["guides", "exports/guide_context.md", "LICENSE"]
    try:
        out = subprocess.run(
            ["git", "-C", str(ROOT), "log", "-1", "--format=%H %cs", "--", *paths],
            capture_output=True, text=True, check=True,
        ).stdout.strip()
        dirty = subprocess.run(
            ["git", "-C", str(ROOT), "status", "--porcelain", "--", *paths],
            capture_output=True, text=True, check=True,
        ).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return "不明（git を実行できませんでした）"
    if not out:
        return "不明"
    return out + ("（未コミットの変更を含む作業ツリーから生成）" if dirty else "")


def render_source_md(commit: str) -> str:
    lines = [
        "# SOURCE.md（生成ファイル。手で編集しない）",
        "",
        "この Skill の `references/` と `LICENSE` は、次のリポジトリの正本を改変せずにコピーしたものです。",
        "",
        "- 出典：lg-toolkit-guide（YanTKYS）https://github.com/YanTKYS/lg-toolkit-guide 、"
        "CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）",
        f"- 生成元の正本の最終コミット：{commit}",
        "- 再生成：リポジトリのルートで `python3 scripts/build_skill.py`（差の確認だけなら `--check`）",
        "",
        "| Skill 内のファイル | 正本 | SHA-256 |",
        "|---|---|---|",
    ]
    for src, dst in SOURCES:
        rel_dst = dst.relative_to(SKILL_DIR).as_posix()
        rel_src = src.relative_to(ROOT).as_posix()
        lines.append(f"| `{rel_dst}` | `{rel_src}` | `{sha256(src.read_bytes())}` |")
    return "\n".join(lines) + "\n"


def strip_commit_line(text: str) -> str:
    # コミット行は差の判定に含めない（内容の一致は SHA-256 の表で確認する）
    return "\n".join(l for l in text.splitlines() if not l.startswith("- 生成元の正本の最終コミット"))


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="変更せず、正本との差だけを報告する")
    args = parser.parse_args()

    missing = [s for s, _ in SOURCES if not s.is_file()]
    if missing or not (SKILL_DIR / "SKILL.md").is_file():
        for s in missing:
            print(f"正本が見つかりません: {s.relative_to(ROOT)}", file=sys.stderr)
        if not (SKILL_DIR / "SKILL.md").is_file():
            print("lg-toolkit-guide/SKILL.md が見つかりません", file=sys.stderr)
        return 2

    expected = {dst: src.read_bytes() for src, dst in SOURCES}
    source_md = render_source_md(source_commit())

    # 正本にないファイルが references/ に残っていないか（正本の削除・改名の反映漏れ）
    known = set(expected) | {SOURCE_MD}
    stale = [p for p in REF_DIR.rglob("*") if p.is_file() and p not in known] if REF_DIR.exists() else []

    if args.check:
        diffs = [dst for dst, data in expected.items() if not dst.is_file() or dst.read_bytes() != data]
        if not SOURCE_MD.is_file() or strip_commit_line(SOURCE_MD.read_text(encoding="utf-8")) != strip_commit_line(source_md):
            diffs.append(SOURCE_MD)
        diffs += stale
        for p in diffs:
            print(f"正本と一致しません: {p.relative_to(ROOT)}")
        if diffs:
            print("python3 scripts/build_skill.py で再生成してください。")
            return 1
        print(f"一致しています（{len(expected)} ファイル）。")
        return 0

    for p in stale:
        p.unlink()
        print(f"削除: {p.relative_to(ROOT)}")
    for dst, data in expected.items():
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)
    SOURCE_MD.write_text(source_md, encoding="utf-8")
    print(f"生成しました（{len(expected)} ファイル + references/SOURCE.md）。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
