# 📖 Lead Management System - User Guide

## 🎯 Complete Feature Overview

### 🔐 For Regular Users

When you login as a **User**, you have access to:

#### 1. **Dashboard** 📊
- View your personal statistics
- See only YOUR assigned leads
- View charts and graphs of your leads
- Quick overview of lead statuses

#### 2. **Leads Page** 📋
- **View** all leads assigned to you
- **Search** your leads by name, email, or phone
- **Filter** leads by status (New, Contacted, Qualified, Converted, Lost)
- **View Only** - No edit/delete permissions
- See detailed information of each lead

#### 3. **Profile Page** 👤
- **View** your account details:
  - Account ID
  - Name
  - Email
  - Role
  - Status
- **Update** your profile information:
  - Change your name
  - Update your email
- **Change Password**:
  - Enter current password
  - Set new password
  - Confirm new password

#### What Users CANNOT Do:
❌ Create new leads  
❌ Edit any leads  
❌ Delete any leads  
❌ View other users' leads  
❌ Change their role  

---

### 👨‍💼 For Admin Users

When you login as an **Admin**, you have full access to:

#### 1. **Dashboard** 📊
- View statistics for ALL leads (from all users)
- See comprehensive charts and graphs
- Monitor overall system performance
- Track conversion rates

#### 2. **Leads Page** 📋
- **View** all leads from all users
- **Create** new leads
- **Edit** any lead
- **Delete** any lead
- **Assign** leads to specific users
- **Update** lead status
- **Search** and **Filter** all leads
- See which user each lead is assigned to

#### 3. **Profile Page** 👤
- Same as regular users:
  - View account details
  - Update profile information
  - Change password

#### Admin Exclusive Features:
✅ "Add New Lead" button  
✅ Edit and Delete buttons for all leads  
✅ User selection dropdown when creating/editing leads  
✅ View "Assigned To" column in tables  
✅ Full CRUD operations  

---

## 🚀 How to Use the System

### First Time Setup

1. **Start the Backend:**
```bash
cd backend
npm install
node scripts/seedData.js
npm run dev
```

2. **Start the Frontend:**
```bash
cd frontend
npm install
npm start
```

3. **Access the Application:**
- Open browser: `http://localhost:3000`

---

### Login Process

#### For Testing - Use These Credentials:

**Admin Account:**
```
Email: admin@example.com
Password: admin123
```

**User Accounts:**
```
User 1:
Email: john@example.com
Password: user123

User 2:
Email: jane@example.com
Password: user123
```

#### For New Users:
1. Click "Register here" on login page
2. Fill in your details:
   - Full Name
   - Email
   - Password (minimum 6 characters)
3. Click "Create Account"
4. You'll be automatically logged in

---

## 📱 Page-by-Page Guide

### 1. Dashboard Page

**What You'll See:**
- Welcome message with your name
- 5 Statistics cards:
  - Total Leads
  - New Leads
  - Qualified Leads
  - Converted Leads
  - Lost Leads
- Pie Chart showing lead distribution
- Bar Chart showing status overview
- Recent Leads table
- Conversion Rate percentage

**How to Use:**
- Cards are animated and interactive
- Hover over charts to see detailed information
- Click on recent leads to view details
- All data is filtered based on your role

---

### 2. Leads Page

**For Users:**
- View all YOUR assigned leads
- Use search bar to find specific leads
- Filter by status using dropdown
- See "View Only" in Actions column
- If no leads: "No leads assigned to you yet. Please contact admin."

**For Admin:**
- Click "Add New Lead" button to create
- Fill in lead information:
  - Name (required)
  - Email (required)
  - Phone (required)
  - Source (dropdown)
  - Message (optional)
  - Status (dropdown)
  - Assign To User (dropdown - select which user gets this lead)
- Click Edit icon to modify any lead
- Click Delete icon to remove any lead
- Search and filter all leads

**Search & Filter:**
- Search works on: Name, Email, Phone
- Filter by status: All, New, Contacted, Qualified, Converted, Lost
- Results update in real-time

---

### 3. Profile Page

**Profile Information Section:**
1. View/Edit your name
2. View/Edit your email
3. View your role (cannot be changed)
4. Click "Update Profile" to save changes

**Change Password Section:**
1. Enter your current password
2. Enter new password (min 6 characters)
3. Confirm new password
4. Click "Change Password"
5. Success message will appear

**Account Details Section:**
- Account ID (unique identifier)
- Email address
- Full name
- Role badge (Admin/User)
- Account status (Active)

---

## 🎨 UI Features

### Animations
- Smooth page transitions
- Animated statistics cards
- Hover effects on buttons
- Modal entrance/exit animations
- Table row animations

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive layouts
- Touch-friendly buttons
- Mobile-optimized tables

### Color Coding
- **Blue**: New leads
- **Orange**: Contacted leads
- **Purple**: Qualified leads
- **Green**: Converted leads
- **Red**: Lost leads

---

## 🔒 Security Features

### Password Requirements
- Minimum 6 characters
- Hashed using bcryptjs
- Cannot be viewed by anyone (including admin)

### Session Management
- JWT tokens (30-day expiry)
- Automatic logout on token expiry
- Secure token storage

### Data Privacy
- Users can only see their own leads
- Admin can see all leads
- No cross-user data access

---

## 💡 Tips & Best Practices

### For Users:
1. **Check Dashboard Daily**: Stay updated on your lead status
2. **Use Search**: Quickly find specific leads
3. **Filter by Status**: Focus on leads that need attention
4. **Update Profile**: Keep your information current
5. **Change Password Regularly**: Maintain account security

### For Admins:
1. **Assign Leads Fairly**: Distribute leads evenly among users
2. **Monitor Conversion Rates**: Track team performance
3. **Update Lead Status**: Keep data accurate
4. **Regular Cleanup**: Delete outdated or duplicate leads
5. **User Management**: Ensure all users have appropriate access

---

## 🆘 Troubleshooting

### Can't Login?
- Check email and password
- Ensure backend server is running
- Clear browser cache
- Try password reset (if implemented)

### Not Seeing Leads?
- **Users**: Contact admin to assign leads
- **Admin**: Check if leads exist in database
- Refresh the page
- Check filters (set to "All Status")

### Profile Update Failed?
- Check if email is already in use
- Ensure all required fields are filled
- Verify internet connection
- Check backend server status

### Password Change Failed?
- Verify current password is correct
- Ensure new password is at least 6 characters
- Make sure new passwords match
- Try again after a few seconds

---

## 📞 Support

For issues or questions:
1. Check this user guide
2. Review PERMISSIONS.md for access control details
3. Check README.md for technical setup
4. Contact system administrator

---

## 🎉 Quick Start Checklist

- [ ] Backend server running (`npm run dev` in backend folder)
- [ ] Frontend server running (`npm start` in frontend folder)
- [ ] Database seeded with test data
- [ ] Logged in with test credentials
- [ ] Explored Dashboard
- [ ] Viewed Leads page
- [ ] Checked Profile page
- [ ] Tested search and filter
- [ ] (Admin only) Created a test lead

---

**Enjoy using the Lead Management System! 🚀**
