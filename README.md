# AI-Powered Story Generator – Frontend

This repository contains the frontend of the **AI-Powered Story Generator** application. It is built with **React**, **Vite**, **JavaScript**, and **Tailwind CSS v4**. The application communicates with a **Node.js/Express** backend, which in turn interacts with a **Python/FastAPI** AI service responsible for story generation and text processing.

## Getting Started

Clone the project and install the dependencies:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

By default, the application runs at:

```
http://localhost:5173
```

During development, Vite automatically forwards every request starting with `/api` to the Node.js backend running on `http://localhost:5000`. Make sure that both the backend and the AI service are running before using the application.

---

## Production Build

To create a production build, run:

```bash
npm run build
```

You can preview the generated build locally with:

```bash
npm run preview
```

When deploying the application, configure the `VITE_API_URL` environment variable to point to your deployed backend API.

Example:

```
https://your-domain.com/api
```

---

## Application Features

The frontend includes the following pages:

| Route        | Description                                        |
| ------------ | -------------------------------------------------- |
| `/`          | Home page                                          |
| `/login`     | User login                                         |
| `/register`  | User registration                                  |
| `/generate`  | Story generation form with customizable parameters |
| `/story/:id` | Story reader and editor                            |
| `/library`   | Personal story library                             |
| `/favorites` | Favorite stories                                   |
| `/dashboard` | User statistics and personalized recommendations   |
| `/profile`   | Profile management                                 |
| `/admin`     | Administration dashboard                           |

---

## Smart Story Editor

The story editor provides several AI-assisted editing tools.

Simply select a portion of the story, then choose one of the available actions:

* Rewrite
* Simplify
* Expand
* Add suspense
* Add dialogues
* Correct grammar

The selected text is sent to the AI service, replaced with the generated version, and automatically saved.

---

## Quality Assurance

The application has been tested through a complete user workflow, including:

* User registration and authentication
* Story generation
* Story editing
* Favorite management
* File export
* Library navigation
* Dashboard statistics
* Personalized AI recommendations

Additional end-to-end tests can be executed using Playwright.

---

## Future Improvements

Some planned features include:

* Public story sharing
* Prompt library interface
* Multilingual support using i18next

These features are already considered in the project architecture and can be integrated without major modifications.

---

## Technologies Used

* React
* Vite
* JavaScript
* Tailwind CSS v4
* Axios
* React Router
* Node.js / Express (Backend)
* Python / FastAPI (AI Service)

---

## Project Structure

```
frontend/
│
├── public/
├── src/
├── package.json
├── vite.config.js
└── README.md
```
