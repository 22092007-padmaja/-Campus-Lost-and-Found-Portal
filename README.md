
# Campus Lost and Found Portal

## 1. Project Overview

The Campus Lost and Found Portal is a web-based application developed to help students report lost and found items within a college campus.

Students can report lost or found belongings, search for items, submit claims, and track claim status. Administrators can manage reports and review student claims.

## 2. Objectives

- Provide a centralized platform for lost and found items.
- Allow students to report lost and found belongings.
- Enable searching and filtering of reported items.
- Allow students to submit claims for found items.
- Provide administrators with claim approval and rejection controls.
- Improve communication and item recovery within the campus.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT |
| Password Security | bcryptjs |
| Image Upload | Multer |
| API Testing | Postman |
| Code Editor | Visual Studio Code |

## 4. Main Features

### Student Module
- Student registration and login
- Report lost and found items
- Upload item images
- Search and filter items
- Submit item claims
- View reported items
- Track claim status

### Admin Module
- Admin login
- View dashboard statistics
- View recent lost and found reports
- View student claims
- Approve or reject claims

## 5. Project Structure

Campus-Lost-and-Found/
|
|-- backend/
|   |-- config/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- uploads/
|   |-- server.js
|   |-- .env
|
|-- frontend/
|   |-- css/
|   |-- js/
|   |-- index.html
|   |-- login.html
|   |-- register.html
|   |-- dashboard.html
|   |-- admin.html
|   |-- report-item.html
|
|-- documentation/
|   |-- screenshots/
|   |-- Campus_Lost_and_Found_API_Tests.json
|
|-- README.md

## 6. Installation and Setup

### Prerequisites
- Node.js
- MongoDB Atlas account or MongoDB server
- Visual Studio Code
- Postman

### Backend Setup

1. Open the project folder in VS Code.
2. Open the terminal.
3. Navigate to the backend directory.

```bash
cd backend
```

4. Install dependencies.

```bash
npm install
```

5. Configure the `.env` file.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

6. Start the backend.

```bash
node server.js
```

### Frontend Setup

1. Open the frontend folder in VS Code.
2. Open `index.html` using the Live Server extension.

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register student |
| POST | /api/auth/login | Login |
| GET | /api/items | Get all items |
| POST | /api/items | Report item |
| POST | /api/claims/:itemId | Submit claim |
| GET | /api/claims | View claims (Admin) |
| PUT | /api/claims/:claimId | Approve or reject claim |
| GET | /api/dashboard | Student dashboard |
| GET | /api/admin/dashboard | Admin dashboard |

## 8. Security Features

- Password hashing using bcryptjs
- JWT-based authentication
- Protected API routes
- Admin role-based authorization
- Image file type and size validation

## 9. API Testing

API endpoints were tested using Postman.

Test scenarios include:
- Student registration and login
- Duplicate registration
- Item creation and search
- Lost and found filters
- Image upload
- Claim submission
- Claim approval
- Student and admin dashboard access
- Unauthorized access handling

## 10. Future Enhancements

- Email notifications for claim updates
- Advanced search functionality
- Real-time notifications
- Cloud image storage
- Mobile application support

## 11. Conclusion

The Campus Lost and Found Portal provides a centralized platform for managing lost and found items within a college campus. It simplifies item reporting, searching, claiming, and administrative management.
