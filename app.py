from flask import Flask, render_template
import json

app = Flask(__name__)

# Load project data
def load_projects():
    with open("data/projects.json", "r") as file:
        return json.load(file)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/projects")
def projects():
    projects_data = load_projects()
    return render_template("projects.html", projects=projects_data)

@app.route("/contact")
def contact():
    return render_template("contact.html")

if __name__ == "__main__":
    app.run(debug=True)