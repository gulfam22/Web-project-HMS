# Quick Start Guide - Hostel Management System

## 🚀 START THE SYSTEM

### Terminal 1: Backend

```bash
cd d:\Web project\backend
node index.js
```

Expected output:

```
Server is running on port 5000
Connected to MongoDB
```

### Terminal 2: Frontend

```bash
cd d:\Web project\hostel-management
npm start
```

Expected output:

```
Compiled successfully!
Local: http://localhost:3000
```

---

## 🔑 LOGIN CREDENTIALS

### Admin

- Email: `admin@hostel.com`
- Password: `admin@123`

### Students

- Email: `rajesh.kumar@student.com` | Password: `student@123`
- Email: `priya.sharma@student.com` | Password: `student@123`
- Email: `anjali.patel@student.com` | Password: `student@123`
- Email: `amit.singh@student.com` | Password: `student@123`

---

## 📱 TEST THE FEATURES

### Admin Features

1. **Login** as admin@hostel.com
2. **Dashboard** - See statistics (total students, rooms, etc.)
3. **Rooms** - Click "Rooms" menu
   - View all 6 rooms
   - Click "Add Room" to create new
   - Click edit icon to modify
   - Click delete icon to remove
4. **Residents** - Click "Residents" menu
   - View all 4 students
   - Click edit to assign room or change details
   - Dropdown shows available rooms
5. **Fees** - Click "Fees" menu
   - View pending and paid fees
   - Click "Add Fee" to create new fee record
   - Click "Mark as Paid" to update payment status
6. **Mess Menu** - Click "Mess" menu
   - View menu cards for each day
   - Click "Add Menu" to create new entry
   - Edit or delete existing menus
7. **Staff** - Click "Staff" menu
   - View all staff members
   - Click "Add Staff" to hire new employee
   - Edit details or delete staff

### Student Features

1. **Login** with student credentials
2. **Dashboard** - See personalized greeting with name
3. **View Assigned Room** - Shown in dashboard
4. **Other Pages** - Currently show placeholders (backend ready)

---

## ✅ VERIFICATION TESTS

### Test Admin CRUD Operations

```bash
# Open PowerShell and run Python tests
python
>>> import requests
>>>
>>> # Login
>>> r = requests.post("http://localhost:5000/api/auth/login",
...   json={"email":"admin@hostel.com", "password":"admin@123", "role":"admin"})
>>> token = r.json()["token"]
>>>
>>> # Get rooms
>>> r = requests.get("http://localhost:5000/api/admin/rooms",
...   headers={"Authorization": f"Bearer {token}"})
>>> print(r.status_code)  # Should be 200
>>> print(len(r.json()))  # Should show 6 rooms
>>>
>>> # Create room
>>> r = requests.post("http://localhost:5000/api/admin/rooms",
...   headers={"Authorization": f"Bearer {token}"},
...   json={"roomNumber":"107", "capacity":3, "floor":1, "building":"C"})
>>> print(r.status_code)  # Should be 201
```

---

## 🔍 VIEW DATABASE DATA

### Using MongoDB Shell

```bash
# Open MongoDB shell
mongosh

# Use hostel database
use hostel_db

# View collections
show collections

# View users
db.users.find().pretty()

# View rooms
db.rooms.find().pretty()

# View students
db.students.find().pretty()

# View fees
db.fees.find().pretty()
```

---

## 🛠️ API BASE URL

**Backend API:** `http://localhost:5000/api`

### Common Endpoints

```
POST   /auth/login              - User login
GET    /admin/rooms             - List all rooms
POST   /admin/rooms             - Create room
PUT    /admin/rooms/:id         - Update room
DELETE /admin/rooms/:id         - Delete room
GET    /admin/students          - List all students
GET    /admin/fees              - List all fees
GET    /admin/mess              - List all menus
GET    /admin/staff             - List all staff
GET    /admin/dashboard/stats   - Get statistics
```

---

## 📂 PROJECT FILES

**Backend:** `d:\Web project\backend\`

- Start file: `index.js`
- Controllers: `controllers/admin.controller.js` (300+ lines)
- Routes: `routes/admin.routes.js` (39 endpoints)
- Models: `models/*.js` (6 schemas)

**Frontend:** `d:\Web project\hostel-management\`

- Start file: `src/App.js`
- Admin pages: `src/pages/admin/*.jsx`
- Authentication: `src/auth/AuthContext.jsx`
- Services: `src/services/api.js`

---

## ⚠️ TROUBLESHOOTING

### Backend won't start

- [ ] MongoDB running? Run `mongod` first
- [ ] Port 5000 free? Check: `netstat -ano | findstr :5000`
- [ ] .env file exists? Check: `backend/.env`

### Frontend won't compile

- [ ] All dependencies installed? Run: `npm install`
- [ ] Port 3000 free? Check: `netstat -ano | findstr :3000`
- [ ] Clear cache: Delete `node_modules` and reinstall

### Can't login

- [ ] Correct email/password? See credentials above
- [ ] Backend running? Check terminal for "Server is running on port 5000"
- [ ] Frontend running? Check terminal for "Compiled successfully!"

### API calls failing

- [ ] Token in header? Check browser console (F12)
- [ ] Token expired? Log out and login again
- [ ] Correct role? Admins only access `/admin/*` endpoints

---

## 📊 SYSTEM ARCHITECTURE

```
Browser (http://localhost:3000)
    ↓
React Frontend
    ├── AuthContext (manages login/token)
    ├── RequireAdmin/RequireStudent (protected routes)
    └── API Service (Axios interceptors)
        ↓
    HTTP Requests with Bearer Token
        ↓
Node.js Backend (http://localhost:5000)
    ├── Express Router
    ├── authMiddleware (validates token)
    ├── roleMiddleware (checks admin/student)
    ├── Controllers (business logic)
    └── Mongoose Models
        ↓
    MongoDB Database
        ├── users
        ├── students
        ├── rooms
        ├── fees
        ├── mess
        └── staff
```

---

## 📝 NOTES

- All passwords are hashed with bcryptjs
- Tokens expire after 1 day (24 hours)
- Admin can access all `/admin/*` endpoints
- Students can only access `/student/*` endpoints
- Each student sees only their own data
- All CRUD operations update MongoDB in real-time

---

**System Status: READY TO USE** ✓
