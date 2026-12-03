(function () {
  const c = CONFIG;
  const $ = (id) => document.getElementById(id);

  // Ikon sosial media (SVG inline, warna ikut warna teks)
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.3L2 6.4V6a1 1 0 0 1 1-1zm19 3.7V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.7l9.5 6a1 1 0 0 0 1 0z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="9" width="4.2" height="12"/><circle cx="4.1" cy="4.5" r="2.4"/><path d="M9.5 9h4v1.8c.7-1.3 2.1-2.1 3.9-2.1 3.3 0 4.6 2.1 4.6 5.4V21h-4.2v-6.1c0-1.6-.6-2.6-2-2.6s-2.1 1-2.1 2.6V21H9.5z"/></svg>',
    github: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>'
  };

  const LABELS = { email: "Email", linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", link: "Link" };

  // Judul & teks
  document.title = c.pageTitle;
  $("name").textContent = c.name;
  $("tagline").textContent = c.tagline;
  document.documentElement.style.setProperty("--text", c.textColor);
  $("dim").style.opacity = c.backgroundDim;

  // Background (kalau file tidak ditemukan, otomatis pakai marmer cadangan)
  const bgProbe = new Image();
  bgProbe.onload = () => {
    $("bg").style.setProperty("--bg-image", 'url("' + c.background + '")');
    $("bg").classList.add("has-image");
  };
  bgProbe.src = c.background;

  // Foto profil (kalau tidak ada, tampil inisial nama)
  const avatar = $("avatar");
  const initials = c.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  avatar.textContent = initials;
  const img = new Image();
  img.alt = "Foto profil " + c.name;
  img.onload = () => { avatar.textContent = ""; avatar.appendChild(img); };
  img.src = c.avatar;

  // Tombol link
  c.links.forEach((l) => {
    const a = document.createElement("a");
    a.className = "link";
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = l.title;
    $("links").appendChild(a);
  });

  // Ikon sosial
  c.socials.forEach((s) => {
    const a = document.createElement("a");
    a.href = s.url;
    a.setAttribute("aria-label", LABELS[s.type] || "Link");
    if (!s.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    a.innerHTML = ICONS[s.type] || ICONS.link;
    $("socials").appendChild(a);
  });

  // Tombol share
  $("share").addEventListener("click", async () => {
    const data = { title: c.pageTitle, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); alert("Link disalin!"); }
    } catch (e) { /* dibatalkan */ }
  });
})();
