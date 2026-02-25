// ===========================
// Form Validation Utilities
// ===========================

const validators = {
  required: (value, fieldName) => {
    if (!value || value.trim() === "") {
      return `${fieldName} مطلوب`;
    }
    return "";
  },

  minLength: (value, min, fieldName) => {
    if (value.trim().length < min) {
      return `${fieldName} يجب أن يكون ${min} أحرف على الأقل`;
    }
    return "";
  },

  maxLength: (value, max, fieldName) => {
    if (value.trim().length > max) {
      return `${fieldName} يجب ألا يتجاوز ${max} حرف`;
    }
    return "";
  },

  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.trim())) {
      return "البريد الإلكتروني غير صالح";
    }
    return "";
  },

  password: (value) => {
    if (value.length < 6) {
      return "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    }
    if (!/[A-Za-z]/.test(value)) {
      return "كلمة المرور يجب أن تحتوي على حرف واحد على الأقل";
    }
    if (!/[0-9]/.test(value)) {
      return "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل";
    }
    return "";
  },

  confirmPassword: (value, password) => {
    if (value !== password) {
      return "كلمتا المرور غير متطابقتين";
    }
    return "";
  },

  phone: (value) => {
    const phoneRegex = /^[0-9]{10,15}$/;
    if (value && !phoneRegex.test(value.replace(/[\s-]/g, ""))) {
      return "رقم الهاتف غير صالح";
    }
    return "";
  },

  arabicName: (value) => {
    if (value.trim().length < 2) {
      return "الاسم يجب أن يكون حرفين على الأقل";
    }
    return "";
  },
};

// Validate a single field and show/hide error
const validateField = (input, errorElement, ...validationFns) => {
  let errorMsg = "";

  for (const fn of validationFns) {
    errorMsg = fn(input.value);
    if (errorMsg) break;
  }

  if (errorMsg) {
    input.classList.add("error");
    input.classList.remove("success");
    if (errorElement) {
      errorElement.textContent = errorMsg;
      errorElement.classList.add("show");
    }
    return false;
  } else {
    input.classList.remove("error");
    input.classList.add("success");
    if (errorElement) {
      errorElement.textContent = "";
      errorElement.classList.remove("show");
    }
    return true;
  }
};

// Reset all field states
const resetValidation = (form) => {
  const inputs = form.querySelectorAll("input");
  const errors = form.querySelectorAll(".error-msg");

  inputs.forEach((input) => {
    input.classList.remove("error", "success");
  });

  errors.forEach((err) => {
    err.textContent = "";
    err.classList.remove("show");
  });
};

export { validators, validateField, resetValidation };
