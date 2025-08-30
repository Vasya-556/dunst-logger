import subprocess
import time
import json
import os
from datetime import datetime

notifications_ids = []

def get_history(session_name):
    try:
        output = subprocess.check_output(["dunstctl", "history"]).decode("utf-8")
        output_json = json.loads(output)
    except:
        return
    output_json_parsed = output_json["data"]

    new_notifications = []
    global notifications_ids
    for group in output_json_parsed:  
        for notif in group: 
            if notif["id"] in notifications_ids:
                continue
            notifications_ids.append(notif["id"])
            notif["time"] = {"type": "x", "data": int(time.time())}
            new_notifications.append(notif)
    
    notifications_ids = notifications_ids[-500:]

    os.makedirs(session_name, exist_ok=True)

    if new_notifications:
        file_path = os.path.join(session_name, "notifications.json")
        if os.path.exists(file_path):
            with open(file_path, "r") as f:
                try:
                    existing = json.load(f)
                except json.JSONDecodeError:
                    existing = []
        else:
            existing = []

        existing.extend(new_notifications)

        with open(file_path, "w") as f:
            json.dump(existing, f, indent=2)

def main(session_name):
    while True:
        get_history(session_name)
        time.sleep(5)

if __name__ == "__main__":
    now = datetime.now()
    timestamp_str = now.strftime("%d-%m-%Y_%H-%M")

    parent = "sessions"
    os.makedirs(parent, exist_ok=True)

    session_name = os.path.join(parent, "session-" + timestamp_str)
    main(session_name)