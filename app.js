{
/* ==========================================================
   EDIT YOUR LINKS HERE (one place for the whole site)
   ========================================================== */
const PROFILE = {
  email: "sharleenjamoza@gmail.com",
  github: "https://github.com/Shamza776",
  linkedin: "https://www.linkedin.com/in/sharleen-jamoza/",
  cv: "assets/Sharleen-Jamoza-CV.pdf"
};
/* Projects live in projects.json: add one entry there to add a card. */

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const prettyUrl = u => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Fill profile links
document.querySelectorAll("[data-link]").forEach(a => {
  const k = a.dataset.link;
  if (k === "email") { a.href = "mailto:" + PROFILE.email; a.textContent = PROFILE.email; return; }
  a.href = PROFILE[k];
  if (!a.textContent.trim()) a.textContent = prettyUrl(PROFILE[k]);
  if (k === "cv") a.setAttribute("download", "");
});

const clock = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const arrow = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 10L10 4M5 4h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Mockups shown when a project has no "image" (screenshot) yet
const mockups = {
  chat: p => `
    <div class="win">
      <div class="win-bar"><i></i><i></i><i></i><span>${esc(p.title)}</span></div>
      <div class="chat">
        <p class="q">Eleza sheria ya Boyle kuhusu ujazo na shinikizo la gesi.</p>
        <div class="a"><p>Boyle's law: at constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure.</p>
          <div class="srcs"><span>Form 1 notes · Gas laws</span></div></div>
        <p class="q">What is the capital of Australia?</p>
        <div class="a idk"><p><b>I don't know.</b> That isn't in your Chemistry notes.</p></div>
      </div>
    </div><small>Illustration</small>`,
  grader: p => `
    <div class="win">
      <div class="win-bar"><i></i><i></i><i></i><span>${esc(p.title)} · Rubric results</span></div>
      <div class="g-rows">
        ${[["Structure", 80], ["Grammar", 65], ["Argument", 55], ["Coherence", 70]].map(([n, v]) =>
          `<div class="g-row"><span>${n}</span><div class="g-bar"><b style="width:${v}%"></b></div><em>${v}%</em></div>`).join("")}
      </div>
      <div class="g-fb"><b>Strength:</b> clear position in the introduction.<br><b class="fix">Fix:</b> support paragraph 3 with an example.</div>
    </div><small>Illustration</small>`,
  web: p => `
    <div class="win">
      <div class="win-bar"><i></i><i></i><i></i><span>${esc(p.title)}</span></div>
      <div class="w-hero"><b>Exchange skills, build community</b><span>Teach what you know. Learn what you don't.</span></div>
      <div class="w-cards">${["Photography", "Languages", "Coding"].map(t => `<div><i></i>${t}</div>`).join("")}</div>
    </div><small>Illustration</small>`
};

const shot = p => p.image
  ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">`
  : (mockups[p.mockup] || (() => ""))(p);

// Reusable project card
function ProjectCard(p) {
  return `
  <article class="pcard" id="${esc(p.id)}">
    <div class="shot">${shot(p)}</div>
    <div class="pbody">
      <span class="badge"><i></i>Live demo</span>${p.context ? `<span class="ctx">${esc(p.context)}</span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p class="tagline">${esc(p.tagline)}</p>
      <p class="prob"><b>The problem</b>${esc(p.problem)}</p>
      <p>${esc(p.what)}</p>
      <ul class="feats">${(p.features || []).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="tags">${(p.tech || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.fit ? `<p class="fit">${esc(p.fit)}</p>` : ""}
      <div class="pact">
        ${p.demo ? `<a class="btn primary" href="${esc(p.demo)}" target="_blank" rel="noopener">Open live demo ${arrow}</a>` : ""}
        ${p.github ? `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">View code on GitHub</a>` : ""}
      </div>
      ${p.note ? `<p class="note">${clock}<span>${esc(p.note)}</span></p>` : ""}
    </div>
  </article>`;
}

function PlannedCard(p) {
  return `
  <article class="plcard" id="${esc(p.id)}">
    <span class="badge plan"><i></i>Under development</span>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.what)}</p>
    ${p.fit ? `<p class="fit">${esc(p.fit)}</p>` : ""}
    <div class="tags">${(p.tech || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
  </article>`;
}

const featuredEl = document.getElementById("featured");
const plannedEl = document.getElementById("planned");

fetch("projects.json")
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(list => {
    const live = list.filter(p => p.status !== "planned");
    const planned = list.filter(p => p.status === "planned");
    featuredEl.innerHTML = live.map(ProjectCard).join("");
    plannedEl.innerHTML = planned.map(PlannedCard).join("");
    document.getElementById("planned-heading").hidden = planned.length === 0;
  })
  .catch(() => {
    featuredEl.innerHTML = `<p class="loadmsg">Projects could not load. If you opened this file directly, run it through a local server (for example <code>npx serve</code>) or deploy it.</p>`;
  });

// Copy email
const status = document.getElementById("fstatus");
document.getElementById("copyEmail").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(PROFILE.email); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Copy failed"; }
  setTimeout(() => (e.target.textContent = "Copy"), 2000);
});

// Contact form: opens the visitor's email app with the message filled in
document.getElementById("cform").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const el = f.elements, name = el.name.value.trim(), org = el.org.value.trim(), msg = el.msg.value.trim();
  if (!name || !msg) { status.className = "fstatus err"; status.textContent = "Please add your name and a message."; return; }
  const subject = `Portfolio enquiry from ${name}${org ? " (" + org + ")" : ""}`;
  const body = `${msg}\n\n${name}${org ? "\n" + org : ""}`;
  status.className = "fstatus";
  status.textContent = `Your email app should open now. If it doesn't, write to ${PROFILE.email}.`;
  window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
}
