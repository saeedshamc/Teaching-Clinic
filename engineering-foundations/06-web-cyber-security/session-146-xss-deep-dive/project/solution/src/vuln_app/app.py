"""Vulnerable XSS demo app — LOCAL TESTING ONLY."""
from flask import Flask, request, render_template_string

app = Flask(__name__)

# VULNERABLE: reflected XSS
@app.route('/search')
def search():
    q = request.args.get('q', '')
    # BAD: user input directly in HTML
    return render_template_string(f"<h1>Search: {q}</h1>")

# VULNERABLE: stored XSS
comments = []

@app.route('/comment', methods=['GET', 'POST'])
def comment():
    if request.method == 'POST':
        text = request.form.get('comment', '')
        comments.append(text)  # stored without sanitization
    # BAD: render stored comments without escaping
    html = "<h1>Comments</h1>"
    for c in comments:
        html += f"<div class='comment'>{c}</div>"
    return html

# VULNERABLE: DOM XSS
@app.route('/dom')
def dom():
    return render_template_string('''
    <h1>DOM XSS Demo</h1>
    <div id="output"></div>
    <script>
        // BAD: reading URL param and injecting into DOM
        const params = new URLSearchParams(location.search);
        const msg = params.get('msg') || 'hello';
        document.getElementById('output').innerHTML = msg;
    </script>
    ''')

# SAFE version for comparison
@app.route('/search_safe')
def search_safe():
    q = request.args.get('q', '')
    import html
    return render_template_string("<h1>Search: {{ q }}</h1>", q=html.escape(q))

if __name__ == '__main__':
    app.run(debug=True, port=5001)
