# پروژهٔ جلسه ۶۳ — API Response Handler Solution
puts "=== API Response Handler ==="

class APIResponse
  attr_reader :data, :status, :errors

  def initialize(data, status = 200, errors = [])
    @data = data
    @status = status
    @errors = errors
  end

  def success?
    @status >= 200 && @status < 300
  end

  def error?
    @status >= 400
  end
end

class ResponseHandler
  def self.handle(response)
    case response
    in APIResponse => resp
      handle_api_response(resp)
    in { status: "success", data: Hash => data }
      { type: :success, data: data }
    in { status: "error", error: String => error }
      { type: :error, message: error }
    in Array => items
      { type: :list, items: items }
    in String => str
      { type: :string, value: str }
    in Integer | Float => num
      { type: :number, value: num }
    in nil
      { type: :empty }
    else
      { type: :unknown, value: response }
    end
  end

  def self.handle_api_response(response)
    case response.data
    in { users: [*users] } if response.success?
      {
        type: :user_list,
        users: users.map { |u| extract_user(u) }
      }
    in { user: Hash => user } if response.success?
      {
        type: :user_detail,
        user: extract_user(user)
      }
    in { posts: [*posts] } if response.success?
      {
        type: :post_list,
        posts: posts.map { |p| extract_post(p) }
      }
    in { error: String => error } if response.error?
      {
        type: :error,
        message: error,
        status: response.status
      }
    in { errors: [*errors] } if response.error?
      {
        type: :validation_error,
        errors: errors
      }
    else
      {
        type: :unknown,
        data: response.data,
        status: response.status
      }
    end
  end

  def self.extract_user(user)
    case user
    in { id: Integer => id, name: String => name, email: String => email }
      { id: id, name: name, email: email }
    in { id:, name:, email: }
      { id: id, name: name, email: email }
    else
      user
    end
  end

  def self.extract_post(post)
    case post
    in { id: Integer => id, title: String => title, author: String => author }
      { id: id, title: title, author: author }
    in { id:, title:, author: }
      { id: id, title: title, author: author }
    else
      post
    end
  end
end

# Test responses
responses = [
  # Success responses
  APIResponse.new({
    users: [
      { id: 1, name: "John", email: "john@example.com" },
      { id: 2, name: "Mary", email: "mary@test.org" }
    ]
  }),

  APIResponse.new({
    user: { id: 1, name: "John", email: "john@example.com" }
  }),

  APIResponse.new({
    posts: [
      { id: 1, title: "Post 1", author: "John" },
      { id: 2, title: "Post 2", author: "Mary" }
    ]
  }),

  # Error responses
  APIResponse.new({ error: "Not found" }, 404),
  APIResponse.new({ errors: ["Name required", "Email invalid"] }, 422),

  # Other formats
  { status: "success", data: { message: "OK" } },
  { status: "error", error: "Bad request" },
  [1, 2, 3],
  "simple string",
  42,
  nil
]

puts "Processing responses:"
responses.each_with_index do |response, i|
  result = ResponseHandler.handle(response)
  puts "\nResponse #{i + 1}:"
  puts "  Type: #{result[:type]}"

  case result[:type]
  when :user_list
    puts "  Users: #{result[:users].size}"
    result[:users].each { |u| puts "    - #{u[:name]} (#{u[:email]})" }
  when :user_detail
    puts "  User: #{result[:user][:name]}"
  when :post_list
    puts "  Posts: #{result[:posts].size}"
    result[:posts].each { |p| puts "    - #{p[:title]} by #{p[:author]}" }
  when :error
    puts "  Error: #{result[:message]}"
  when :validation_error
    puts "  Errors: #{result[:errors].join(", ")}"
  when :list
    puts "  Items: #{result[:items].inspect}"
  when :string
    puts "  Value: #{result[:value]}"
  when :number
    puts "  Value: #{result[:value]}"
  when :empty
    puts "  Empty response"
  else
    puts "  Data: #{result[:data].inspect}"
  end
end

puts "\nPROJECT-COMPLETE"
