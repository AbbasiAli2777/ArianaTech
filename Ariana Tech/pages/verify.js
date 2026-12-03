// گرفتن بخش‌های مورد نیاز صفحه
const timerText = document.getElementById("timer");
const timerRing = document.getElementById("timer-ring");
const resendButton = document.getElementById("resend-button");
const codeInput = document.getElementById("verify-code");
const verifyForm = document.getElementById("verify-form");
const message = document.getElementById("verify-message");

// زمان اولیه دو دقیقه است
let time = 120;
let timer;

// نمایش دقیقه و ثانیه
function showTime() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  timerText.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");

  let progress = (time / 120) * 100;
  timerRing.style.background =
    `conic-gradient(#6c5ce7 ${progress}%, #e7e5fa ${progress}%)`;
}

// شروع دوباره تایمر
function startTimer() {
  clearInterval(timer);
  time = 120;
  resendButton.disabled = true;
  showTime();

  timer = setInterval(function () {
    time--;
    showTime();

    if (time <= 0) {
      clearInterval(timer);
      resendButton.disabled = false;
    }
  }, 1000);
}

// فقط عدد قبول کن
codeInput.addEventListener("input", function () {
  codeInput.value = codeInput.value.replace(/[^0-9]/g, "").slice(0, 6);
  message.textContent = "";
  message.style.color = "#e05268";
});

// بررسی کامل بودن کد
verifyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (codeInput.value.length !== 6) {
    message.textContent = "لطفاً کد ۶ رقمی را کامل وارد کن.";
    return;
  }

  message.style.color = "#249b83";
  message.textContent = "کد وارد شد؛ برای تأیید واقعی باید به سرور متصل شود.";
});

// ارسال مجدد نمایشی
resendButton.addEventListener("click", function () {
  codeInput.value = "";
  message.style.color = "#249b83";
  message.textContent = "در حالت نمایشی، زمان کد دوباره تنظیم شد.";
  startTimer();
});

// اجرای تایمر با باز شدن صفحه
startTimer();
