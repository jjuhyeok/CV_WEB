import "./style.css";
const resume = {
  nameKo: "전주혁",
  nameEn: "Juhyeok Jeon",
  headline: "AI Engineer · AI Agent",
  summary:
    "AI/데이터 문제를 제품과 시스템으로 연결하는 것을 좋아합니다. (요약 문구는 src/main.js에서 자유롭게 수정하세요.)",
  contacts: {
    phone: "010-9377-9555",
    email: "wngur21011928@gmail.com",
    links: [
      { label: "GitHub", href: "" },
      { label: "DACON", href: "" },
      { label: "LinkedIn", href: "" }
    ]
  },
  highlights: [
    "데이터·AI 경진대회 다수 수상 (장관상 포함)",
    "금융/산업 도메인 AI Agent 및 예측/탐지 시스템 개발",
    "교육/강연 및 콘텐츠 제작 경험"
  ],
  experience: [
    {
      period: "2025.10 – 현재",
      org: "GenOn",
      role: "AI Engineer",
      team: "Agent 개발그룹",
      bullets: []
    },
    {
      period: "2024.12 – 2025.02",
      org: "KB국민은행",
      role: "AI Engineer",
      team: "금융 AI 센터",
      bullets: [
        "KB고객언어 AI Agent 개발: 가이드라인 기반 고객 친화적 표현으로 변환",
        "내부 통제 FDS AI Agent 개발: 영업점 관점의 내부통제 지원 Agent 설계/구현",
        "2,783명 설문 기반 현황/인식 조사 및 분석"
      ]
    },
    {
      period: "2023.02 – 2023.12",
      org: "㈜인이지",
      role: "AI Engineer",
      team: "AI SW 개발팀",
      bullets: [
        "철강 크레인 모터 이상 조기 탐지/모니터링 및 알람 솔루션",
        "정유 공정 데이터 기반 품질 변수 예측 및 최적화 알고리즘 개발"
      ]
    },
    {
      period: "2022.05 – 2022.12",
      org: "ASL (Autonomous Shipping Lab)",
      role: "Research Assistant",
      team: "",
      bullets: []
    },
    {
      period: "Freelance",
      org: "LG AI Research / DACON",
      role: "강연 · 콘텐츠 제작",
      team: "",
      bullets: [
        "LG Aimers 멘토링데이 특강 (2025.05)",
        "DACON 인공지능 랭커 특강 (2023.12, 2024.12)",
        "경진대회 수상 코드 해설서 제작/납품 (2024.03–06, 2025.11.06 기준 828명 학습)"
      ]
    }
  ],
  awards: [
    "2024.10–11 데이터·AI를 활용한 물가 예측 경진대회 대상 (농림축산식품부 장관상)",
    "2023.09 온라인 채널 제품 판매량 예측 AI 경진대회 대상 (고용노동부 장관상)",
    "2023.09–11 HD현대 AI Challenge 대상",
    "2024.01–02 Pathology Medical Image AI Challenge 대상 (서울대학교병원)",
    "2024.10 2024 자동차 데이터 분석 경진대회 최우수상",
    "그 외 다수 수상 (src/main.js의 awards 배열에서 전체 편집 가능)"
  ],
  competitions: [
    "2025.06–08 Boost up AI 2025: 신약 개발 경진대회 Private 1st",
    "2025.08–09 식음업장 메뉴 수요 예측 AI 해커톤 본선 Private 8th",
    "2025.09–10 토스 NEXT ML CHALLENGE CTR 모델 개발 Private 37th",
    "2024.11–12 K-water 상수도 관망 이상 감지 AI 경진대회 Public/Private 5th",
    "2023.03 스마트 공장 제품 품질 상태 분류 AI 경진대회 Public 1st, Private 5th",
    "2022.08 자율주행 센서 안테나 성능 예측 AI 경진대회 Public/Private 1st"
  ],
  education: [
    {
      period: "2021.03 – 2025.02",
      school: "세종대학교 (졸업)",
      detail: "지능기전공학부 무인이동체공학과(전공), 인공지능학과(부전공)"
    }
  ],
  certifications: ["빅데이터분석기사", "ADsP (Advanced Data Analytics Semi-Professional)"],
  skills: [
    "Python",
    "C",
    "Machine Learning",
    "Deep Learning",
    "Data Analysis",
    "Data Science",
    "AI Agent"
  ],
  patents: ["AI 특허 출원 (출원번호 10-2025-0112044) — 발명자·출원인: 전주혁 (추가 출원 준비 중)"],
  projects: [
    {
      period: "2025.07 – 현재",
      title: "Stock AI Agent (개인, 1인)",
      bullets: [
        "시장 정보를 탐색/분석/예측하는 다중 Agent 기반 주식 분석·의사결정 지원 시스템",
        "실시간 시장 변화에 빠르게 대응하는 에이전트 파이프라인 설계"
      ],
      links: []
    },
    {
      period: "2025.06 – 현재",
      title: "Actionable AI Agent (개인, 1인)",
      bullets: [
        "게임 화면을 인식·판단·행동하는 자율 플레이 시스템",
        "화면 분석, 텍스트 인식, 전투 판단, 대화 등 전 과정 의사결정을 Agent가 수행"
      ],
      links: []
    },
    {
      period: "2025.05 – 현재",
      title: "스포츠 분석 AI Agent App (개인, 1인)",
      bullets: [
        "스포츠 분석/예측을 채팅 형식으로 제공하는 AI Agent 애플리케이션",
        "프론트엔드/백엔드/크롤링/AI 기능 전반 개발"
      ],
      links: []
    }
  ]
};

function buildResumeContext(r) {
  const lines = [];
  lines.push(`Name: ${r.nameKo} (${r.nameEn})`);
  lines.push(`Headline: ${r.headline}`);
  lines.push(`Summary: ${r.summary}`);
  lines.push(`Contacts: phone=${r.contacts.phone}, email=${r.contacts.email}`);
  lines.push(
    `Links: ${r.contacts.links
      .map((l) => `${l.label}${l.href ? `(${l.href})` : ""}`)
      .join(", ")}`
  );
  lines.push(`Highlights: ${r.highlights.join(" | ")}`);
  lines.push("");
  lines.push("Experience:");
  for (const e of r.experience) {
    lines.push(`- ${e.period} | ${e.org} | ${e.role}${e.team ? ` | ${e.team}` : ""}`);
    for (const b of e.bullets || []) lines.push(`  * ${b}`);
  }
  lines.push("");
  lines.push("Projects:");
  for (const p of r.projects) {
    lines.push(`- ${p.period} | ${p.title}`);
    for (const b of p.bullets || []) lines.push(`  * ${b}`);
  }
  lines.push("");
  lines.push("Awards:");
  for (const a of r.awards) lines.push(`- ${a}`);
  lines.push("");
  lines.push("Competitions:");
  for (const c of r.competitions) lines.push(`- ${c}`);
  lines.push("");
  lines.push("Education:");
  for (const ed of r.education) lines.push(`- ${ed.period} | ${ed.school} | ${ed.detail}`);
  lines.push("");
  lines.push(`Certifications: ${r.certifications.join(", ")}`);
  lines.push(`Skills: ${r.skills.join(", ")}`);
  lines.push(`Patents: ${r.patents.join(" | ")}`);
  return lines.join("\n");
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTagList(items) {
  return items.map((x) => `<li class="tag">${escapeHtml(x)}</li>`).join("");
}

function renderTimeline(items) {
  return items
    .map((it) => {
      const bullets = (it.bullets || [])
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("");
      return `
        <article class="tlItem">
          <div class="tlMeta">
            <div class="tlPeriod">${escapeHtml(it.period || "")}</div>
          </div>
          <div class="tlBody">
            <h3 class="tlTitle">${escapeHtml(it.org || "")}</h3>
            <div class="tlSub">${escapeHtml(it.role || "")}${it.team ? ` · ${escapeHtml(it.team)}` : ""}</div>
            ${bullets ? `<ul class="bullets">${bullets}</ul>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderList(items) {
  return items.map((x) => `<li>${escapeHtml(x)}</li>`).join("");
}

function render() {
  const app = /** @type {HTMLElement} */ (document.querySelector("#app"));

  const linksHtml = resume.contacts.links
    .map((l) => {
      const href = (l.href || "").trim();
      const label = escapeHtml(l.label);
      if (!href) return `<span class="link link--placeholder">${label} (URL 추가)</span>`;
      return `<a class="link" href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${label}</a>`;
    })
    .join(" · ");

  app.innerHTML = `
    <div class="shell">
      <header class="hero">
        <div class="hero__top">
          <div>
            <h1 class="name">${escapeHtml(resume.nameKo)} <span class="name__en">${escapeHtml(
    resume.nameEn
  )}</span></h1>
            <p class="headline">${escapeHtml(resume.headline)}</p>
          </div>
          <nav class="hero__nav" aria-label="Sections">
            <a class="navLink" href="#experience">경력</a>
            <a class="navLink" href="#projects">프로젝트</a>
            <a class="navLink" href="#awards">수상</a>
            <a class="navLink" href="#skills">스킬</a>
          </nav>
        </div>

        <p class="summary">${escapeHtml(resume.summary)}</p>

        <div class="meta">
          <div class="meta__row">
            <span class="meta__k">Mobile</span>
            <a class="link" href="tel:${escapeHtml(resume.contacts.phone.replaceAll("-", ""))}">${escapeHtml(
    resume.contacts.phone
  )}</a>
          </div>
          <div class="meta__row">
            <span class="meta__k">E-mail</span>
            <a class="link" href="mailto:${escapeHtml(resume.contacts.email)}">${escapeHtml(
    resume.contacts.email
  )}</a>
          </div>
          <div class="meta__row">
            <span class="meta__k">Channel</span>
            <span class="meta__v">${linksHtml}</span>
          </div>
        </div>

        <ul class="highlights" aria-label="Highlights">
          ${resume.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </header>

      <main class="grid">
        <section class="card card--main" id="experience">
          <h2>Work Experience</h2>
          <div class="timeline">
            ${renderTimeline(resume.experience)}
          </div>
        </section>

        <aside class="side">
          <section class="card" id="skills">
            <h2>Skills</h2>
            <ul class="tags">${renderTagList(resume.skills)}</ul>
          </section>

          <section class="card">
            <h2>Education</h2>
            <div class="stack">
              ${resume.education
                .map(
                  (e) => `
                    <div class="stackItem">
                      <div class="stackTitle">${escapeHtml(e.school)}</div>
                      <div class="stackMeta">${escapeHtml(e.period)}</div>
                      <div class="stackDesc">${escapeHtml(e.detail)}</div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </section>

          <section class="card">
            <h2>Certification</h2>
            <ul class="plainList">${renderList(resume.certifications)}</ul>
          </section>

          <section class="card">
            <h2>Patent</h2>
            <ul class="plainList">${renderList(resume.patents)}</ul>
          </section>
        </aside>

        <section class="card card--main" id="projects">
          <h2>Projects</h2>
          <div class="projGrid">
            ${resume.projects
              .map((p) => {
                const bullets = p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
                return `
                  <article class="proj">
                    <div class="proj__meta">${escapeHtml(p.period)}</div>
                    <h3 class="proj__title">${escapeHtml(p.title)}</h3>
                    <ul class="bullets">${bullets}</ul>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>

        <section class="card card--main" id="awards">
          <h2>Awards</h2>
          <ul class="plainList">${renderList(resume.awards)}</ul>
        </section>

        <section class="card card--main" id="competitions">
          <h2>Competition Experience</h2>
          <ul class="plainList">${renderList(resume.competitions)}</ul>
          <p class="note">
            * Public: 대회 마감 전까지 공개된 일부 평가 데이터 기반 등수 · Private: 마감 후 전체 평가 데이터 기반 최종 등수
          </p>
        </section>
      </main>

      <footer class="footer">
        <div class="footer__inner">
          <span>© ${new Date().getFullYear()} ${escapeHtml(resume.nameEn)}</span>
          <span class="footer__sep">·</span>
          <span class="footer__muted">이 페이지는 PDF를 불러오지 않는 HTML 이력서입니다.</span>
        </div>
      </footer>
    </div>

    <button class="chatFab" id="chatFab" aria-label="Open chat" title="Chat">Chat</button>
    <section class="chatPanel" id="chatPanel" aria-label="Resume chat" aria-hidden="true">
      <header class="chatHeader">
        <div class="chatTitle">
          <div class="chatTitle__main">이력서 Q&A</div>
          <div class="chatTitle__sub">gpt-4o</div>
        </div>
        <div class="chatHeader__actions">
          <button class="iconBtn" id="chatReset" title="Reset chat" aria-label="Reset chat">↺</button>
          <button class="iconBtn" id="chatClose" title="Close" aria-label="Close">×</button>
        </div>
      </header>
      <div class="chatBody" id="chatBody" role="log" aria-live="polite"></div>
      <form class="chatComposer" id="chatForm">
        <input
          class="chatInput"
          id="chatInput"
          type="text"
          inputmode="text"
          autocomplete="off"
          placeholder="이력서에 대해 질문해보세요…"
        />
        <button class="chatSend" id="chatSend" type="submit">Send</button>
      </form>
      <div class="chatHint">
        API 키는 서버 환경변수 <code>OPENAI_API_KEY</code>로 설정하세요.
      </div>
    </section>
  `;
}

render();

// Chat logic (uses local same-origin proxy: POST /api/chat)
const chatFab = /** @type {HTMLButtonElement} */ (document.querySelector("#chatFab"));
const chatPanel = /** @type {HTMLElement} */ (document.querySelector("#chatPanel"));
const chatClose = /** @type {HTMLButtonElement} */ (document.querySelector("#chatClose"));
const chatReset = /** @type {HTMLButtonElement} */ (document.querySelector("#chatReset"));
const chatBody = /** @type {HTMLElement} */ (document.querySelector("#chatBody"));
const chatForm = /** @type {HTMLFormElement} */ (document.querySelector("#chatForm"));
const chatInput = /** @type {HTMLInputElement} */ (document.querySelector("#chatInput"));
const chatSend = /** @type {HTMLButtonElement} */ (document.querySelector("#chatSend"));

const RESUME_CONTEXT = buildResumeContext(resume);
const chatMessages = [
  {
    role: "assistant",
    content:
      "안녕하세요. 이력서에 대해 무엇이든 물어보세요. (예: 최근 경력 요약, 강점/핵심 프로젝트, 수상 정리)"
  }
];

function setChatOpen(open) {
  chatPanel.classList.toggle("chatPanel--open", open);
  chatPanel.setAttribute("aria-hidden", open ? "false" : "true");
  if (open) {
    requestAnimationFrame(() => chatInput.focus());
    renderChat();
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}

function renderChat() {
  chatBody.innerHTML = chatMessages
    .map((m) => {
      const who = m.role === "user" ? "user" : "assistant";
      return `<div class="msg msg--${who}"><div class="msg__bubble">${escapeHtml(m.content)}</div></div>`;
    })
    .join("");
}

function addTypingIndicator() {
  const el = document.createElement("div");
  el.className = "msg msg--assistant";
  el.id = "typing";
  el.innerHTML = `<div class="msg__bubble msg__bubble--typing">생각 중…</div>`;
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.querySelector("#typing");
  if (el) el.remove();
}

async function sendToLLM() {
  const payload = {
    context: RESUME_CONTEXT,
    messages: chatMessages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }))
  };

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  if (!data?.text) throw new Error("Empty response");
  return String(data.text);
}

chatFab.addEventListener("click", () => setChatOpen(true));
chatClose.addEventListener("click", () => setChatOpen(false));

chatReset.addEventListener("click", () => {
  chatMessages.length = 0;
  chatMessages.push({
    role: "assistant",
    content:
      "초기화했어요. 이력서에 대해 무엇이든 물어보세요. (예: 최근 경력 요약, 강점/핵심 프로젝트, 수상 정리)"
  });
  renderChat();
});

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  chatInput.value = "";
  chatMessages.push({ role: "user", content: text });
  renderChat();
  addTypingIndicator();
  chatSend.disabled = true;
  chatInput.disabled = true;

  try {
    const reply = await sendToLLM();
    removeTypingIndicator();
    chatMessages.push({ role: "assistant", content: reply });
    renderChat();
    chatBody.scrollTop = chatBody.scrollHeight;
  } catch (err) {
    removeTypingIndicator();
    const errMsg = err instanceof Error ? err.message : String(err);
    chatMessages.push({
      role: "assistant",
      content: `오류가 발생했어요: ${errMsg}\n\n- dev 서버를 재시작했는지 확인\n- .env.local에 OPENAI_API_KEY가 있는지 확인\n- 키에 따옴표(' \")를 넣지 않았는지 확인`
    });
    // eslint-disable-next-line no-console
    console.error(err);
    renderChat();
    chatBody.scrollTop = chatBody.scrollHeight;
  } finally {
    chatSend.disabled = false;
    chatInput.disabled = false;
    chatInput.focus();
  }
});
