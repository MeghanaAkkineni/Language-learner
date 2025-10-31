/* Learnova - main script
   - Keeps original Korean lessons intact
   - Adds other languages with same 5-lesson format
   - Navbar language switcher (no progress reset)
   - History & badges persist in localStorage
*/

const lessons = {
  Korean: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → 안녕하세요 (Annyeonghaseyo)",
        "Goodbye → 안녕히 가세요 (Annyeonghi gaseyo)",
        "Thank you → 감사합니다 (Gamsahamnida)",
        "Yes → 네 (Ne)",
        "No → 아니요 (Aniyo)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 하나 (Hana)",
        "Two → 둘 (Dul)",
        "Three → 셋 (Set)",
        "Four → 넷 (Net)",
        "Five → 다섯 (Daseot)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → 밥 (Bap)",
        "Water → 물 (Mul)",
        "Tea → 차 (Cha)",
        "Apple → 사과 (Sagwa)",
        "Fish → 생선 (Saengseon)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 빨강 (Ppalgang)",
        "Blue → 파랑 (Parang)",
        "Green → 초록 (Chorok)",
        "Yellow → 노랑 (Norang)",
        "Black → 검정 (Geomjeong)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 개 (Gae)",
        "Cat → 고양이 (Goyangi)",
        "Bird → 새 (Sae)",
        "Cow → 소 (So)",
        "Horse → 말 (Mal)"
      ]
    }
  ],

  Japanese: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → こんにちは (Konnichiwa)",
        "Goodbye → さようなら (Sayonara)",
        "Thank you → ありがとう (Arigatou)",
        "Yes → はい (Hai)",
        "No → いいえ (Iie)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 一 (Ichi)",
        "Two → 二 (Ni)",
        "Three → 三 (San)",
        "Four → 四 (Yon)",
        "Five → 五 (Go)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → ご飯 (Gohan)",
        "Water → 水 (Mizu)",
        "Tea → お茶 (Ocha)",
        "Apple → りんご (Ringo)",
        "Fish → 魚 (Sakana)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 赤 (Aka)",
        "Blue → 青 (Ao)",
        "Green → 緑 (Midori)",
        "Yellow → 黄 (Ki)",
        "Black → 黒 (Kuro)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 犬 (Inu)",
        "Cat → 猫 (Neko)",
        "Bird → 鳥 (Tori)",
        "Cow → 牛 (Ushi)",
        "Horse → 馬 (Uma)"
      ]
    }
  ],

  Chinese: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → 你好 (Nǐ hǎo)",
        "Goodbye → 再见 (Zàijiàn)",
        "Thank you → 谢谢 (Xièxiè)",
        "Yes → 是 (Shì)",
        "No → 不是 (Bù shì)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 一 (Yī)",
        "Two → 二 (Èr)",
        "Three → 三 (Sān)",
        "Four → 四 (Sì)",
        "Five → 五 (Wǔ)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → 饭 (Fàn)",
        "Water → 水 (Shuǐ)",
        "Tea → 茶 (Chá)",
        "Apple → 苹果 (Píngguǒ)",
        "Fish → 鱼 (Yú)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 红 (Hóng)",
        "Blue → 蓝 (Lán)",
        "Green → 绿 (Lǜ)",
        "Yellow → 黄 (Huáng)",
        "Black → 黑 (Hēi)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 狗 (Gǒu)",
        "Cat → 猫 (Māo)",
        "Bird → 鸟 (Niǎo)",
        "Cow → 牛 (Niú)",
        "Horse → 马 (Mǎ)"
      ]
    }
  ],

  French: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → Bonjour",
        "Goodbye → Au revoir",
        "Thank you → Merci",
        "Yes → Oui",
        "No → Non"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → Un",
        "Two → Deux",
        "Three → Trois",
        "Four → Quatre",
        "Five → Cinq"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → Riz",
        "Water → Eau",
        "Tea → Thé",
        "Apple → Pomme",
        "Fish → Poisson"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → Rouge",
        "Blue → Bleu",
        "Green → Vert",
        "Yellow → Jaune",
        "Black → Noir"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → Chien",
        "Cat → Chat",
        "Bird → Oiseau",
        "Cow → Vache",
        "Horse → Cheval"
      ]
    }
  ],

  Spanish: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → Hola",
        "Goodbye → Adiós",
        "Thank you → Gracias",
        "Yes → Sí",
        "No → No"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → Uno",
        "Two → Dos",
        "Three → Tres",
        "Four → Cuatro",
        "Five → Cinco"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → Arroz",
        "Water → Agua",
        "Tea → Té",
        "Apple → Manzana",
        "Fish → Pescado"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → Rojo",
        "Blue → Azul",
        "Green → Verde",
        "Yellow → Amarillo",
        "Black → Negro"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → Perro",
        "Cat → Gato",
        "Bird → Pájaro",
        "Cow → Vaca",
        "Horse → Caballo"
      ]
    }
  ]
};

// app state
let selectedLanguage = "";
let selectedLevel = "";
let currentLesson = 0;
let flashIndex = 0;
let quizIndex = 0;
let score = 0;
let username = "";

// persisted arrays
let history = JSON.parse(localStorage.getItem("learnova_history") || "[]");
let badges = JSON.parse(localStorage.getItem("learnova_badges") || "[]");

// helper to save
function persist() {
  localStorage.setItem("learnova_history", JSON.stringify(history));
  localStorage.setItem("learnova_badges", JSON.stringify(badges));
}

/* ---------- UI helpers ---------- */
function showPage(pageId) {
  document.querySelectorAll("#app > section").forEach(s => s.style.display = "none");
  const el = document.getElementById(pageId);
  if (el) el.style.display = "block";
}

function updateHeaderInfo() {
  document.getElementById("displayUser").innerText = username ? `User: ${username}` : "";
  document.getElementById("displayLanguage").innerText = selectedLanguage ? `Language: ${selectedLanguage}` : "";
  document.getElementById("displayLevel").innerText = selectedLevel ? `Level: ${selectedLevel}` : "";
}

/* ---------- Login / navigation ---------- */
function goToLanguage() {
  username = document.getElementById("username").value.trim();
  if (!username) { alert("Please enter your name."); return; }
  showPage("languagePage");
  updateHeaderInfo();
}

function goToLevel() {
  const sel = document.getElementById("language").value;
  if (!sel) { alert("Please choose a language."); return; }
  selectedLanguage = sel;
  updateHeaderInfo();
  showPage("levelPage");
}

function startLesson() {
  const lev = document.getElementById("level").value;
  if (!lev) { alert("Please choose a level."); return; }
  selectedLevel = lev;
  currentLesson = 0;
  flashIndex = 0;
  updateHeaderInfo();
  renderLesson();
  showPage("lessonPage");
}

/* ---------- Lesson flow ---------- */
function renderLesson() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  document.getElementById("lessonTitle").innerText = `${selectedLanguage} - ${lessonData.title}`;
  document.getElementById("lessonContent").innerHTML = `<p>${lessonData.content[flashIndex]}</p>`;

  document.getElementById("nextQBtn").style.display = (flashIndex < lessonData.content.length - 1) ? "inline-block" : "none";
  document.getElementById("quizBtn").style.display = (flashIndex === lessonData.content.length - 1) ? "inline-block" : "none";

  // clear quiz UI
  document.getElementById("question").innerText = "";
  document.getElementById("options").innerHTML = "";
  document.getElementById("score").innerHTML = "";
  document.getElementById("nextLessonBtn").style.display = "none";
}

function nextQuestion() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  if (flashIndex < lessonData.content.length - 1) {
    flashIndex++;
    renderLesson();
  }
}

/* ---------- Quiz flow ---------- */
function startQuiz() {
  quizIndex = 0;
  score = 0;
  showPage("quizPage");
  showQuestion();
}

function showQuestion() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  if (quizIndex < lessonData.content.length) {
    const q = lessonData.content[quizIndex];
    const parts = q.split("→");
    document.getElementById("question").innerText = `What is "${parts[0].trim()}" in ${selectedLanguage}?`;

    // options
    const opts = lessonData.content.map(i => i.split("→")[1].trim());
    // shuffle
    const shuffled = opts.slice().sort(() => Math.random() - 0.5);
    const optDiv = document.getElementById("options");
    optDiv.innerHTML = "";
    shuffled.forEach(opt => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.onclick = () => checkAnswer(opt, parts[1].trim());
      optDiv.appendChild(btn);
    });
  } else {
    showResult();
  }
}

function checkAnswer(selected, correct) {
  if (selected === correct) score++;
  quizIndex++;
  showQuestion();
}

function showResult() {
  document.getElementById("question").innerText = "Lesson Completed!";
  document.getElementById("options").innerHTML = "";
  const lessonLen = lessons[selectedLanguage][currentLesson].content.length;
  const emoji = score >= lessonLen - 1 ? "🎉😃" : "🙂📖";
  document.getElementById("score").innerHTML = `<span class="emoji">${emoji}</span><br>Your Score: ${score}/${lessonLen}`;
  document.getElementById("nextLessonBtn").style.display = "inline-block";

  // record history (with language)
  history.push({
    user: username,
    language: selectedLanguage,
    level: selectedLevel,
    lesson: lessons[selectedLanguage][currentLesson].title,
    score,
    timestamp: new Date().toISOString()
  });

  // award badge if score good
  if (score >= lessonLen - 1) {
    const badgeLabel = `${selectedLanguage} - ${lessons[selectedLanguage][currentLesson].title}`;
    // avoid duplicates of same badge for same lesson
    if (!badges.includes(badgeLabel)) {
      badges.push(badgeLabel);
    }
  }

  persist();
}

/* ---------- next lesson ---------- */
function nextLesson() {
  currentLesson++;
  flashIndex = 0;
  if (currentLesson < lessons[selectedLanguage].length) {
    renderLesson();
    showPage("lessonPage");
  } else {
    // finished all lessons for the selected language
    document.getElementById("app").innerHTML = `<div class="container"><h2>🏆 ${username}, you completed all lessons for ${selectedLanguage}! Great job!</h2></div>`;
  }
}

/* ---------- history & badges UI ---------- */
function openHistoryModal() {
  populateHistory();
  document.getElementById("historyModal").style.display = "flex";
}
function closeHistoryModal() { document.getElementById("historyModal").style.display = "none"; }

function openBadgesModal() {
  populateBadges();
  document.getElementById("badgesModal").style.display = "flex";
}
function closeBadgesModal() { document.getElementById("badgesModal").style.display = "none"; }

function populateHistory() {
  const list = document.getElementById("historyList");
  if (!history.length) { list.innerHTML = "<p>No history yet!</p>"; return; }
  list.innerHTML = history.slice().reverse().map(h => {
    const when = new Date(h.timestamp).toLocaleString();
    return `<li><strong>${h.language}</strong> — ${h.lesson} — ${h.score} — <small>${when}</small></li>`;
  }).join("");
}

function populateBadges() {
  const container = document.getElementById("badgeContainer");
  if (!badges.length) { container.innerHTML = "<p>No badges yet!</p>"; return; }
  container.innerHTML = badges.map(b => `<div class="badge">🏅 ${b}</div>`).join("");
}

function clearHistory() {
  if (!confirm("Clear learning history?")) return;
  history = [];
  persist();
  populateHistory();
}

function clearBadges() {
  if (!confirm("Clear badges?")) return;
  badges = [];
  persist();
  populateBadges();
}

/* ---------- language switching (navbar) ---------- */
function switchLanguage(lang) {
  selectedLanguage = lang;
  // keep currentLesson/index if possible; clamp if out of range
  if (!lessons[selectedLanguage]) {
    alert("Language data not found.");
    return;
  }
  if (currentLesson >= lessons[selectedLanguage].length) currentLesson = 0;
  flashIndex = 0;
  updateHeaderInfo();
  // if logged in & in lesson flow, update lesson content live
  const visibleLesson = document.getElementById("lessonPage").style.display !== "none";
  if (visibleLesson) {
    renderLesson();
    showPage("lessonPage");
  } else {
    // change only header if not in lesson
    showPage("languagePage");
    // ensure language select shows current selection
    const sel = document.getElementById("language");
    if (sel) {
      sel.value = selectedLanguage;
    }
  }
  // friendly toast
  alert(`Switched to ${lang}. You can continue learning without losing progress.`);
}

/* ---------- logout ---------- */
function logout() {
  if (confirm("Logout and reload app?")) location.reload();
}

/* ---------- startup: restore persisted -> no auto language chosen ---------- */
(function init() {
  // restore selects (keep them unselected by default)
  updateHeaderInfo();
  // if previous history/badges already loaded from localStorage, nothing more to do
})();
