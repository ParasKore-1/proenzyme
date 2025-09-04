# Proenzyme Website

A comprehensive website for Proenzyme Pvt Ltd, featuring both frontend and backend components for enzyme and protein solution manufacturing.

## 🚀 Project Overview

Proenzyme is a modern, professional website that showcases the company's enzyme and protein solutions. The platform includes a customer-facing website with product information, inquiry forms, and an administrative panel for managing customer interactions.

## ✨ Features

### Frontend
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Optimized for all device sizes
- **Interactive Components**: Forms, modals, and dynamic content
- **Authentication**: User login/signup system with JWT
- **Admin Panel**: Comprehensive dashboard for managing form submissions
- **Form Management**: Multiple form types with validation and submission

### Backend
- **RESTful API**: Well-structured API endpoints
- **Authentication**: JWT-based user authentication and authorization
- **Database**: MongoDB with Mongoose ODM
- **Form Processing**: Comprehensive form submission handling
- **Admin Dashboard**: Secure admin panel with data management
- **Validation**: Input validation and sanitization

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom components
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Forms**: React Hook Form with validation
- **HTTP Client**: Axios for API calls
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **Validation**: Express Validator
- **File Handling**: Multer for file uploads
- **CORS**: Cross-Origin Resource Sharing support

## 📁 Project Structure

```
proenzyme/
├── backend/                 # Backend API server
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/             # Database models
│   ├── routes/             # API route definitions
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── frontend/               # React frontend application
│   ├── public/             # Static assets
│   ├── src/                # Source code
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── ...             # Other source files
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 16 or higher
- **MongoDB**: Local installation or MongoDB Atlas account
- **npm** or **yarn**: Package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd proenzyme
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## ⚙️ Configuration

### Backend Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/proenzyme
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### Frontend Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📱 Pages & Features

### Customer-Facing Pages
- **Home**: Hero section, company overview, testimonials, FAQ
- **Products**: Product catalog with search and filters
- **Product Detail**: Comprehensive product information and inquiry forms
- **About Us**: Company story, mission, vision, and milestones
- **Contact**: Contact information and inquiry forms

### Administrative Features
- **Login/Signup**: User authentication system
- **Admin Panel**: Dashboard for managing all form submissions
- **Form Management**: View, update, and manage customer inquiries

### Form Types
- **Callback Requests**: General callback requests
- **Contact Inquiries**: General contact forms
- **Product Inquiries**: Detailed product-specific inquiries

## 🔐 Authentication & Security

- **JWT Tokens**: Secure authentication with JSON Web Tokens
- **Password Hashing**: bcryptjs for secure password storage
- **Protected Routes**: Admin-only access to administrative features
- **Input Validation**: Comprehensive form validation and sanitization
- **CORS Protection**: Cross-origin request handling

## 🗄️ Database Schema

### Users
- Authentication details
- Role-based access control
- Account management

### Form Submissions
- Customer inquiry data
- Form type classification
- Status tracking
- Admin notes and responses

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build and deploy to your hosting service
3. Configure MongoDB connection
4. Set up SSL certificates

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure environment variables for production API

## 🧪 Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Code Quality
```bash
# Backend linting
cd backend
npm run lint

# Frontend linting
cd frontend
npm run lint
```

### Development Scripts
```bash
# Backend
npm run dev          # Start development server
npm run start        # Start production server

# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Forms
- `POST /api/forms/submit` - Submit form data

### Admin
- `GET /api/admin/submissions` - Get all form submissions
- `GET /api/admin/submissions/:id` - Get specific submission
- `PUT /api/admin/submissions/:id` - Update submission status
- `DELETE /api/admin/submissions/:id` - Delete submission
- `GET /api/admin/stats` - Get submission statistics

## 🎨 Design System

### Color Palette
- **Primary**: Professional blue tones
- **Secondary**: Neutral gray tones
- **Accent**: Success green tones

### Typography
- **Headings**: Inter font family
- **Body**: Poppins font family
- **Consistent hierarchy and spacing**

### Components
- **Buttons**: Primary, secondary, and outline variants
- **Forms**: Consistent input styling with validation states
- **Cards**: Elevated design with subtle shadows
- **Modals**: Responsive overlay components

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📈 Performance Features

- **Code Splitting**: React Router-based code splitting
- **Lazy Loading**: Component lazy loading
- **Optimized Assets**: Image and asset optimization
- **Efficient State Management**: Context API optimization

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **Port Conflicts**
   - Change ports in environment files
   - Ensure no other services are using the ports

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility

### Getting Help

- Check the individual README files in backend/ and frontend/
- Review the API documentation
- Check console logs for error messages

## 🤝 Contributing

1. Follow the established code style
2. Test changes thoroughly
3. Update documentation as needed
4. Use meaningful commit messages
5. Create feature branches for new development

## 📄 License

This project is proprietary to Proenzyme Pvt Ltd.

## 📞 Support

For technical support or questions:
- Check the documentation
- Review existing issues
- Contact the development team

---

**Proenzyme Pvt Ltd** - Leading manufacturer of enzymes and protein solutions

