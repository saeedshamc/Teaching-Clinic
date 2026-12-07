# پروژهٔ جلسه ۶۹ — Workflow Engine Solution
puts "=== Workflow Engine ==="

class WorkflowStep
  attr_reader :name, :action, :condition

  def initialize(name, action, condition = nil)
    @name = name
    @action = action
    @condition = condition
  end

  def execute(context)
    if @condition && !@condition.call(context)
      return { skipped: true, reason: "Condition not met" }
    end

    result = @action.call(context)
    { success: true, result: result }
  rescue => e
    { success: false, error: e.message }
  end
end

class Workflow
  attr_reader :name, :steps, :state

  def initialize(name)
    @name = name
    @steps = []
    @state = :pending
    @context = {}
    @results = []
  end

  def add_step(name, &action)
    @steps << WorkflowStep.new(name, action)
    self
  end

  def add_conditional_step(name, condition, &action)
    @steps << WorkflowStep.new(name, action, condition)
    self
  end

  def execute
    @state = :running
    @results = []

    catch(:workflow_error) do
      @steps.each_with_index do |step, index|
        puts "Executing step #{index + 1}: #{step.name}"

        result = step.execute(@context)
        @results << { step: step.name, result: result }

        if result[:skipped]
          puts "  Skipped: #{result[:reason]}"
        elsif result[:success]
          puts "  Success: #{result[:result].inspect}"
        else
          puts "  Failed: #{result[:error]}"
          throw(:workflow_error)
        end
      end

      @state = :completed
      { success: true, results: @results }
    end || begin
      @state = :failed
      { success: false, results: @results }
    end
  end

  def rollback
    catch(:rollback_error) do
      @results.reverse_each do |result|
        step_name = result[:step]
        puts "Rolling back: #{step_name}"
        # In real implementation, call rollback action
      end
      @state = :rolled_back
      { success: true }
    end
  end

  def status
    {
      name: @name,
      state: @state,
      steps_completed: @results.count { |r| r[:result][:success] },
      total_steps: @steps.size
    }
  end
end

# Example workflow: Order processing
order_workflow = Workflow.new("Order Processing")

order_workflow.add_step("Validate Order") do |context|
  order = context[:order]
  raise "Empty order" if order[:items].empty?
  raise "Invalid customer" unless order[:customer]
  "Order validated"
end

order_workflow.add_conditional_step("Check Inventory", ->(ctx) { ctx[:order][:check_inventory] }) do |context|
  order = context[:order]
  order[:items].each do |item|
    raise "Out of stock: #{item[:name]}" if item[:stock] == 0
  end
  "Inventory checked"
end

order_workflow.add_step("Process Payment") do |context|
  order = context[:order]
  amount = order[:items].sum { |i| i[:price] * i[:quantity] }
  raise "Insufficient funds" if amount > context[:balance]
  context[:balance] -= amount
  "Payment processed: $#{amount}"
end

order_workflow.add_step("Update Inventory") do |context|
  order = context[:order]
  order[:items].each do |item|
    item[:stock] -= item[:quantity]
  end
  "Inventory updated"
end

order_workflow.add_step("Send Confirmation") do |context|
  order = context[:order]
  "Confirmation sent to #{order[:customer][:email]}"
end

# Test workflow
puts "Workflow: #{order_workflow.name}"
puts "Steps: #{order_workflow.steps.size}"
puts ""

# Set context
order_workflow.instance_variable_set(:@context, {
  order: {
    customer: { name: "John", email: "john@example.com" },
    items: [
      { name: "Laptop", price: 1200, quantity: 1, stock: 5 },
      { name: "Mouse", price: 50, quantity: 2, stock: 10 }
    ],
    check_inventory: true
  },
  balance: 2000
})

result = order_workflow.execute
puts "\nResult: #{result[:success] ? "Success" : "Failed"}"
puts "Status: #{order_workflow.status.inspect}"

if result[:success]
  puts "\nAll steps completed:"
  result[:results].each do |r|
    puts "  #{r[:step]}: #{r[:result][:result]}"
  end
end

# Test with insufficient balance
puts "\n" + "=" * 60
puts "Test with insufficient balance:"
puts "=" * 60

order_workflow2 = Workflow.new("Order Processing 2")
# Reuse same steps (simplified for demo)
order_workflow2.add_step("Validate Order") do |context|
  "Order validated"
end

order_workflow2.add_step("Process Payment") do |context|
  raise "Insufficient funds"
end

order_workflow2.instance_variable_set(:@context, {
  order: { items: [{ name: "Item", price: 100, quantity: 1 }] },
  balance: 50
})

result2 = order_workflow2.execute
puts "Result: #{result2[:success] ? "Success" : "Failed"}"
puts "Status: #{order_workflow2.status.inspect}"

puts "\nPROJECT-COMPLETE"
