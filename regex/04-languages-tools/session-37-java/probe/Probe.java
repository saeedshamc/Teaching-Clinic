import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.List;

/** جلسهٔ ۳۷: java.util.regex — probe و تست واقعی. */
public class Probe {
    static int pass = 0;
    static int fail = 0;

    static void check(String name, boolean ok) {
        if (ok) {
            pass++;
        } else {
            fail++;
            System.out.println("FAIL: " + name);
        }
    }

    static void show(String label, Object value) {
        System.out.println(label + " → " + value);
    }

    public static void main(String[] args) {
        System.out.println("Java " + System.getProperty("java.version"));

        check("named group", Pattern.compile("^(?<area>\\d{3})-(?<num>\\d{4})$")
                .matcher("021-1234").matches());
        Matcher m = Pattern.compile("^(?<area>\\d{3})-(?<num>\\d{4})$").matcher("021-1234");
        if (m.matches()) {
            show("area", m.group("area"));
            show("num", m.group("num"));
        }

        check("\\d بدون flag روی فارسی نیست", !Pattern.compile("\\d+").matcher("۱۲۳").find());
        check("UNICODE_CHARACTER_CLASS \\d فارسی",
                Pattern.compile("\\d+", Pattern.UNICODE_CHARACTER_CLASS).matcher("۱۲۳").find());
        check("\\p{Nd} فارسی", Pattern.compile("\\p{Nd}+").matcher("۱۲۳").find());

        check("possessive", Pattern.compile("^a++b$").matcher("aaab").matches());
        check("atomic", Pattern.compile("^(?>a+)b$").matcher("aaab").matches());

        boolean variableLookbehind;
        try {
            Pattern.compile("(?<=a+)b");
            variableLookbehind = true;
        } catch (Exception e) {
            variableLookbehind = false;
            show("lookbehind متغیر", e.getClass().getSimpleName() + ": " + e.getMessage());
        }
        check("lookbehind متغیر پذیرفته شد", variableLookbehind);
        check("lookbehind محدود", Pattern.compile("(?<=a{1,3})b").matcher("aab").find());

        check("COMMENTS", Pattern.compile("^ \\d{4} - \\d{2} $", Pattern.COMMENTS)
                .matcher("2026-12").matches());

        show("replaceAll $1", "ab 12".replaceAll("(?<w>[a-z]+)", "[$1]"));
        show("replaceAll ${w}", "ab 12".replaceAll("(?<w>[a-z]+)", "[${w}]"));
        show("split limit", List.of("a,b,c".split(",", 2)));
        show("quoteReplacement", "a.b".replaceAll("a\\.b", Matcher.quoteReplacement("$1")));
        show("Pattern.quote", Pattern.quote("a.b"));

        check("split limit", "a,b,c".split(",", 2).length == 2);
        check("literal replacement", "a.b".replaceAll("a\\.b", Matcher.quoteReplacement("$1")).equals("$1"));
        check("\\Q ... \\E", Pattern.compile("^\\Qa.b\\E$").matcher("a.b").matches());
        check("groupCount", Pattern.compile("(a)(b)?").matcher("a").groupCount() == 2);

        System.out.println("Java " + pass + " passed, " + fail + " failed");
        System.exit(fail == 0 ? 0 : 1);
    }
}
