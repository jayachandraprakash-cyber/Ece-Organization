# ECE Department - Tech Events Website

A responsive, futuristic-themed event registration website for the Electronics and Communication Engineering (ECE) Department.

## Features

### 1. Responsive Design
- Fully responsive layout that works seamlessly on mobile phones, tablets, and desktop computers
- Mobile-first approach with hamburger menu for smaller screens
- Optimized viewing experience across all device sizes

### 2. Event Management
- Dynamic event loading from JSON file (`events.json`)
- Event cards displaying:
  - Event name and description
  - Date, time, and venue
  - Prize pool information
  - Team size requirements
  - Eye-catching images
- Easy to add/modify events by editing the JSON file

### 3. Registration System
- Complete registration form with validation
- Fields include:
  - Full name
  - Email address
  - Phone number (10 digits)
  - Roll number
  - Year of study
  - Department (pre-filled with ECE)
  - Team size selection
  - Team members (for team events)
- Form data is saved to browser's localStorage
- Success notification after registration
- Downloadable registration data for administrators

### 4. Navigation
- Fixed navigation bar with smooth scrolling
- Sections:
  - Home (Hero section with stats)
  - Events (All competitions)
  - About Us (Department information)
  - Contact (Department contact details)
- Active link highlighting based on scroll position

### 5. About Us Section
- Department vision and mission
- Key features and values
- Information about the department's goals

### 6. Futuristic Cyberpunk Theme
- Neon colors (cyan, magenta, purple)
- Glowing effects and animations
- Modern fonts (Orbitron, Rajdhani)
- Animated backgrounds
- Hover effects and transitions

## File Structure

```
/vercel/sandbox/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
├── events.json         # Event data storage
└── README.md           # Documentation
```

## How to Use

### Running the Website

1. **Open the website:**
   - Simply open `index.html` in any modern web browser
   - Or use a local server for better performance:
     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js
     npx http-server
     ```

2. **Navigate the site:**
   - Click on navigation links to jump to sections
   - Scroll through to see all events
   - Click "REGISTER" to sign up for an event
   - Click "EXPLORE" to see full event details

### Managing Events

To add or modify events, edit the `events.json` file:

```json
{
    "id": 7,
    "name": "Your Event Name",
    "description": "Detailed description of your event",
    "date": "2025-12-01",
    "time": "10:00 AM",
    "venue": "Event Location",
    "prizePool": "₹25,000",
    "image": "https://your-image-url.com/image.jpg",
    "teamSize": "1-4",
    "registrationDeadline": "2025-11-29"
}
```

**Event Fields Explained:**
- `id`: Unique identifier (increment from last event)
- `name`: Event title
- `description`: Detailed explanation of the event
- `date`: Event date (YYYY-MM-DD format)
- `time`: Event start time
- `venue`: Location of the event
- `prizePool`: Prize money (use ₹ symbol)
- `image`: URL to event image (use free image services like Unsplash)
- `teamSize`: Allowed team size (e.g., "1-2", "2-4", "Individual")
- `registrationDeadline`: Last date to register (YYYY-MM-DD format)

### Viewing Registrations

**Method 1: Browser Console**
1. Open the website
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Type: `downloadRegistrations()`
5. Press Enter
6. A JSON file with all registrations will download

**Method 2: localStorage (Developer View)**
1. Open Developer Tools (F12)
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Find "Local Storage"
4. Look for the key "registrations"
5. View all registration data

## Customization Guide

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00ffff;      /* Cyan - main theme color */
    --secondary-color: #ff00ff;    /* Magenta - accent color */
    --accent-color: #8b00ff;       /* Purple - secondary accent */
    --bg-dark: #0a0a0f;           /* Dark background */
    --bg-darker: #050508;         /* Darker background */
    --text-light: #ffffff;        /* White text */
    --text-gray: #b0b0b0;         /* Gray text */
}
```

### Updating College Information

1. **Department Name:** Edit in `index.html` around line 13-16 (navigation logo)
2. **About Us Content:** Edit in `index.html` around line 68-110 (about section)
3. **Contact Information:** Edit in `index.html` around line 115-130 (contact section)
4. **Hero Title:** Edit in `index.html` around line 30 (hero section)

### Adding More Form Fields

To add fields to the registration form, edit `index.html` in the modal section and update the form submission handler in `script.js`.

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support
- IE11: ❌ Not supported (use modern browsers)

## Features Breakdown

### Responsive Breakpoints
- **Desktop:** 1400px and above
- **Tablet:** 768px - 1399px
- **Mobile:** Below 768px

### Form Validation
- Email format validation
- 10-digit phone number requirement
- Required field checks
- Team member input appears only for team events

### Data Storage
- All registrations saved in browser's localStorage
- Persistent across page refreshes
- Exportable to JSON format
- Can be integrated with backend API

## Future Enhancements (Optional)

1. **Backend Integration:**
   - Connect to a database (MySQL, MongoDB)
   - Server-side form processing
   - Real-time registration counts

2. **Advanced Features:**
   - Email notifications after registration
   - Payment gateway integration
   - QR code generation for tickets
   - Admin dashboard for managing events

3. **Additional Sections:**
   - Gallery of previous events
   - Sponsors section
   - FAQ section
   - Live event updates

## Tips for Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push all files
3. Go to Settings > Pages
4. Select main branch
5. Your site will be live at: `https://yourusername.github.io/repo-name`

### Netlify/Vercel
1. Drag and drop the folder
2. Site goes live instantly
3. Get a custom URL

### Traditional Hosting
1. Upload all files via FTP
2. Ensure `index.html` is in the root directory
3. Files should maintain the same structure

## Support and Customization

To customize the website further:
1. Edit HTML in `index.html` for content changes
2. Modify CSS in `styles.css` for styling changes
3. Update JavaScript in `script.js` for functionality changes
4. Manage events through `events.json`

## License

Free to use for educational purposes. Customize as needed for your college department.

---

**Created for:** ECE Department Event Management
**Version:** 1.0
**Last Updated:** November 2025
