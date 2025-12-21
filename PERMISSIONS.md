# 🔐 Lead Management System - Permissions & Access Control

## Role-Based Access Control (RBAC) Implementation

### 👤 USER Role Permissions

#### ✅ What Users CAN Do:
- ✅ **View** their own leads only
- ✅ **Login** and **Register**
- ✅ View their own **Dashboard Statistics**
- ✅ **Search** and **Filter** their leads
- ✅ View lead details

#### ❌ What Users CANNOT Do:
- ❌ **Create** new leads
- ❌ **Edit** any leads
- ❌ **Delete** any leads
- ❌ View other users' leads
- ❌ Assign leads to themselves or others

**User Experience:**
- When logged in, users see only leads assigned to them
- No "Add Lead" button visible
- No Edit/Delete buttons in the table
- Shows "View Only" in the Actions column
- If no leads assigned: "No leads assigned to you yet. Please contact admin."

---

### 👨‍💼 ADMIN Role Permissions

#### ✅ What Admins CAN Do:
- ✅ **View ALL leads** from all users
- ✅ **Create** new leads
- ✅ **Edit** any lead
- ✅ **Delete** any lead
- ✅ **Assign** leads to any user
- ✅ **Update** lead status
- ✅ View comprehensive dashboard with all statistics
- ✅ Search and filter all leads

#### Admin-Only Features:
- "Add New Lead" button visible
- Edit and Delete buttons for all leads
- User selection dropdown when creating/editing leads
- Can see "Assigned To" column in tables
- Full CRUD operations

---

## 🔒 Backend Security Implementation

### API Endpoints Access Control:

#### Authentication Routes (Public)
```
POST /api/auth/register  - Anyone can register
POST /api/auth/login     - Anyone can login
```

#### Protected Routes (Requires Login)
```
GET  /api/auth/me        - Get current user info
GET  /api/leads          - Get leads (filtered by role)
GET  /api/leads/:id      - Get single lead (with authorization check)
```

#### Admin-Only Routes
```
POST   /api/leads        - Create lead (Admin only)
PUT    /api/leads/:id    - Update lead (Admin only)
DELETE /api/leads/:id    - Delete lead (Admin only)
GET    /api/auth/users   - Get all users (Admin only)
```

### Security Checks:

1. **JWT Token Verification**: All protected routes require valid JWT token
2. **Role-Based Filtering**: 
   ```javascript
   const query = req.user.role === 'admin' ? {} : { assignedTo: req.user._id };
   ```
3. **Admin Middleware**: Blocks non-admin users from admin routes
4. **Authorization Checks**: Verify user owns the resource before access

---

## 📊 Data Visibility

### Dashboard Statistics:
- **Admin**: Sees statistics for ALL leads
- **User**: Sees statistics for ONLY their assigned leads

### Leads Table:
- **Admin**: Sees all leads with "Assigned To" column
- **User**: Sees only their leads (no "Assigned To" column needed)

### Charts & Graphs:
- **Admin**: Data from all leads
- **User**: Data from their leads only

---

## 🎯 Use Cases

### Scenario 1: New User Registration
1. User registers → Gets "user" role by default
2. User logs in → Sees empty dashboard
3. Message: "No leads assigned to you yet. Please contact admin."
4. User can only view, no create/edit/delete options

### Scenario 2: Admin Creates Lead
1. Admin clicks "Add New Lead"
2. Fills lead information
3. Selects user from "Assign To User" dropdown
4. Lead is created and assigned to selected user
5. User can now see this lead in their dashboard

### Scenario 3: Admin Manages Leads
1. Admin sees all leads from all users
2. Can edit any lead (change status, reassign to different user)
3. Can delete any lead
4. Can create new leads for any user

### Scenario 4: User Views Their Leads
1. User logs in
2. Sees only leads assigned to them
3. Can search and filter their leads
4. Cannot modify anything
5. "View Only" shown in Actions column

---

## 🔑 Test Accounts

### Admin Account:
```
Email: admin@example.com
Password: admin123
Role: admin
```

**Capabilities:**
- Full access to all features
- Can manage all leads
- Can assign leads to users

### User Accounts:
```
User 1:
Email: john@example.com
Password: user123
Role: user

User 2:
Email: jane@example.com
Password: user123
Role: user
```

**Capabilities:**
- View only their assigned leads
- No create/edit/delete permissions
- Read-only access

---

## 🛡️ Security Features

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Tokens**: Secure token-based authentication (30-day expiry)
3. **Protected Routes**: Middleware checks on every request
4. **Role Verification**: Admin middleware for sensitive operations
5. **Input Validation**: express-validator on all inputs
6. **Authorization Checks**: Verify ownership before operations
7. **CORS Protection**: Configured for frontend origin
8. **Error Handling**: Proper error messages without exposing system details

---

## 📝 Summary

**Users**: Read-only access to their own leads  
**Admin**: Full CRUD access to all leads + user management

This ensures:
- ✅ Data privacy (users can't see others' leads)
- ✅ Data integrity (only admin can modify)
- ✅ Clear separation of concerns
- ✅ Secure and scalable architecture
