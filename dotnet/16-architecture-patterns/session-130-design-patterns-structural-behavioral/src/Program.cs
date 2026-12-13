using Patterns130.Structural;
using Patterns130.Behavioral;

// Adapter
var legacyPrinter = new LegacyPrinter();
var printer = new PrinterAdapter(legacyPrinter);
printer.Print("Hello from adapter!");

// Decorator
var coffee = new SimpleCoffee();
var milkCoffee = new MilkDecorator(coffee);
var sugarMilkCoffee = new SugarDecorator(milkCoffee);
Console.WriteLine($"Coffee: {sugarMilkCoffee.GetDescription()} = ${sugarMilkCoffee.GetCost():F2}");

// Observer
var weatherStation = new WeatherStation();
var phoneDisplay = new PhoneDisplay();
var tvDisplay = new TvDisplay();
weatherStation.Attach(phoneDisplay);
weatherStation.Attach(tvDisplay);
weatherStation.SetTemperature(25);
weatherStation.SetTemperature(30);

// Strategy
var paymentProcessor = new PaymentProcessor();
paymentProcessor.SetStrategy(new CreditCardPayment());
paymentProcessor.ProcessPayment(100);
paymentProcessor.SetStrategy(new PayPalPayment());
paymentProcessor.ProcessPayment(50);
