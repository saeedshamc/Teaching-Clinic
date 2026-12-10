package main

import (
	"fmt"
	"regexp"
)

// بررسی رفتار واقعی regexp در Go 1.26 (RE2).
func main() {
	_, lookahead := regexp.Compile("(?=a)")
	fmt.Println("lookahead:", lookahead)
	_, backref := regexp.Compile(`(a)\1`)
	fmt.Println("backref:", backref)
	_, atomic := regexp.Compile(`(?>a)`)
	fmt.Println("atomic:", atomic)

	year := regexp.MustCompile(`(?P<year>\d{4})`)
	fmt.Println("named:", year.FindStringSubmatch("x2026")[1])

	fmt.Println("letters:", regexp.MustCompile(`^\p{L}+$`).MatchString("سلام"))
	fmt.Println("digits:", regexp.MustCompile(`^\d+$`).MatchString("۱۲۳"))
	fmt.Println("nd:", regexp.MustCompile(`^\p{Nd}+$`).MatchString("۱۲۳"))
	fmt.Println("word boundary:", regexp.MustCompile(`\bcat\b`).MatchString("a cat!"))
	fmt.Println("greedy:", regexp.MustCompile(`^a+a$`).MatchString("aa"))
}
