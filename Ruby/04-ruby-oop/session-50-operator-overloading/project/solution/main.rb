# پروژهٔ جلسه ۵۰ — Financial Calculator Solution
puts "=== Financial Calculator ==="

class Money
  include Comparable

  CURRENCIES = {USD: 1.0, EUR: 1.1, GBP: 1.3, JPY: 0.007}

  attr_reader :amount, :currency

  def initialize(amount, currency = :USD)
    @amount = amount.to_f
    @currency = currency.to_sym
  end

  def <=>(other)
    return nil unless other.is_a?(Money)
    to_usd <=> other.to_usd
  end

  def +(other)
    raise "Currency mismatch" unless @currency == other.currency
    Money.new(@amount + other.amount, @currency)
  end

  def -(other)
    raise "Currency mismatch" unless @currency == other.currency
    Money.new(@amount - other.amount, @currency)
  end

  def *(factor)
    Money.new(@amount * factor, @currency)
  end

  def /(factor)
    Money.new(@amount / factor, @currency)
  end

  def convert_to(target_currency)
    usd = to_usd
    Money.new(usd / CURRENCIES[target_currency.to_sym], target_currency)
  end

  def percentage(percent)
    Money.new(@amount * percent / 100, @currency)
  end

  def compound_interest(rate, years)
    Money.new(@amount * (1 + rate/100.0)**years, @currency)
  end

  def to_usd
    @amount / CURRENCIES[@currency]
  end

  def to_s
    "#{@currency} #{format('%.2f', @amount)}"
  end
end

# Test money operations
puts "Money operations:"
m1 = Money.new(100, :USD)
m2 = Money.new(50, :USD)
m3 = Money.new(200, :EUR)

puts "  m1 + m2: #{m1 + m2}"
puts "  m1 - m2: #{m1 - m2}"
puts "  m1 * 2: #{m1 * 2}"
puts "  m1 / 4: #{m1 / 4}"
puts "  m1 == Money.new(100, :USD): #{m1 == Money.new(100, "USD")}"
puts "  m1 < m2: #{m1 < m2}"
puts "  m1 > m2: #{m1 > m2}"

# Currency conversion
puts "\nCurrency conversion:"
eur = Money.new(100, :EUR)
puts "  #{eur} = #{eur.convert_to(:USD)}"
puts "  #{eur} = #{eur.convert_to(:GBP)}"

usd = Money.new(100, :USD)
puts "  #{usd} = #{usd.convert_to(:EUR)}"
puts "  #{usd} = #{usd.convert_to(:JPY)}"

# Percentage
puts "\nPercentage:"
price = Money.new(100, :USD)
puts "  10% of #{price}: #{price.percentage(10)}"
puts "  20% of #{price}: #{price.percentage(20)}"

# Compound interest
puts "\nCompound interest:"
investment = Money.new(1000, :USD)
puts "  Initial: #{investment}"
puts "  After 5 years at 5%: #{investment.compound_interest(5, 5)}"
puts "  After 10 years at 3%: #{investment.compound_interest(3, 10)}"

# Financial expressions
puts "\nFinancial expressions:"
# Budget calculation
salary = Money.new(5000, :USD)
rent = Money.new(1500, :USD)
food = Money.new(500, :USD)
transport = Money.new(200, :USD)

monthly_expenses = rent + food + transport
savings = salary - monthly_expenses

puts "  Salary: #{salary}"
puts "  Expenses: #{monthly_expenses}"
puts "  Savings: #{savings}"
puts "  Savings rate: #{(savings.to_usd / salary.to_usd * 100).round(1)}%"

# Investment growth
principal = Money.new(10000, :USD)
monthly_return = 0.5  # 0.5% per month
months = 12 * 5  # 5 years

balance = principal
months.times do
  balance = balance * (1 + monthly_return / 100)
end

puts "  Principal: #{principal}"
puts "  After #{months} months: #{balance}"
puts "  Total return: #{((balance.to_usd / principal.to_usd - 1) * 100).round(1)}%"

puts "\nPROJECT-COMPLETE"
