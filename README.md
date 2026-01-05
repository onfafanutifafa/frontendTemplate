# TravelHub - Travel & Accommodation Frontend Template

A production-ready, responsive travel and accommodation booking platform built with vanilla JavaScript, Bootstrap 5, and modern web standards.

## 🚀 Features

### 🌐 Multi-Language Support
- English, Spanish, French, and German
- Dynamic language switching
- Persistent language preferences
- i18n system with JSON locale files

### 🎨 Dark Mode
- Light and dark theme toggle
- Persistent theme preferences
- System preference detection
- Smooth transitions

### 📱 Mobile-First Responsive Design
- Works on all devices (mobile, tablet, desktop)
- Touch-friendly interface
- Optimized performance
- Safe area support for notched devices

### 🔐 Authentication
- User login and registration
- Form validation with error messages
- Session persistence with localStorage
- Protected routes and pages

### 🏨 Accommodation Features
- Advanced search and filtering
- Price range filter
- Rating filter
- Amenities filtering
- Sort by price and rating
- Favorites management
- Detailed accommodation pages
- Guest reviews and ratings

### 💳 Booking System
- Multi-step booking process
- Guest information collection
- Payment details form
- Booking summary
- Instant confirmation
- Free cancellation policy
- Booking history

### 👤 User Profile
- View personal information
- Manage bookings
- Favorites management
- Account settings
- Logout functionality

## 📁 Project Structure

```
frontendTemplate/
├── index.html                     # Landing page
├── package.json                   # Dependencies
├── styles/
│   ├── variables.css              # CSS variables
│   ├── dark-theme.css             # Dark mode styles
│   ├── mobile-first.css           # Responsive design
│   └── main.css                   # Main styles
├── scripts/
│   ├── main.js                    # App initialization
│   ├── i18n.js                    # Internationalization
│   ├── theme.js                   # Theme management
│   ├── auth.js                    # Authentication
│   ├── validation.js              # Form validation
│   ├── mock-data.js               # Mock data
│   └── utils.js                   # Utilities
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── search.html
│   ├── accommodation-details.html
│   ├── booking.html
│   └── profile.html
├── components/
│   ├── navbar/navbar.html
│   └── footer/footer.html
├── locales/
│   ├── en.json
│   ├── es.json
│   ├── fr.json
│   └── de.json
└── assets/
    ├── images/
    ├── icons/
    └── fonts/
```

## 🛠️ Setup

### Install
```bash
npm install
npm start
```

### Demo Login
- Email: `demo@example.com`
- Password: `password123`

## 📝 Key Files

- [index.html](index.html) - Landing page
- [styles/main.css](styles/main.css) - Main styles
- [scripts/main.js](scripts/main.js) - App initialization
- [scripts/i18n.js](scripts/i18n.js) - Multi-language support
- [scripts/auth.js](scripts/auth.js) - Authentication
- [scripts/mock-data.js](scripts/mock-data.js) - Mock data & API

## 🎨 Customization

### Change Primary Color
Edit `styles/variables.css`:
```css
:root {
  --primary: #6366f1; /* Change this */
}
```

### Add Translations
1. Create new locale file in `locales/`
2. Add language to i18n system
3. Update navbar language selector

### Modify Mock Data
Edit `scripts/mock-data.js` to add/update:
- Accommodations
- Destinations
- Reviews
- Pricing

## 🔌 Backend Integration

Replace mock API calls in `scripts/mock-data.js`:

```javascript
async getAccommodations(filters = {}) {
  const response = await fetch('/api/accommodations', {
    method: 'POST',
    body: JSON.stringify(filters)
  });
  return await response.json();
}
```

## 📱 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📦 Dependencies
- Bootstrap 5.3.2
- Vanilla JavaScript (no framework)

## 🚀 Deployment

### Netlify
```bash
npm run build
# Deploy folder to Netlify
```

### Vercel
```bash
# Connect repository to Vercel
# Auto-deploys on push
```

## 📄 License
MIT License

---

**Built with ❤️ for travelers worldwide**
