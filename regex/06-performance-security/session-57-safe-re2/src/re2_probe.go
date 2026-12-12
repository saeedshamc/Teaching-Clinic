// جلسهٔ ۵۷: probe واقعی موتور خطی Go (RE2).
// اجرا: go run src/re2_probe.go
package main

import (
	"fmt"
	"regexp"
	"strings"
	"time"
)

func measure(pattern, input string) (bool, time.Duration) {
	re := regexp.MustCompile(pattern)
	start := time.Now()
	matched := re.MatchString(input)
	return matched, time.Since(start)
}

func main() {
	fmt.Println("=== Go / RE2 ===")
	for _, n := range []int{18, 22, 26, 30, 100, 1000, 100000} {
		input := strings.Repeat("a", n) + "b"
		matched, elapsed := measure(`^(a+)+$`, input)
		fmt.Printf("n=%6d matched=%v %dns\n", n, matched, elapsed.Nanoseconds())
	}
	fmt.Println()
	for _, pattern := range []string{`(a)\1`, `(?<=a)b`, `(?>a+)b`, `a++`, `(?P<x>a)`} {
		_, err := regexp.Compile(pattern)
		if err != nil {
			fmt.Printf("%-12s → خطا: %v\n", pattern, err)
		} else {
			fmt.Printf("%-12s → پذیرفته\n", pattern)
		}
	}
}
