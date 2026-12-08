
const form = document.getElementById("contact-form");

const fields = [
  {
    id: "name",
    errorId: "name-error",
    message: "お名前を入力してください。"
  },
  {
    id: "email",
    errorId: "email-error",
    message: "正しいメールアドレスを入力してください。"
  },
  {
    id: "message",
    errorId: "message-error",
    message: "お問い合わせ内容を10文字以上500文字以内で入力してください。"
  }
];

form.addEventListener("submit", function(event) {
  event.preventDefault();

  let firstInvalid = null;
  let isValid = true;

  fields.forEach(function(field) {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.errorId);

    error.textContent = "";

    if (!input.checkValidity()) {
      error.textContent = field.message;
      isValid = false;

      if (!firstInvalid) {
        firstInvalid = input;
      }
    }
  });

  const consent = document.getElementById("consent");
  const consentError = document.getElementById("consent-error");

  consentError.textContent = "";

  if (!consent.checked) {
    consentError.textContent = "同意にチェックしてください。";
    isValid = false;

    if (!firstInvalid) {
      firstInvalid = consent;
    }
  }

  const result = document.getElementById("form-result");

  if (!isValid) {
    result.textContent = "入力内容をご確認ください。";
    firstInvalid.focus();
    return;
  }

  result.textContent =
    "入力内容を確認しました。※このフォームはデモ用のため、実際には送信されません。";

  form.reset();
});
