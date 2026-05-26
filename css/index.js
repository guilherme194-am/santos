console.log("Site católico carregado com sucesso 🙏");

const toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Modo claro";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Modo escuro";
    localStorage.setItem("theme", "light");
  }
});

// manter tema salvo
window.onload = () => {
  const theme = localStorage.getItem("theme");

  if (theme === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️ Modo claro";
  }
};