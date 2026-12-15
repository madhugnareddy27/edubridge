"use strict";

/* --------------------------------
   EDUBRIDGE COURSE DATA
--------------------------------- */

const courses = [
  {
    id: 1,
    title: "Python Programming",
    category: "Programming",
    level: "Beginner",
    duration: "6 weeks",
    icon: "🐍",
    art: "art-blue",
    description: "Learn programming fundamentals, variables, loops, functions and problem-solving."
  },
  {
    id: 2,
    title: "Web Development",
    category: "Web Development",
    level: "Beginner",
    duration: "8 weeks",
    icon: "🌐",
    art: "art-purple",
    description: "Learn HTML, CSS and JavaScript to create responsive websites."
  },
  {
    id: 3,
    title: "Data Science Basics",
    category: "Data Science",
    level: "Beginner",
    duration: "7 weeks",
    icon: "📊",
    art: "art-green",
    description: "Explore data analysis, statistics and visualisation fundamentals."
  },
  {
    id: 4,
    title: "Java Programming",
    category: "Programming",
    level: "Intermediate",
    duration: "8 weeks",
    icon: "☕",
    art: "art-orange",
    description: "Understand object-oriented programming and core Java concepts."
  },
  {
    id: 5,
    title: "UI/UX Design Fundamentals",
    category: "Career Skills",
    level: "Beginner",
    duration: "5 weeks",
    icon: "🎨",
    art: "art-pink",
    description: "Learn design principles, wireframes and user-friendly interfaces."
  },
  {
    id: 6,
    title: "Machine Learning Basics",
    category: "Data Science",
    level: "Intermediate",
    duration: "9 weeks",
    icon: "🤖",
    art: "art-cyan",
    description: "Discover machine learning concepts, datasets and model fundamentals."
  }
];

/* --------------------------------
   COURSE VIDEO LESSONS
--------------------------------- */

const courseLessons = {
  1: [
    { title: "Python Complete Beginner Course", description: "Learn Python fundamentals.", video: "rfscVS0vtbw" },
    { title: "Python Functions and Loops", description: "Practise functions and loops.", video: "kqtD5dpn9C8" }
  ],
  2: [
    { title: "HTML and CSS Beginner Course", description: "Build your first website.", video: "a_iQb1lnAEQ" },
    { title: "JavaScript Full Course", description: "Learn JavaScript fundamentals.", video: "PkZNo7MFNFg" }
  ],
  3: [
    { title: "Data Science Beginner Course", description: "Understand data science basics.", video: "ua-CiDNNj30" }
  ],
  4: [
    { title: "Java Programming Course", description: "Learn Java programming.", video: "A74TOX803D0" }
  ],
  5: [
    { title: "UI UX Design Fundamentals", description: "Learn interface design.", video: "c9Wg6Cb_YlU" }
  ],
  6: [
    { title: "Machine Learning Full Course", description: "Learn machine learning basics.", video: "i_LwzRVP7bg" }
  ]
};

const completedLessons = loadData("edubridge_completed_lessons", {});
let activeCourseId = null;
let activeLessonIndex = 0;

/* --------------------------------
   LOCAL STORAGE
--------------------------------- */

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

const studentData = {
  enrolled: loadData("edubridge_enrolled", []),
  saved: loadData("edubridge_saved", []),
  scores: loadData("edubridge_scores", []),
  activities: loadData("edubridge_activities", []),
  interests: loadData("edubridge_interests", [])
};

function saveData() {
  try {
    localStorage.setItem("edubridge_enrolled", JSON.stringify(studentData.enrolled));
    localStorage.setItem("edubridge_saved", JSON.stringify(studentData.saved));
    localStorage.setItem("edubridge_scores", JSON.stringify(studentData.scores));
    localStorage.setItem("edubridge_activities", JSON.stringify(studentData.activities));
    localStorage.setItem("edubridge_interests", JSON.stringify(studentData.interests));
  } catch (error) {
    showToast("Browser storage is unavailable. Your changes may not persist.");
  }
}

/* --------------------------------
   COMMON HELPERS
--------------------------------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function addActivity(message) {
  studentData.activities.unshift({
    message,
    date: new Date().toLocaleDateString()
  });

  studentData.activities = studentData.activities.slice(0, 8);
  saveData();
  renderActivity();
}

/* --------------------------------
   DASHBOARD
--------------------------------- */

function updateDashboard() {
  document.getElementById("enrolledCount").textContent =
    studentData.enrolled.length;

  document.getElementById("quizCount").textContent =
    studentData.scores.length;

  const average = studentData.scores.length
    ? Math.round(
        studentData.scores.reduce((total, score) => total + score, 0) /
        studentData.scores.length
      )
    : 0;

  document.getElementById("averageScore").textContent = average + "%";

  document.getElementById("savedCount").textContent =
    studentData.saved.length;

  renderActivity();
}

function renderActivity() {
  const list = document.getElementById("activityList");

  if (!studentData.activities.length) {
    list.innerHTML = '<p class="empty-state">Your learning activity will appear here.</p>';
    return;
  }

  list.innerHTML = studentData.activities.map(item => `
    <div class="activity-item">
      <span>✓ ${escapeHTML(item.message)}</span>
      <span>${escapeHTML(item.date)}</span>
    </div>
  `).join("");
}

/* --------------------------------
   COURSE EXPLORER
--------------------------------- */

function renderCourses() {
  const grid = document.getElementById("courseGrid");
  const search = document.getElementById("courseSearch").value.toLowerCase().trim();
  const category = document.getElementById("categoryFilter").value;

  const filtered = courses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(search) ||
      course.description.toLowerCase().includes(search) ||
      course.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  document.getElementById("noCourses").classList.toggle(
    "hidden",
    filtered.length > 0
  );

  grid.innerHTML = filtered.map(course => {
    const enrolled = studentData.enrolled.includes(course.id);
    const saved = studentData.saved.includes(course.id);

    return `
      <article class="course-card">
        <div class="course-art ${course.art}">
          <span>${course.icon}</span>
        </div>

        <div class="course-info">
          <span class="course-category">${escapeHTML(course.category.toUpperCase())}</span>
          <h3>${escapeHTML(course.title)}</h3>
          <p>${escapeHTML(course.description)}</p>

          <div class="course-meta">
            <span>◷ ${escapeHTML(course.duration)}</span>
            <span>● ${escapeHTML(course.level)}</span>
          </div>

          <div class="course-actions">
            <button class="btn ${enrolled ? "btn-outline" : "btn-primary"}"
              data-enroll="${course.id}" type="button">
              ${enrolled ? "Added ✓" : "Start Learning"}
            </button>

            <button class="btn btn-outline save-button ${saved ? "saved" : ""}"
              data-save="${course.id}" type="button">
              ${saved ? "Saved ✓" : "♡ Save"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* --------------------------------
   MY COURSES
--------------------------------- */

function renderMyCourses() {
  const grid = document.getElementById("myCoursesGrid");
  const empty = document.getElementById("myCoursesEmpty");

  const enrolledCourses = courses.filter(course =>
    studentData.enrolled.includes(course.id)
  );

  grid.innerHTML = enrolledCourses.map(course => `
    <article class="course-card">
      <div class="course-art ${course.art}">
        <span>${course.icon}</span>
      </div>

      <div class="course-info">
        <span class="course-category">${escapeHTML(course.category.toUpperCase())}</span>
        <h3>${escapeHTML(course.title)}</h3>
        <p>${escapeHTML(course.description)}</p>

        <div class="course-meta">
          <span>◷ ${escapeHTML(course.duration)}</span>
          <span>● ${escapeHTML(course.level)}</span>
        </div>

        <span class="my-course-status">✓ Added to My Learning</span>
        <button class="btn btn-primary"
  data-open-course="${course.id}" type="button">
  Continue Learning →
</button>

        <button class="remove-course" data-remove-course="${course.id}" type="button">
          Remove Course
        </button>
      </div>
    </article>
  `).join("");

  empty.classList.toggle("hidden", enrolledCourses.length > 0);
}

function openMyCourses() {
  const section = document.getElementById("myCourses");

  section.classList.remove("hidden");
  renderMyCourses();

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* --------------------------------
   COURSE VIDEO PLAYER
--------------------------------- */

function openCoursePlayer(courseId) {
  const course = courses.find(item => item.id === courseId);
  if (!course) return;

  activeCourseId = courseId;
  activeLessonIndex = 0;

  document.getElementById("coursePlayer").classList.remove("hidden");
  document.getElementById("myCourses").classList.add("hidden");
  document.getElementById("courses").classList.add("hidden");

  document.getElementById("playerCourseTitle").textContent = course.title;
  document.getElementById("playerCourseDescription").textContent = course.description;

  renderCoursePlayer();

  document.getElementById("coursePlayer").scrollIntoView({
    behavior: "smooth"
  });
}

function renderCoursePlayer() {
  const lessons = courseLessons[activeCourseId] || [];
  const lesson = lessons[activeLessonIndex];

  if (!lesson) return;

  document.getElementById("lessonVideo").src =
    "https://www.youtube.com/embed/" + lesson.video;

  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonDescription").textContent = lesson.description;

  const completed = completedLessons[activeCourseId] || [];

  document.getElementById("lessonList").innerHTML = lessons.map((item, index) => `
    <button class="lesson-item ${index === activeLessonIndex ? "active" : ""} ${completed.includes(index) ? "completed" : ""}"
      data-lesson-index="${index}" type="button">
      <span>${completed.includes(index) ? "✓" : "▶"}</span>
      <span>${escapeHTML(item.title)}
        <small>${completed.includes(index) ? "Completed" : "Video lesson"}</small>
      </span>
    </button>
  `).join("");

  const percentage = Math.round(
    (completed.length / lessons.length) * 100
  );

  document.getElementById("courseProgressText").textContent = percentage + "%";
  document.getElementById("courseProgressBar").style.width = percentage + "%";

  document.getElementById("completeLesson").textContent =
    completed.includes(activeLessonIndex)
      ? "Lesson Completed ✓"
      : "Mark Lesson as Complete ✓";
}

document.getElementById("lessonList").addEventListener("click", event => {
  const button = event.target.closest("[data-lesson-index]");
  if (!button) return;

  activeLessonIndex = Number(button.dataset.lessonIndex);
  renderCoursePlayer();
});

document.getElementById("completeLesson").addEventListener("click", () => {
  if (activeCourseId === null) return;

  if (!completedLessons[activeCourseId]) {
    completedLessons[activeCourseId] = [];
  }

  if (!completedLessons[activeCourseId].includes(activeLessonIndex)) {
    completedLessons[activeCourseId].push(activeLessonIndex);

    localStorage.setItem(
      "edubridge_completed_lessons",
      JSON.stringify(completedLessons)
    );

    addActivity("Completed a lesson in " +
      courses.find(item => item.id === activeCourseId).title);
  }

  renderCoursePlayer();
});

document.getElementById("backToMyCourses").addEventListener("click", () => {
  document.getElementById("coursePlayer").classList.add("hidden");
  document.getElementById("myCourses").classList.remove("hidden");

  renderMyCourses();
  document.getElementById("myCourses").scrollIntoView({
    behavior: "smooth"
  });
});
/* --------------------------------
   COURSE BUTTON ACTIONS
--------------------------------- */

document.addEventListener("click", function(event) {
  const openCourseButton = event.target.closest("[data-open-course]");

  if (openCourseButton) {
    openCoursePlayer(Number(openCourseButton.dataset.openCourse));
    return;
  }
  const enrollButton = event.target.closest("[data-enroll]");
  const saveButton = event.target.closest("[data-save]");
  const removeButton = event.target.closest("[data-remove-course]");

  if (enrollButton) {
    const id = Number(enrollButton.dataset.enroll);
    const course = courses.find(item => item.id === id);

    if (!course) return;

    if (studentData.enrolled.includes(id)) {
      showToast("This course is already in My Courses.");
      return;
    }

    studentData.enrolled.push(id);
    saveData();
    updateDashboard();
    renderCourses();
    renderMyCourses();

    addActivity("Added " + course.title + " to My Courses");
    showToast(course.title + " added to your learning list!");
  }

  if (saveButton) {
    const id = Number(saveButton.dataset.save);
    const course = courses.find(item => item.id === id);

    if (!course) return;

    if (studentData.saved.includes(id)) {
      studentData.saved = studentData.saved.filter(item => item !== id);
      showToast("Course removed from saved list.");
    } else {
      studentData.saved.push(id);
      showToast("Course saved successfully!");
      addActivity("Saved " + course.title);
    }

    saveData();
    updateDashboard();
    renderCourses();
  }

  if (removeButton) {
    const id = Number(removeButton.dataset.removeCourse);
    const course = courses.find(item => item.id === id);

    if (!course) return;

    studentData.enrolled = studentData.enrolled.filter(item => item !== id);

    saveData();
    updateDashboard();
    renderMyCourses();
    renderCourses();

    addActivity("Removed " + course.title + " from My Courses");
    showToast("Course removed from My Courses.");
  }
});

/* --------------------------------
   MY COURSES NAVIGATION
--------------------------------- */

document.getElementById("openMyCourses").addEventListener("click", openMyCourses);

document.getElementById("backToCourses").addEventListener("click", () => {
  document.getElementById("myCourses").classList.add("hidden");

  document.getElementById("courses").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* --------------------------------
   SEARCH AND FILTER
--------------------------------- */

document.getElementById("courseSearch").addEventListener("input", renderCourses);
document.getElementById("categoryFilter").addEventListener("change", renderCourses);

/* --------------------------------
   MOBILE NAVIGATION
--------------------------------- */

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("active");
  });
});

/* --------------------------------
   CAREER ROADMAPS
--------------------------------- */

const roadmapDescriptions = {
  "Web Developer":
    "Start with HTML and CSS, learn JavaScript, practise responsive layouts, build several projects and publish a portfolio.",

  "AI / ML Learner":
    "Build Python fundamentals, study basic mathematics and statistics, learn data preparation, explore machine learning algorithms and create projects.",

  "Data Analyst":
    "Learn spreadsheets, SQL, statistics, Python and data visualisation. Practise with real-world datasets and explain your findings.",

  "UI / UX Designer":
    "Study design principles, understand user needs, create wireframes, develop prototypes and build a portfolio of design case studies."
};

document.querySelectorAll(".roadmap-button").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.roadmap;
    const detail = document.getElementById("roadmapDetail");

    detail.innerHTML = `
      <h3>${escapeHTML(name)} — Learning Path</h3>
      <p>${escapeHTML(roadmapDescriptions[name])}</p>
    `;

    detail.classList.remove("hidden");
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

/* --------------------------------
   WORKSHOP INTERESTS
--------------------------------- */

document.querySelectorAll(".interest-button").forEach(button => {
  const eventName = button.dataset.event;

  if (studentData.interests.includes(eventName)) {
    button.textContent = "Added to Interests ✓";
  }

  button.addEventListener("click", () => {
    if (studentData.interests.includes(eventName)) {
      showToast("This topic is already in your interests.");
      return;
    }

    studentData.interests.push(eventName);
    saveData();

    button.textContent = "Added to Interests ✓";
    addActivity("Added interest: " + eventName);
    showToast("Added to your interests!");
  });
});

/* --------------------------------
   QUIZ QUESTIONS
--------------------------------- */

const quizQuestions = [
  {
    question: "Which language is commonly used for web page structure?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: 1,
    explanation: "HTML defines the structure and content of web pages."
  },
  {
    question: "Which CSS property changes text colour?",
    options: ["background", "font-size", "color", "border"],
    answer: 2,
    explanation: "The color property controls the colour of text."
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["let", "print", "echo", "define"],
    answer: 0,
    explanation: "The let keyword declares a block-scoped variable."
  },
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: 0,
    explanation: "CPU stands for Central Processing Unit."
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: 1,
    explanation: "A queue follows First In, First Out (FIFO)."
  }
];

let currentQuestion = 0;
let quizScore = 0;
let answerSelected = false;

function renderQuestion() {
  const question = quizQuestions[currentQuestion];

  document.getElementById("questionNumber").textContent =
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

  document.getElementById("quizProgressText").textContent =
    `${Math.round((currentQuestion / quizQuestions.length) * 100)}% completed`;

  document.getElementById("quizProgressBar").style.width =
    `${(currentQuestion / quizQuestions.length) * 100}%`;

  document.getElementById("questionText").textContent = question.question;

  document.getElementById("quizFeedback").textContent = "";

  document.getElementById("nextQuestion").disabled = true;
  document.getElementById("nextQuestion").classList.remove("hidden");
  document.getElementById("restartQuiz").classList.add("hidden");
  document.getElementById("quizResult").classList.add("hidden");

  answerSelected = false;

  document.getElementById("quizOptions").innerHTML =
    question.options.map((option, index) => `
      <button class="quiz-option" data-answer="${index}" type="button">
        ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
      </button>
    `).join("");
}

document.getElementById("quizOptions").addEventListener("click", event => {
  const button = event.target.closest("[data-answer]");

  if (!button || answerSelected) return;

  answerSelected = true;

  const selected = Number(button.dataset.answer);
  const question = quizQuestions[currentQuestion];
  const feedback = document.getElementById("quizFeedback");

  document.querySelectorAll(".quiz-option").forEach(option => {
    option.disabled = true;

    const optionIndex = Number(option.dataset.answer);

    if (optionIndex === question.answer) {
      option.classList.add("correct");
    } else if (optionIndex === selected) {
      option.classList.add("incorrect");
    }
  });

  if (selected === question.answer) {
    quizScore++;
    feedback.textContent = "Correct! " + question.explanation;
    feedback.style.color = "#16865e";
  } else {
    feedback.textContent = "Not quite. " + question.explanation;
    feedback.style.color = "#c44757";
  }

  document.getElementById("nextQuestion").disabled = false;
});

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (!answerSelected) return;

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  const score = Math.round((quizScore / quizQuestions.length) * 100);

  studentData.scores.push(score);
  saveData();
  updateDashboard();

  document.getElementById("questionNumber").textContent = "Quiz completed";
  document.getElementById("quizProgressText").textContent = "100% completed";
  document.getElementById("quizProgressBar").style.width = "100%";

  document.getElementById("questionText").textContent =
    "You have completed the quiz!";

  document.getElementById("quizOptions").innerHTML = "";
  document.getElementById("quizFeedback").textContent = "";

  document.getElementById("nextQuestion").classList.add("hidden");
  document.getElementById("restartQuiz").classList.remove("hidden");

  const result = document.getElementById("quizResult");
  result.classList.remove("hidden");

  result.innerHTML = `
    <h3>Your Score: ${quizScore} / ${quizQuestions.length}</h3>
    <p>You scored ${score}%. Keep practising and improving!</p>
  `;

  addActivity("Completed the knowledge quiz with " + score + "%");
  showToast("Quiz completed! Your score is " + score + "%.");
}

document.getElementById("restartQuiz").addEventListener("click", () => {
  currentQuestion = 0;
  quizScore = 0;
  answerSelected = false;
  renderQuestion();
});

/* --------------------------------
   INITIAL PAGE SETUP
--------------------------------- */

function initializeWebsite() {
  renderCourses();
  renderMyCourses();
  updateDashboard();
  renderQuestion();
}

initializeWebsite();