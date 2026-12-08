module PostsHelper
  def post_status_badge(post)
    if post.published?
      tag.span("Published", class: "badge badge-success")
    else
      tag.span("Draft", class: "badge badge-warning")
    end
  end

  def post_excerpt(post, length = 80)
    truncate(post.body, length: length, separator: " ")
  end
end
