# پروژهٔ جلسه ۸۴ — Email Service RSpec Mocks Solution
require 'fileutils'

puts "=== Email Service with RSpec Mocks ==="

project_dir = File.join(Dir.pwd, "email_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "email_service.rb"), <<~'RUBY')
  class SmtpClient
    def send(to, subject, body)
      # real SMTP implementation would go here
      { success: true, message_id: "msg_#{Time.now.to_i}" }
    end
  end

  class TemplateEngine
    def render(template, variables)
      result = template.dup
      variables.each { |k, v| result.gsub!("{{#{k}}}", v.to_s) }
      result
    end
  end

  class RateLimiter
    def initialize(max_per_minute = 60)
      @max = max_per_minute
      @count = 0
      @window_start = Time.now
    end

    def allow?
      reset_window_if_needed
      if @count < @max
        @count += 1
        true
      else
        false
      end
    end

    private

    def reset_window_if_needed
      if Time.now - @window_start > 60
        @count = 0
        @window_start = Time.now
      end
    end
  end

  class EmailService
    def initialize(smtp, templates, rate_limiter)
      @smtp = smtp
      @templates = templates
      @rate_limiter = rate_limiter
    end

    def send_email(to, subject, body)
      raise "Rate limit exceeded" unless @rate_limiter.allow?
      @smtp.send(to, subject, body)
    end

    def send_template(to, template_name, variables)
      template = @templates.render(template_name, variables)
      subject = variables[:subject] || "Notification"
      send_email(to, subject, template)
    end

    def send_bulk(recipients, subject, body)
      results = []
      recipients.each do |to|
        results << send_email(to, subject, body)
      end
      results
    end
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'email_service'
RUBY

File.write(File.join(project_dir, "spec", "email_service_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe EmailService do
    let(:smtp) { instance_double(SmtpClient) }
    let(:templates) { instance_double(TemplateEngine) }
    let(:rate_limiter) { instance_double(RateLimiter, allow?: true) }
    let(:service) { described_class.new(smtp, templates, rate_limiter) }

    describe "#send_email" do
      it "sends email via smtp" do
        expect(smtp).to receive(:send).with("user@example.com", "Hello", "Body").and_return({ success: true })
        result = service.send_email("user@example.com", "Hello", "Body")
        expect(result[:success]).to be true
      end

      it "raises when rate limited" do
        allow(rate_limiter).to receive(:allow?).and_return(false)
        expect { service.send_email("a@b.c", "s", "b") }.to raise_error("Rate limit exceeded")
      end
    end

    describe "#send_template" do
      it "renders template and sends" do
        allow(templates).to receive(:render).with("welcome", hash_including(name: "Alice")).and_return("Welcome Alice")
        expect(smtp).to receive(:send).with("alice@example.com", "Welcome", "Welcome Alice").and_return({ success: true })

        service.send_template("alice@example.com", "welcome", { name: "Alice", subject: "Welcome" })
      end
    end

    describe "#send_bulk" do
      it "sends to all recipients" do
        recipients = ["a@b.c", "d@e.f"]
        expect(smtp).to receive(:send).twice.and_return({ success: true })

        results = service.send_bulk(recipients, "Bulk", "Hello all")
        expect(results.size).to eq(2)
      end
    end
  end

  RSpec.describe "RateLimiter integration" do
    it "allows up to max emails" do
      limiter = RateLimiter.new(3)
      expect(limiter.allow?).to be true
      expect(limiter.allow?).to be true
      expect(limiter.allow?).to be true
      expect(limiter.allow?).to be false
    end
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format progress", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
