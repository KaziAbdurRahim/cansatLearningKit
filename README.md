# CanSat Training Kit - Learning Platform

A full-stack web application for learning CanSat technology with a space-themed UI, OTP-based authentication, sequential video unlocking, and certificate generation.

## Features

- 🚀 **Space-Themed UI**: Beautiful space-inspired design with Unsplash images
- 🔐 **OTP-Based Authentication**: Secure login and registration with OTP verification
- 📚 **Course Management**: Multiple courses with video content
- 🔒 **Sequential Video Unlocking**: Videos unlock one by one as you progress
- 📜 **Certificate Generation**: Download PDF certificates upon course completion
- 📊 **Progress Tracking**: Track your progress through each course
- 📱 **Responsive Design**: Works seamlessly on mobile and desktop

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React 18
- **Styling**: Tailwind CSS + DaisyUI
- **Data Storage**: JSON files + localStorage (frontend-only)
- **Certificate Generation**: jsPDF
- **Authentication**: OTP-based with JWT tokens (simulated)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── courses/
│   │   ├── [id]/          # Course detail page
│   │   └── page.tsx       # Courses listing page
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   └── Navbar.tsx         # Navigation component
├── context/
│   └── AuthContext.tsx    # Authentication context
├── data/
│   ├── courses.json       # Course data
│   ├── users.json         # User data (dummy)
│   ├── progress.json      # Progress data (dummy)
│   └── otps.json          # OTP storage (empty)
├── lib/
│   ├── auth.ts            # Authentication utilities
│   ├── progress.ts        # Progress tracking utilities
│   ├── certificate.ts     # Certificate generation
│   └── initData.ts        # Data initialization
└── public/                # Static assets
```

## Usage

### Authentication

1. **Register**: Create a new account with email, name, and password
2. **OTP Verification**: Enter the OTP sent to your email (for demo, OTP is shown in alert)
3. **Login**: Use your registered email to receive a login OTP

### Courses

- All courses are visible to visitors but locked until login
- Logged-in users can access courses
- Videos unlock sequentially - you must complete the previous video
- Progress is tracked automatically
- Complete all videos to unlock the certificate download

### Dummy Data

The application comes with preloaded dummy data:
- 3 sample courses with multiple videos each
- 2 dummy users (for testing)
- Sample progress data

**Test Users:**
- Email: `student1@example.com`
- Email: `student2@example.com`

## Features in Detail

### OTP Authentication
- OTPs are generated and stored in localStorage
- For demo purposes, OTPs are shown in alerts
- In production, these would be sent via email using Nodemailer

### Sequential Video Unlocking
- First video is always unlocked
- Subsequent videos require the previous video to be completed
- Progress is saved automatically

### Certificate Generation
- PDF certificates are generated using jsPDF
- Certificates include user name, course title, and completion date
- Space-themed certificate design

## Development

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

No environment variables are required for this frontend-only implementation.

## Notes

- This is a **frontend-only** application
- All data is stored in localStorage (browser storage)
- OTP emails are simulated (shown in alerts for demo)
- Data persists in the browser but is not shared across devices
- For production, consider implementing a proper backend with MongoDB

## License

MIT License

