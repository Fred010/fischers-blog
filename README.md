# Fischers Blog

A simple blog application built with **Node.js**, **Express**, **EJS** templating, and a **JSON file** for data persistence. Users can create, edit, view, and delete posts. The application demonstrates a full CRUD workflow with a clean front-end.

---

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- View all blog posts on the home page
- Create a new post with title, body, and author
- Edit and delete existing posts
- View a single post in detail
- Front-end rendered with **EJS**
- Data stored in `db.json` for simplicity

---

## Technologies

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **EJS** - Templating engine
- **fs (File System)** - For JSON file persistence
- **HTML / CSS** - Front-end styling

---

## Installation

## Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/fischers-blog.git

    Navigate to the project folder:

cd fischers-blog

    Install dependencies:

npm install

    Start the server:

npm start

    Open your browser and visit:

http://localhost:5000

Usage

    Home page: Lists all posts.

    Add Post: Click “Add New Post” to create a blog entry.

    Edit / Delete: Buttons appear under each post on the home page.

    View Single Post: Click on the post title.

Project Structure

fischers-blog/
│
├── server/
│   ├── models/
│   │   └── postModel.js         # Handles JSON CRUD operations
│   ├── routes/
│   │   └── main.js              # Routes for pages and API endpoints
│   └── data/
│       └── posts.json           # Blog post data
│
├── views/
│   ├── layouts/
│   │   └── main.ejs             # Main layout
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── search.ejs
│   ├── index.ejs                # Home page
│   ├── post.ejs                 # Single post view
│   ├── add.ejs                  # Add post page
│   └── edit.ejs                 # Edit post page
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── img/
│       └── man-sunrise.jpg
│
├── app.js                        # Main Express server
├── package.json
└── README.md

API Endpoints

These endpoints can be tested using Postman:
Method	Endpoint	Description
GET	/api/posts	Get all posts
GET	/api/posts/:id	Get a single post by ID
POST	/api/posts	Create a new post
PUT	/api/posts/:id	Update a post by ID
DELETE	/api/posts/:id	Delete a post by ID
```
