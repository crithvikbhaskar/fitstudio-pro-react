# FitStudio Pro - Fitness Class Booking System

A modern, responsive React web application for booking fitness classes. This project was converted from a Python Flask backend to a full-featured frontend application with mock data.

## ✨ Features

- **Class Browsing**: View available fitness classes (Yoga, Zumba, HIIT)
- **User Registration**: Enter your details to book classes
- **Class Booking**: Book classes with real-time availability updates
- **Booking Management**: View your booked classes in a dedicated tab
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Interactive Elements**: Smooth animations and hover effects

## 🚀 Live Demo

Experience FitStudio Pro live: [https://pkvqhccp.manus.space](https://pkvqhccp.manus.space)

## 🛠️ Technologies Used

- **React 19**: Modern React with hooks for state management
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality, accessible UI components
- **Lucide React**: Beautiful icon library
- **JavaScript (JSX)**: Modern JavaScript with JSX syntax

## 📋 Original Python Backend Features

The original Flask application included:
- SQLite database with SQLAlchemy ORM
- RESTful API endpoints for classes and bookings
- Email validation and timezone support
- Comprehensive error handling and logging

## 💻 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/fitstudio-pro.git
   cd fitstudio-pro
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   # or
   pnpm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
# or
pnpm run build
# or
yarn build
```

The built files will be in the `dist` directory.

## 📱 Usage

1. **Enter Your Information**: Fill in your name and email address
2. **Browse Classes**: View available fitness classes with details like:
   - Class type (Yoga, Zumba, HIIT)
   - Instructor name
   - Date and time
   - Available spots
3. **Book a Class**: Click "Book Class" and confirm your booking
4. **View Bookings**: Switch to the "My Bookings" tab to see your confirmed classes

## 🎨 Class Types

- **Yoga** 🧘‍♀️: Mindfulness and flexibility classes
- **Zumba** 💃: High-energy dance fitness
- **HIIT** ⚡: High-Intensity Interval Training

## 🔧 Project Structure

```
src/
├── components/
│   └── ui/          # shadcn/ui components
├── assets/          # Static assets
├── lib/             # Utility functions
├── hooks/           # Custom React hooks
├── App.jsx          # Main application component
├── App.css          # Global styles
├── index.css        # Tailwind CSS imports
└── main.jsx         # Application entry point
```

## 🌟 Key Features Implemented

### Frontend-Only Architecture
- Mock data replaces the original Flask backend
- Client-side state management with React hooks
- Simulated API calls with loading states

### User Experience
- Form validation for name and email
- Booking confirmation dialogs
- Success/error message notifications
- Real-time availability updates

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface

## 🔄 Future Enhancements

- Connect to a real backend API
- User authentication and profiles
- Payment integration
- Class reviews and ratings
- Calendar integration
- Push notifications

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Original Python Flask backend design
- shadcn/ui for beautiful components
- Tailwind CSS for styling utilities
- Lucide React for icons

## 📞 Support

For questions or issues, please open an issue in the GitHub repository.

---

**Note**: This is a frontend-only implementation with mock data. The original Python Flask backend with SQLite database has been converted to a React application for demonstration purposes.

