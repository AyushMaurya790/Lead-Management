# Lead Management System 🚀

A modern, full-stack MERN application for managing leads with Role-Based Access Control (RBAC), featuring beautiful UI with animations, charts, and responsive design.

## ✨ Features

### Core Features
- **Authentication**: JWT-based secure login/registration
- **Role-Based Access Control (RBAC)**:
  - **Admin**: View all leads, update any lead status, delete leads, view all statistics
  - **User**: View and manage only their own leads
- **Lead Management**: Create, read, update leads with comprehensive status tracking
- **Advanced Dashboard**: 
  - Real-time statistics with animated cards
  - Interactive Pie Chart for lead distribution
  - Bar Chart for status overview
  - Conversion rate tracking
- **Search & Filter**: Real-time search and status-based filtering
- **Modern UI**: 
  - Gradient backgrounds
  - Smooth animations with Framer Motion
  - Responsive design for all devices
  - Custom scrollbar styling
  - Hover effects and transitions

### UI Enhancements
- 📊 Interactive charts (Pie & Bar charts using Recharts)
- 🎨 Beautiful gradient color schemes
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🔍 Real-time search functionality
- 🎯 Status-based filtering
- 💫 Animated stat cards with hover effects
- 🎭 Modal animations
- 📈 Conversion rate display

## 🛠 Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 🔐 Test Credentials

### Admin Account
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Capabilities**: Full access to all leads, delete permissions, view all statistics

### User Accounts
- **User 1**
  - Email: `john@example.com`
  - Password: `user123`
  
- **User 2**
  - Email: `jane@example.com`
  - Password: `user123`

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lead_management
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

4. Seed the database with sample data:
```bash
node scripts/seedData.js
```

5. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🎯 Usage

1. **Start MongoDB** service on your machine
2. **Run backend**: `cd backend && npm run dev`
3. **Run frontend**: `cd frontend && npm start`
4. **Open browser** at `http://localhost:3000`
5. **Login** with test credentials or register a new account
6. **Explore** the dashboard with interactive charts
7. **Manage leads** with search and filter capabilities

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Leads
- `GET /api/leads` - Get all leads (Admin) or user's leads (User)
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead (Admin only)
- `GET /api/leads/stats/dashboard` - Get dashboard statistics

## 📋 Lead Fields

- **name**: Lead's full name
- **email**: Lead's email address
- **phone**: Lead's phone number
- **source**: Lead source (Website, Referral, Social Media, Email Campaign, Cold Call, Other)
- **message**: Additional message or notes
- **status**: Lead status (New, Contacted, Qualified, Converted, Lost)
- **assignedTo**: User who owns the lead

## 🎨 UI Features

### Dashboard
- **Animated Statistics Cards**: 5 key metrics with hover effects
- **Pie Chart**: Visual distribution of lead statuses
- **Bar Chart**: Status overview with color-coded bars
- **Recent Leads Table**: Latest 5 leads with status badges
- **Conversion Rate**: Percentage display with visual emphasis

### Leads Page
- **Search Bar**: Real-time search across name, email, and phone
- **Status Filter**: Filter leads by status
- **Responsive Table**: Mobile-friendly lead display
- **Action Buttons**: Edit and delete with smooth animations
- **Modal Forms**: Animated forms for creating/editing leads

### Animations
- Fade-in effects on page load
- Slide-up animations for cards
- Hover scale effects
- Smooth transitions
- Modal entrance/exit animations

## 🔒 Security Features

- Password hashing with bcryptjs (10 rounds)
- JWT token-based authentication
- Protected routes with middleware
- Role-based authorization
- Input validation with express-validator
- Secure HTTP headers

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for tablets and desktops
- Flexible grid layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## 🚀 Performance

- Lazy loading components
- Optimized re-renders
- Efficient state management
- Minimal bundle size
- Fast API responses

## 📁 Project Structure

```
lead-management-system/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Lead.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── leads.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seedData.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── Dashboard.css
    │   │   ├── Leads.js
    │   │   ├── Leads.css
    │   │   └── Auth.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🎯 Key Capabilities

### Admin Role
✅ View all leads from all users  
✅ Update status of any lead  
✅ Delete any lead  
✅ View comprehensive dashboard statistics  
✅ See assigned user for each lead  

### User Role
✅ View only their own leads  
✅ Create new leads  
✅ Update their own leads  
✅ View personal dashboard statistics  
✅ Search and filter their leads  

## 🌟 Advanced Features

1. **Real-time Search**: Instant filtering as you type
2. **Status Filtering**: Quick filter by lead status
3. **Interactive Charts**: Visual data representation
4. **Conversion Tracking**: Monitor success rates
5. **Responsive Tables**: Mobile-optimized data display
6. **Smooth Animations**: Enhanced user experience
7. **Toast Notifications**: User-friendly feedback
8. **Modal Forms**: Clean data entry interface

## 📝 License

MIT

## 👨‍💻 Author

Created with ❤️ for effective lead management

---

**Note**: Remember to change the `JWT_SECRET` in production and use environment-specific MongoDB URIs for security.
