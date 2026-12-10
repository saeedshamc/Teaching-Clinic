// جلسهٔ ۳۸: بستهٔ regexp در Go — probe واقعی
package main

import (
	"fmt"
	"os"
	"regexp"
	"runtime"
	"strings"
)

var pass, fail int

func check(name string, ok bool) {
	if ok {
		pass++
		return
	}
	fail++
	fmt.Println("FAIL:", name)
}

func show(label string, value any) {
	fmt.Printf("%s → %v\n", label, value)
}

func main() {
	fmt.Println("Go:", runtime.Version())

	phone := regexp.MustCompile(`^(?P<area>\d{3})-(?P<num>\d{4})$`)
	m := phone.FindStringSubmatch("021-1234")
	check("گروه نام‌دار", len(m) == 3 && m[phone.SubexpIndex("area")] == "021")
	show("submatch", m)
	show("SubexpIndex(num)", phone.SubexpIndex("num"))

	check("\\d فارسی نیست", !regexp.MustCompile(`\d`).MatchString("۱۲۳"))
	check("\\p{Nd} فارسی هست", regexp.MustCompile(`\p{Nd}`).MatchString("۱۲۳"))
	check("lookahead خطا", func() bool {
		_, err := regexp.Compile(`a(?=b)`)
		return err != nil
	}())
	check("backreference خطا", func() bool {
		_, err := regexp.Compile(`(a)\1`)
		return err != nil
	}())

	digits := regexp.MustCompile(`\d`)
	show("ReplaceAllStringFunc", digits.ReplaceAllStringFunc("a1b2", func(s string) string {
		return strings.Repeat(s, 2)
	}))
	show("ReplaceAllString ${1}", regexp.MustCompile(`(?P<w>[a-z]+)`).ReplaceAllString("ab 12", "[${1}]"))
	show("Split", regexp.MustCompile(`,`).Split("a,b,c", 2))
	show("QuoteMeta", regexp.QuoteMeta("a.b"))

	words := regexp.MustCompile(`[a-z]+`)
	check("FindAllString", strings.Join(words.FindAllString("ab 12 cd", -1), "|") == "ab|cd")
	check("FindAllStringSubmatchIndex", len(words.FindAllStringSubmatchIndex("ab cd", -1)) == 2)
	check("ReplaceAllStringFunc", digits.ReplaceAllStringFunc("a1b2", func(s string) string { return s + s }) == "a11b22")
	check("Split limit", strings.Join(regexp.MustCompile(`,`).Split("a,b,c", 2), ";") == "a;b,c")
	check("QuoteMeta", regexp.MustCompile("^"+regexp.QuoteMeta("a.b")+"$").MatchString("a.b"))
	check("QuoteMeta منفی", !regexp.MustCompile("^"+regexp.QuoteMeta("a.b")+"$").MatchString("axb"))

	long := regexp.MustCompile(`a+`)
	long.Longest()
	show("Longest", long.FindString("aaa"))

	fmt.Printf("Go %d passed, %d failed\n", pass, fail)
	if fail > 0 {
		os.Exit(1)
	}
}


