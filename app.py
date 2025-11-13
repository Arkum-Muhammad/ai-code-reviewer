from flask import Flask, render_template, request, jsonify
import ollama

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/review", methods=["POST"])
def review_code():
    data = request.get_json(silent=True) or {}
    code = data.get("code", "")
    if not code.strip():
        return jsonify({"error": "No code provided"}), 400

    prompt = f"""
You are an experienced senior software engineer and strict code reviewer.
Review the following code thoroughly and return your feedback in a SINGLE PARAGRAPH.
Include headings inline like this:
Readability: ... Best Practices: ... Optimization: ... Bugs: ... Suggestions: ...

Do not use JSON, lists, or separate sections. Just one continuous paragraph.

Code to review:
{code}
"""

    try:
        response = ollama.chat(
            model="mistral",
            messages=[{"role": "user", "content": prompt}],
            stream=False
        )
        review_text = response["message"]["content"].strip()
        return jsonify({"review": review_text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
