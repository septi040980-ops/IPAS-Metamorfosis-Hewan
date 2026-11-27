const PG_QUESTIONS = [
  {
    id: 1,
    topic: "Pengertian Metamorfosis",
    question: "Perubahan bentuk tubuh hewan secara bertahap mulai dari menetas hingga menjadi hewan dewasa disebut ....",
    options: ["pertumbuhan", "metamorfosis", "perkembangbiakan", "adaptasi"],
    answer: 1,
    explanation: "Metamorfosis adalah perubahan bentuk tubuh hewan secara bertahap dari menetas hingga menjadi hewan dewasa."
  },
  {
    id: 2,
    topic: "Metamorfosis Sempurna",
    question: "Urutan tahapan pada metamorfosis sempurna yang benar adalah ....",
    options: [
      "telur → nimfa → dewasa",
      "telur → pupa → larva → dewasa",
      "telur → larva → pupa → imago",
      "larva → telur → pupa → imago"
    ],
    answer: 2,
    explanation: "Metamorfosis sempurna memiliki 4 tahap berurutan: telur → larva → pupa (kepompong) → imago (dewasa)."
  },
  {
    id: 3,
    topic: "Metamorfosis Sempurna",
    question: "Hewan di bawah ini yang mengalami metamorfosis sempurna adalah ....",
    options: [
      "belalang dan kecoa",
      "kupu-kupu dan nyamuk",
      "capung dan jangkrik",
      "ayam dan kucing"
    ],
    answer: 1,
    explanation: "Kupu-kupu dan nyamuk melewati fase larva dan pupa sehingga termasuk metamorfosis sempurna."
  },
  {
    id: 4,
    topic: "Siklus Kupu-kupu",
    question: "Tahap larva pada siklus hidup kupu-kupu disebut ....",
    options: ["berudu", "jentik", "ulat", "nimfa"],
    answer: 2,
    explanation: "Telur kupu-kupu menetas menjadi larva yang berbentuk ulat."
  },
  {
    id: 5,
    topic: "Siklus Kupu-kupu",
    question: "Pada saat berada di fase pupa (kepompong), kupu-kupu melakukan kegiatan ....",
    options: [
      "makan dedaunan sebanyak-banyaknya",
      "terbang mencari nektar bunga",
      "berpuasa dan mengalami pembentukan tubuh baru di dalam selubung",
      "bertelur di bawah permukaan daun"
    ],
    answer: 2,
    explanation: "Di dalam kepompong (pupa), ulat berpuasa dan organ tubuhnya berubah menjadi kupu-kupu."
  },
  {
    id: 6,
    topic: "Siklus Nyamuk",
    question: "Tahap larva pada nyamuk yang hidup di genangan air disebut ....",
    options: ["belatung", "jentik-jentik (tempayak)", "ulat", "kecebong"],
    answer: 1,
    explanation: "Larva nyamuk yang hidup di air dikenal sebagai jentik-jentik atau tempayak."
  },
  {
    id: 7,
    topic: "Siklus Lalat",
    question: "Lalat adalah serangga yang mengalami metamorfosis sempurna. Larva lalat yang sering ditemukan pada sisa makanan busuk disebut ....",
    options: ["nimfa", "jentik", "belatung", "kepompong"],
    answer: 2,
    explanation: "Larva lalat disebut belatung sebelum berubah menjadi pupa dan lalat dewasa."
  },
  {
    id: 8,
    topic: "Dampak Fase Metamorfosis",
    question: "Tahapan metamorfosis yang sering merugikan petani karena memakan daun tanaman dalam jumlah banyak adalah fase ....",
    options: ["telur", "larva (ulat)", "pupa (kepompong)", "imago (kupu-kupu)"],
    answer: 1,
    explanation: "Pada fase larva (ulat), hewan makan daun sangat banyak untuk menyimpan cadangan energi sebelum menjadi pupa."
  },
  {
    id: 9,
    topic: "Metamorfosis Tidak Sempurna",
    question: "Urutan tahapan metamorfosis tidak sempurna adalah ....",
    options: [
      "telur → larva → pupa → imago",
      "telur → nimfa → imago",
      "telur → pupa → imago",
      "nimfa → telur → dewasa"
    ],
    answer: 1,
    explanation: "Metamorfosis tidak sempurna hanya melalui 3 tahap: telur → nimfa → imago."
  },
  {
    id: 10,
    topic: "Metamorfosis Tidak Sempurna",
    question: "Tahapan yang tidak dialami oleh hewan bermetamorfosis tidak sempurna adalah ....",
    options: [
      "telur dan dewasa",
      "larva dan pupa (kepompong)",
      "telur dan nimfa",
      "nimfa dan imago"
    ],
    answer: 1,
    explanation: "Hewan bermetamorfosis tidak sempurna tidak mengalami fase larva dan pupa (kepompong)."
  },
  {
    id: 11,
    topic: "Metamorfosis Tidak Sempurna",
    question: "Berikut ini kelompok hewan yang mengalami metamorfosis tidak sempurna adalah ....",
    options: [
      "belalang, kecoa, dan capung",
      "nyamuk, lalat, dan lebah",
      "kupu-kupu, katak, dan kumbang",
      "kucing, sapi, dan burung"
    ],
    answer: 0,
    explanation: "Belalang, kecoa, dan capung mengalami metamorfosis tidak sempurna melalui fase nimfa."
  },
  {
    id: 12,
    topic: "Ciri Nimfa",
    question: "Hewan muda pada metamorfosis tidak sempurna disebut nimfa. Ciri utama nimfa belalang dibandingkan belalang dewasa adalah ....",
    options: [
      "bentuknya seperti cacing tanpa kaki",
      "terbungkus dalam kepompong keras",
      "bentuknya mirip belalang dewasa, tetapi lebih kecil dan belum bersayap",
      "hidup di dalam air dan bernapas dengan insang"
    ],
    answer: 2,
    explanation: "Nimfa sudah mirip hewan dewasa, namun ukurannya lebih kecil dan belum memiliki sayap."
  },
  {
    id: 13,
    topic: "Identifikasi Siklus Hidup",
    question: "Perhatikan ciri-ciri siklus hidup berikut:\n1) Mengalami fase telur.\n2) Tidak mengalami fase kepompong.\n3) Bentuk hewan muda sudah mirip dengan induknya.\n\nHewan yang memiliki ciri siklus hidup tersebut adalah ....",
    options: ["kupu-kupu", "lalat", "kecoa", "nyamuk"],
    answer: 2,
    explanation: "Kecoa mengalami metamorfosis tidak sempurna: bertelur, menetas menjadi nimfa yang mirip induknya, dan tanpa kepompong."
  },
  {
    id: 14,
    topic: "Siklus Hidup Katak",
    question: "Urutan siklus hidup katak yang tepat adalah ....",
    options: [
      "telur → berudu → katak muda → katak dewasa",
      "telur → kepompong → berudu → katak dewasa",
      "berudu → telur → katak muda → katak dewasa",
      "telur → nimfa → katak dewasa"
    ],
    answer: 0,
    explanation: "Siklus hidup katak dimulai dari telur → berudu (kecebong) → katak muda → katak dewasa."
  },
  {
    id: 15,
    topic: "Siklus Hidup Katak",
    question: "Perbedaan alat pernapasan antara berudu (kecebong) dan katak dewasa yang benar adalah ....",
    options: [
      "berudu bernapas dengan paru-paru, katak dewasa dengan insang",
      "berudu bernapas dengan insang, katak dewasa dengan paru-paru dan kulit",
      "keduanya bernapas hanya dengan insang",
      "berudu bernapas dengan trakea, katak dewasa dengan insang"
    ],
    answer: 1,
    explanation: "Berudu hidup di air dan bernapas dengan insang, sedangkan katak dewasa bernapas dengan paru-paru dan kulit."
  },
  {
    id: 16,
    topic: "Tanpa Metamorfosis",
    question: "Hewan berikut ini yang tidak mengalami metamorfosis dalam siklus hidupnya adalah ....",
    options: ["capung", "nyamuk", "ayam", "kupu-kupu"],
    answer: 2,
    explanation: "Ayam tidak bermetamorfosis karena anak ayam yang menetas sudah memiliki bentuk tubuh yang mirip ayam dewasa."
  },
  {
    id: 17,
    topic: "Tanpa Metamorfosis",
    question: "Anak kucing yang baru lahir memiliki bentuk tubuh yang sama dengan induknya, hanya ukurannya lebih kecil. Hal tersebut menunjukkan bahwa kucing mengalami ....",
    options: [
      "metamorfosis sempurna",
      "metamorfosis tidak sempurna",
      "siklus hidup tanpa metamorfosis",
      "fase kepompong singkat"
    ],
    answer: 2,
    explanation: "Kucing tidak mengalami perubahan bentuk tubuh yang drastis, sehingga termasuk siklus hidup tanpa metamorfosis."
  },
  {
    id: 18,
    topic: "Peran Hewan di Alam",
    question: "Meskipun ulat sering memakan daun, fase imago (kupu-kupu dewasa) justru sangat bermanfaat bagi tumbuhan karena membantu proses ....",
    options: [
      "fotosintesis daun",
      "penyerbukan bunga",
      "penguraian sampah",
      "penggemburan tanah"
    ],
    answer: 1,
    explanation: "Kupu-kupu dewasa mengisap nektar dan membantu memindahkan serbuk sari ke kepala putik (penyerbukan)."
  },
  {
    id: 19,
    topic: "Aplikasi Lingkungan (3M)",
    question: "Untuk memutus siklus hidup nyamuk agar tidak berkembang biak di sekitar rumah, cara paling tepat melalui gerakan 3M Plus adalah ....",
    options: [
      "menanam lebih banyak bunga di halaman",
      "menguras dan menutup tempat penampungan air secara rutin",
      "membiarkan kaleng bekas terisi air hujan",
      "menyiram tanaman setiap sore"
    ],
    answer: 1,
    explanation: "Nyamuk bertelur dan menjadi jentik di genangan air, sehingga menguras dan menutup wadah air memutus siklus hidupnya."
  },
  {
    id: 20,
    topic: "Penalaran (HOTS)",
    question: "Rina mengamati serangga di taman yang keluar dari telur dengan bentuk sudah mirip induknya, namun belum memiliki sayap. Serangga tersebut berganti kulit berkali-kali hingga bersayap lengkap. Berdasarkan pengamatan Rina, serangga tersebut mengalami ....",
    options: [
      "metamorfosis sempurna karena memiliki sayap",
      "metamorfosis tidak sempurna karena melalui fase nimfa tanpa pupa",
      "siklus tanpa metamorfosis karena bertelur",
      "metamorfosis amfibi karena hidup di dua alam"
    ],
    answer: 1,
    explanation: "Hewan muda yang mirip induk namun belum bersayap disebut nimfa. Tidak adanya fase pupa menandakan metamorfosis tidak sempurna."
  }
];

const ISIAN_QUESTIONS = [
  {
    id: 1,
    question: "Hewan dewasa hasil akhir dari proses metamorfosis disebut juga dengan istilah ....",
    accepted: ["imago"],
    displayAnswer: "Imago"
  },
  {
    id: 2,
    question: "Perubahan ulat menjadi kupu-kupu terjadi di dalam fase .... atau kepompong.",
    accepted: ["pupa"],
    displayAnswer: "Pupa"
  },
  {
    id: 3,
    question: "Tahap awal dari semua hewan yang mengalami metamorfosis dimulai dari ....",
    accepted: ["telur"],
    displayAnswer: "Telur"
  },
  {
    id: 4,
    question: "Hewan muda pada belalang dan kecoa sebelum menjadi dewasa disebut ....",
    accepted: ["nimfa"],
    displayAnswer: "Nimfa"
  },
  {
    id: 5,
    question: "Pada siklus hidup katak, tahap yang hidup di air, berekor, dan bernapas menggunakan insang disebut ....",
    accepted: ["berudu", "kecebong"],
    displayAnswer: "Berudu (atau kecebong)"
  }
];

const URAIAN_QUESTIONS = [
  {
    id: 1,
    question: "Jelaskan perbedaan antara metamorfosis sempurna dan metamorfosis tidak sempurna!",
    rubric: "Metamorfosis sempurna mengalami 4 tahap (telur → larva → pupa → imago) dan bentuk hewan mudanya sangat berbeda dari dewasanya. Metamorfosis tidak sempurna mengalami 3 tahap (telur → nimfa → imago), tanpa fase pupa, dan bentuk hewan mudanya mirip dengan dewasanya."
  },
  {
    id: 2,
    question: "Tuliskan urutan lengkap metamorfosis pada kupu-kupu mulai dari tahap pertama hingga dewasa!",
    rubric: "Telur → Ulat (larva) → Kepompong (pupa) → Kupu-kupu dewasa (imago)."
  },
  {
    id: 3,
    question: "Sebutkan 3 contoh hewan yang mengalami metamorfosis tidak sempurna dan 3 contoh hewan yang tidak mengalami metamorfosis!",
    rubric: "Metamorfosis tidak sempurna: belalang, kecoa, capung (atau jangkrik). Tanpa metamorfosis: ayam, kucing, sapi (atau kambing, ikan, bebek)."
  },
  {
    id: 4,
    question: "Mengapa ayam tidak disebut mengalami metamorfosis, meskipun mengalami perubahan ukuran dari anak ayam hingga ayam dewasa?",
    rubric: "Karena saat menetas, bentuk tubuh anak ayam sudah sama dengan induknya (memiliki paruh, dua kaki, sayap, dan bulu), hanya ukurannya yang bertambah besar."
  },
  {
    id: 5,
    question: "Jelaskan manfaat kupu-kupu dewasa bagi bunga dan mengapa kita perlu menjaga kelestarian ulat serta kupu-kupu di alam!",
    rubric: "Kupu-kupu dewasa membantu penyerbukan bunga agar tanaman dapat menghasilkan buah dan biji. Menjaga kelestariannya penting untuk keseimbangan ekosistem dan kelangsungan tumbuhan."
  }
];

const OPTION_LETTERS = ["A", "B", "C", "D"];

let activeOrder = [...PG_QUESTIONS];

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${target}`));
    });
  });
}

function renderPgQuestions() {
  const container = document.getElementById("pg-list");
  container.innerHTML = "";

  activeOrder.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "question-card";
    card.dataset.qid = String(item.id);

    const header = document.createElement("div");
    header.className = "question-header";

    const num = document.createElement("span");
    num.className = "q-num";
    num.textContent = `Soal ${index + 1}`;

    const topic = document.createElement("span");
    topic.className = "q-topic";
    topic.textContent = item.topic;

    header.append(num, topic);

    const qText = document.createElement("p");
    qText.className = "q-text";
    qText.textContent = item.question;

    const opts = document.createElement("div");
    opts.className = "options-list";

    item.options.forEach((optText, optIdx) => {
      const label = document.createElement("label");
      label.className = "option-item";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `pg-${item.id}`;
      radio.value = String(optIdx);
      radio.addEventListener("change", updatePgProgress);

      const textSpan = document.createElement("span");
      textSpan.textContent = `${OPTION_LETTERS[optIdx]}. ${optText}`;

      label.append(radio, textSpan);
      opts.appendChild(label);
    });

    const explanation = document.createElement("div");
    explanation.className = "explanation";
    explanation.id = `exp-${item.id}`;

    card.append(header, qText, opts, explanation);
    container.appendChild(card);
  });

  updatePgProgress();
}

function updatePgProgress() {
  const answered = activeOrder.filter((q) => {
    return Boolean(document.querySelector(`input[name="pg-${q.id}"]:checked`));
  }).length;

  const total = activeOrder.length;
  const pct = Math.round((answered / total) * 100);
  document.getElementById("progress-label").textContent = `Terjawab: ${answered} / ${total}`;
  document.getElementById("progress-pct").textContent = `${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
}

function getPredicate(score) {
  if (score >= 90) return "Sangat Baik (Mahir)";
  if (score >= 75) return "Baik (Cakap)";
  if (score >= 60) return "Cukup (Berkembang)";
  return "Perlu Bimbingan";
}

function gradePgQuiz() {
  let correctCount = 0;

  activeOrder.forEach((item) => {
    const selected = document.querySelector(`input[name="pg-${item.id}"]:checked`);
    const card = document.querySelector(`.question-card[data-qid="${item.id}"]`);
    const optionLabels = card.querySelectorAll(".option-item");
    const expBox = document.getElementById(`exp-${item.id}`);

    optionLabels.forEach((lbl, idx) => {
      lbl.classList.remove("correct", "wrong");
      if (idx === item.answer) {
        lbl.classList.add("correct");
      }
    });

    const userVal = selected ? Number(selected.value) : -1;
    const isCorrect = userVal === item.answer;
    if (isCorrect) {
      correctCount += 1;
      expBox.className = "explanation show ok";
      expBox.textContent = `Benar! ${item.explanation}`;
    } else {
      if (userVal >= 0 && optionLabels[userVal]) {
        optionLabels[userVal].classList.add("wrong");
      }
      const keyLetter = OPTION_LETTERS[item.answer];
      expBox.className = "explanation show bad";
      expBox.textContent = `Belum tepat (Kunci: ${keyLetter}). ${item.explanation}`;
    }
  });

  const score = Math.round((correctCount / activeOrder.length) * 100);
  const name = document.getElementById("student-name").value.trim() || "Siswa Kelas 3";
  const klass = document.getElementById("student-class").value.trim() || "Kelas III";

  const banner = document.getElementById("pg-result");
  document.getElementById("result-student").textContent = `${name} (${klass})`;
  document.getElementById("result-score").textContent = `${score}`;
  document.getElementById("result-detail").textContent =
    `Benar ${correctCount} dari ${activeOrder.length} soal • Predikat: ${getPredicate(score)}`;
  banner.classList.add("show");
  banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetPgQuiz(shuffle = false) {
  activeOrder = [...PG_QUESTIONS];
  if (shuffle) {
    for (let i = activeOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [activeOrder[i], activeOrder[j]] = [activeOrder[j], activeOrder[i]];
    }
  }
  document.getElementById("pg-result").classList.remove("show");
  renderPgQuestions();
}

function renderIsianAndUraian() {
  const isianBox = document.getElementById("isian-list");
  isianBox.innerHTML = "";

  ISIAN_QUESTIONS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const q = document.createElement("p");
    q.className = "q-text";
    q.textContent = `${item.id}. ${item.question}`;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "fill-input";
    input.id = `isian-input-${item.id}`;
    input.placeholder = "Ketik jawaban singkat di sini...";

    const fb = document.createElement("div");
    fb.className = "explanation";
    fb.id = `isian-fb-${item.id}`;

    card.append(q, input, fb);
    isianBox.appendChild(card);
  });

  const uraianBox = document.getElementById("uraian-list");
  uraianBox.innerHTML = "";

  URAIAN_QUESTIONS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const q = document.createElement("p");
    q.className = "q-text";
    q.textContent = `${item.id}. ${item.question}`;

    const area = document.createElement("textarea");
    area.className = "fill-input";
    area.rows = 3;
    area.placeholder = "Tuliskan jawaban lengkap di sini...";

    const rubric = document.createElement("div");
    rubric.className = "rubric-box";
    rubric.id = `uraian-rubric-${item.id}`;
    rubric.textContent = `Pedoman Jawaban: ${item.rubric}`;

    card.append(q, area, rubric);
    uraianBox.appendChild(card);
  });
}

function checkIsianAnswers() {
  let score = 0;
  ISIAN_QUESTIONS.forEach((item) => {
    const val = document.getElementById(`isian-input-${item.id}`).value.trim().toLowerCase();
    const fb = document.getElementById(`isian-fb-${item.id}`);
    const isOk = item.accepted.some((ans) => val === ans);

    if (isOk) {
      score += 1;
      fb.className = "explanation show ok";
      fb.textContent = `Tepat! Jawaban benar: ${item.displayAnswer}.`;
    } else {
      fb.className = "explanation show bad";
      fb.textContent = `Belum tepat. Kunci jawaban: ${item.displayAnswer}.`;
    }
  });

  const summary = document.getElementById("isian-summary");
  summary.textContent = `Skor Isian Singkat: ${score} / ${ISIAN_QUESTIONS.length} benar (${score * 4} dari 20 poin).`;
}

function toggleUraianRubrics() {
  const boxes = document.querySelectorAll(".rubric-box");
  const shouldShow = Array.from(boxes).some((el) => !el.classList.contains("show"));
  boxes.forEach((el) => el.classList.toggle("show", shouldShow));
}

function renderPrintSheet() {
  const pgTarget = document.getElementById("print-pg");
  const isianTarget = document.getElementById("print-isian");
  const uraianTarget = document.getElementById("print-uraian");
  const keyTarget = document.getElementById("print-answer-key");

  pgTarget.innerHTML = "";
  PG_QUESTIONS.forEach((item, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "print-q";

    const title = document.createElement("div");
    title.textContent = `${idx + 1}. ${item.question}`;
    title.style.whiteSpace = "pre-line";

    const ul = document.createElement("ul");
    ul.className = "print-opts";
    item.options.forEach((opt, oIdx) => {
      const li = document.createElement("li");
      li.textContent = `${OPTION_LETTERS[oIdx]}. ${opt}`;
      ul.appendChild(li);
    });

    wrap.append(title, ul);
    pgTarget.appendChild(wrap);
  });

  isianTarget.innerHTML = "";
  ISIAN_QUESTIONS.forEach((item) => {
    const p = document.createElement("div");
    p.className = "print-q";
    p.textContent = `${item.id}. ${item.question}`;
    isianTarget.appendChild(p);
  });

  uraianTarget.innerHTML = "";
  URAIAN_QUESTIONS.forEach((item) => {
    const p = document.createElement("div");
    p.className = "print-q";
    p.textContent = `${item.id}. ${item.question}`;
    uraianTarget.appendChild(p);
  });

  keyTarget.innerHTML = "";
  const pgKey = document.createElement("p");
  pgKey.textContent =
    "Pilihan Ganda: " +
    PG_QUESTIONS.map((q, i) => `${i + 1}.${OPTION_LETTERS[q.answer]}`).join("  |  ");

  const isianKey = document.createElement("p");
  isianKey.textContent =
    "Isian Singkat: " +
    ISIAN_QUESTIONS.map((q) => `${q.id}. ${q.displayAnswer}`).join("  |  ");

  const uraianTitle = document.createElement("p");
  uraianTitle.innerHTML = "<strong>Pedoman Jawaban Uraian:</strong>";

  const uraianList = document.createElement("ol");
  URAIAN_QUESTIONS.forEach((q) => {
    const li = document.createElement("li");
    li.textContent = q.rubric;
    uraianList.appendChild(li);
  });

  keyTarget.append(pgKey, isianKey, uraianTitle, uraianList);
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderPgQuestions();
  renderIsianAndUraian();
  renderPrintSheet();

  document.getElementById("btn-grade-pg").addEventListener("click", gradePgQuiz);
  document.getElementById("btn-reset-pg").addEventListener("click", () => resetPgQuiz(false));
  document.getElementById("btn-shuffle-pg").addEventListener("click", () => resetPgQuiz(true));
  document.getElementById("btn-check-isian").addEventListener("click", checkIsianAnswers);
  document.getElementById("btn-toggle-rubric").addEventListener("click", toggleUraianRubrics);

  const toggleKeyCheck = document.getElementById("toggle-print-key");
  const keySection = document.getElementById("print-answer-key-wrap");
  toggleKeyCheck.addEventListener("change", () => {
    keySection.classList.toggle("hidden", !toggleKeyCheck.checked);
  });

  document.getElementById("btn-print-now").addEventListener("click", () => window.print());
});
