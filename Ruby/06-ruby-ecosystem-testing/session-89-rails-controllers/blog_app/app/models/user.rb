# نکته: برای سادگی از password_digest ساده استفاده می‌کنیم.
# در production از has_secure_password (bcrypt) استفاده کنید.
class User < ApplicationRecord
  has_many :posts, dependent: :destroy
  has_many :comments, dependent: :destroy

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true

  def authenticate(password)
    password_digest == password
  end
end
