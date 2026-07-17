# Local Skill Exchange Platform

A full-stack web application designed to empower communities by enabling peer-to-peer skill sharing. Users can sign up, list skills they possess, discover skills offered by others in their local area, and connect to trade knowledge mutually without any monetary transactions.

---

## 🚀 Features

- **User Authentication:** Secure sign-up and login capabilities to protect user profiles and data.
- **Skill Directory:** A searchable database where users can browse available local skills.
- **Dynamic Dashboard:** A personalized user panel to manage listed skills, track active learning exchanges, and connect with other users.
- **Responsive UI:** Clean, responsive design optimized for a seamless experience across desktop and mobile browsers.

---

## 🛠️ Tech Stack & Tools

### **Frontend**
| Technology | Description |
| :--- | :--- |
| **HTML5** | Core structure and semantic markup of the web pages. |
| **CSS3** | Modern UI styling and responsive layouts. |
| **JavaScript (ES6+)**| Asynchronous client-side logic and API integration via Fetch API. |

### **Backend**
| Technology / Tool | Description |
| :--- | :--- |
| **Node.js** | JavaScript runtime environment for executing backend logic. |
| **Express.js** | Minimal and flexible web application framework for building RESTful routing APIs. |
| **Dotenv** | Secure environment variable management to protect secret configurations. |

### **Database**
| Technology / Tool | Description |
| :--- | :--- |
| **PostgreSQL** | Powerful, open-source object-relational database engine storing structured relational user and skill data. |
| **pgAdmin 4** | Advanced administration and management tool used for database development and monitoring. |

---

## 📂 Project Folder Structure

```text
Local-Skill-Exchange/
│
├── backend/                  # Node.js + Express backend service
│   ├── config/               # Database connection and environment configurations
│   ├── controllers/          # Request handlers and business logic controllers
│   ├── middleware/           # Custom Express middlewares (authentication, logging, etc.)
│   ├── routes/               # REST API route definitions mapped to controllers
│   ├── .env                  # Private local environment variables (Hidden from GitHub)
│   ├── .gitignore            # Git exclusion definitions
│   ├── package.json          # Backend dependencies and startup scripts
│   └── server.js             # Main server entry point file
│
├── frontend/                 # Client-side user interface application
│   ├── dashboard.html        # Interactive user dashboard UI
│   ├── dashboard.js          # Dynamic data fetching and rendering logic for dashboard
│   ├── index.html            # Gateway/Login page UI
│   ├── login.js              # Authentication and login API request handlers
│   ├── register.html         # User account registration UI
│   ├── register.js           # Signup submission data processing
│   └── style.css             # Unified application visual styling sheet
│
├── package.json              # Root project configurations
└── README.md                 # Professional repository documentation