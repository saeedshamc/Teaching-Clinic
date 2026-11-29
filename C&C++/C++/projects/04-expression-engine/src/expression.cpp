#include "expression.h"

#include <algorithm>
#include <cmath>
#include <cstdlib>
#include <iomanip>
#include <set>
#include <sstream>
#include <utility>

namespace expr {
namespace {

enum class Kind { Number, Variable, Unary, Binary, Call };

using NodePtr = std::shared_ptr<Node>;

}  // namespace

class Node {
public:
    Kind kind = Kind::Number;
    double number = 0.0;
    std::string text;
    std::vector<std::shared_ptr<Node>> children;
};

namespace {

NodePtr makeNode(Kind kind) {
    auto node = std::make_shared<Node>();
    node->kind = kind;
    return node;
}

NodePtr makeNumber(double value) {
    NodePtr node = makeNode(Kind::Number);
    node->number = value;
    return node;
}

NodePtr makeVariable(const std::string& name) {
    NodePtr node = makeNode(Kind::Variable);
    node->text = name;
    return node;
}

NodePtr makeUnary(const std::string& op, NodePtr child) {
    NodePtr node = makeNode(Kind::Unary);
    node->text = op;
    node->children.push_back(std::move(child));
    return node;
}

NodePtr makeBinary(const std::string& op, NodePtr lhs, NodePtr rhs) {
    NodePtr node = makeNode(Kind::Binary);
    node->text = op;
    node->children.push_back(std::move(lhs));
    node->children.push_back(std::move(rhs));
    return node;
}

NodePtr makeCall(const std::string& name, std::vector<NodePtr> args) {
    NodePtr node = makeNode(Kind::Call);
    node->text = name;
    node->children = std::move(args);
    return node;
}

bool isNumberNode(const NodePtr& node) {
    return node->kind == Kind::Number;
}

bool isNumber(const NodePtr& node, double value) {
    return node->kind == Kind::Number && node->number == value;
}

std::string formatNumber(double value) {
    std::ostringstream out;
    out << std::setprecision(15) << value;
    return out.str();
}

// ---------------------------------------------------------------- توابع استاندارد

struct FunctionSpec {
    std::size_t minArgs;
    std::size_t maxArgs;
    double (*fn)(const std::vector<double>&);
};

double fnSin(const std::vector<double>& a) { return std::sin(a[0]); }
double fnCos(const std::vector<double>& a) { return std::cos(a[0]); }
double fnTan(const std::vector<double>& a) { return std::tan(a[0]); }

double fnSqrt(const std::vector<double>& a) {
    if (a[0] < 0.0) {
        throw EvalError("دامنهٔ sqrt: ورودی منفی است");
    }
    return std::sqrt(a[0]);
}

double fnAbs(const std::vector<double>& a) { return std::fabs(a[0]); }

double fnLn(const std::vector<double>& a) {
    if (a[0] <= 0.0) {
        throw EvalError("دامنهٔ ln: ورودی باید مثبت باشد");
    }
    return std::log(a[0]);
}

double fnLog10(const std::vector<double>& a) {
    if (a[0] <= 0.0) {
        throw EvalError("دامنهٔ log: ورودی باید مثبت باشد");
    }
    return std::log10(a[0]);
}

double fnExp(const std::vector<double>& a) { return std::exp(a[0]); }
double fnFloor(const std::vector<double>& a) { return std::floor(a[0]); }
double fnCeil(const std::vector<double>& a) { return std::ceil(a[0]); }
double fnMin(const std::vector<double>& a) {
    return *std::min_element(a.begin(), a.end());
}
double fnMax(const std::vector<double>& a) {
    return *std::max_element(a.begin(), a.end());
}
double fnPow(const std::vector<double>& a) { return std::pow(a[0], a[1]); }

const std::map<std::string, FunctionSpec>& functions() {
    static const std::map<std::string, FunctionSpec> table = {
        {"sin", {1, 1, &fnSin}},
        {"cos", {1, 1, &fnCos}},
        {"tan", {1, 1, &fnTan}},
        {"sqrt", {1, 1, &fnSqrt}},
        {"abs", {1, 1, &fnAbs}},
        {"ln", {1, 1, &fnLn}},
        {"log", {1, 1, &fnLog10}},
        {"exp", {1, 1, &fnExp}},
        {"floor", {1, 1, &fnFloor}},
        {"ceil", {1, 1, &fnCeil}},
        {"min", {1, 8, &fnMin}},
        {"max", {1, 8, &fnMax}},
        {"pow", {2, 2, &fnPow}},
    };
    return table;
}

double callFunction(const std::string& name, const std::vector<double>& args) {
    const auto& table = functions();
    const auto it = table.find(name);
    if (it == table.end()) {
        throw EvalError("تابع ناشناخته: " + name);
    }
    const FunctionSpec& spec = it->second;
    if (args.size() < spec.minArgs || args.size() > spec.maxArgs) {
        throw EvalError("تعداد آرگومان‌های «" + name + "» نادرست است");
    }
    return spec.fn(args);
}

// ---------------------------------------------------------------- ارزیابی

double evalNode(const Node& node, const std::map<std::string, double>& variables) {
    switch (node.kind) {
        case Kind::Number:
            return node.number;
        case Kind::Variable: {
            const auto it = variables.find(node.text);
            if (it != variables.end()) {
                return it->second;
            }
            if (node.text == "pi") {
                return 3.14159265358979323846;
            }
            if (node.text == "e") {
                return 2.71828182845904523536;
            }
            throw EvalError("متغیر «" + node.text + "» مقدار ندارد");
        }
        case Kind::Unary: {
            const double value = evalNode(*node.children[0], variables);
            return node.text == "-" ? -value : value;
        }
        case Kind::Binary: {
            const double lhs = evalNode(*node.children[0], variables);
            const double rhs = evalNode(*node.children[1], variables);
            if (node.text == "+") return lhs + rhs;
            if (node.text == "-") return lhs - rhs;
            if (node.text == "*") return lhs * rhs;
            if (node.text == "/") {
                if (rhs == 0.0) {
                    throw EvalError("تقسیم بر صفر");
                }
                return lhs / rhs;
            }
            if (node.text == "^") {
                return std::pow(lhs, rhs);
            }
            throw EvalError("عملگر ناشناخته: " + node.text);
        }
        case Kind::Call: {
            std::vector<double> args;
            args.reserve(node.children.size());
            for (const auto& child : node.children) {
                args.push_back(evalNode(*child, variables));
            }
            return callFunction(node.text, args);
        }
    }
    return 0.0;
}

// ---------------------------------------------------------------- چاپ

void rpnTokens(const Node& node, std::vector<std::string>& tokens) {
    switch (node.kind) {
        case Kind::Number:
            tokens.push_back(formatNumber(node.number));
            return;
        case Kind::Variable:
            tokens.push_back(node.text);
            return;
        case Kind::Unary:
            rpnTokens(*node.children[0], tokens);
            tokens.push_back(node.text);  // "-" پسوندی
            return;
        case Kind::Binary:
            rpnTokens(*node.children[0], tokens);
            rpnTokens(*node.children[1], tokens);
            tokens.push_back(node.text);
            return;
        case Kind::Call:
            for (const auto& child : node.children) {
                rpnTokens(*child, tokens);
            }
            tokens.push_back(node.text + "/" + std::to_string(node.children.size()));
            return;
    }
}

std::string join(const std::vector<std::string>& parts, char separator) {
    std::string out;
    for (std::size_t i = 0; i < parts.size(); ++i) {
        if (i != 0) {
            out.push_back(separator);
        }
        out += parts[i];
    }
    return out;
}

void infixInto(const Node& node, std::string& out) {
    switch (node.kind) {
        case Kind::Number:
            out += formatNumber(node.number);
            return;
        case Kind::Variable:
            out += node.text;
            return;
        case Kind::Unary:
            out += '(';
            out += node.text;
            infixInto(*node.children[0], out);
            out += ')';
            return;
        case Kind::Binary:
            out += '(';
            infixInto(*node.children[0], out);
            out += ' ';
            out += node.text;
            out += ' ';
            infixInto(*node.children[1], out);
            out += ')';
            return;
        case Kind::Call:
            out += node.text;
            out += '(';
            for (std::size_t i = 0; i < node.children.size(); ++i) {
                if (i != 0) {
                    out += ", ";
                }
                infixInto(*node.children[i], out);
            }
            out += ')';
            return;
    }
}

std::string fingerprint(const Node& node) {
    std::vector<std::string> tokens;
    rpnTokens(node, tokens);
    return join(tokens, ' ');
}

void collectVariables(const Node& node, std::set<std::string>& names) {
    if (node.kind == Kind::Variable && node.text != "pi" && node.text != "e") {
        names.insert(node.text);
    }
    for (const auto& child : node.children) {
        collectVariables(*child, names);
    }
}

bool allConstant(const Node& node) {
    switch (node.kind) {
        case Kind::Number: return true;
        case Kind::Variable: return node.text == "pi" || node.text == "e";
        case Kind::Unary:
        case Kind::Binary:
            for (const auto& child : node.children) {
                if (!allConstant(*child)) return false;
            }
            return true;
        case Kind::Call:
            for (const auto& child : node.children) {
                if (!allConstant(*child)) return false;
            }
            return true;
    }
    return false;
}

// ---------------------------------------------------------------- ساده‌سازی

NodePtr simplifyNode(const NodePtr& node);

NodePtr simplifyChildren(const NodePtr& node) {
    NodePtr result = std::make_shared<Node>(*node);
    for (auto& child : result->children) {
        child = simplifyNode(child);
    }
    return result;
}

NodePtr foldBinary(const std::string& op, double lhs, double rhs) {
    if (op == "+") return makeNumber(lhs + rhs);
    if (op == "-") return makeNumber(lhs - rhs);
    if (op == "*") return makeNumber(lhs * rhs);
    if (op == "/") {
        if (rhs != 0.0) return makeNumber(lhs / rhs);
        return NodePtr();
    }
    if (op == "^") {
        const double value = std::pow(lhs, rhs);
        if (std::isfinite(value)) return makeNumber(value);
        return NodePtr();
    }
    return NodePtr();
}

NodePtr simplifyNode(const NodePtr& node) {
    switch (node->kind) {
        case Kind::Number:
        case Kind::Variable:
            return node;
        case Kind::Unary: {
            NodePtr child = simplifyNode(node->children[0]);
            if (isNumberNode(child)) {
                return makeNumber(node->text == "-" ? -child->number : child->number);
            }
            if (node->text == "-" && child->kind == Kind::Unary && child->text == "-") {
                return child->children[0];
            }
            if (node->text == "+") {
                return child;
            }
            NodePtr result = makeNode(Kind::Unary);
            result->text = node->text;
            result->children.push_back(child);
            return result;
        }
        case Kind::Binary: {
            NodePtr lhs = simplifyNode(node->children[0]);
            NodePtr rhs = simplifyNode(node->children[1]);
            const std::string& op = node->text;
            if (isNumberNode(lhs) && isNumberNode(rhs)) {
                NodePtr folded = foldBinary(op, lhs->number, rhs->number);
                if (folded) {
                    return folded;
                }
            }
            if (op == "+") {
                if (isNumber(lhs, 0.0)) return rhs;
                if (isNumber(rhs, 0.0)) return lhs;
            } else if (op == "-") {
                if (isNumber(rhs, 0.0)) return lhs;
                if (isNumber(lhs, 0.0)) return makeUnary("-", rhs);
                if (fingerprint(*lhs) == fingerprint(*rhs)) return makeNumber(0.0);
            } else if (op == "*") {
                if (isNumber(lhs, 0.0) || isNumber(rhs, 0.0)) return makeNumber(0.0);
                if (isNumber(lhs, 1.0)) return rhs;
                if (isNumber(rhs, 1.0)) return lhs;
            } else if (op == "/") {
                if (isNumber(lhs, 0.0)) return makeNumber(0.0);
                if (isNumber(rhs, 1.0)) return lhs;
            } else if (op == "^") {
                if (isNumber(rhs, 0.0)) return makeNumber(1.0);
                if (isNumber(rhs, 1.0)) return lhs;
                if (isNumber(lhs, 1.0)) return makeNumber(1.0);
            }
            return makeBinary(op, lhs, rhs);
        }
        case Kind::Call: {
            NodePtr result = simplifyChildren(node);
            if (allConstant(*result)) {
                try {
                    const double value = evalNode(*result, {});
                    if (std::isfinite(value)) {
                        return makeNumber(value);
                    }
                } catch (const EvalError&) {
                    // دامنه نامعتبر: عبارت را دست‌نخورده نگه می‌داریم.
                }
            }
            return result;
        }
    }
    return node;
}

// ---------------------------------------------------------------- مشتق نمادین

NodePtr derivativeNode(const NodePtr& node, const std::string& variable) {
    switch (node->kind) {
        case Kind::Number:
            return makeNumber(0.0);
        case Kind::Variable:
            return makeNumber(node->text == variable ? 1.0 : 0.0);
        case Kind::Unary:
            return makeUnary(node->text, derivativeNode(node->children[0], variable));
        case Kind::Binary: {
            const NodePtr& lhs = node->children[0];
            const NodePtr& rhs = node->children[1];
            const NodePtr dLhs = derivativeNode(lhs, variable);
            const NodePtr dRhs = derivativeNode(rhs, variable);
            if (node->text == "+") {
                return makeBinary("+", dLhs, dRhs);
            }
            if (node->text == "-") {
                return makeBinary("-", dLhs, dRhs);
            }
            if (node->text == "*") {
                return makeBinary("+", makeBinary("*", dLhs, rhs),
                                  makeBinary("*", lhs, dRhs));
            }
            if (node->text == "/") {
                return makeBinary(
                    "/",
                    makeBinary("-", makeBinary("*", dLhs, rhs),
                               makeBinary("*", lhs, dRhs)),
                    makeBinary("^", rhs, makeNumber(2.0)));
            }
            if (node->text == "^") {
                if (isNumberNode(rhs)) {
                    // (u^n)' = n * u^(n-1) * u'
                    return makeBinary(
                        "*",
                        makeBinary("*", rhs,
                                   makeBinary("^", lhs,
                                              makeNumber(rhs->number - 1.0))),
                        dLhs);
                }
                if (allConstant(*lhs)) {
                    // (a^v)' = a^v * ln(a) * v'
                    return makeBinary(
                        "*",
                        makeBinary("*", makeBinary("^", lhs, rhs),
                                   makeCall("ln", {lhs})),
                        dRhs);
                }
                // حالت کلی: u^v * (v' ln u + v u'/u)
                return makeBinary(
                    "*", makeBinary("^", lhs, rhs),
                    makeBinary(
                        "+", makeBinary("*", dRhs, makeCall("ln", {lhs})),
                        makeBinary("*", rhs,
                                   makeBinary("/", dLhs, lhs))));
            }
            throw EvalError("عملگر مشتق‌ناپذیر: " + node->text);
        }
        case Kind::Call: {
            const NodePtr& arg = node->children[0];
            const NodePtr inner = derivativeNode(arg, variable);
            const std::string& name = node->text;
            if (name == "sin") {
                return makeBinary("*", makeCall("cos", {arg}), inner);
            }
            if (name == "cos") {
                return makeBinary("*", makeUnary("-", makeCall("sin", {arg})), inner);
            }
            if (name == "tan") {
                return makeBinary(
                    "/", inner,
                    makeBinary("^", makeCall("cos", {arg}), makeNumber(2.0)));
            }
            if (name == "sqrt") {
                return makeBinary(
                    "/", inner,
                    makeBinary("*", makeNumber(2.0), makeCall("sqrt", {arg})));
            }
            if (name == "ln") {
                return makeBinary("/", inner, arg);
            }
            if (name == "log") {
                return makeBinary(
                    "/", inner,
                    makeBinary("*", arg, makeNumber(std::log(10.0))));
            }
            if (name == "exp") {
                return makeBinary("*", makeCall("exp", {arg}), inner);
            }
            if (name == "abs") {
                return makeBinary(
                    "*", makeBinary("/", arg, makeCall("abs", {arg})), inner);
            }
            throw EvalError("مشتق تابع «" + name + "» پشتیبانی نمی‌شود");
        }
    }
    return makeNumber(0.0);
}

// ---------------------------------------------------------------- پارسر

class Parser {
public:
    explicit Parser(std::string_view text) : text_(text) {}

    NodePtr parseAll() {
        NodePtr root = parseSum();
        skipSpace();
        if (!eof()) {
            fail("متن اضافی پس از پایان عبارت");
        }
        return root;
    }

private:
    static bool isDigit(char ch) noexcept { return ch >= '0' && ch <= '9'; }
    static bool isAlpha(char ch) noexcept {
        return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch == '_';
    }

    bool eof() const noexcept { return pos_ >= text_.size(); }
    char peek() const noexcept { return eof() ? '\0' : text_[pos_]; }

    [[noreturn]] void fail(const std::string& message) const {
        throw ParseError(message, pos_);
    }

    void skipSpace() {
        while (!eof()) {
            const char ch = text_[pos_];
            if (ch == ' ' || ch == '\t' || ch == '\n' || ch == '\r') {
                ++pos_;
            } else {
                return;
            }
        }
    }

    NodePtr parseSum() {
        NodePtr lhs = parseProduct();
        while (true) {
            skipSpace();
            const char op = peek();
            if (op != '+' && op != '-') {
                return lhs;
            }
            ++pos_;
            NodePtr rhs = parseProduct();
            lhs = makeBinary(std::string(1, op), lhs, rhs);
        }
    }

    NodePtr parseProduct() {
        NodePtr lhs = parseUnary();
        while (true) {
            skipSpace();
            const char op = peek();
            if (op != '*' && op != '/') {
                return lhs;
            }
            ++pos_;
            NodePtr rhs = parseUnary();
            lhs = makeBinary(std::string(1, op), lhs, rhs);
        }
    }

    NodePtr parseUnary() {
        skipSpace();
        const char ch = peek();
        if (ch == '-' || ch == '+') {
            ++pos_;
            NodePtr child = parseUnary();
            if (ch == '+') {
                return child;
            }
            return makeUnary("-", child);
        }
        return parsePower();
    }

    NodePtr parsePower() {
        NodePtr base = parsePrimary();
        skipSpace();
        if (peek() == '^') {
            ++pos_;
            NodePtr exponent = parseUnary();  // توان راست‌گرد و پذیرای علامت
            return makeBinary("^", base, exponent);
        }
        return base;
    }

    NodePtr parseNumber() {
        const std::size_t start = pos_;
        while (!eof() && isDigit(peek())) {
            ++pos_;
        }
        if (!eof() && peek() == '.') {
            ++pos_;
            if (eof() || !isDigit(peek())) {
                fail("بخش اعشاری خالی است");
            }
            while (!eof() && isDigit(peek())) {
                ++pos_;
            }
        }
        if (!eof() && (peek() == 'e' || peek() == 'E')) {
            const std::size_t mark = pos_;
            ++pos_;
            if (!eof() && (peek() == '+' || peek() == '-')) {
                ++pos_;
            }
            if (eof() || !isDigit(peek())) {
                pos_ = mark;  // «e» در واقع متغیر است
            } else {
                while (!eof() && isDigit(peek())) {
                    ++pos_;
                }
            }
        }
        const std::string slice(text_.substr(start, pos_ - start));
        return makeNumber(std::strtod(slice.c_str(), nullptr));
    }

    void validateCall(const std::string& name, std::size_t argCount) const {
        const auto& table = functions();
        const auto it = table.find(name);
        if (it == table.end()) {
            throw ParseError("تابع ناشناخته: " + name, pos_);
        }
        const FunctionSpec& spec = it->second;
        if (argCount < spec.minArgs || argCount > spec.maxArgs) {
            throw ParseError("تعداد آرگومان‌های «" + name + "» نادرست است", pos_);
        }
    }

    NodePtr parseIdentifier() {
        const std::size_t start = pos_;
        while (!eof() && (isAlpha(peek()) || isDigit(peek()))) {
            ++pos_;
        }
        const std::string name(text_.substr(start, pos_ - start));
        skipSpace();
        if (peek() != '(') {
            return makeVariable(name);
        }
        ++pos_;
        std::vector<NodePtr> args;
        skipSpace();
        if (peek() == ')') {
            fail("تابع «" + name + "» بدون آرگومان است");
        }
        while (true) {
            args.push_back(parseSum());
            skipSpace();
            if (peek() == ',') {
                ++pos_;
                continue;
            }
            if (peek() == ')') {
                ++pos_;
                break;
            }
            fail("انتظار «,» یا «)» در فراخوانی تابع");
        }
        validateCall(name, args.size());
        return makeCall(name, std::move(args));
    }

    NodePtr parsePrimary() {
        skipSpace();
        if (eof()) {
            fail("پایان غیرمنتظرهٔ عبارت");
        }
        const char ch = peek();
        if (ch == '(') {
            ++pos_;
            NodePtr inner = parseSum();
            skipSpace();
            if (peek() != ')') {
                fail("انتظار «)»");
            }
            ++pos_;
            return inner;
        }
        if (isDigit(ch) || (ch == '.' && pos_ + 1 < text_.size() &&
                            isDigit(text_[pos_ + 1]))) {
            return parseNumber();
        }
        if (isAlpha(ch)) {
            return parseIdentifier();
        }
        fail(std::string("نویسهٔ نامنتظر «") + ch + "»");
    }

    std::string_view text_;
    std::size_t pos_ = 0;
};

NodePtr copyRoot(const std::shared_ptr<const Node>& root) {
    if (!root) {
        return nullptr;
    }
    return std::make_shared<Node>(*root);
}

}  // namespace

ParseError::ParseError(const std::string& message, std::size_t position)
    : std::runtime_error(message), position_(position) {}

Expression::Expression() = default;
Expression::~Expression() = default;

Expression::Expression(std::shared_ptr<Node> root) : root_(std::move(root)) {}

Expression Expression::parse(std::string_view text) {
    Parser parser(text);
    return Expression(parser.parseAll());
}

double Expression::evaluate(const std::map<std::string, double>& variables) const {
    if (!root_) {
        throw EvalError("عبارت خالی است");
    }
    return evalNode(*root_, variables);
}

std::string Expression::toRpn() const {
    if (!root_) {
        return "";
    }
    std::vector<std::string> tokens;
    rpnTokens(*root_, tokens);
    return join(tokens, ' ');
}

std::string Expression::toInfix() const {
    if (!root_) {
        return "";
    }
    std::string out;
    infixInto(*root_, out);
    if (out.size() >= 2 && out.front() == '(' && out.back() == ')') {
        return out.substr(1, out.size() - 2);
    }
    return out;
}

std::vector<std::string> Expression::variables() const {
    std::set<std::string> names;
    if (root_) {
        collectVariables(*root_, names);
    }
    return std::vector<std::string>(names.begin(), names.end());
}

Expression Expression::derivative(const std::string& variable) const {
    if (!root_) {
        return Expression();
    }
    return Expression(simplifyNode(derivativeNode(copyRoot(root_), variable)));
}

Expression Expression::simplified() const {
    if (!root_) {
        return Expression();
    }
    return Expression(simplifyNode(copyRoot(root_)));
}

bool Expression::isConstant() const {
    return root_ != nullptr && allConstant(*root_);
}

}  // namespace expr
