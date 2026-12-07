# جلسه ۸۷ — Rails مقدمه و MVC

## اهداف یادگیری
- Rails چیست — فریم‌ورک full-stack Ruby
- معماری MVC (Model-View-Controller)
- Convention over Configuration
- ساختار پروژهٔ Rails
- `rails new` و generators
- Router و RESTful routes
- ActiveRecord مقدمه

## Rails

Rails یک فریم‌ورک full-stack است که conventions قوی دارد:
- **Convention over Configuration** — کارهای رایج خودکار
- **DRY** — Don't Repeat Yourself
- **Fat models, skinny controllers**

## MVC

```
Request → Router → Controller → Model → Database
                ↓
              View (HTML)
```

- **Model**: داده و business logic (ActiveRecord)
- **View**: presentation (ERB templates)
- **Controller**: glue بین Model و View

## ساخت پروژه

```bash
rails new myapp              # ساخت پروژه
cd myapp
bin/rails server             # اجرای سرور (localhost:3000)
bin/rails console            # REPL
bin/rails generate scaffold Post title:string body:text
bin/rails db:migrate
```

## ساختار Rails App

```
myapp/
├── app/
│   ├── controllers/     # Controllers
│   ├── models/          # Models (ActiveRecord)
│   ├── views/           # ERB templates
│   └── helpers/         # View helpers
├── config/
│   ├── routes.rb        # Routes
│   └── database.yml     # DB config
├── db/                  # Migrations و schema
├── test/                # Tests
└── Gemfile
```

## routes.rb

```ruby
Rails.application.routes.draw do
  root "posts#index"

  resources :posts do
    resources :comments
  end

  get '/about', to: 'pages#about'
end
```

`resources :posts` این routeها را می‌سازد:
- `GET /posts` → index
- `GET /posts/new` → new
- `POST /posts` → create
- `GET /posts/:id` → show
- `GET /posts/:id/edit` → edit
- `PATCH/PUT /posts/:id` → update
- `DELETE /posts/:id` → destroy

## Controller

```ruby
class PostsController < ApplicationController
  def index
    @posts = Post.all
  end

  def show
    @post = Post.find(params[:id])
  end

  def create
    @post = Post.new(post_params)
    if @post.save
      redirect_to @post
    else
      render :new
    end
  end

  private

  def post_params
    params.require(:post).permit(:title, :body)
  end
end
```

## Model

```ruby
class Post < ApplicationRecord
  has_many :comments
  validates :title, presence: true
  validates :body, length: { minimum: 10 }
end
```

## Demo

`code/main.rb` را اجرا کنید — یک Rails app واقعی ساخته می‌شود.

## پروژهٔ عملی

`project/PROJECT.md`
