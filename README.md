# dunst-logger
![](image.png)

# Description
A personal dunst notifications logger with a simple server on flask to display data in browser, accessible through local network

# Table of Contents
- [dunst-logger](#dunst-logger)
- [Description](#description)
- [Table of Contents](#table-of-contents)
- [Features:](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)


# Features:
- Log all dunst notification into json files
- Notifications are stored per session
- Sorting by app name and message, urgency, by ascending and descending
- Searching notifications by app name and message
- Accessible on any device on same network

# Installation

1. Copy this github repo
```bash
git clone https://github.com/Vasya-556/dunst-logger.git
```
2. Go into folder
```bash
cd dunst-logger
```
3. Create python virtual environment
```bash
python -m venv env
```
4. Activate virtual environment
```bash
# On Windows
env\Scripts\activate
# On macOS/Linux
source env/bin/activate
```
5. Download requirements
```bash
pip install -r requirements.txt
```

# Usage 
1. Activate virtual environment
```bash
# On Windows
env\Scripts\activate
# On macOS/Linux
source env/bin/activate
```
2. Start log_history.py
```bash
python log_history.py
```
3. Start local server
```bash
python server.py
```

# Contributing

Pull requests are welcome.

# License

[MIT](LICENSE)