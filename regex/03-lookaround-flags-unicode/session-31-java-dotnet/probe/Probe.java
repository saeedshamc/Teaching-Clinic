import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** بررسی رفتار واقعی موتور regex در Java 17. */
public class Probe {
    public static void main(String[] args) {
        String date = "2026-12-10";
        Matcher m = Pattern.compile("(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})").matcher(date);
        if (m.find()) {
            System.out.println("named year=" + m.group("year") + " month=" + m.group("month"));
        }

        System.out.println("quote 3.14 = " + Pattern.compile("\\Q3.14\\E").matcher("3.14").matches());
        System.out.println("quote 3x14 = " + Pattern.compile("\\Q3.14\\E").matcher("3x14").matches());

        System.out.println("lookbehind $12 = " + Pattern.compile("(?<=\\$)\\d+").matcher("$12").find());
        System.out.println("lookbehind 12$ = " + Pattern.compile("(?<=\\$)\\d+").matcher("12$").find());

        System.out.println("possessive aa = " + Pattern.compile("^a++a$").matcher("aa").find());
        System.out.println("unicode letters = " + Pattern.compile("^\\p{L}+$").matcher("سلام").matches());

        System.out.println("replaceAll = " + "a1b2".replaceAll("\\d", "x"));
        System.out.println("flags i = " + Pattern.compile("^ab$", Pattern.CASE_INSENSITIVE).matcher("AB").matches());
    }
}
