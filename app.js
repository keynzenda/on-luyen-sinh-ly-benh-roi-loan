(function () {
  "use strict";

  // ===================== DATA & GLOSSARY =====================
  const ALL_QUESTIONS = [
    ...(window.QUIZ_DATA_GLUCID_LIPID_PROTID || []),
    ...(window.QUIZ_DATA_NUOC_DIEN_GIAI || []),
    ...(window.QUIZ_DATA_ACID_BAZO || [])
  ];

  const TOPIC_LABELS = {
    "glucid-lipid-protid": "Bài 1: Glucid – Lipid – Protid",
    "nuoc-dien-giai": "Bài 2: Nước – Điện giải",
    "acid-bazo": "Bài 3: Acid – Bazơ"
  };

  const GLOSSARY_ITEMS = [
    { term: "GLUT4", full: "Glucose Transporter type 4", desc: "Kênh vận chuyển đường glucose số 4 trên màng tế bào, mở ra dưới tác dụng của insulin để đưa glucose từ máu vào trong tế bào." },
    { term: "GH", full: "Growth Hormone", desc: "Hormon tăng trưởng do tuyến yên tiết ra; thuộc nhóm hormon làm tăng đường huyết." },
    { term: "HbA1c", full: "Hemoglobin A1c", desc: "Huyết sắc tố gắn đường glucose, phản ánh mức đường huyết trung bình trong 2 – 3 tháng gần nhất. Ngưỡng chẩn đoán tiểu đường: ≥ 6,5%." },
    { term: "CM", full: "Chylomicron", desc: "Hạt lipoprotein lớn nhất và nhẹ nhất, do ruột tổng hợp để vận chuyển triglycerid ngoại sinh (từ thức ăn) vào máu." },
    { term: "VLDL", full: "Very Low-Density Lipoprotein", desc: "Lipoprotein tỷ trọng rất thấp, do gan tổng hợp để vận chuyển triglycerid nội sinh tới các mô." },
    { term: "IDL", full: "Intermediate-Density Lipoprotein", desc: "Lipoprotein tỷ trọng trung gian, hình thành khi VLDL được enzym LPL cắt bớt triglycerid trước khi chuyển thành LDL." },
    { term: "LDL", full: "Low-Density Lipoprotein", desc: "Lipoprotein tỷ trọng thấp ('cholesterol xấu'), giàu cholesterol nhất, mang cholesterol đến mô ngoại biên qua Apoprotein B100 gắn thụ thể LDL." },
    { term: "ox-LDL", full: "Oxidized Low-Density Lipoprotein", desc: "LDL bị oxy hóa bởi gốc tự do; bị đại thực bào nuốt tạo tế bào bọt gây mảng xơ vữa động mạch." },
    { term: "HDL", full: "High-Density Lipoprotein", desc: "Lipoprotein tỷ trọng cao ('cholesterol tốt'), nhỏ nhất và giàu protein nhất, vận chuyển ngược cholesterol dư thừa từ mô về gan thải trừ." },
    { term: "Apo (B48, B100, CII, E)", full: "Apolipoprotein / Apoprotein", desc: "Phần protein nằm trên vỏ hạt lipoprotein, làm nhãn nhận diện: B48 (ngoại sinh/CM), B100 (nội sinh/VLDL-LDL), CII (hoạt hóa LPL), E (giúp gan nhận diện CM tàn dư & IDL)." },
    { term: "LPL", full: "Lipoprotein Lipase", desc: "Enzym ở thành mao mạch mô mỡ và cơ, cần Apo CII hoạt hóa, có nhiệm vụ thủy phân triglycerid trong Chylomicron và VLDL." },
    { term: "HbS", full: "Hemoglobin S (Sickle)", desc: "Huyết sắc tố bất thường trong bệnh thiếu máu hồng cầu liềm (đột biến gen cấu trúc T → A, chuỗi beta vị trí 6: Valin thay Glutamic)." },
    { term: "HbF", full: "Hemoglobin F (Fetal)", desc: "Huyết sắc tố bào thai (2 chuỗi alpha + 2 chuỗi gamma), tăng cao ở người trưởng thành trong bệnh Thalassemia do rối loạn gen điều hòa." },
    { term: "ADH", full: "Antidiuretic Hormone", desc: "Hormon chống bài niệu do vùng dưới đồi–tuyến yên sau tiết ra, quyết định lượng nước xuất ra qua thận (tăng tái hấp thu nước ở ống xa và ống góp)." },
    { term: "SIADH", full: "Syndrome of Inappropriate ADH secretion", desc: "Hội chứng tiết hormon chống bài niệu không thích hợp, gây tăng tái hấp thu nước đơn thuần → tăng thể tích tuần hoàn hữu hiệu và giảm Natri huyết thật sự." },
    { term: "ACTH", full: "Adrenocorticotropic Hormone", desc: "Hormon hướng vỏ thượng thận của tuyến yên; tăng trong hội chứng Cushing làm tăng tiết deoxycorticosterol (tác dụng giống aldosterone)." },
    { term: "GFR", full: "Glomerular Filtration Rate", desc: "Độ lọc cầu thận — chỉ số đánh giá tốc độ lọc máu của thận." },
    { term: "PaCO₂", full: "Partial pressure of arterial CO₂", desc: "Phân áp khí cacbonic trong máu động mạch (bình thường 35 – 45 mmHg), đại diện cho thành phần hô hấp trong cân bằng acid – bazơ." },
    { term: "HCO₃⁻", full: "Ion Bicarbonat", desc: "Thành phần kiềm chính của hệ đệm Bicarbonate trong máu (bình thường 22 – 26 mmol/L), đại diện cho thành phần chuyển hóa trong cân bằng acid – bazơ." },
    { term: "AG", full: "Anion Gap (Khoảng trống Anion)", desc: "Tính bằng Na⁺ - (Cl⁻ + HCO₃⁻), bình thường 12 ± 2 mmol/L; dùng để phân loại 2 nhóm nhiễm toan chuyển hóa (tăng AG hay AG bình thường)." },
    { term: "COPD", full: "Chronic Obstructive Pulmonary Disease", desc: "Bệnh phổi tắc nghẽn mạn tính — nguyên nhân kinh điển gây giảm thông khí ứ CO₂ dẫn đến nhiễm toan hô hấp." },
    { term: "ARDS", full: "Acute Respiratory Distress Syndrome", desc: "Hội chứng suy hô hấp cấp tiến triển — một nguyên nhân nặng gây nhiễm toan hô hấp." }
  ];

  const STORAGE_KEY = "slb_roi_loan_progress_v1";
  const THEME_KEY = "slb_roi_loan_theme_v1";

  // ===================== STATE =====================
  let progress = loadProgress();
  let config = {
    topic: "all",
    subtopic: "all",
    mode: "practice",
    count: 30
  };

  let session = null; // active quiz session
  let timerInterval = null;
  let activeReviewFilter = "all";

  // ===================== DOM REFS =====================
  const $ = (id) => document.getElementById(id);

  const views = {
    home: $("homeView"),
    quiz: $("quizView"),
    result: $("resultView")
  };

  // ===================== UTILITIES =====================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { mastered: {}, weak: {} };
      const parsed = JSON.parse(raw);
      return {
        mastered: parsed.mastered || {},
        weak: parsed.weak || {}
      };
    } catch {
      return { mastered: {}, weak: {} };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota error
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Format chemical formulas cleanly for readability
  function formatMedicalText(text) {
    let html = escapeHtml(text);
    html = html
      .replace(/PO4\^3-/g, "PO<sub>4</sub><sup>3−</sup>")
      .replace(/HPO4\^2-/g, "HPO<sub>4</sub><sup>2−</sup>")
      .replace(/H2PO4-/g, "H<sub>2</sub>PO<sub>4</sub><sup>−</sup>")
      .replace(/HCO3-/g, "HCO<sub>3</sub><sup>−</sup>")
      .replace(/H2CO3/g, "H<sub>2</sub>CO<sub>3</sub>")
      .replace(/NaHCO3/g, "NaHCO<sub>3</sub>")
      .replace(/PaCO2/g, "PaCO<sub>2</sub>")
      .replace(/PaO2/g, "PaO<sub>2</sub>")
      .replace(/PO2/g, "PO<sub>2</sub>")
      .replace(/CO2/g, "CO<sub>2</sub>")
      .replace(/H2O/g, "H<sub>2</sub>O")
      .replace(/NH4\+/g, "NH<sub>4</sub><sup>+</sup>")
      .replace(/NH3/g, "NH<sub>3</sub>")
      .replace(/Na\+/g, "Na<sup>+</sup>")
      .replace(/K\+/g, "K<sup>+</sup>")
      .replace(/Cl-/g, "Cl<sup>−</sup>")
      .replace(/Ca2\+/g, "Ca<sup>2+</sup>")
      .replace(/H\+/g, "H<sup>+</sup>")
      .replace(/NGOẠI TRỪ/g, '<strong style="color:var(--danger)">NGOẠI TRỪ</strong>')
      .replace(/KHÔNG ĐÚNG/g, '<strong style="color:var(--danger)">KHÔNG ĐÚNG</strong>');
    return html;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(Math.max(0, totalSeconds) / 60);
    const secs = Math.max(0, totalSeconds) % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function switchView(name) {
    Object.values(views).forEach((v) => v.classList.remove("active"));
    views[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================== FILTERING POOL =====================
  function getQuestionPool(topic, subtopic) {
    if (topic === "review") {
      const weakIds = new Set(Object.keys(progress.weak));
      return ALL_QUESTIONS.filter((q) => weakIds.has(q.id));
    }
    if (topic === "all") {
      return ALL_QUESTIONS.slice();
    }
    let pool = ALL_QUESTIONS.filter((q) => q.topic === topic);
    if (topic === "glucid-lipid-protid" && subtopic && subtopic !== "all") {
      pool = pool.filter((q) => q.subtopic === subtopic);
    }
    return pool;
  }

  // ===================== HOME VIEW =====================
  function updateHomeUI() {
    const masteredCount = Object.keys(progress.mastered).length;
    const reviewCount = Object.keys(progress.weak).length;

    $("statTotal").textContent = ALL_QUESTIONS.length;
    $("statMastered").textContent = masteredCount;
    $("statReview").textContent = reviewCount;
    $("reviewCountPill").textContent = `${reviewCount} câu`;

    const pool = getQuestionPool(config.topic, config.subtopic);
    const actualCount = config.count === "all" ? pool.length : Math.min(config.count, pool.length);

    if (pool.length === 0) {
      $("availableCountHint").textContent =
        config.topic === "review"
          ? "Hiện tại cậu chưa có câu nào bị sai hoặc trúng lụi. Hãy làm một lượt ôn luyện trước nhé!"
          : "Không có câu hỏi nào trong phạm vi này.";
      $("startQuizBtn").disabled = true;
    } else {
      $("availableCountHint").textContent =
        `Sẽ trộn ngẫu nhiên ${actualCount} câu từ ${pool.length} câu trong phạm vi đã chọn (xáo trộn cả câu hỏi và 4 đáp án A/B/C/D).`;
      $("startQuizBtn").disabled = false;
    }

    $("subtopicRow").classList.toggle("hidden", config.topic !== "glucid-lipid-protid");
  }

  // ===================== START SESSION =====================
  function startSession(customQuestions = null, customLabel = null, forcedMode = null) {
    clearInterval(timerInterval);
    const pool = customQuestions || getQuestionPool(config.topic, config.subtopic);
    if (!pool.length) return;

    const activeMode = forcedMode || config.mode;

    const targetCount = customQuestions
      ? pool.length
      : config.count === "all"
      ? pool.length
      : Math.min(config.count, pool.length);

    // Pick balanced or shuffled questions and ALWAYS shuffle options A/B/C/D
    const selectedQuestions = shuffleArray(pool)
      .slice(0, targetCount)
      .map((q) => {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correct
        }));
        const shuffledOptions = shuffleArray(indexedOptions);
        const newCorrectIndex = shuffledOptions.findIndex((o) => o.isCorrect);
        return {
          ...q,
          shuffledOptions: shuffledOptions.map((o) => o.text),
          shuffledCorrect: newCorrectIndex
        };
      });

    const durationSec = selectedQuestions.length * 50; // 50s per question in exam mode

    session = {
      mode: activeMode,
      label: customLabel || (config.topic === "all" ? "Tổng hợp cả 3 bài" : TOPIC_LABELS[config.topic] || "Ôn câu cần nhớ"),
      questions: selectedQuestions,
      currentIndex: 0,
      answers: selectedQuestions.map(() => ({
        selected: null,
        confidence: "sure", // "sure" | "unsure" | "guess"
        locked: false,
        flagged: false
      })),
      startedAt: Date.now(),
      remainingSec: durationSec,
      finished: false
    };

    $("quizModeBadge").textContent = session.mode === "practice" ? "Ôn luyện tức thì" : "Thi thử bấm giờ";
    $("confidenceBar").classList.toggle("hidden", session.mode !== "practice");
    $("examTimer").classList.toggle("hidden", session.mode !== "exam");
    $("submitExamEarlyBtn").classList.toggle("hidden", session.mode !== "exam");
    $("finishQuizSideBtn").textContent = session.mode === "exam" ? "Nộp bài & Chấm điểm" : "Kết thúc & Xem tổng kết";

    if (session.mode === "exam") {
      updateTimerDisplay();
      timerInterval = setInterval(() => {
        session.remainingSec -= 1;
        updateTimerDisplay();
        if (session.remainingSec <= 0) {
          clearInterval(timerInterval);
          finishSession();
        }
      }, 1000);
    }

    switchView("quiz");
    renderCurrentQuestion();
    renderNavigator();
  }

  function updateTimerDisplay() {
    if (!session) return;
    const el = $("examTimer");
    el.textContent = formatTime(session.remainingSec);
    el.classList.toggle("warning", session.remainingSec <= 120);
  }

  // ===================== RENDER QUESTION =====================
  function renderCurrentQuestion() {
    const idx = session.currentIndex;
    const total = session.questions.length;
    const q = session.questions[idx];
    const ans = session.answers[idx];

    $("quizProgressText").textContent = `Câu ${idx + 1} / ${total}`;
    const answeredCount = session.answers.filter((a) => a.selected !== null).length;
    $("progressBarFill").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    // Flag button state
    const flagBtn = $("flagBtn");
    flagBtn.classList.toggle("flagged", ans.flagged);
    flagBtn.textContent = ans.flagged ? "★ Đã đánh dấu" : "☆ Đánh dấu xem lại";

    // Badges
    $("questionBadges").innerHTML = `
      <span class="q-badge q-badge-topic">${escapeHtml(TOPIC_LABELS[q.topic])}</span>
      <span class="q-badge">${escapeHtml(q.subtopic)}</span>
      <span class="q-badge q-badge-type">${escapeHtml(q.type)}</span>
    `;

    // Stem
    $("questionStem").innerHTML = `${idx + 1}. ${formatMedicalText(q.question)}`;

    // Confidence bar (Practice mode)
    if (session.mode === "practice") {
      document.querySelectorAll(".conf-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.conf === ans.confidence);
        btn.disabled = ans.locked;
      });
    }

    // Options
    const letters = ["A", "B", "C", "D"];
    const optionsHtml = q.shuffledOptions
      .map((optText, optIdx) => {
        let cls = "option-btn";
        if (session.mode === "practice" && ans.locked) {
          if (optIdx === q.shuffledCorrect) cls += " is-correct";
          else if (optIdx === ans.selected) cls += " is-wrong";
        } else if (ans.selected === optIdx) {
          cls += " selected";
        }
        const disabledAttr = session.mode === "practice" && ans.locked ? "disabled" : "";
        return `
          <button type="button" class="${cls}" data-opt="${optIdx}" ${disabledAttr}>
            <span class="option-letter">${letters[optIdx]}</span>
            <span class="option-text">${formatMedicalText(optText)}</span>
          </button>
        `;
      })
      .join("");
    $("optionsList").innerHTML = optionsHtml;

    // Bind option clicks
    $("optionsList").querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSelectOption(Number(btn.dataset.opt)));
    });

    // Explanation box (Practice mode only when locked)
    const expBox = $("explanationBox");
    if (session.mode === "practice" && ans.locked) {
      const isCorrect = ans.selected === q.shuffledCorrect;
      const isLucky = isCorrect && ans.confidence !== "sure";

      expBox.classList.remove("hidden", "exp-correct", "exp-lucky", "exp-wrong");
      if (isCorrect && !isLucky) {
        expBox.classList.add("exp-correct");
        $("expHeader").textContent = "✓ Chính xác và nắm vững! Đã ghi nhận vào danh sách đã thuộc.";
      } else if (isLucky) {
        expBox.classList.add("exp-lucky");
        $("expHeader").textContent =
          "⚠ Đúng nhưng chưa chắc chắn (Trúng lụi / Phân vân) — Đã tự động lưu vào Kho cần ôn lại!";
      } else {
        expBox.classList.add("exp-wrong");
        $("expHeader").textContent = `✕ Chưa đúng! Đáp án chuẩn là ${letters[q.shuffledCorrect]} — Đã lưu vào Kho cần ôn lại.`;
      }

      $("expMainText").innerHTML = formatMedicalText(q.explanation);
      $("expDistractorText").innerHTML = formatMedicalText(q.distractors);
      $("expSourceText").textContent = `Nguồn: ${q.source}`;
    } else {
      expBox.classList.add("hidden");
    }

    // Navigation buttons
    $("prevBtn").disabled = idx === 0;
    $("nextBtn").textContent =
      idx === total - 1
        ? session.mode === "exam"
          ? "Nộp bài & Chấm điểm"
          : "Xem tổng kết →"
        : "Câu tiếp theo →";

    renderNavigator();
  }

  function handleSelectOption(optIdx) {
    if (!session || session.finished) return;
    const idx = session.currentIndex;
    const q = session.questions[idx];
    const ans = session.answers[idx];

    if (session.mode === "practice") {
      if (ans.locked) return;
      ans.selected = optIdx;
      ans.locked = true;

      const isCorrect = optIdx === q.shuffledCorrect;
      recordQuestionMastery(q.id, isCorrect, ans.confidence);
    } else {
      ans.selected = optIdx;
    }

    renderCurrentQuestion();
  }

  function recordQuestionMastery(qId, isCorrect, confidence) {
    if (isCorrect && confidence === "sure") {
      progress.mastered[qId] = true;
      delete progress.weak[qId];
    } else {
      progress.weak[qId] = isCorrect ? "lucky" : "wrong";
      delete progress.mastered[qId];
    }
    saveProgress();
  }

  function renderNavigator() {
    if (!session) return;
    const grid = $("navGrid");
    grid.innerHTML = session.questions
      .map((q, i) => {
        const a = session.answers[i];
        let cls = "nav-item";
        if (i === session.currentIndex) cls += " current";
        if (a.flagged) cls += " flagged";

        if (session.mode === "practice" && a.locked) {
          if (a.selected === q.shuffledCorrect) {
            cls += a.confidence === "sure" ? " correct" : " lucky";
          } else {
            cls += " wrong";
          }
        } else if (a.selected !== null) {
          cls += " answered";
        }
        return `<button type="button" class="${cls}" data-nav="${i}">${i + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.currentIndex = Number(btn.dataset.nav);
        renderCurrentQuestion();
        $("navPanel").classList.remove("open");
      });
    });
  }

  // ===================== FINISH & RESULTS =====================
  function finishSession() {
    if (!session || session.finished) return;
    clearInterval(timerInterval);
    session.finished = true;

    const elapsedSec = Math.round((Date.now() - session.startedAt) / 1000);
    const total = session.questions.length;
    let sureCorrect = 0;
    let luckyCorrect = 0;
    let wrong = 0;

    const breakdownMap = {};

    session.questions.forEach((q, i) => {
      const a = session.answers[i];
      const isCorrect = a.selected === q.shuffledCorrect;

      // Record mastery for exam mode at submission
      if (session.mode === "exam") {
        recordQuestionMastery(q.id, isCorrect, "sure");
      }

      if (isCorrect) {
        if (session.mode === "practice" && a.confidence !== "sure") {
          luckyCorrect += 1;
        } else {
          sureCorrect += 1;
        }
      } else {
        wrong += 1;
      }

      const key = `${TOPIC_LABELS[q.topic]} — ${q.subtopic}`;
      if (!breakdownMap[key]) breakdownMap[key] = { label: key, correct: 0, total: 0 };
      breakdownMap[key].total += 1;
      if (isCorrect) breakdownMap[key].correct += 1;
    });

    const totalCorrect = sureCorrect + luckyCorrect;
    const score10 = total > 0 ? ((totalCorrect / total) * 10).toFixed(1) : "0.0";
    const pct = total > 0 ? Math.round((totalCorrect / total) * 100) : 0;

    $("scoreTen").textContent = score10;
    $("resultModeTag").textContent = `${session.mode === "exam" ? "Thi thử" : "Ôn luyện"} • ${session.label}`;

    if (pct >= 85 && luckyCorrect <= 2) {
      $("resultHeadline").textContent = "Rất vững kiến thức — Sẵn sàng vào phòng thi!";
    } else if (pct >= 65) {
      $("resultHeadline").textContent = "Khá tốt — Cần vá thêm vài lỗ hổng & câu trúng lụi";
    } else {
      $("resultHeadline").textContent = "Cần ôn kỹ lại các cơ chế bệnh sinh trọng tâm";
    }

    $("resultSubline").textContent =
      `Cậu trả lời đúng ${totalCorrect}/${total} câu (${pct}%).` +
      (luckyCorrect > 0
        ? ` Trong đó có ${luckyCorrect} câu trúng lụi / phân vân đã được tự động thêm vào Kho ôn lại để chống hổng kiến thức.`
        : "");

    $("kpiSureCorrect").textContent = sureCorrect;
    $("kpiLuckyCorrect").textContent = luckyCorrect;
    $("kpiWrong").textContent = wrong;
    $("kpiDuration").textContent = formatTime(elapsedSec);

    // Enable/disable retry weak button
    const weakInSession = session.questions.filter((q, i) => {
      const a = session.answers[i];
      const isCorrect = a.selected === q.shuffledCorrect;
      return !isCorrect || (session.mode === "practice" && a.confidence !== "sure");
    });
    $("retryWeakBtn").disabled = weakInSession.length === 0;
    $("retryWeakBtn").textContent =
      weakInSession.length > 0
        ? `Ôn lại ngay ${weakInSession.length} câu sai & trúng lụi`
        : "Không có câu sai nào!";

    // Render breakdown
    const breakdownArr = Object.values(breakdownMap).sort((a, b) => a.correct / a.total - b.correct / b.total);
    $("breakdownList").innerHTML = breakdownArr
      .map((item) => {
        const p = Math.round((item.correct / item.total) * 100);
        const level = p >= 80 ? "high" : p >= 55 ? "mid" : "low";
        return `
          <div class="breakdown-item">
            <div class="breakdown-top">
              <span>${escapeHtml(item.label)}</span>
              <span>${item.correct}/${item.total} (${p}%)</span>
            </div>
            <div class="breakdown-bar">
              <div class="breakdown-fill ${level}" style="width: ${p}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    activeReviewFilter = "all";
    document.querySelectorAll("#reviewFilterChips .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.filter === "all");
    });
    renderReviewList();
    updateHomeUI();
    switchView("result");
  }

  function renderReviewList() {
    if (!session) return;
    const letters = ["A", "B", "C", "D"];

    const items = session.questions
      .map((q, i) => {
        const a = session.answers[i];
        const isCorrect = a.selected === q.shuffledCorrect;
        const isLucky = isCorrect && session.mode === "practice" && a.confidence !== "sure";
        return { q, a, i, isCorrect, isLucky };
      })
      .filter((item) => {
        if (activeReviewFilter === "wrong") return !item.isCorrect;
        if (activeReviewFilter === "lucky") return item.isLucky;
        if (activeReviewFilter === "flagged") return item.a.flagged;
        return true;
      });

    if (!items.length) {
      $("reviewList").innerHTML = `<p style="color:var(--text-soft);margin:0">Không có câu nào thuộc bộ lọc này.</p>`;
      return;
    }

    $("reviewList").innerHTML = items
      .map(({ q, a, i, isCorrect, isLucky }) => {
        const statusClass = !isCorrect ? "rc-wrong" : isLucky ? "rc-lucky" : "rc-correct";
        const statusText = !isCorrect
          ? a.selected === null
            ? "Bỏ trống"
            : "Làm sai"
          : isLucky
          ? "Trúng lụi / Phân vân"
          : "Đúng vững";

        const optsHtml = q.shuffledOptions
          .map((text, optIdx) => {
            let optCls = "review-opt";
            let prefix = `${letters[optIdx]}. `;
            if (optIdx === q.shuffledCorrect) {
              optCls += " ro-correct";
              prefix = `✓ ${letters[optIdx]}. `;
            } else if (optIdx === a.selected) {
              optCls += " ro-wrong";
              prefix = `✕ ${letters[optIdx]}. `;
            }
            return `<div class="${optCls}">${prefix}${formatMedicalText(text)}</div>`;
          })
          .join("");

        return `
          <article class="review-card ${statusClass}">
            <div class="review-card-top">
              <div class="question-badges" style="margin:0">
                <span class="q-badge q-badge-topic">Câu ${i + 1}</span>
                <span class="q-badge">${escapeHtml(q.subtopic)}</span>
                <span class="q-badge">${escapeHtml(q.type)}</span>
                ${a.flagged ? '<span class="q-badge q-badge-type">★ Đã đánh dấu</span>' : ""}
              </div>
              <span class="review-status">${statusText}</span>
            </div>
            <p class="review-stem">${formatMedicalText(q.question)}</p>
            <div class="review-options">${optsHtml}</div>
            <div class="review-explain">
              <p><strong>Giải thích bản chất:</strong> ${formatMedicalText(q.explanation)}</p>
              <p><strong>Phân tích bẫy:</strong> ${formatMedicalText(q.distractors)}</p>
              <p style="font-size:0.8rem;color:var(--text-soft)"><em>Nguồn: ${escapeHtml(q.source)}</em></p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ===================== GLOSSARY MODAL =====================
  function renderGlossary(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = GLOSSARY_ITEMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.full.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      $("glossaryBody").innerHTML = `<p style="color:var(--text-soft)">Không tìm thấy từ viết tắt phù hợp.</p>`;
      return;
    }

    $("glossaryBody").innerHTML = filtered
      .map(
        (item) => `
          <div class="glossary-item">
            <div class="glossary-term">
              <strong>${escapeHtml(item.term)}</strong>
              <span>— ${escapeHtml(item.full)}</span>
            </div>
            <p>${formatMedicalText(item.desc)}</p>
          </div>
        `
      )
      .join("");
  }

  // ===================== THEME =====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      $("themeToggleBtn").textContent = "Chế độ sáng";
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(THEME_KEY, "light");
      $("themeToggleBtn").textContent = "Chế độ tối";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem(THEME_KEY, "dark");
      $("themeToggleBtn").textContent = "Chế độ sáng";
    }
  }

  // ===================== EVENT BINDINGS =====================
  function bindEvents() {
    // Theme & Home
    $("themeToggleBtn").addEventListener("click", toggleTheme);
    $("brandHomeBtn").addEventListener("click", () => {
      if (session && !session.finished && views.quiz.classList.contains("active")) {
        if (!confirm("Cậu có muốn quay về trang chủ không? Bài đang làm sẽ chưa được chấm.")) return;
        clearInterval(timerInterval);
      }
      updateHomeUI();
      switchView("home");
    });

    // Glossary
    $("glossaryBtn").addEventListener("click", () => {
      renderGlossary("");
      $("glossarySearch").value = "";
      $("glossaryModal").classList.remove("hidden");
      $("glossarySearch").focus();
    });
    $("closeGlossaryBtn").addEventListener("click", () => $("glossaryModal").classList.add("hidden"));
    $("glossaryBackdrop").addEventListener("click", () => $("glossaryModal").classList.add("hidden"));
    $("glossarySearch").addEventListener("input", (e) => renderGlossary(e.target.value));

    // Topic selection
    document.querySelectorAll(".topic-option").forEach((el) => {
      el.addEventListener("click", () => {
        document.querySelectorAll(".topic-option").forEach((t) => t.classList.remove("selected"));
        el.classList.add("selected");
        el.querySelector("input").checked = true;
        config.topic = el.dataset.topic;
        updateHomeUI();
      });
    });

    // Subtopic chips (Bài 1)
    document.querySelectorAll("#subtopicChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#subtopicChips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        config.subtopic = chip.dataset.subtopic;
        updateHomeUI();
      });
    });

    // Mode selection
    document.querySelectorAll(".mode-card").forEach((card) => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".mode-card").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        card.querySelector("input").checked = true;
        config.mode = card.dataset.mode;
      });
    });

    // Count chips
    document.querySelectorAll("#countChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#countChips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        config.count = chip.dataset.count === "all" ? "all" : Number(chip.dataset.count);
        updateHomeUI();
      });
    });

    // Start & Reset
    $("startQuizBtn").addEventListener("click", () => startSession());
    $("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ thống kê câu đã thuộc và kho câu cần ôn lại?")) return;
      progress = { mastered: {}, weak: {} };
      saveProgress();
      updateHomeUI();
    });

    // Confidence buttons
    document.querySelectorAll(".conf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!session || session.mode !== "practice") return;
        const ans = session.answers[session.currentIndex];
        if (ans.locked) return;
        ans.confidence = btn.dataset.conf;
        document.querySelectorAll(".conf-btn").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Quiz controls
    $("exitQuizBtn").addEventListener("click", () => {
      if (!confirm("Thoát bài đang làm về trang chủ?")) return;
      clearInterval(timerInterval);
      updateHomeUI();
      switchView("home");
    });

    $("flagBtn").addEventListener("click", () => {
      if (!session) return;
      const ans = session.answers[session.currentIndex];
      ans.flagged = !ans.flagged;
      renderCurrentQuestion();
    });

    $("toggleNavBtn").addEventListener("click", () => $("navPanel").classList.toggle("open"));
    $("closeNavBtn").addEventListener("click", () => $("navPanel").classList.remove("open"));

    $("prevBtn").addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex -= 1;
      renderCurrentQuestion();
    });

    $("nextBtn").addEventListener("click", () => {
      if (!session) return;
      if (session.currentIndex < session.questions.length - 1) {
        session.currentIndex += 1;
        renderCurrentQuestion();
      } else {
        confirmFinish();
      }
    });

    $("submitExamEarlyBtn").addEventListener("click", confirmFinish);
    $("finishQuizSideBtn").addEventListener("click", confirmFinish);

    // Result actions
    $("retryWeakBtn").addEventListener("click", () => {
      if (!session) return;
      const weakQs = session.questions
        .filter((q, i) => {
          const a = session.answers[i];
          const isCorrect = a.selected === q.shuffledCorrect;
          return !isCorrect || (session.mode === "practice" && a.confidence !== "sure");
        })
        .map((q) => ALL_QUESTIONS.find((orig) => orig.id === q.id))
        .filter(Boolean);

      if (!weakQs.length) return;
      startSession(weakQs, "Ôn lại câu sai & trúng lụi", "practice");
    });

    $("retrySameBtn").addEventListener("click", () => startSession());
    $("backHomeFromResultBtn").addEventListener("click", () => {
      updateHomeUI();
      switchView("home");
    });

    // Review filters
    document.querySelectorAll("#reviewFilterChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#reviewFilterChips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeReviewFilter = chip.dataset.filter;
        renderReviewList();
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!$("glossaryModal").classList.contains("hidden")) {
        if (e.key === "Escape") $("glossaryModal").classList.add("hidden");
        return;
      }
      if (!views.quiz.classList.contains("active") || !session || session.finished) return;

      const key = e.key.toLowerCase();
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (key in map) {
        handleSelectOption(map[key]);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (session.currentIndex < session.questions.length - 1) {
          session.currentIndex += 1;
          renderCurrentQuestion();
        } else {
          confirmFinish();
        }
      } else if (key === "f") {
        const ans = session.answers[session.currentIndex];
        ans.flagged = !ans.flagged;
        renderCurrentQuestion();
      } else if (e.key === "ArrowLeft" && session.currentIndex > 0) {
        session.currentIndex -= 1;
        renderCurrentQuestion();
      } else if (e.key === "ArrowRight" && session.currentIndex < session.questions.length - 1) {
        session.currentIndex += 1;
        renderCurrentQuestion();
      }
    });
  }

  function confirmFinish() {
    if (!session) return;
    const unanswered = session.answers.filter((a) => a.selected === null).length;
    if (unanswered > 0) {
      if (!confirm(`Cậu còn ${unanswered} câu chưa chọn đáp án. Vẫn muốn kết thúc và xem tổng kết?`)) {
        return;
      }
    }
    finishSession();
  }

  // ===================== INIT =====================
  initTheme();
  bindEvents();
  updateHomeUI();
})();
