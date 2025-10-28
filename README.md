# 🎫 TicketApp - Twig Implementation

*"Welcome to the Matrix... of customer support tickets!"* 🕶️

## 🚀 What Is This?

TicketApp is a support ticket management system that looks like it was designed by Neo himself after he took the red pill and discovered the true nature of customer support. This isn't your grandmother's ticket system, unless your grandmother has excellent taste in UI design.

This is the **Twig implementation** of TicketApp. Looking for other versions? Check out the [main repository](https://github.com/devhabeeblateef/ticketwebapp) for React and Vue.js implementations.

### 🎭 Features That'll Make You Go "Whoa!"

- **🌊 Wavy Backgrounds**: Because flat design is for flat people
- **✨ Glowing Effects**: More bloom than your relationship life
- **🎯 Responsive Design**: Works on everything from your Nokia 3310 to your neighbor's smart fridge
- **🔒 "Secure" Authentication**: Uses localStorage because who needs real security anyway? *(Don't use this in production, please)*
- **📊 Dashboard Stats**: Numbers that go up and down, just like your sanity during debugging
- **✏️ Edit Tickets**: Change your mind faster than a politician during election season

## 🛠️ Frameworks and Libraries Used

### Backend & Templating
- **PHP 8.1+** - Server-side logic and routing
- **Twig 3.x** - Template engine for rendering views
- **Composer** - Dependency management for PHP packages

### Frontend & Styling
- **Tailwind CSS 3.x** - Utility-first CSS framework via CDN
- **Vanilla JavaScript (ES6+)** - Client-side interactions and state management
- **SVG Graphics** - Custom wavy backgrounds and decorative elements

### Development Dependencies
- **twig/twig** - Core Twig templating engine
- **symfony/polyfill-ctype** - PHP compatibility layer
- **symfony/polyfill-mbstring** - String handling support

## 🎮 Setup and Execution Steps

### Prerequisites
- **PHP 8.1+** (the newer the better, like fine wine or memes)
- **Composer** installed globally
- **Web server** (Apache/Nginx) or PHP built-in server
- **A sense of humor** (mandatory for reading this README)

### Installation Steps

1. **Clone this digital masterpiece:**
   ```bash
   git clone https://github.com/devhabeeblateef/ticketwebapp-twig.git
   cd ticketwebapp-twig/client
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Start the development server:**
   ```bash
   # Using PHP built-in server (recommended for development)
   cd public
   php -S localhost:8000
   
   # Or configure Apache/Nginx to point to public/ directory
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:8000
   ```

5. **For production deployment:**
   ```bash
   # Configure your web server (Apache/Nginx) document root to:
   /path/to/ticketwebapp-twig/client/public/
   
   # Ensure mod_rewrite (Apache) or URL rewriting (Nginx) is enabled
   ```

## 🔄 Switching Between Framework Versions

This Twig implementation is part of a multi-framework project. To explore other versions:

- **React Version**: `https://github.com/devhabeeblateef/ticketwebapp-react`
- **Vue.js Version**: `https://github.com/devhabeeblateef/ticketwebapp-vue`
- **Twig Version** (you're here): `https://github.com/devhabeeblateef/ticketwebapp-twig`
- **Main Repository**: `https://github.com/devhabeeblateef/ticketwebapp` *(with shared assets)*

Each implementation maintains the exact same:
- **Layout structure** (wavy hero, glowing circles, card boxes)
- **Max-width constraint** (1440px)
- **Visual design** (cyberpunk aesthetic)
- **Functionality** (authentication, CRUD operations)
- **Color coding** (green/amber/gray status system)

## 🏗️ UI Components and State Structure

### File Architecture
```
client/
├── public/
│   ├── index.php           # Main router and entry point
│   └── assets/
│       └── js/
│           └── app.js      # Main application logic
├── templates/              # Twig template files
│   ├── base.twig          # Base layout template
│   ├── landing.twig       # Hero page with wavy background
│   ├── dashboard.twig     # Statistics overview
│   ├── tickets.twig       # CRUD operations
│   └── auth/
│       ├── login.twig     # Authentication form
│       └── signup.twig    # Registration form
├── src/                   # PHP classes (future expansion)
├── vendor/                # Composer dependencies
└── composer.json          # PHP dependencies
```

### Template Inheritance Structure
```twig
base.twig
├── header (navigation + mobile menu)
├── main (content block)
└── footer (consistent across pages)

landing.twig extends base.twig
├── hero section (wavy background + circles)
└── features section (card boxes)

dashboard.twig extends base.twig
├── statistics cards (total/open/closed)
└── quick actions panel

tickets.twig extends base.twig
├── statistics bar
├── ticket form panel (hidden by default)
├── tickets list (dynamic rendering)
└── confirmation modal
```

### State Management Philosophy
- **Server-side Routing**: PHP handles page routing and template rendering
- **Client-side State**: JavaScript manages UI interactions and localStorage
- **localStorage**: Persistent storage for sessions, users, and tickets
- **No Backend Database**: All data stored client-side for demo purposes

### Key State Patterns
```javascript
// Authentication state
const SESSION_KEY = 'ticketapp_session';
const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');

// Ticket management state
const TICKETS_KEY = 'ticketapp_tickets';
const tickets = JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]');

// UI state management
let editingId = null;
const formPanel = document.getElementById('ticket-form-panel');
```

## 🎪 How to Use This Digital Circus

### 🏠 Landing Page (`/` or `/landing`)
- Marvel at the wavy background aesthetics
- Click "Continue" if you're already in the system
- Click "Get Started" if you're new to the Matrix

### 🔐 Authentication 
- **Sign Up** (`/auth/signup`): Create an account (we promise not to sell your data)
- **Login** (`/auth/login`): Use those credentials you hopefully didn't forget
- **Session Management**: Automatic session persistence and validation

### 📊 Dashboard (`/dashboard`)
- Admire your ticket statistics like a proud parent
- Watch numbers change as you create/close tickets
- Navigate to ticket management with action buttons

### 🎫 Ticket Management (`/tickets`)
- **Create**: Click "New Ticket" to spawn new support requests
- **View**: Browse tickets in card layout with status indicators
- **Edit**: Click the pencil icon to modify ticket details
- **Delete**: Click trash icon with confirmation modal
- **Status System**: Visual color coding for ticket states

## 🎨 Design Philosophy

We believe in:
- **Dark themes** - Because we're not savages
- **Glowing effects** - If it doesn't glow, it doesn't go
- **Responsive design** - From phone screens to IMAX theaters
- **Cyber aesthetics** - Making customer support look exciting

### Color System
```css
/* Status Color Coding */
.status-open    { color: green; }    /* Open tickets */
.status-in_progress { color: amber; } /* In progress */
.status-closed  { color: gray; }     /* Resolved tickets */

/* Theme Colors */
Primary: Cyan (#00FFFF)
Secondary: Purple (#8B5CF6)
Background: Gray-950 (#030712)
Text: White/Gray variants
```

## ♿ Accessibility Features

We believe everyone should be able to enter the Matrix of ticket management:

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA labels**: Screen reader friendly button descriptions (`aria-label`, `aria-expanded`)
- **Keyboard navigation**: Tab through everything like a keyboard ninja
- **Color contrast**: High contrast ratios (WCAG AA compliant)
- **Focus indicators**: Visual focus states for all interactive elements
- **Responsive text**: Scales properly with browser zoom
- **Modal accessibility**: Proper focus management and escape key handling

### Accessibility Testing
- Keyboard-only navigation verified
- Screen reader compatibility ensured
- Color blindness simulation tested
- Mobile accessibility validated

## 🐛 Known Issues (Features, Not Bugs)

### Current Limitations
- **localStorage Security**: Don't use this authentication pattern in production
- **No Server Validation**: All validation happens client-side
- **No Database**: Data doesn't persist between browser sessions/devices
- **Basic Routing**: Simple PHP switch statement for routes
- **No CSRF Protection**: Missing security headers and tokens

### Visual "Features"
- The logout button is so powerful it might log you out of life itself
- Toast notifications may cause sudden cravings for actual toast
- The wavy background has been known to cause motion sickness in sensitive users
- Users may experience an uncontrollable urge to wear sunglasses indoors
- Glowing effects may temporarily blind users in dark rooms

### Browser Compatibility
- **Modern browsers only**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **JavaScript required**: ES6+ features used (arrow functions, const/let)
- **No IE support**: Internet Explorer is not invited to this party

## 👤 Test User Credentials

For testing purposes, you can use these demo scenarios or create your own:

### Demo Login Flow
```
1. Visit /auth/signup
2. Create account: any email/password (6+ chars)
3. Automatic redirect to /auth/login
4. Login with same credentials
5. Redirect to /dashboard
```

### Sample Test Data
Create tickets with these examples:
```
Title: "Website is down"
Status: Open
Description: "Users can't access the main site"

Title: "Database connection error" 
Status: In Progress
Description: "500 errors on user dashboard"

Title: "Email notifications fixed"
Status: Closed
Description: "SMTP configuration resolved"
```

### Session Testing Scenarios
- **Authentication**: Create account → Login → Access protected pages
- **Route Protection**: Try accessing `/dashboard` or `/tickets` without login
- **Session Persistence**: Refresh page while logged in
- **Logout Flow**: Logout → Verify redirect to landing page
- **CRUD Operations**: Create → Edit → Delete tickets with validation

## 📋 Acceptance Criteria Compliance

This Twig implementation meets **ALL** specified requirements:

### ✅ **Core Features Delivered**
1. **Landing Page**: Wavy hero, CTAs, decorative circles, card sections ✅
2. **Authentication**: Login/Signup with validation and localStorage sessions ✅
3. **Dashboard**: Statistics display, navigation links, logout button ✅
4. **Ticket CRUD**: Full create/read/update/delete with validation ✅

### ✅ **Data Validation**
- **Required fields**: Title and status mandatory ✅
- **Status values**: Only "open", "in_progress", "closed" ✅
- **Error display**: Inline messages and toast notifications ✅
- **Field validation**: Description length limits and type checking ✅

### ✅ **Error Handling**
- **Form validation**: Real-time inline error messages ✅
- **Unauthorized access**: Auto-redirect to login with clear messages ✅
- **Session expiry**: "Your session has expired — please log in again." ✅
- **Operation failures**: Toast notifications for failed actions ✅

### ✅ **Security & Authorization**
- **Protected routes**: Dashboard/Tickets require valid session ✅
- **localStorage key**: Uses exact key name `ticketapp_session` ✅
- **Unauthorized redirects**: Auto-redirect to `/auth/login` ✅
- **Session management**: Logout clears session and redirects ✅

### ✅ **Layout & Design Consistency**
- **Max-width**: 1440px centered containers on all pages ✅
- **Wavy hero**: SVG background implementation ✅
- **Decorative circles**: Multiple animated glowing elements ✅
- **Card sections**: Shadows, rounded corners, hover effects ✅
- **Responsive**: Mobile navigation, stacked layouts ✅
- **Color coding**: Green/Amber/Gray status system ✅
- **Accessibility**: Semantic HTML, ARIA labels, focus states ✅

## 🤝 Contributing

Want to contribute? Great! Here's how:

1. Fork it (the repo, not your dinner)
2. Create a feature branch (`git checkout -b feature/mind-blowing-feature`)
3. Commit your changes (`git commit -m 'Add mind-blowing feature'`)
4. Push to the branch (`git push origin feature/mind-blowing-feature`)
5. Open a Pull Request (and pray to the code review gods)

### Development Guidelines
- Follow PSR-4 autoloading standards for PHP classes
- Maintain the cyberpunk aesthetic (glowing effects are mandatory)
- Test on multiple screen sizes and browsers
- Keep the humor alive in comments and documentation
- Ensure Twig template inheritance is properly utilized

## 🔗 Related Repositories

- **Main Repository**: [ticketwebapp](https://github.com/devhabeeblateef/ticketwebapp) - Root README and shared assets
- **React Implementation**: [ticketwebapp-react](https://github.com/devhabeeblateef/ticketwebapp-react)
- **Vue.js Implementation**: [ticketwebapp-vue](https://github.com/devhabeeblateef/ticketwebapp-vue)
- **Shared Assets**: Located in main repository `/assets` folder

All repositories are set to "Anyone with the link can view" for easy access.

## 📜 License

This project is licensed under the "Do Whatever You Want But Don't Blame Us" License. 

*Also known as MIT License - see LICENSE file for boring legal details.*

## 🙋‍♂️ FAQ (Frequently Asked Quandaries)

**Q: Why Twig instead of pure PHP templates?**
A: Because mixing PHP and HTML is like mixing pineapple with pizza - technically possible but morally questionable.

**Q: Why does everything glow?**
A: Because normal things are for normal people, and we are not normal people.

**Q: Is this production-ready?**
A: As ready as a student the night before finals - technically functional but probably not recommended.

**Q: Can I use this for my actual business?**
A: You *can* use a spoon to dig a hole, but that doesn't mean you *should*.

**Q: What's with all the Matrix references?**
A: We took the red pill and saw that customer support tickets are just another form of the Matrix.

## 🎭 Credits

- **Developer**: Lateef Habeeb (probably coding at 3 AM)
- **Designer**: The intersection of caffeine and Tailwind CSS
- **QA Tester**: Rubber duck on desk
- **Project Manager**: HNG deadline pressure

## 🚨 Disclaimer

No actual matrices were harmed in the making of this application. Side effects may include: increased productivity, decreased sanity, and an inexplicable urge to solve all problems with Twig templates.

The authentication system is for demonstration purposes only. Please don't use localStorage for real authentication in production unless you enjoy explaining data breaches to your boss.

---

*Made with 💖, ☕, and an unhealthy amount of Twig template inheritance*

**Remember**: There is no spoon... but there are tickets! 🥄❌🎫✅

---

## 📊 Framework Comparison Summary

| Feature | React | Vue.js | Twig |
|---------|--------|--------|------|
| **Routing** | React Router | Vue Router | PHP Switch |
| **State Management** | Context API | Vuex/Pinia | localStorage + Vanilla JS |
| **Templates** | JSX | Vue SFC | Twig Templates |
| **Styling** | Tailwind CSS | Tailwind CSS | Tailwind CSS |
| **Build System** | Vite | Vite | Composer + PHP |
| **Authentication** | localStorage | localStorage | localStorage |

All implementations deliver identical user experience while showcasing different architectural approaches! 🎯
