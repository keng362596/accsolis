document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Facebook Page feed: build the iframe only when it nears the viewport,
  // sized to the container (the Page plugin accepts 180-500px wide).
  const feed = document.querySelector(".fb-feed");
  if (feed) {
    const mount = () => {
      const width = Math.max(180, Math.min(500, Math.floor(feed.clientWidth)));
      const height = 620;
      const params = new URLSearchParams({
        href: feed.dataset.fbPage,
        tabs: "timeline",
        width,
        height,
        small_header: "false",
        adapt_container_width: "true",
        hide_cover: "false",
        show_facepile: "false",
        locale: feed.dataset.locale || "th_TH",
      });
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.facebook.com/plugins/page.php?${params}`;
      iframe.width = width;
      iframe.height = height;
      iframe.title = "AccSolis Facebook";
      iframe.loading = "lazy";
      iframe.allow = "encrypted-media; clipboard-write; picture-in-picture; web-share";
      feed.replaceChildren(iframe);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount();
        }
      }, { rootMargin: "400px" });
      io.observe(feed);
    } else {
      mount();
    }
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
});
