// ===========================
// Authentication - Login & Register
// ===========================

import { renderNavbar, renderFooter, showToast, getBasePath } from "./components.js";
import { saveUser, findUser, setCurrentUser, getCurrentUser } from "./storage.js";
import { validators, validateField, resetValidation } from "./validation.js";

const basePath = getBasePath();

// Redirect if already logged in
const redirectIfLoggedIn = () => {
  const user = getCurrentUser();
  if (user) {
    window.location.href = `${basePath}index.html`;
  }
};

// --- REGISTER ---
const initRegister = () => {
  redirectIfLoggedIn();

  const form = document.getElementById("registerForm");
  if (!form) return;

  const nameInput = form.querySelector("#regName");
  const emailInput = form.querySelector("#regEmail");
  const phoneInput = form.querySelector("#regPhone");
  const passwordInput = form.querySelector("#regPassword");
  const confirmInput = form.querySelector("#regConfirmPassword");
  const alertBox = form.querySelector(".alert-msg");

  // Real-time validation on blur
  nameInput.addEventListener("blur", () => {
    validateField(
      nameInput,
      nameInput.nextElementSibling,
      (val) => validators.required(val, "الاسم"),
      (val) => validators.arabicName(val)
    );
  });

  emailInput.addEventListener("blur", () => {
    validateField(
      emailInput,
      emailInput.nextElementSibling,
      (val) => validators.required(val, "البريد الإلكتروني"),
      (val) => validators.email(val)
    );
  });

  phoneInput.addEventListener("blur", () => {
    validateField(
      phoneInput,
      phoneInput.nextElementSibling,
      (val) => validators.phone(val)
    );
  });

  passwordInput.addEventListener("blur", () => {
    validateField(
      passwordInput,
      passwordInput.nextElementSibling,
      (val) => validators.required(val, "كلمة المرور"),
      (val) => validators.password(val)
    );
  });

  confirmInput.addEventListener("blur", () => {
    validateField(
      confirmInput,
      confirmInput.nextElementSibling,
      (val) => validators.required(val, "تأكيد كلمة المرور"),
      (val) => validators.confirmPassword(val, passwordInput.value)
    );
  });

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateField(
      nameInput,
      nameInput.nextElementSibling,
      (val) => validators.required(val, "الاسم"),
      (val) => validators.arabicName(val)
    );

    const isEmailValid = validateField(
      emailInput,
      emailInput.nextElementSibling,
      (val) => validators.required(val, "البريد الإلكتروني"),
      (val) => validators.email(val)
    );

    const isPhoneValid = validateField(
      phoneInput,
      phoneInput.nextElementSibling,
      (val) => validators.phone(val)
    );

    const isPasswordValid = validateField(
      passwordInput,
      passwordInput.nextElementSibling,
      (val) => validators.required(val, "كلمة المرور"),
      (val) => validators.password(val)
    );

    const isConfirmValid = validateField(
      confirmInput,
      confirmInput.nextElementSibling,
      (val) => validators.required(val, "تأكيد كلمة المرور"),
      (val) => validators.confirmPassword(val, passwordInput.value)
    );

    if (!isNameValid || !isEmailValid || !isPhoneValid || !isPasswordValid || !isConfirmValid) {
      return;
    }

    // Check if user already exists
    const existingUser = findUser(emailInput.value.trim());
    if (existingUser) {
      alertBox.textContent = "هذا البريد الإلكتروني مسجل بالفعل!";
      alertBox.className = "alert-msg alert-error show";
      return;
    }

    // Save new user
    const newUser = {
      id: Date.now(),
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      password: passwordInput.value,
    };

    saveUser(newUser);

    alertBox.textContent = "تم إنشاء الحساب بنجاح! جاري التحويل...";
    alertBox.className = "alert-msg alert-success show";

    // Auto login and redirect
    setTimeout(() => {
      const { password, ...safeUser } = newUser;
      setCurrentUser(safeUser);
      window.location.href = `${basePath}index.html`;
    }, 1500);
  });
};

// --- LOGIN ---
const initLogin = () => {
  redirectIfLoggedIn();

  const form = document.getElementById("loginForm");
  if (!form) return;

  const emailInput = form.querySelector("#loginEmail");
  const passwordInput = form.querySelector("#loginPassword");
  const alertBox = form.querySelector(".alert-msg");

  // Real-time validation
  emailInput.addEventListener("blur", () => {
    validateField(
      emailInput,
      emailInput.nextElementSibling,
      (val) => validators.required(val, "البريد الإلكتروني"),
      (val) => validators.email(val)
    );
  });

  passwordInput.addEventListener("blur", () => {
    validateField(
      passwordInput,
      passwordInput.nextElementSibling,
      (val) => validators.required(val, "كلمة المرور")
    );
  });

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isEmailValid = validateField(
      emailInput,
      emailInput.nextElementSibling,
      (val) => validators.required(val, "البريد الإلكتروني"),
      (val) => validators.email(val)
    );

    const isPasswordValid = validateField(
      passwordInput,
      passwordInput.nextElementSibling,
      (val) => validators.required(val, "كلمة المرور")
    );

    if (!isEmailValid || !isPasswordValid) return;

    // Find user
    const user = findUser(emailInput.value.trim());
    if (!user) {
      alertBox.textContent = "البريد الإلكتروني غير مسجل";
      alertBox.className = "alert-msg alert-error show";
      return;
    }

    if (user.password !== passwordInput.value) {
      alertBox.textContent = "كلمة المرور غير صحيحة";
      alertBox.className = "alert-msg alert-error show";
      return;
    }

    // Success
    const { password, ...safeUser } = user;
    setCurrentUser(safeUser);

    alertBox.textContent = "تم تسجيل الدخول بنجاح! جاري التحويل...";
    alertBox.className = "alert-msg alert-success show";

    setTimeout(() => {
      window.location.href = `${basePath}index.html`;
    }, 1000);
  });
};

// --- Init ---
const initPage = () => {
  renderNavbar();

  const path = window.location.pathname.toLowerCase();
  if (path.includes("register")) {
    initRegister();
  } else if (path.includes("login")) {
    initLogin();
  }

  renderFooter();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage);
} else {
  initPage();
}
