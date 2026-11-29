#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

#include "search.h"

namespace {

void heading(const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
}

void runQuery(const search::Index& index, const std::string& query, std::size_t limit = 3) {
    const std::vector<search::Hit> hits = index.search(query, limit);
    std::cout << "  «" << query << "» → " << hits.size() << " نتیجه\n";
    for (const search::Hit& hit : hits) {
        std::cout << "    " << std::fixed << std::setprecision(3) << hit.score << "  "
                  << index.document(hit.docId).title << '\n';
        std::cout << "      " << hit.snippet << '\n';
    }
}

}  // namespace

int main() {
    search::Index index;
    index.add("مدیریت حافظه در C++",
              "پشته و هیپ تفاوت دارند. اشاره‌گر هوشمند مانند unique_ptr مالکیت را روشن می‌کند "
              "و RAII عمر منابع را به دامنه گره می‌زند. نشت حافظه وقتی رخ می‌دهد که تخصیص "
              "بدون آزادسازی بماند. allocator سفارشی و اندازه‌گیری مصرف حافظه بخشی از "
              "بهینه‌سازی است.");
    index.add("همروندی با thread pool",
              "استخر نخ مجموعه‌ای از threadها است که taskها را از صف کار برمی‌دارند. "
              "mutex و condition_variable هماهنگی می‌کنند. تعداد نخ برابر هسته پردازنده "
              "انتخاب می‌شود و صف محدود جلوی فشار حافظه را می‌گیرد. cache مشترک بین نخ‌ها "
              "نیازمند قفل دقیق است.");
    index.add("پایگاه داده و ایندکس",
              "درخت B-tree جستجوی کلید را لگاریتمی می‌کند. ایندکس ترکیبی برای پرس‌وجوهای "
              "چندستونی است. تراکنش با ACID تضمین می‌شود و کش صفحه‌ها تأخیر دیسک را کم "
              "می‌کند.");
    index.add("الگوریتم‌های گراف",
              "پیمایش BFS کوتاه‌ترین مسیر بدون وزن را می‌یابد. Dijkstra با صف اولویت‌دار "
              "برای وزن مثبت است. مرتب‌سازی توپولوژیک ترتیب وابستگی‌ها را می‌دهد و تشخیص "
              "دور برای گراف جهت‌دار لازم است.");
    index.add("کامپایلر و بهینه‌سازی",
              "compiler نخست متن را با lexer به token و سپس با parser به درخت نحو تبدیل "
              "می‌کند. optimization شامل حذف کد مرده و تاشدن ثابت‌ها است. code generation "
              "ثبات‌ها را تخصیص می‌دهد.");
    index.add("کش و کارایی",
              "کش سطح یک بسیار سریع‌تر از حافظه اصلی است و نرخ برخورد hit rate کیفیت آن را "
              "می‌سنجد. سیاست LRU قدیمی‌ترین ورودی را حذف می‌کند. اندازه خط کش و دسترسی "
              "پشت‌سرهم بر تأخیر اثر دارد. caching سطح دو ظرفیت بیشتری دارد.");

    heading("ساخت ایندکس");
    std::cout << "  سندها: " << index.size() << '\n';
    std::cout << "  واژگان یکتا: " << index.vocabulary() << '\n';
    std::cout << "  کل جفت‌های سند-واژه: " << index.postings() << '\n';
    std::cout << "  میانگین طول سند: " << std::fixed << std::setprecision(1)
              << index.averageLength() << " توکن\n";
    for (std::size_t id = 0; id < index.size(); ++id) {
        std::cout << "  [" << id << "] " << index.document(id).title << '\n';
    }

    heading("وزن واژه‌های نادر و رایج");
    const char* terms[] = {"حافظه", "کش", "thread", "compiler", "و"};
    for (const char* term : terms) {
        std::cout << "  idf(" << term << ") = " << std::fixed << std::setprecision(3)
                  << index.idf(term) << '\n';
    }

    heading("جستجوی ساده");
    runQuery(index, "مدیریت حافظه");
    runQuery(index, "thread pool");
    runQuery(index, "گراف کوتاه‌ترین");

    heading("جستجوی عبارت دقیق");
    runQuery(index, "\"مدیریت حافظه\"");
    runQuery(index, "\"صف کار\"");

    heading("جستجوی پیشوندی");
    runQuery(index, "cache*");
    runQuery(index, "بهینه*");

    heading("پرس‌وجوی بولی");
    runQuery(index, "+کش +حافظه");
    runQuery(index, "کش -LRU");
    runQuery(index, "+ایندکس -گراف");

    heading("پیشنهاد واژه (غلط املایی)");
    const char* typos[] = {"comiler", "threads", "حافظه"};
    for (const char* typo : typos) {
        const std::string suggestion = index.suggest(typo);
        std::cout << "  «" << typo << "» → "
                  << (suggestion.empty() ? "چیزی پیدا نشد" : suggestion) << '\n';
    }

    heading("پرس‌وجوی بی‌نتیجه");
    runQuery(index, "کوانتوم");

    return 0;
}
