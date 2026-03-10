const PROFILE = {
  name: "조수민",
  org: "국립공주대학교",
  title: "지리학과",
  tagline: "공간 데이터를 읽고, 사람을 이해하는 지리학도",
  email: "sumin9571@naver.com",
  phoneDisplay: "010-6217-9571",
  phoneE164: "+821062179571",
};

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch (_) {}
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (_) {}
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }
}

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("show");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => {
    el.textContent = "";
  }, 1600);
}

function buildVCard() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${PROFILE.name}`,
    `N:${PROFILE.name};;;;`,
    `ORG:${PROFILE.org}`,
    `TITLE:${PROFILE.title}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `TEL;TYPE=CELL:${PROFILE.phoneE164}`,
    `NOTE:${PROFILE.tagline}`,
    "END:VCARD",
  ];
  return lines.join("\r\n");
}

function download(filename, text, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function wireActions() {
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest?.("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action !== "copy") return;
    const value = btn.dataset.value || "";
    const ok = await copyText(value);
    toast(ok ? "복사 완료" : "복사 실패 (브라우저 권한 확인)");
  });

  const vcardBtn = document.getElementById("saveVcardBtn");
  vcardBtn?.addEventListener("click", () => {
    const vcf = buildVCard();
    download(`${PROFILE.name}.vcf`, vcf, "text/vcard;charset=utf-8");
    toast("vCard 저장");
  });

  const themeBtn = document.getElementById("themeBtn");
  themeBtn?.addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme || "dark";
    setTheme(cur === "dark" ? "light" : "dark");
  });
}

setTheme(getInitialTheme());
wireActions();
