# Quick Start Guide - TravelHub

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
cd frontendTemplate
npm install
npm start
```

The app opens at `http://localhost:8080`

### 2. Login with Demo Account
- **Email:** `demo@example.com`
- **Password:** `password123`

### 3. Explore Features

#### 🏨 Search Accommodations
1. Go to Home → Click "Explore Now"
2. Use the search form to filter by destination
3. Use filters for price, rating, and amenities
4. Click accommodation to view details

#### 💳 Book an Accommodation
1. Select an accommodation
2. Choose check-in/check-out dates
3. Select number of guests
4. Click "Book Now"
5. Fill in guest and payment details
6. Confirm booking

#### 👤 Manage Your Profile
1. Click profile icon (top right)
2. View your bookings
3. Manage favorites
4. Update settings
5. Change password

### 4. Switch Language
- Click language dropdown in navbar
- Choose: English, Spanish, French, or German

### 5. Toggle Dark Mode
- Click moon/sun icon in navbar
- Theme preference is saved automatically

## 📝 File Locations

| Feature | File |
|---------|------|
| Home page | `index.html` |
| Login | `pages/login.html` |
| Register | `pages/register.html` |
| Search | `pages/search.html` |
| Details | `pages/accommodation-details.html` |
| Booking | `pages/booking.html` |
| Profile | `pages/profile.html` |
| Styles | `styles/*.css` |
| Scripts | `scripts/*.js` |
| Translations | `locales/*.json` |

## 🔧 Common Tasks

### Register New Account
1. Click "Register" in navbar
2. Fill in all details
3. Passwords must match
4. Accept terms & conditions
5. Click "Sign Up"

### Add Accommodation to Favorites
1. View accommodation details
2. Click "Add to Favorites" button
3. View favorites in profile

### Update Profile
1. Go to Profile page
2. Click "Settings" tab
3. Update information
4. Click "Save Changes"

### Search with Filters
1. Go to Search page
2. Use price range slider
3. Select minimum rating
4. Check amenities
5. Click "Filter"

## 💡 Tips

- **Mobile Friendly:** Fully responsive on all devices
- **Dark Mode:** Automatically detects system preference
- **Real-time:** Calculations update as you change dates
- **Validation:** Forms validate as you type
- **Notifications:** Toast messages appear for all actions
- **Persistence:** Data saved in localStorage

## 🎯 Demo Data

### Sample Accommodations
- Luxury Mountain Resort (Swiss Alps) - $350/night
- Historic Edinburgh Castle Hotel - $280/night
- Tropical Beach Villa (Bali) - $150/night
- Tokyo Modern Apartment - $120/night
- Paris Romantic Boutique - $290/night
- Safari Lodge Kenya - $400/night

### Demo Destinations
- Tokyo, Japan
- Paris, France
- Bali, Indonesia
- New York, USA
- Barcelona, Spain
- Dubai, UAE

## 🌐 Languages

- 🇬🇧 English
- 🇪🇸 Spanish (Español)
- 🇫🇷 French (Français)
- 🇩🇪 German (Deutsch)

All content translates automatically when language is changed.

## 🎨 Customization Quick Tips

### Change Colors
Edit `styles/variables.css`:
```css
:root {
  --primary: #6366f1;        /* Main color */
  --secondary: #ec4899;      /* Secondary color */
  --success: #10b981;        /* Success color */
}
```

### Add New Accommodation
Edit `scripts/mock-data.js`:
```javascript
accommodations: [
  {
    id: 7,
    name: "Your Accommodation",
    location: "Your Location",
    price: 199,
    // ... more fields
  }
]
```

### Create New Page
1. Create `pages/newpage.html`
2. Copy structure from existing page
3. Add to navbar links
4. Include all script tags

## 📱 Device Support

- ✅ iPhone/iPad
- ✅ Android phones/tablets
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Tablets (all sizes)

## 🔒 Security Notes

- Passwords stored in localStorage (not encrypted)
- For production: add backend authentication
- Add HTTPS in production
- Implement JWT tokens
- Add server-side validation

## 🐛 Troubleshooting

**Page not loading?**
- Clear browser cache
- Check browser console for errors
- Ensure all files are in correct folders

**Login not working?**
- Use demo credentials: demo@example.com / password123
- Or register a new account first

**Styles not appearing?**
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check that CSS files are linked

**Language not changing?**
- Make sure locale JSON files exist
- Check browser console for errors

## 📚 Next Steps

1. **Customize:** Change colors, add your branding
2. **Add Content:** Update accommodations and destinations
3. **Connect Backend:** Replace mock API with real endpoints
4. **Deploy:** Push to Netlify, Vercel, or GitHub Pages
5. **Extend:** Add more features and pages

## 🚀 Ready?

Start by exploring the demo, then customize to your needs!

**Questions?** Check `README.md` for full documentation.

Happy travels! 🌍✈️🏖️
