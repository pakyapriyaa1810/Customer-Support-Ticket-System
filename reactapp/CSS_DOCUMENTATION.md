# Professional Support Center - CSS Documentation

## Overview
The application now uses a single, consolidated CSS file (`main.css`) that provides a modern, professional glassmorphic design system.

## Design Features
- **Glassmorphic UI**: Semi-transparent panels with backdrop blur effects
- **Professional Color Palette**: Carefully selected colors for business applications
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px
- **Smooth Animations**: Subtle hover effects and transitions
- **Consistent Typography**: Inter font family with proper weight hierarchy

## Color System
```css
/* Primary Colors */
--primary: #3b82f6        /* Main brand color */
--primary-dark: #2563eb   /* Darker variant */
--primary-light: #60a5fa  /* Lighter variant */

/* Status Colors */
--success: #10b981        /* Green for success states */
--warning: #f59e0b        /* Orange for warnings */
--danger: #ef4444         /* Red for errors/danger */
--info: #06b6d4          /* Cyan for information */

/* Neutral Grays */
--gray-50 to --gray-900   /* Complete gray scale */
```

## Key Components

### Glassmorphic Cards
- `.panel-card`: Main container with glass effect
- Automatic hover animations
- Consistent padding and border radius

### Buttons
- `.btn-primary`: Main action button with gradient
- `.btn-secondary`: Secondary button with glass effect
- Hover animations and focus states

### Forms
- `.form-input`, `.form-textarea`, `.form-select`: Consistent form styling
- Focus states with primary color highlights
- Glass background effects

### Status Badges
- `.status-Open`, `.status-In-Progress`, `.status-Resolved`, `.status-Closed`
- Color-coded with transparency effects

## Layout System
- **Container**: Max-width of 1200px with auto margins
- **Grid System**: CSS Grid for ticket layouts
- **Flexbox**: For navigation and component alignment
- **Responsive**: Mobile-first breakpoints

## Usage
Import the main CSS file in your App.js:
```javascript
import "./main.css";
```

All components will automatically inherit the professional styling with no additional CSS imports needed.