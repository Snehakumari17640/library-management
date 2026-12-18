
from flask import Flask, render_template, request, jsonify
import datetime

app = Flask(__name__)

library = {}

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/books")
def show_books():
    return jsonify(library)

@app.route("/add", methods=["POST"])
def add_book():
    name = request.json["name"].strip()

    if name == "":
        return jsonify({"message": "Enter book name"}), 400

    if name in library:
        return jsonify({"message": "Book already exists"}), 400

    library[name] = {
        "available": True,
        "student": "",
        "date": "",
        "days": 0
    }

    return jsonify({"message": "Book added successfully"})

@app.route("/issue", methods=["POST"])
def issue_book():
    data = request.json

    name = data["name"]
    student = data["student"]
    days = int(data["days"])

    if name not in library:
        return jsonify({"message": "Book not found"}), 404

    if not library[name]["available"]:
        return jsonify({"message": "Already issued"}), 400

    if student.strip() == "" or days <= 0:
        return jsonify({"message": "Enter correct details"}), 400

    library[name]["available"] = False
    library[name]["student"] = student
    library[name]["date"] = str(datetime.date.today())
    library[name]["days"] = days

    return jsonify({"message": "Book issued successfully"})

def calculate_fine(late):
    fine = 0

    for i in range(1, late + 1):
        week = (i - 1) // 7 + 1
        fine += week * 10

    return fine

@app.route("/return", methods=["POST"])
def return_book():
    name = request.json["name"]

    if name not in library:
        return jsonify({"message": "Book not found"}), 404

    book = library[name]

    if book["available"]:
        return jsonify({"message": "Book was not issued"}), 400

    issue_date = datetime.date.fromisoformat(book["date"])
    today = datetime.date.today()

    used = (today - issue_date).days
    late = max(0, used - book["days"])

    fine = calculate_fine(late)

    book["available"] = True
    book["student"] = ""
    book["date"] = ""
    book["days"] = 0

    return jsonify({
        "message": "Book returned successfully",
        "late": late,
        "fine": fine
    })

if __name__ == "__main__":
    app.run(debug=True)
