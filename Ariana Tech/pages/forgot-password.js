// گرفتن بخش‌های صفحه
const forgotForm = document.getElementById("forgot-form");
const mobileInput = document.getElementById("mobile");
const forgotMessage = document.getElementById("forgot-message");

// فقط اجازه وارد کردن عدد بده
mobileInput.addEventListener("input", function () {
  mobileInput.value = mobileInput.value.replace(/[^0-9]/g, "").slice(0, 11);
  forgotMessage.textContent = "";
  forgotMessage.style.color = "#e05268";
});

// بررسی شماره موبایل
forgotForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // شماره باید 11 رقم و با 09 شروع شود
  if (mobileInput.value.length !== 11 || !mobileInput.value.startsWith("09")) {
    forgotMessage.textContent = "شماره موبایل را درست و کامل وارد کن.";
    return;
  }

  // این پیام نمایشی است و ارسال پیامک واقعی نیاز به بک‌اند دارد
  forgotMessage.style.color = "#249b83";
  forgotMessage.textContent = "شماره وارد شد؛ برای ارسال کد باید به سرور متصل شود.";
});
