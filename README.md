# Jay Textiles HMS - Static Website Version

A frontend-only static website version of the Hostel Management System that runs entirely in the browser.

## 🚀 How to Run

### **Option 1: Direct File Access**
1. Open the `website` folder
2. Double-click `index.html`
3. The website will open in your browser

### **Option 2: Local Server (Recommended)**
For better functionality, run a local server:

#### **Using Python (if installed):**
```bash
cd website
python -m http.server 8000
```
Then open: http://localhost:8000

#### **Using Node.js (if installed):**
```bash
cd website
npx serve
```
Then open: http://localhost:5000

#### **Using PHP (if installed):**
```bash
cd website
php -S localhost:8000
```
Then open: http://localhost:8000

## 🔐 Demo Accounts

Use these credentials to explore different roles:

| Role | Email | Password |
|------|-------|----------|
| **HR Admin** | admin@jaytextiles.com | admin123 |
| **Welfare Manager** | welfare@jaytextiles.com | welfare123 |
| **Nurse** | nurse@jaytextiles.com | nurse123 |
| **Warden** | warden@jaytextiles.com | warden123 |

## 📱 Features

### **🏠 Dashboard Pages**
- **Warden Dashboard**: Submit leave requests, view request status
- **Welfare Manager Dashboard**: Process leave requests, view reports
- **HR Admin Dashboard**: Final approvals, comprehensive reports
- **Nurse Dashboard**: Confidential cycle tracking

### **🔄 Workflow Simulation**
- **Resident → Welfare Manager → HR Admin** approval flow
- Form submissions and status updates
- Report generation and export simulation

### **💾 Data Storage**
- Uses browser `localStorage` for data persistence
- No server required - works offline
- Data persists between sessions

### **📊 Reports & Analytics**
- Shift strength reports by department
- Cycle tracking summaries
- Leave request statistics
- Email simulation

## 🗂 Project Structure

```
website/
├── index.html              # Main login page with all dashboards
├── css/
│   └── style.css          # Complete styling
├── js/
│   ├── app.js            # Main application logic
│   ├── auth.js           # Authentication handling
│   ├── warden.js         # Warden-specific functionality
│   ├── welfare.js        # Welfare manager features
│   ├── hr.js             # HR admin functionality
│   └── nurse.js          # Nurse cycle tracking
└── README.md             # This file
```

## 🎯 What You Can Do

### **As a Warden:**
- View personal information and leave history
- Submit new leave requests
- Track request status through the workflow

### **As Welfare Manager:**
- Review pending leave requests
- Add place, reason, and return dates
- Generate shift and cycle reports

### **As HR Admin:**
- Final approval/rejection of requests
- View comprehensive reports
- Simulate email report sending

### **As Nurse:**
- Add confidential cycle tracking entries
- View cycle statistics and history
- Manage health data securely

## 🔒 Security Notes

- **Demo Only**: This is a frontend-only demonstration
- **No Real Security**: Passwords are visible in demo accounts
- **Local Storage**: Data is stored locally in your browser
- **No Server**: No backend database or user authentication

## 🌐 Browser Compatibility

Works in all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📞 Need Help?

If you encounter any issues:
1. Make sure you're opening `index.html` in a web browser
2. Try using a local server instead of direct file access
3. Check browser console for any JavaScript errors
4. Clear browser cache and localStorage if needed

## 🔄 Next Steps

This static version demonstrates all HMS functionality. For production use, see the full Node.js version with:
- Real database (SQLite/PostgreSQL)
- Secure authentication
- Email notifications
- File uploads
- Advanced reporting

---

**Jay Textiles Unit 2 Girls' Hostel Management System**  
*Static Website Demo Version*