use regex::Regex;

// بررسی رفتار واقعی crate regex در Rust 1.98.
fn main() {
    println!(
        "lookahead: {}",
        Regex::new("(?=a)").unwrap_err().to_string().lines().last().unwrap()
    );
    println!(
        "backref: {}",
        Regex::new(r"(a)\1").unwrap_err().to_string().lines().last().unwrap()
    );

    let year = Regex::new(r"(?P<year>\d{4})").unwrap();
    println!("named: {}", &year.captures("x2026").unwrap()["year"]);

    println!("letters: {}", Regex::new(r"^\p{L}+$").unwrap().is_match("سلام"));
    println!("digits: {}", Regex::new(r"^\d+$").unwrap().is_match("۱۲۳"));
    println!("word boundary: {}", Regex::new(r"\bcat\b").unwrap().is_match("a cat!"));
    println!("greedy: {}", Regex::new(r"^a+a$").unwrap().is_match("aa"));
}
