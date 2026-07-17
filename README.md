# Batch31-Project9-Phonebook-with-Fetch-API-and-Asynchronous-JavaScript
# 📞 Phonebook Application

## Overview

A simple Phonebook application built using **HTML, CSS, JavaScript, Fetch API, Async/Await, and JSON Server**. It performs CRUD operations and demonstrates REST API integration.

## Features

* Add Contact
* View Contacts
* Update Contact
* Delete Contact
* Search by Name or Phone
* Input Validation
* Error Handling

## Technologies

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* Async/Await
* JSON Server

## Project Structure

```
PHONEBOOK/
│── index.html
│── db.json
│── README.md
│
├── style.css
│
└── script.js
```

## Run the Project

1. Install JSON Server:

```bash
npm install -g json-server
```

2. Start the server:

```bash
json-server --watch db.json
```

3. Open `index.html` using **Live Server** or any web browser.

## API Endpoint

```
http://localhost:3000/contacts
```

## CRUD Operations

| Method | Endpoint      | Description    |
| ------ | ------------- | -------------- |
| GET    | /contacts     | View Contacts  |
| POST   | /contacts     | Add Contact    |
| PUT    | /contacts/:id | Update Contact |
| DELETE | /contacts/:id | Delete Contact |

## Author

**Nareshkumar S**
