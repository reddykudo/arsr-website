const menu = document.querySelector<HTMLDetailsElement>(".menu")!;
const toggle = menu.querySelector("summary")!;

document.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof Element && (!menu.contains(target) || target.closest("a"))) menu.open = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});
menu.addEventListener("focusout", (event) => {
  if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) menu.open = false;
});

// Legacy bookmarks also work with the Vite development server.
const section = location.pathname.replace(/^\//, "").replace(/\/$/, "");
if (["about", "how-it-works", "faq"].includes(section)) location.replace("/#" + section);
