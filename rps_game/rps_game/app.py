from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

CHOICES = ["rock", "paper", "scissors"]

def decide_winner(user, computer):
    if user == computer:
        return "draw"
    beats = {
        "rock": "scissors",
        "paper": "rock",
        "scissors": "paper"
    }
    if beats[user] == computer:
        return "win"
    return "lose"


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():
    data = request.get_json()
    user_choice = data.get("choice")

    if user_choice not in CHOICES:
        return jsonify({"error": "Invalid choice"}), 400

    computer_choice = random.choice(CHOICES)
    result = decide_winner(user_choice, computer_choice)

    return jsonify({
        "user": user_choice,
        "computer": computer_choice,
        "result": result
    })


if __name__ == "__main__":
    app.run(debug=True)
