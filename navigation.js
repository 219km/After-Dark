
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.createElement("nav");

  nav.className = "bottom-nav";

  nav.innerHTML = `
    <a href="index.html#feed" class="bottom-link">
      <span>⌂</span>
      HOME
    </a>

    <a href="discover.html" class="bottom-link">
      <span>⌕</span>
      DISCOVER
    </a>

    <a href="index.html#post" class="bottom-link">
      <span>＋</span>
      CREATE
    </a>

    <a href="arcade.html" class="bottom-link">
      <span>♧</span>
      ARCADE
    </a>

    <a href="index.html#servers" class="bottom-link">
      <span>▤</span>
      COMMUNITIES
    </a>

    <a href="messages.html" class="bottom-link">
      <span>✉</span>
      MESSAGES
    </a>

    <a href="profile.html" class="bottom-link">
      <span>◉</span>
      PROFILE
    </a>
  `;

  document.body.appendChild(nav);

  const currentPage = location.pathname.split("/").pop();

  nav.querySelectorAll("a").forEach(link => {
    const target = link.getAttribute("href");

    if (
      target.startsWith(currentPage) ||
      (currentPage === "" && target.startsWith("index.html"))
    ) {
      link.classList.add("active");
    }
  });
});
