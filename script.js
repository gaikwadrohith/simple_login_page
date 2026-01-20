const nameInput = document.getElementById("inp");
const nameError = document.getElementById("nameError");
const pwdInput = document.getElementById("pwd");
const pwdError = document.getElementById("pwdError");
const iconButton = document.getElementById("eyebtn");

let nameDebounceTimer;

nameInput.addEventListener("input", () => {
  clearTimeout(nameDebounceTimer);

  nameDebounceTimer = setTimeout(() => {
    const value = nameInput.value.trim();
    const reg = /^[A-Za-z@]+$/;

    if (value === "") {
      nameError.textContent = "";
      return;
    }

    if (!reg.test(value)) {
      nameError.textContent = "Only letters and @ are allowed";
      return;
    }

    if (value.length < 8) {
      nameError.textContent = "Username must be at least 8 characters";
      return;
    }

    nameError.textContent = "";
  }, 500);
});


let pwdDebounceTimer;

pwdInput.addEventListener("input", () => {
  clearTimeout(pwdDebounceTimer);

  pwdDebounceTimer = setTimeout(() => {
    const value = pwdInput.value;

    if (value === "") {
      pwdError.textContent = "";
      return;
    }

    if (value.length < 8) {
      pwdError.textContent = "Password must be at least 8 characters";
      return;
    }

    pwdError.textContent = "";
  }, 500);
});



iconButton.addEventListener("click", () => {
  const hidden = pwdInput.type === "password";
  pwdInput.type = hidden ? "text" : "password";
  iconButton.classList.toggle("bi-eye", !hidden);
  iconButton.classList.toggle("bi-eye-slash", hidden);
});
