(function () {
  "use strict";

  const featureList = [
    "Office Word / Excel / Outlookを操作する",
    "Office文書を変換する",
    "Active Directoryを操作する",
    "ファイルを一括処理する",
    "CSVを扱う",
    "PDFを扱う",
    "クリップボードを使う",
    "印刷を行う",
    "個人情報を含む可能性があるデータを扱う",
    "実ファイルを作成・更新する"
  ];

  const reviewCriteriaList = [
    "目的適合性",
    "制約適合性",
    "フェーズ適合性",
    "UI/UX優先度",
    "安全性",
    "実装速度",
    "保守性",
    "逸脱理由"
  ];

  // 利用先での同梱配置名 → このリポジトリ上の原本パス（main にコミット済みの実在ファイルのみ登録する）
  const REPO_BLOB_BASE = "https://github.com/YanTKYS/lg-toolkit-guide/blob/main/";
  const REPO_RAW_BASE = "https://raw.githubusercontent.com/YanTKYS/lg-toolkit-guide/main/";
  const sourcePaths = {
    "reference/guide_context.md": "exports/guide_context.md",
    "reference/11_non_web_tool_patterns.md": "guides/11_non_web_tool_patterns.md",
    "reference/12_office_interop_checklist.md": "guides/12_office_interop_checklist.md",
    "reference/03_security_privacy_rules.md": "guides/03_security_privacy_rules.md"
  };

  const modeDescriptions = {
    newTool: "新規の内部ツール作成依頼プロンプトを生成します。",
    thirdPartyReview: "判断に迷ったときだけ使う任意工程として、第三者AIレビュー依頼を生成します。",
    changeRequest: "当初設計から変更する前に、実装AIへ変更申請を求める依頼を生成します。",
    decisionLog: "論点・レビュー・最終判断を残すための判断ログ作成依頼を生成します。"
  };

  const fields = {
    mode: id("mode"),
    modeDescription: id("modeDescription"),
    newToolFields: id("newToolFields"),
    thirdPartyReviewFields: id("thirdPartyReviewFields"),
    changeRequestFields: id("changeRequestFields"),
    decisionLogFields: id("decisionLogFields"),
    recommendSection: id("recommendSection"),
    toolName: id("toolName"),
    repoName: id("repoName"),
    purpose: id("purpose"),
    users: id("users"),
    extra: id("extra"),
    impl: id("impl"),
    refMode: id("refMode"),
    phase: id("phase"),
    reviewPurpose: id("reviewPurpose"),
    reviewConstraints: id("reviewConstraints"),
    reviewPriority: id("reviewPriority"),
    reviewPhase: id("reviewPhase"),
    reviewProposal: id("reviewProposal"),
    reviewConcern: id("reviewConcern"),
    reviewExtra: id("reviewExtra"),
    changeOriginalPolicy: id("changeOriginalPolicy"),
    changeTarget: id("changeTarget"),
    changeRequestToAi: id("changeRequestToAi"),
    changeUserDecision: id("changeUserDecision"),
    changeSupplement: id("changeSupplement"),
    logIssue: id("logIssue"),
    logOriginalPolicy: id("logOriginalPolicy"),
    logProposal: id("logProposal"),
    logReviewDecision: id("logReviewDecision"),
    logFinalDecision: id("logFinalDecision"),
    logReason: id("logReason"),
    logInstruction: id("logInstruction"),
    logFollowUp: id("logFollowUp"),
    output: id("output"),
    status: id("status"),
    recommended: id("recommended"),
    features: id("features"),
    reviewCriteria: id("reviewCriteria"),
    inputSection: id("inputSection"),
    outputSection: id("outputSection"),
    waymarker: id("waymarker"),
    waymarkDetails: id("waymarkDetails"),
    waymarkSummary: id("waymarkSummary"),
    waymarkCurrent: id("waymarkCurrent"),
    waymarkList: id("waymarkList")
  };

  // 道しるべの状態。現在のページ内の値・モードだけを使い、保存や履歴は持たない。
  const lastFocusedKey = {};
  let generatedPrompt = "";

  createCheckboxes(fields.features, featureList, "feature_", false);
  createCheckboxes(fields.reviewCriteria, reviewCriteriaList, "review_criteria_", true);

  fields.mode.addEventListener("change", function () {
    updateModeView();
    setStatus("");
  });

  id("generateBtn").addEventListener("click", function () {
    renderCandidates();
    fields.output.value = buildPrompt();
    generatedPrompt = fields.output.value;
    renderWaymarks();
    setStatus("プロンプトを生成しました。");
  });

  id("clearBtn").addEventListener("click", function () {
    allTextFields().forEach(function (element) {
      element.value = "";
    });
    fields.impl.selectedIndex = 0;
    fields.refMode.selectedIndex = 0;
    fields.phase.selectedIndex = 0;
    fields.features.querySelectorAll("input").forEach(function (checkbox) {
      checkbox.checked = false;
    });
    fields.reviewCriteria.querySelectorAll("input").forEach(function (checkbox) {
      checkbox.checked = true;
    });
    Object.keys(lastFocusedKey).forEach(function (mode) {
      delete lastFocusedKey[mode];
    });
    generatedPrompt = "";
    renderCandidates();
    updateModeView();
    setStatus("入力をクリアしました。");
  });

  id("copyBtn").addEventListener("click", copyOutput);
  [fields.impl, fields.refMode].forEach(function (element) {
    element.addEventListener("change", renderCandidates);
  });
  fields.features.addEventListener("change", renderCandidates);

  fields.output.addEventListener("input", renderWaymarks);
  fields.inputSection.addEventListener("input", renderWaymarks);
  fields.inputSection.addEventListener("change", renderWaymarks);
  fields.inputSection.addEventListener("focusin", function (event) {
    const key = waymarkKeyOf(event.target);
    if (key) {
      lastFocusedKey[fields.mode.value] = key;
      renderWaymarks();
    }
  });
  fields.waymarkList.addEventListener("click", function (event) {
    const link = event.target.closest("a[href^='#']");
    if (!link) {
      return;
    }
    event.preventDefault();
    moveToWaymark(link.getAttribute("href").slice(1));
  });
  id("backToWay").addEventListener("click", function (event) {
    event.preventDefault();
    returnToWaymarker();
  });

  // 狭幅では道しるべを閉じておき、入力欄を遠ざけない。広い画面では開いておく。
  fields.waymarkDetails.open = window.matchMedia("(min-width: 901px)").matches;

  updateModeView();
  renderCandidates();

  function id(name) {
    return document.getElementById(name);
  }

  function createCheckboxes(container, values, prefix, checked) {
    values.forEach(function (value, index) {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      const text = document.createElement("span");
      const checkboxId = prefix + index;

      label.className = "check-item";
      label.htmlFor = checkboxId;

      checkbox.type = "checkbox";
      checkbox.value = value;
      checkbox.id = checkboxId;
      checkbox.checked = checked;

      text.textContent = value;

      label.append(checkbox, text);
      container.appendChild(label);
    });
  }

  function allTextFields() {
    return Array.from(document.querySelectorAll("input[type='text'], textarea"));
  }

  function checkedValues(container) {
    return Array.from(container.querySelectorAll("input:checked")).map(function (input) {
      return input.value;
    });
  }

  function checkedFeatures() {
    return checkedValues(fields.features);
  }

  function checkedReviewCriteria() {
    return checkedValues(fields.reviewCriteria);
  }

  function modePanels() {
    return {
      newTool: fields.newToolFields,
      thirdPartyReview: fields.thirdPartyReviewFields,
      changeRequest: fields.changeRequestFields,
      decisionLog: fields.decisionLogFields
    };
  }

  function updateModeView() {
    const mode = fields.mode.value;
    const panels = modePanels();

    Object.keys(panels).forEach(function (key) {
      panels[key].classList.toggle("hidden", key !== mode);
    });

    fields.recommendSection.classList.toggle("hidden", mode !== "newTool");
    fields.modeDescription.textContent = modeDescriptions[mode] || "";
    renderWaymarks();
  }

  // 入力の道しるべ：表示中のモードの入力欄を、画面上の順に実際の欄から拾って一覧にする。
  function waymarkItems() {
    const panel = modePanels()[fields.mode.value];
    return Array.from(panel.querySelectorAll("input[type='text'], textarea, select, fieldset")).map(function (element) {
      if (element.tagName === "FIELDSET") {
        const container = element.querySelector(".checks");
        const names = checkedValues(container);
        return {
          key: container.id,
          label: element.querySelector("legend").textContent.trim(),
          focusElement: container.querySelector("input"),
          anchorElement: element,
          state: names.length > 0 ? "選択中" : "未選択",
          filled: names.length > 0,
          summary: names.length > 0 ? names.length + "件: " + names.join("、") : ""
        };
      }

      const label = Array.from(element.closest("label").childNodes)
        .filter(function (node) { return node.nodeType === Node.TEXT_NODE; })
        .map(function (node) { return node.textContent; })
        .join("").trim();

      if (element.tagName === "SELECT") {
        return {
          key: element.id,
          label: label,
          focusElement: element,
          anchorElement: element.closest("label"),
          state: "選択中",
          filled: true,
          summary: element.options[element.selectedIndex].text
        };
      }

      const text = element.value.replace(/\s+/g, " ").trim();
      return {
        key: element.id,
        label: label,
        focusElement: element,
        anchorElement: element.closest("label"),
        state: text ? "入力済み" : "未入力",
        filled: text !== "",
        summary: text.length > 60 ? text.slice(0, 60) + "…" : text
      };
    });
  }

  function outputWaymark() {
    let state = "未生成";
    let summary = "";
    if (fields.output.value) {
      if (fields.output.value !== generatedPrompt) {
        state = "出力欄を編集済み";
        summary = "生成した内容から出力欄で変更されています。";
      } else if (buildPrompt() !== generatedPrompt) {
        state = "生成後に変更あり";
        summary = "生成後に入力やモードが変わっています。";
      } else {
        state = "生成済み";
        summary = fields.output.value.split("\n").length + "行";
      }
    }
    return {
      key: "output",
      label: "生成プロンプト",
      focusElement: fields.output,
      anchorElement: fields.outputSection,
      state: state,
      filled: false,
      summary: summary,
      view: true
    };
  }

  // フォーカスした要素が道しるべの項目に対応する場合、その項目の key を返す。
  function waymarkKeyOf(element) {
    if (!element || !modePanels()[fields.mode.value].contains(element)) {
      return "";
    }
    if (element.matches("input[type='checkbox']")) {
      return element.closest(".checks").id;
    }
    return element.matches("input[type='text'], textarea, select") ? element.id : "";
  }

  function renderWaymarks() {
    const items = waymarkItems();
    const current = items.find(function (item) {
      return item.key === lastFocusedKey[fields.mode.value];
    }) || items.find(function (item) {
      return !item.filled;
    });
    const all = items.concat(outputWaymark());

    fields.waymarkCurrent.textContent = current
      ? "続きの箇所: " + current.label + "（" + current.state + "）"
      : "";
    fields.waymarkList.style.setProperty("--way-rows", Math.ceil(all.length / 2));
    fields.waymarkList.innerHTML = "";
    all.forEach(function (item) {
      const isCurrent = item === current;
      const kind = item.view ? "is-view" : (item.filled ? "is-edit" : "is-input");
      const action = item.view ? "結果を見る" : (item.filled ? "ここを修正" : "ここから入力");
      const li = document.createElement("li");
      const link = document.createElement("a");
      const dot = document.createElement("span");
      const head = document.createElement("span");
      const name = document.createElement("span");
      const state = document.createElement("span");
      const actionText = document.createElement("span");

      li.className = "way-item" + (isCurrent ? " is-current" : "");
      link.className = "way-link " + kind;
      link.href = "#" + item.focusElement.id;
      if (isCurrent) {
        link.setAttribute("aria-current", "true");
      }

      dot.className = "way-dot";
      dot.setAttribute("aria-hidden", "true");
      head.className = "way-head";
      name.className = "way-name";
      name.textContent = item.label;
      state.className = "way-state" + (/^未/.test(item.state) ? " is-empty" : "");
      state.textContent = item.state;
      head.append(name, " ", state);
      if (isCurrent) {
        const here = document.createElement("span");
        here.className = "way-here";
        here.textContent = "続きの箇所";
        head.append(" ", here);
      }
      actionText.className = "way-action";
      actionText.textContent = action;

      link.append(head);
      if (item.summary) {
        const summary = document.createElement("span");
        summary.className = "way-summary";
        summary.textContent = item.summary;
        link.append(summary);
      }
      link.append(actionText);
      li.append(dot, link);
      fields.waymarkList.appendChild(li);
    });
  }

  // 該当の欄へ移動してフォーカスする。移動先の見出し（ラベル）も見えるよう、欄を含む領域の先頭へ寄せる。
  function moveToWaymark(targetId) {
    const target = id(targetId);
    if (!target) {
      return;
    }
    const anchor = target.closest(target.type === "checkbox" ? "fieldset" : "label, #outputSection") || target;
    // 狭幅では移動前に道しるべを閉じ、移動先を画面の上に出す。
    if (!window.matchMedia("(min-width: 901px)").matches) {
      fields.waymarkDetails.open = false;
    }
    anchor.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
  }

  // 生成後などに、入力の道しるべへ戻って修正する箇所を選べるようにする。
  function returnToWaymarker() {
    renderWaymarks();
    fields.waymarkDetails.open = true;
    fields.waymarker.scrollIntoView({ block: "start" });
    const link = fields.waymarkList.querySelector("a[aria-current]") || fields.waymarkList.querySelector("a");
    (link || fields.waymarkSummary).focus();
  }

  // 推薦するのは sourcePaths に登録された実在文書のみ。専用ガイドがない分野（AD、PDF等）は推薦しない。
  function candidates() {
    const recommended = new Set(["reference/guide_context.md"]);
    const impl = fields.impl.value;
    const features = checkedFeatures();

    if (features.includes("個人情報を含む可能性があるデータを扱う") || features.includes("実ファイルを作成・更新する")) {
      recommended.add("reference/03_security_privacy_rules.md");
    }
    if (["PowerShellスクリプト", "C# Console", "C# WinForms", "C# WPF"].includes(impl)) {
      recommended.add("reference/11_non_web_tool_patterns.md");
    }
    if (features.includes("Office Word / Excel / Outlookを操作する") || features.includes("Office文書を変換する")) {
      recommended.add("reference/12_office_interop_checklist.md");
    }

    return Array.from(recommended);
  }

  function blobUrl(ref) {
    return sourcePaths[ref] ? REPO_BLOB_BASE + sourcePaths[ref] : "";
  }

  function rawUrl(ref) {
    return sourcePaths[ref] ? REPO_RAW_BASE + sourcePaths[ref] : "";
  }

  function rawUrlLines(refs) {
    return refs.filter(rawUrl).map(function (ref) {
      return "- " + sourcePaths[ref] + ": " + rawUrl(ref);
    });
  }

  function renderCandidates() {
    fields.recommended.innerHTML = "";
    candidates().forEach(function (text) {
      appendLi(fields.recommended, text, blobUrl(text));
    });
  }

  function appendLi(list, text, url) {
    const item = document.createElement("li");
    item.textContent = text;
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "原本を開く";
      item.append(" ", link);
    }
    list.appendChild(item);
  }

  function referenceText() {
    const mode = fields.refMode.value;
    const refs = candidates();

    if (mode === "reference/guide_context.md 同梱方式") {
      return [
        "このリポジトリ内の同梱ガイドを開発ガイドとして参照してください。",
        "",
        "外部URL、GitHub Pages、raw.githubusercontent.com、GitHubリポジトリURL、MCP Fetch は使用しないでください。",
        "",
        "同梱されている文書のみを参照してください。",
        "必要な追加ガイドが同梱されていないと判断した場合は、推測で進めず、追加同梱を依頼してください。",
        "",
        "参照対象:",
        ...refs.map(function (ref) { return "- " + ref; })
      ].join("\n");
    }

    if (mode === "GitHub Pages / raw 参照方式") {
      return [
        "以下の順で開発ガイドを参照してください。",
        "",
        "1. GitHub Pages",
        "https://yantkys.github.io/lg-toolkit-guide/",
        "",
        "2. raw.githubusercontent.com（推奨文書の直接URL）",
        ...rawUrlLines(refs),
        "",
        "参照できない文書がある場合は、実装を開始せず、参照できない理由を報告してください。",
        "URLの記載だけで参照できたとみなさず、実際に内容を取得できたことを確認してから利用してください。"
      ].join("\n");
    }

    if (mode === "MCP Fetch利用") {
      return [
        "MCP Fetchが利用可能な場合は、次の文書をfetchツールで取得してください。",
        ...rawUrlLines(refs),
        "",
        "取得できない場合は、推測で実装せず、実装を開始せずに参照できない理由を報告してください。",
        "URLの記載だけで取得できたとみなさず、実際に内容を取得できたことを確認してから利用してください。",
        "",
        "MCP Fetchを使う場合でも、庁内URL、内部IP、認証付きページ、個人情報を含むページを取得対象にしないでください。"
      ].join("\n");
    }

    return [
      "まず、利用可能なガイド参照方式を確認してください。",
      "",
      "可能であれば、対象リポジトリ内に reference/guide_context.md を同梱する方式を優先してください。",
      "外部参照を使う場合は、GitHub Pages、raw、MCP Fetchの順に確認してください。rawの直接URLは次のとおりです。",
      ...rawUrlLines(refs),
      "いずれも参照できない場合は、実装を開始せず、ガイド本文の提示または同梱を依頼してください。"
    ].join("\n");
  }

  function phaseText() {
    const phase = fields.phase.value;
    const map = {
      "設計文書のみ作成": "今回は実装ファイルを作成せず、まず設計文書、README案、テスト観点、運用引継ぎ、必要な手順書の作成に留めてください。",
      "設計文書と実装を作成": "案件に必要な文書を選び、実装、確認、テスト、文書整合まで一連で完了してください。",
      "既存ツールをレビュー": "既存ツールをガイドに照らして点検し、通常業務に影響する問題は可能な範囲で修正、テスト、文書整合まで行ってください。問題が再現しなければ無理に変更せず確認結果を記録してください。",
      "リリース前文書を整備": "既存実装を大きく変更せず、リリース前に必要なREADME、リリース前チェックリスト、テストシナリオ、運用引継ぎ文書、各種手順書を整備してください。",
      "既存ツールをガイド準拠に補完": "既存の設計・実装を活かし、必要な修正、確認、テスト、文書整合まで行ってください。文書や機能を機械的に追加しないでください。"
    };
    return map[phase] || "";
  }

  function valueOrPlaceholder(element) {
    return element.value.trim() || "（未入力）";
  }

  function todayText() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function buildPrompt() {
    const builders = {
      newTool: buildNewToolPrompt,
      thirdPartyReview: buildThirdPartyReviewPrompt,
      changeRequest: buildChangeRequestPrompt,
      decisionLog: buildDecisionLogPrompt
    };
    return builders[fields.mode.value]();
  }

  function buildNewToolPrompt() {
    const recommended = candidates();
    return [
      "以下の条件で作業してください。",
      "",
      "## ガイド参照指示",
      referenceText(),
      "",
      "## 基本情報",
      "- ツール名: " + valueOrPlaceholder(fields.toolName),
      "- 対象リポジトリ名: " + valueOrPlaceholder(fields.repoName),
      "- 目的: " + valueOrPlaceholder(fields.purpose),
      "- 想定利用者: " + valueOrPlaceholder(fields.users),
      "- 実装方式: " + fields.impl.value,
      "- 作成フェーズ: " + fields.phase.value,
      "- 利用機能: " + (checkedFeatures().join(" / ") || "（なし）"),
      "- 推奨同梱文書（同梱時の配置名）: " + recommended.join(" / "),
      "- 追加要件: " + valueOrPlaceholder(fields.extra),
      "",
      "## 作成フェーズ別の指示",
      phaseText(),
      "",
      "## 作業後の報告項目",
      "- 参照したガイドファイルまたはURL",
      "- 作成したファイル",
      "- 更新したファイル",
      "- 実装した機能",
      "- 整形確認結果",
      "- ビルド確認結果または未確認理由",
      "- テスト・文書整合の結果",
      "- 未確認事項（理由・リスク・次アクション）",
      "- あえて変更しなかったもの",
      "- lg-toolkit-guide 側へフィードバックすべき改善点"
    ].join("\n");
  }

  function buildThirdPartyReviewPrompt() {
    return [
      "あなたは、Vibe Codingにおける第三者レビュー担当です。",
      "",
      "実装は行わず、ユーザーの設計思想と実装AIの提案が一致しているかを審査してください。",
      "",
      "最終決定権はユーザーにあります。",
      "ただし、ユーザーの設計にリスクや考慮不足がある場合は、それを明確に指摘してください。",
      "",
      "## 入力情報",
      "- ユーザーの目的: " + valueOrPlaceholder(fields.reviewPurpose),
      "- ユーザーの制約: " + valueOrPlaceholder(fields.reviewConstraints),
      "- 優先順位: " + valueOrPlaceholder(fields.reviewPriority),
      "- 開発フェーズ: " + valueOrPlaceholder(fields.reviewPhase),
      "- 実装AIの提案: " + valueOrPlaceholder(fields.reviewProposal),
      "- ユーザーが迷っている点: " + valueOrPlaceholder(fields.reviewConcern),
      "- 追加で見てほしい観点: " + valueOrPlaceholder(fields.reviewExtra),
      "",
      "## 審査観点",
      ...(checkedReviewCriteria().length > 0 ? checkedReviewCriteria() : reviewCriteriaList).map(function (criterion) {
        return "- " + criterion;
      }),
      "",
      "## 出力形式",
      "## 総合判定",
      "採用 / 条件付き採用 / 却下 / 要修正",
      "",
      "## 理由",
      "",
      "## ユーザーが守るべき点",
      "",
      "## ユーザーが差し戻すべき点",
      "",
      "## 実装AIへの差し戻し指示案"
    ].join("\n");
  }

  function buildChangeRequestPrompt() {
    return [
      "当初設計から変更する場合は、必ず以下の形式で事前に変更申請してください。",
      "ユーザー承認前に、大きな方針変更を実装しないでください。",
      "",
      "## 入力情報",
      "- 当初方針: " + valueOrPlaceholder(fields.changeOriginalPolicy),
      "- 変更対象: " + valueOrPlaceholder(fields.changeTarget),
      "- 実装AIに求めること: " + valueOrPlaceholder(fields.changeRequestToAi),
      "- ユーザー判断が必要な範囲: " + valueOrPlaceholder(fields.changeUserDecision),
      "- 補足: " + valueOrPlaceholder(fields.changeSupplement),
      "",
      "## 変更申請",
      "",
      "- 変更対象:",
      "- 当初方針:",
      "- 変更後方針:",
      "- 変更理由:",
      "- 変更しない場合のリスク:",
      "- 変更した場合のデメリット:",
      "- ユーザー判断が必要か:"
    ].join("\n");
  }

  function buildDecisionLogPrompt() {
    return [
      "以下の情報をもとに、判断ログを作成してください。",
      "",
      "## 入力情報",
      "- 論点: " + valueOrPlaceholder(fields.logIssue),
      "- 当初方針: " + valueOrPlaceholder(fields.logOriginalPolicy),
      "- 実装AIの提案: " + valueOrPlaceholder(fields.logProposal),
      "- 第三者レビューの判定: " + valueOrPlaceholder(fields.logReviewDecision),
      "- 最終判断: " + valueOrPlaceholder(fields.logFinalDecision),
      "- 理由: " + valueOrPlaceholder(fields.logReason),
      "- 実装AIへの指示: " + valueOrPlaceholder(fields.logInstruction),
      "- 後続課題: " + valueOrPlaceholder(fields.logFollowUp),
      "",
      "## 判断ログ",
      "",
      "### " + todayText() + " 論点名",
      "",
      "- 論点:",
      "- 当初方針:",
      "- 実装AIの提案:",
      "- 第三者レビューの判定:",
      "- 最終判断:",
      "- 理由:",
      "- 実装AIへの指示:",
      "- 後続課題:"
    ].join("\n");
  }

  async function copyOutput() {
    const text = fields.output.value;
    if (!text) {
      setStatus("先にプロンプトを生成してください。");
      return;
    }

    // Clipboard API は HTTPS・localhost などのセキュアコンテキストでのみ使える。
    // 通常の HTTP（閉域 IIS 等）では存在しないため、従来方式で試し、結果を判定する。
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_error) {
        copied = false;
      }
    }
    if (!copied) {
      copied = copyWithSelection(text);
    }

    if (copied) {
      setStatus("コピーしました。");
      return;
    }
    fields.output.focus();
    fields.output.select();
    setStatus("自動でコピーできませんでした。出力欄の文字を選択したので、Ctrl+C（Mac は ⌘+C）でコピーしてください。");
  }

  function copyWithSelection(text) {
    const previousFocus = document.activeElement;
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.top = "0";
    temporary.style.left = "-9999px";
    document.body.appendChild(temporary);

    let copied = false;
    try {
      temporary.select();
      copied = document.execCommand("copy");
    } catch (_error) {
      copied = false;
    } finally {
      document.body.removeChild(temporary);
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
    }
    return copied;
  }

  function setStatus(message) {
    fields.status.textContent = message;
  }
})();
