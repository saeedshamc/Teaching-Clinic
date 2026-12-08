Rails.application.routes.draw do
  resources :posts do
    resources :comments
  end
  get "login", to: "sessions#new"
  post "login", to: "sessions#create"
  delete "logout", to: "sessions#destroy"
  root "posts#index"
end
