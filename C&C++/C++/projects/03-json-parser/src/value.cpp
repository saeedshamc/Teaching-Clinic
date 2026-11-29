#include "json.h"

#include <cmath>
#include <iomanip>
#include <sstream>
#include <utility>

namespace json {

struct Value::Array {
    std::vector<Value> items;
};

struct Value::Object {
    std::vector<std::pair<std::string, Value>> entries;

    Value* find(const std::string& key) {
        for (auto& entry : entries) {
            if (entry.first == key) {
                return &entry.second;
            }
        }
        return nullptr;
    }

    const Value* find(const std::string& key) const {
        for (const auto& entry : entries) {
            if (entry.first == key) {
                return &entry.second;
            }
        }
        return nullptr;
    }
};

namespace {

std::string quoteString(const std::string& text) {
    std::string out;
    out.reserve(text.size() + 2);
    out.push_back('"');
    for (unsigned char ch : text) {
        switch (ch) {
            case '"': out += "\\\""; break;
            case '\\': out += "\\\\"; break;
            case '\n': out += "\\n"; break;
            case '\r': out += "\\r"; break;
            case '\t': out += "\\t"; break;
            case '\b': out += "\\b"; break;
            case '\f': out += "\\f"; break;
            default:
                if (ch < 0x20) {
                    static const char* digits = "0123456789abcdef";
                    out += "\\u00";
                    out.push_back(digits[(ch >> 4) & 0xF]);
                    out.push_back(digits[ch & 0xF]);
                } else {
                    out.push_back(static_cast<char>(ch));
                }
        }
    }
    out.push_back('"');
    return out;
}

std::string formatNumber(double value) {
    if (!std::isfinite(value)) {
        return "null";
    }
    if (std::abs(value) < 1e15 && value == std::floor(value)) {
        return std::to_string(static_cast<long long>(value));
    }
    std::ostringstream out;
    out << std::setprecision(15) << value;
    return out.str();
}

void dumpInto(const Value& value, int indent, int depth, std::string& out) {
    switch (value.type()) {
        case Type::Null: out += "null"; return;
        case Type::Bool: out += value.asBool() ? "true" : "false"; return;
        case Type::Number: out += formatNumber(value.asNumber()); return;
        case Type::String: out += quoteString(value.asString()); return;
        case Type::Array:
        case Type::Object: break;
    }

    const bool isArray = value.isArray();
    const std::size_t count = value.size();
    if (count == 0) {
        out += isArray ? "[]" : "{}";
        return;
    }

    const bool pretty = indent > 0;
    const std::string inner(indent > 0 ? static_cast<std::size_t>((depth + 1) * indent) : 0, ' ');
    const std::string outer(indent > 0 ? static_cast<std::size_t>(depth * indent) : 0, ' ');

    out += isArray ? '[' : '{';
    if (pretty) {
        out += '\n';
    }
    for (std::size_t i = 0; i < count; ++i) {
        if (i != 0) {
            out += ',';
            if (pretty) {
                out += '\n';
            }
        }
        if (pretty) {
            out += inner;
        }
        if (isArray) {
            dumpInto(value.at(i), indent, depth + 1, out);
        } else {
            out += quoteString(value.keys()[i]);
            out += pretty ? ": " : ":";
            dumpInto(value.at(value.keys()[i]), indent, depth + 1, out);
        }
    }
    if (pretty) {
        out += '\n';
        out += outer;
    }
    out += isArray ? ']' : '}';
}

}  // namespace

const char* typeName(Type type) noexcept {
    switch (type) {
        case Type::Null: return "null";
        case Type::Bool: return "boolean";
        case Type::Number: return "number";
        case Type::String: return "string";
        case Type::Array: return "array";
        case Type::Object: return "object";
    }
    return "?";
}

JsonError::JsonError(const std::string& message, std::size_t line, std::size_t column)
    : std::runtime_error(message), line_(line), column_(column) {}

Value::Value(std::string value)
    : type_(Type::String), string_(std::move(value)) {}

Value::Value(const char* value)
    : type_(Type::String), string_(value == nullptr ? "" : value) {}

Value::Value(const Value& other)
    : type_(other.type_),
      bool_(other.bool_),
      number_(other.number_),
      string_(other.string_) {
    if (other.array_) {
        array_ = std::make_shared<Array>(*other.array_);
    }
    if (other.object_) {
        object_ = std::make_shared<Object>(*other.object_);
    }
}

Value::Value(Value&& other) noexcept
    : type_(other.type_),
      bool_(other.bool_),
      number_(other.number_),
      string_(std::move(other.string_)),
      array_(std::move(other.array_)),
      object_(std::move(other.object_)) {
    other.type_ = Type::Null;
    other.bool_ = false;
    other.number_ = 0.0;
}

Value& Value::operator=(const Value& other) {
    if (this == &other) {
        return *this;
    }
    Value copy(other);
    *this = std::move(copy);
    return *this;
}

Value& Value::operator=(Value&& other) noexcept {
    if (this == &other) {
        return *this;
    }
    type_ = other.type_;
    bool_ = other.bool_;
    number_ = other.number_;
    string_ = std::move(other.string_);
    array_ = std::move(other.array_);
    object_ = std::move(other.object_);
    other.type_ = Type::Null;
    other.bool_ = false;
    other.number_ = 0.0;
    other.string_.clear();
    return *this;
}

Value::~Value() = default;

Value Value::array() {
    Value value;
    value.type_ = Type::Array;
    value.array_ = std::make_shared<Array>();
    return value;
}

Value Value::object() {
    Value value;
    value.type_ = Type::Object;
    value.object_ = std::make_shared<Object>();
    return value;
}

void Value::require(Type expected, const char* operation) const {
    if (type_ != expected) {
        throw std::logic_error(std::string(operation) + " نیازمند نوع " + typeName(expected) +
                               " است، اما مقدار از نوع " + typeName(type_) + " است");
    }
}

bool Value::asBool() const {
    require(Type::Bool, "asBool");
    return bool_;
}

double Value::asNumber() const {
    require(Type::Number, "asNumber");
    return number_;
}

long long Value::asInteger() const {
    const double value = asNumber();
    if (value != std::floor(value) || std::abs(value) > 9.0e18) {
        throw std::logic_error("مقدار عددی صحیح نیست");
    }
    return static_cast<long long>(value);
}

const std::string& Value::asString() const {
    require(Type::String, "asString");
    return string_;
}

std::size_t Value::size() const noexcept {
    if (type_ == Type::Array && array_) {
        return array_->items.size();
    }
    if (type_ == Type::Object && object_) {
        return object_->entries.size();
    }
    return 0;
}

Value& Value::push(Value value) {
    require(Type::Array, "push");
    array_->items.push_back(std::move(value));
    return array_->items.back();
}

const Value& Value::at(std::size_t index) const {
    require(Type::Array, "at(index)");
    if (index >= array_->items.size()) {
        throw std::out_of_range("شاخص " + std::to_string(index) + " بیرون از آرایه است");
    }
    return array_->items[index];
}

Value& Value::at(std::size_t index) {
    require(Type::Array, "at(index)");
    if (index >= array_->items.size()) {
        throw std::out_of_range("شاخص " + std::to_string(index) + " بیرون از آرایه است");
    }
    return array_->items[index];
}

bool Value::contains(const std::string& key) const {
    require(Type::Object, "contains");
    return object_->find(key) != nullptr;
}

const Value& Value::at(const std::string& key) const {
    require(Type::Object, "at(key)");
    const Value* found = object_->find(key);
    if (found == nullptr) {
        throw std::out_of_range("کلید «" + key + "» وجود ندارد");
    }
    return *found;
}

Value& Value::at(const std::string& key) {
    require(Type::Object, "at(key)");
    Value* found = object_->find(key);
    if (found == nullptr) {
        throw std::out_of_range("کلید «" + key + "» وجود ندارد");
    }
    return *found;
}

Value& Value::set(const std::string& key, Value value) {
    require(Type::Object, "set");
    if (Value* found = object_->find(key)) {
        *found = std::move(value);
        return *found;
    }
    object_->entries.emplace_back(key, std::move(value));
    return object_->entries.back().second;
}

bool Value::erase(const std::string& key) {
    require(Type::Object, "erase");
    for (auto it = object_->entries.begin(); it != object_->entries.end(); ++it) {
        if (it->first == key) {
            object_->entries.erase(it);
            return true;
        }
    }
    return false;
}

std::vector<std::string> Value::keys() const {
    require(Type::Object, "keys");
    std::vector<std::string> result;
    result.reserve(object_->entries.size());
    for (const auto& entry : object_->entries) {
        result.push_back(entry.first);
    }
    return result;
}

std::string Value::dump(int indent) const {
    std::string out;
    dumpInto(*this, indent, 0, out);
    return out;
}

std::size_t Value::countNodes() const {
    std::size_t total = 1;
    if (type_ == Type::Array) {
        for (const Value& item : array_->items) {
            total += item.countNodes();
        }
    } else if (type_ == Type::Object) {
        for (const auto& entry : object_->entries) {
            total += entry.second.countNodes();
        }
    }
    return total;
}

}  // namespace json
