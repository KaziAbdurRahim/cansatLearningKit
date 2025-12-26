# Quick Start Guide

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Testing the Application

### Test User Accounts

The app comes with 2 pre-loaded test users:
- **Email**: `student1@example.com`
- **Email**: `student2@example.com`

### Registration Flow

1. Go to `/register`
2. Fill in name, email, and password
3. Click "Register & Send OTP"
4. **Note**: For demo purposes, the OTP is shown in an alert popup
5. Enter the OTP to complete registration
6. You'll be automatically logged in and redirected to courses

### Login Flow

1. Go to `/login`
2. Enter your registered email
3. Click "Send OTP"
4. **Note**: For demo purposes, the OTP is shown in an alert popup
5. Enter the OTP to login
6. You'll be redirected to courses

### Course Access

- **Without Login**: Courses are visible but locked
- **With Login**: All courses are accessible
- **Sequential Unlocking**: Videos unlock one by one as you complete them

### Certificate Generation

1. Complete all videos in a course
2. A "Download Certificate" button will appear
3. Click to generate and download a PDF certificate

## Features Overview

✅ **Space-themed UI** with Unsplash images  
✅ **OTP-based authentication** (simulated email)  
✅ **3 sample courses** with multiple videos  
✅ **Sequential video unlocking**  
✅ **Progress tracking**  
✅ **Certificate generation** (PDF)  
✅ **Responsive design**  
✅ **Data persistence** (localStorage)  

## Data Storage

All data is stored in the browser's localStorage:
- Users
- Courses
- Progress
- OTPs

**Note**: Data persists in your browser but is not shared across devices or browsers.

## Troubleshooting

### OTP Not Working?
- Check the alert popup for the demo OTP
- OTPs expire after 10 minutes
- Make sure you're using the correct email

### Progress Not Saving?
- Ensure you're logged in
- Check browser console for errors
- Try refreshing the page

### Certificate Not Downloading?
- Make sure all videos in the course are completed
- Check browser console for errors
- Ensure pop-ups are not blocked

## Next Steps

- Customize courses in `data/courses.json`
- Add more users in `data/users.json`
- Modify styling in `tailwind.config.js`
- Update certificate design in `lib/certificate.ts`

