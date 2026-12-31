
import os
import webbrowser
import threading
from flask import Flask, send_from_directory

app = Flask(__name__)

# Project folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Website pages
@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")

@app.route("/<path:filename>")
def files(filename):
    return send_from_directory(BASE_DIR, filename)

# Start server
if __name__ == "__main__":
    url = "http://localhost:8000"

    threading.Timer(1, lambda: webbrowser.open(url)).start()

    print("37 DEGREE COFFEE")
    print(f"Website running at: {url}")
    print("Press CTRL + C to stop.")

    app.run(host="127.0.0.1", port=8000)
