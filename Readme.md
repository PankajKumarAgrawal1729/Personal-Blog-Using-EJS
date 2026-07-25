# Personal Blog

A minimal full-stack blog app built with Express, EJS, and a JSON file as storage.

## Features

- Public home page with all published articles
- Public article reader page
- Admin login-protected dashboard
- Create, edit, and delete blog posts
- Session-based authentication for admin routes
- Responsive UI with a shared design system

## Tech Stack

- Node.js
- Express
- EJS
- express-session
- JSON file storage ([database/blogs.json](database/blogs.json))

## Project Structure

```
.
|-- index.js
|-- package.json
|-- public/
|   `-- styles.css
|-- database/
|   |-- blogs.json
|   `-- db.js
`-- views/
	|-- index.ejs
	`-- pages/
		|-- adminPage.ejs
		|-- homePage.ejs
		|-- login.ejs
		|-- newArticle.ejs
		|-- readArticle.ejs
		`-- updateArticle.ejs
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start server:

```bash
node index.js
```

3. Open in browser:

```text
http://localhost:3000
```

## Admin Access

Current hardcoded credentials:

- Username: `admin`
- Password: `Secret@1234`

Admin routes are protected with session middleware.

## Main Routes

- `GET /` Redirects to home
- `GET /home` Public blog list
- `GET /article/:id` Public single article page
- `GET /admin` Admin dashboard (protected)
- `GET /new` New article page (protected)
- `POST /publish` Create article (protected)
- `GET /edit/:id` Edit article page (protected)
- `POST /update/:id` Update article (protected)
- `GET /delete/:id` Delete article (protected)
- `POST /admin/login-auth` Admin login
- `POST /admin/logout` Admin logout

## Notes

- Data is stored in a local JSON file, so this project is best for learning or small demos.
- For production use, replace JSON storage with a real database and move credentials to environment variables.
