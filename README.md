StudentHub – Student Management System

About the Project

StudentHub is a React-based Student Management System that helps users manage student records through a simple and interactive dashboard. It allows users to add, view, edit, delete, search, and filter student information easily.

Features

- Dashboard with total students statistics
- Display total students
- Display active students
- Display inactive students
- Add new students
- View all student records
- Edit existing student information
- Delete student records
- Search students by name or email
- Filter students by course
- Filter students by status
- Student information management
- Form validation
- Duplicate email validation
- Automatic dashboard statistics
- Local Storage for saving student records
- Responsive user interface
- About page
- Contact page

Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Components
- React Hooks (useState, useEffect)
- Vite
- Browser Local Storage

Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_LINK

Navigate to the project folder:

cd StudentHub

Install dependencies:

npm install

Run the project:

npm run dev

Build the project:

npm run build

Project Structure

StudentHub/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Sidebar.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AddStudent.jsx
│   │   ├── AllStudents.jsx
│   │   ├── EditStudent.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── index.html

Student Records

The application manages the following student information:

- Student Name
- Email Address
- Course
- Semester
- Status (Active / Inactive)

Data Storage

The application uses browser Local Storage to save student records. Student information remains saved in the browser even after refreshing the page.

No backend database is required.

Validation

- Student name and email are required.
- Email format is validated.
- Duplicate email addresses are not allowed.
- Dashboard statistics update automatically when student records change.

Developed By

Laiba Tanveer

BS Computer Science – 5th Semester

Project Name

StudentHub – Student Management System
