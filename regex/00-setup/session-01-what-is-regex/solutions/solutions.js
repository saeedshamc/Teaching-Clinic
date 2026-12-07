'use strict';

/**
 * پاسخ تمرین‌های جلسهٔ ۱.
 * ساختار هر مورد مثل src/patterns.js است، به‌علاوهٔ فیلد answer (توضیح پاسخ).
 */
const SOLVED = [
  {
    id: 1,
    title: 'متن ثابت cat',
    pattern: 'cat',
    flags: '',
    positives: ['cat', 'concatenate'],
    negatives: ['CAT', 'c a t', 'CaT'],
    answer: 'وقتی الگو فقط متن ثابت است، موتور همان رشته را با حساسیت به بزرگی/کوچکی حرف می‌گیرد.',
  },
  {
    id: 2,
    title: 'سه‌حرفی از c تا t',
    pattern: 'c.t',
    flags: '',
    positives: ['cat', 'cut', 'c9t'],
    negatives: ['ct', 'coat'],
    answer: 'نقطه دقیقاً یک کاراکتر است؛ `ct` کاراکتری برای نقطه ندارد و `coat` بین c و t دو کاراکتر دارد. توجه: `catx` هم match می‌شود چون الگو فقط بخشی از رشته را می‌گیرد؛ برای انحصار کل رشته لنگر لازم است.',
  },
  {
    id: 3,
    title: 'عبارت 1+1',
    pattern: '1\\+1',
    flags: '',
    positives: ['1+1=2'],
    negatives: ['111', '2+2=4'],
    answer: 'علامت + متاکاراکتر است؛ با `\\+` به متن ثابت تبدیل می‌شود.',
  },
  {
    id: 4,
    title: 'تاریخ شمسی 1403/05/17',
    pattern: '\\d\\d\\d\\d/\\d\\d/\\d\\d',
    flags: '',
    positives: ['1403/05/17', 'تاریخ: 1402/12/29'],
    negatives: ['1403-05-17', '1403/5/17'],
    answer: 'در JavaScript و Python اسلش متاکاراکتر نیست و escape لازم ندارد؛ فقط وقتی از سینتکس literal الگو مثل `/.../ ` استفاده می‌کنید باید آن را با `\\/` بنویسید تا با پایان الگو اشتباه نشود.',
  },
  {
    id: 5,
    title: 'قیمت $12.50',
    pattern: '\\$\\d\\d\\.\\d\\d',
    flags: '',
    positives: ['$12.50', 'قیمت $99.00'],
    negatives: ['$1.5', '12.50', '$abc.de'],
    answer: '`$` در انتهای الگو لنگر است، پس برای متن ثابت باید `\\$` نوشت. نقطه هم هر کاراکتری است، پس `\\.` لازم است.',
  },
  {
    id: 6,
    title: 'خطوطی که با ERROR شروع می‌شوند',
    pattern: '^ERROR',
    flags: 'm',
    positives: ['ERROR: disk full', 'ok\nERROR: timeout'],
    negatives: ['INFO: ERROR: retry', 'error: disk full'],
    answer: 'بدون فلگ m، `^` فقط ابتدای کل متن است؛ با `m` (multiline) ابتدای هر خط هم لنگر می‌شود.',
  },
  {
    id: 7,
    title: 'نام فایل report_2026-01.pdf',
    pattern: 'report_\\d\\d\\d\\d-\\d\\d\\.pdf',
    flags: '',
    positives: ['report_2026-01.pdf'],
    negatives: ['report_26-01.pdf', 'report_2026-01.txt'],
    answer: 'خط تیره و زیرخط متن ثابت هستند؛ نقطه باید escape شود وگرنه هر کاراکتری را می‌پذیرد (مثل `report_2026-01Xpdf`).',
  },
  {
    id: 8,
    title: 'مسیر ویندوزی C:\\temp\\new.txt',
    pattern: 'C:\\\\temp\\\\new\\.txt',
    flags: '',
    positives: ['C:\\temp\\new.txt'],
    negatives: ['C:/temp/new.txt', 'C:\\temp\\old.txt'],
    answer: 'در رشتهٔ JS یک بک‌اسلش واقعی باید `\\\\` نوشته شود (دو بک‌اسلش در منبع)، پس برای هر بک‌اسلش مسیر دو بک‌اسلش در منبع لازم است. در Python با رشتهٔ خام `r"C:\\temp\\new\\.txt"` همان شکل ظاهری کافی است و بک‌اسلش‌ها escape نمی‌شوند.',
  },
];

module.exports = { SOLVED };
