# Node101: Log All The Things

## Overview

This project is a Node.js logging server built using Express. It logs every incoming HTTP request to both the console and a CSV file, and provides an endpoint to retrieve those logs as JSON.

This project demonstrates:

* Express middleware
* File system operations using Node.js
* Structured logging
* API development
* Test-driven development

---

## Features

* Logs every request to the console
* Logs every request to a file (`log.csv`)
* Stores logs in CSV format
* Provides a `/logs` endpoint returning logs as JSON
* Passes all required tests

---

## Tech Stack

* Node.js
* Express
* Mocha
* Chai
* Chai HTTP
* File System (`fs`)

---

## Project Structure

```
.
├── server/
│   ├── app.js
│   └── index.js
├── test/
│   ├── logs.spec.js
│   └── server.spec.js
├── log.csv
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```
git clone <your-repo-url>
cd node101-log-all-the-things
```

Install dependencies:

```
npm install
```

---

## Running the Application

Start the server:

```
npm start
```

The server will run on:

```
http://localhost:3000
```

---

## Endpoints

### GET /

Returns:

```
ok
```

---

### GET /logs

Returns all logged requests as JSON:

```
[
  {
    "Agent": "...",
    "Time": "...",
    "Method": "GET",
    "Resource": "/",
    "Version": "HTTP/1.1",
    "Status": "200"
  }
]
```

---

## Logging Format

Logs are stored in `log.csv` using the format:

```
Agent,Time,Method,Resource,Version,Status
```

Example entry:

```
Mozilla...,2026-04-09T18:16:20.015Z,GET,/,HTTP/1.1,200
```

---

## Running Tests

```
npm test
```

Expected result:

```
10 passing
```

---

## Exit Criteria Met

* Every request is logged to the console
* Every request is logged to a file
* CSV format is used (`log.csv`)
* Uses `fs.appendFile`
* `/logs` endpoint returns JSON
* All tests pass

---

## Potential Improvements

* Implement log rotation
* Add a 404 handler for unknown routes
* Improve JSON formatting for readability
* Sanitize user-agent strings for strict CSV compatibility

---

## Author

Kenneth Carter
