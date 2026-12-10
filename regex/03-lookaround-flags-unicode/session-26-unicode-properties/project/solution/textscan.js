'use strict';

/** بازرس متن یونیکد. */

function text(value) {
  return String(value ?? '');
}

/** فقط حرف‌ها می‌مانند. */
function lettersOnly(value) {
  return text(value).replace(/[^\p{L}]/gu, '');
}

/** فقط رقم‌های اعشاری یونیکد می‌مانند. */
function digitsOnly(value) {
  return text(value).replace(/[^\p{Nd}]/gu, '');
}

/** شمارش واژه‌های خط عربی. */
function arabicWords(value) {
  return (text(value).match(/\p{Script=Arabic}+/gu) || []).length;
}

/** آیا متن فقط ایموجی است؟ */
function isEmojiOnly(value) {
  return /^\p{Extended_Pictographic}+$/u.test(text(value));
}

/** حذف نشانه‌ها و نگه داشتن حرف، رقم و فاصله. */
function stripPunctuation(value) {
  return text(value).replace(/[^\p{L}\p{Nd}\s]/gu, '');
}

module.exports = {
  lettersOnly,
  digitsOnly,
  arabicWords,
  isEmojiOnly,
  stripPunctuation,
};
