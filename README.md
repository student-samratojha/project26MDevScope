# DevScope Analyzer<span style="color: #71717a">.</span>

**DevScope Analyzer** is a minimalist, high-performance GitHub intelligence platform. Designed with a sophisticated, modern aesthetic inspired by OpenAI, it allows users to discover, analyze, and curate developer profiles with unparalleled clarity.

## ⚡ Key Features

- **Identity Discovery**: Instantly locate developers across the global ecosystem using advanced username and name-based search fallbacks.
- **Repository Metrics**: Uncover real-time statistics on codebase impact, language mastery, and community engagement.
- **Profile Curation**: Registered users can build and manage a private portfolio of high-impact contributors with one-click saving.
- **System Intelligence**:
  - **Admin Dashboard**: Comprehensive control over user accounts and global platform activity.
  - **Automated Auditing**: Real-time system pulse tracking with a self-cleaning audit log that maintains the latest 90 records for optimal performance.
  - **Secure Authentication**: Robust security using JWT-based sessions and Bcrypt password hashing.

## 🛠️ Tech Stack

- **Frontend**: [EJS](https://ejs.co/) (Embedded JavaScript templates) styled with [Tailwind CSS](https://tailwindcss.com/).
- **Backend**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/).
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/).
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt](https://github.com/kelektiv/node.bcrypt.js).
- **API**: [GitHub REST API](https://docs.github.com/en/rest) via [Axios](https://axios-http.com/).

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local or Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/DevScope-Analyzer.git
   cd DevScope-Analyzer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your credentials:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Access the app:**
   Open http://localhost:3000 in your browser.

## 📂 Project Structure

```text
├── public/             # Static assets (images, css, etc.)
├── src/
│   ├── controllers/    # Business logic (Auth, GitHub, Secure, Saved)
│   ├── db/
│   │   ├── models/     # Mongoose Schemas (User, Audit, SavedProfile, etc.)
│   │   └── db.js       # Database connection
│   ├── middleware/     # Auth and validation middleware
│   ├── routes/         # Express route definitions
│   └── app.js          # Express application configuration
├── views/              # EJS templates (UI)
├── server.js           # Entry point
└── .env                # Environment variables (Git-ignored)
```
