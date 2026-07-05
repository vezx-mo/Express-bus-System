# Express Bus Reservation System

A simple bus reservation web application built using HTML, CSS, and JavaScript. The project allows users to create an account, log in, reserve bus tickets, browse available ticket types, and view reservation data. JSON Server is used as a mock backend to store and retrieve data.

## Features

- User registration
- User login
- Bus ticket reservation
- Automatic ticket price calculation
- View available ticket types
- Dashboard to display reservations
- Data stored using JSON Server

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON Server

## Project Structure

```
Express Bus/
│
├── login.html
├── Main.html
├── Form.html
├── Products.html
├── Dashboard.html
├── Compare.html
│
├── login.js
├── script.js
├── Dashboard.js
│
├── styling.css
├── database.json
├── Products.json
│
└── images/
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Express-bus-System.git
```

### 2. Open the project folder

```bash
cd "Express Bus"
```

### 3. Install JSON Server (if not already installed)

```bash
npm install -g json-server
```

### 4. Start the server

```bash
json-server --watch database.json
```

The API will run at:

```
http://localhost:3000
```

### 5. Open the application

Open `login.html` in your browser.

## API Endpoints

- GET /users
- POST /users

- GET /products

- GET /reservations
- POST /reservations

## Screenshots

You can add screenshots of:

- Login page
- Registration page
- Main page
- Reservation form
- Products page
- Dashboard

## Future Improvements

- Password encryption
- Email verification
- Admin panel
- Search and filter reservations
- Real backend using Node.js or PHP
- Online payment integration

## Author

Mohamed Ashraf