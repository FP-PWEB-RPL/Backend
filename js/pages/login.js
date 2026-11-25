/* Login owner. Akun demo ada di js/config.js (DEMO_ACCOUNT). */
(function () {
  const form = document.getElementById("login-form");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const toggle = document.getElementById("toggle-password");
  const submit = document.getElementById("login-submit");
  const formError = document.getElementById("login-error");
  const formErrorText = document.getElementById("login-error-text");

  function validate() {
    const errors = {};
    const emailValue = email.value.trim();
    if (!emailValue) errors.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(emailValue))
      errors.email = "Format email belum benar, contoh: nama@roengpi.id";
    if (!password.value) errors.password = "Kata sandi wajib diisi.";
    else if (password.value.length < 6) errors.password = "Kata sandi minimal 6 karakter.";
    return errors;
  }

  function setFieldError(input, message) {
    const hint = document.getElementById(input.id + "-err");
    hint.textContent = message || "";
    hint.hidden = !message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    if (message) input.setAttribute("aria-describedby", hint.id);
    else input.removeAttribute("aria-describedby");
  }

  function setLoading(loading) {
    [email, password, toggle, submit].forEach((el) => {
      el.disabled = loading;
    });
    submit.innerHTML = loading ? UI.busyLabel("Memeriksa…") : "Masuk";
  }

  // Tampilkan / sembunyikan kata sandi
  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
    toggle.innerHTML = UI.icon(show ? "eye-off" : "eye");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    formError.hidden = true;
    const errors = validate();
    setFieldError(email, errors.email);
    setFieldError(password, errors.password);
    if (errors.email) return email.focus();
    if (errors.password) return password.focus();

    setLoading(true);
    try {
      await Store.login(email.value, password.value);
      location.replace("dashboard.html");
    } catch (err) {
      formErrorText.textContent =
        err.message === "storage-unavailable"
          ? "Browser ini memblokir penyimpanan data situs. Izinkan penyimpanan lalu coba lagi."
          : "Email atau kata sandi salah. Periksa lagi lalu coba kembali.";
      formError.hidden = false;
      setLoading(false);
      password.focus();
      password.select();
    }
  });
})();
