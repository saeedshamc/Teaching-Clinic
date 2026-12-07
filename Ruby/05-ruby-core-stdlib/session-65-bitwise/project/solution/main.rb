# پروژهٔ جلسه ۶۵ — Access Control System Solution
puts "=== Access Control System ==="

module Permissions
  # Resource permissions
  READ = 1 << 0
  WRITE = 1 << 1
  DELETE = 1 << 2
  EXECUTE = 1 << 3
  ADMIN = 1 << 4

  # All permissions mask
  ALL = READ | WRITE | DELETE | EXECUTE | ADMIN

  def self.resource_permissions
    {
      read: READ,
      write: WRITE,
      delete: DELETE,
      execute: EXECUTE,
      admin: ADMIN
    }
  end

  def self.from_names(names)
    names.reduce(0) do |perms, name|
      perms | resource_permissions[name.to_sym]
    end
  end

  def self.to_names(perms)
    resource_permissions.select { |_, v| (perms & v) != 0 }.keys
  end

  def self.has_permission?(user_perms, required_perm)
    (user_perms & required_perm) != 0
  end

  def self.has_all_permissions?(user_perms, required_perms)
    (user_perms & required_perms) == required_perms
  end

  def self.has_any_permission?(user_perms, required_perms)
    (user_perms & required_perms) != 0
  end
end

class Role
  attr_reader :name, :permissions, :inherits_from

  def initialize(name, permissions = 0, inherits_from = nil)
    @name = name
    @permissions = permissions
    @inherits_from = inherits_from
  end

  def effective_permissions(roles = {})
    perms = @permissions
    if @inherits_from && roles[@inherits_from]
      perms |= roles[@inherits_from].effective_permissions(roles)
    end
    perms
  end

  def can?(action)
    perm = Permissions.resource_permissions[action.to_sym]
    return false unless perm

    Permissions.has_permission?(@permissions, perm)
  end

  def can_any?(*actions)
    actions.any? { |action| can?(action) }
  end

  def can_all?(*actions)
    actions.all? { |action| can?(action) }
  end
end

class User
  attr_reader :name, :roles

  def initialize(name, roles = [])
    @name = name
    @roles = roles
  end

  def add_role(role)
    @roles << role
  end

  def permissions(roles_registry = {})
    @roles.reduce(0) do |perms, role_name|
      role = roles_registry[role_name]
      perms | (role ? role.effective_permissions(roles_registry) : 0)
    end
  end

  def can?(action, roles_registry = {})
    perm = Permissions.resource_permissions[action.to_sym]
    return false unless perm

    Permissions.has_permission?(permissions(roles_registry), perm)
  end

  def can_any?(*actions, roles_registry: {})
    actions.any? { |action| can?(action, roles_registry) }
  end

  def can_all?(*actions, roles_registry: {})
    actions.all? { |action| can?(action, roles_registry) }
  end
end

class AuditLog
  attr_reader :entries

  def initialize
    @entries = []
  end

  def log(user, action, resource, result, details = {})
    @entries << {
      timestamp: Time.now,
      user: user.name,
      action: action,
      resource: resource,
      result: result,
      details: details
    }
  end

  def recent(limit = 10)
    @entries.last(limit)
  end

  def by_user(user_name)
    @entries.select { |e| e[:user] == user_name }
  end

  def by_action(action)
    @entries.select { |e| e[:action] == action }
  end

  def denied_access
    @entries.select { |e| e[:result] == :denied }
  end
end

# Define roles
roles = {
  admin: Role.new("admin", Permissions::ADMIN | Permissions::ALL),
  editor: Role.new("editor", Permissions::READ | Permissions::WRITE),
  viewer: Role.new("viewer", Permissions::READ),
  moderator: Role.new("moderator", Permissions::READ | Permissions::WRITE | Permissions::DELETE, :editor)
}

# Create users
admin = User.new("admin_user", [:admin])
editor = User.new("editor_user", [:editor])
viewer = User.new("viewer_user", [:viewer])
moderator = User.new("mod_user", [:moderator])

puts "Role permissions:"
roles.each do |name, role|
  puts "  #{name}: #{Permissions.to_names(role.effective_permissions(roles)).join(", ")}"
end

puts "\nUser permissions:"
[admin, editor, viewer, moderator].each do |user|
  perms = Permissions.to_names(user.permissions(roles))
  puts "  #{user.name}: #{perms.join(", ")}"
end

puts "\nPermission checks:"
puts "admin can delete?: #{admin.can?(:delete, roles)}"
puts "editor can delete?: #{editor.can?(:delete, roles)}"
puts "viewer can write?: #{viewer.can?(:write, roles)}"
puts "moderator can delete?: #{moderator.can?(:delete, roles)}"
puts "moderator can execute?: #{moderator.can?(:execute, roles)}"

puts "\nAudit log:"
audit = AuditLog.new

audit.log(admin, :delete, "document.txt", :success)
audit.log(editor, :write, "document.txt", :success)
audit.log(viewer, :write, "document.txt", :denied, { reason: "insufficient permissions" })
audit.log(moderator, :delete, "old_file.txt", :success)

audit.recent.each do |entry|
  puts "  #{entry[:timestamp].strftime("%H:%M:%S")} #{entry[:user]} #{entry[:action]} #{entry[:resource]}: #{entry[:result]}"
end

puts "\nDenied access:"
audit.denied_access.each do |entry|
  puts "  #{entry[:user]} tried #{entry[:action]} on #{entry[:resource]}"
end

puts "\nPROJECT-COMPLETE"
