// Alternador de tema claro/escuro com persistência em localStorage (Módulo 08)
const html = document.documentElement;
const btnTema = document.querySelector("#tema");

if (btnTema) {
  btnTema.addEventListener("click", () => {
    const escuro = html.dataset.bsTheme === "dark";
    const novoTema = escuro ? "light" : "dark";
    html.dataset.bsTheme = novoTema;
    localStorage.setItem("tema-biblioteca", novoTema);
  });
}

// Validação nativa do formulário Bootstrap (Módulo 06)
const form = document.querySelector(".needs-validation");
const alertaSucesso = document.querySelector("#alertaSucesso");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
      alertaSucesso.classList.add("d-none");
    } else {
      alertaSucesso.classList.remove("d-none");
    }
    form.classList.add("was-validated");
  });
}