# Time Zone Meeting Tracker

A simple and elegant web application to track meeting times between users in different time zones. Perfect for scheduling international meetings and avoiding timezone confusion.

## Features

### ⏰ Core Functionality
- **Dual Time Display**: Shows both your local time and the meeting time in client's timezone
- **Visual Analog Clocks**: Beautiful animated clocks that show the actual time for both timezones
- **Bidirectional Time Sync**: Set either your local time OR meeting time - the other updates automatically
- **Real-time Conversion**: Automatically converts times when you change your local time or timezone
- **Time Difference Calculator**: Displays the exact time difference between timezones
- **Meeting Status**: Shows whether the meeting is now, upcoming, or past
- **Live Updates**: Clocks update every second with smooth animations

### 🌍 Time Zone Support
- **15+ Popular Timezones**: Including major cities and regions worldwide
- **Accurate Calculations**: Uses Luxon.js for precise timezone handling
- **DST Support**: Automatically handles Daylight Saving Time transitions

### 🎨 User Experience
- **Modern Design**: Beautiful gradient UI with responsive design
- **Mobile Friendly**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Theme Support**: Automatically adapts to system dark mode preference
- **Quick Actions**: Set current time and reset with one click

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + T`: Set current time
- `Ctrl/Cmd + Shift + R`: Reset times

## How to Use

1. **Set Time (Two Ways)**:
   - **Option A**: Set your local time → Meeting time updates automatically
   - **Option B**: Set meeting time → Your local time updates automatically
2. **Select Timezones**: Choose your timezone and your client's timezone
3. **View Results**: The app automatically shows:
   - Your local time with animated analog clock
   - Meeting time in client's timezone with analog clock
   - Time difference between zones
   - Meeting status and date
   - Real-time clock updates with smooth second hand movement

## Technical Details

### Built With
- **HTML5**: Semantic structure with modern form inputs
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Clean, modular code with classes
- **Luxon.js**: Robust timezone handling library

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### File Structure
```
time-zone/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Features in Detail

### Time Zone Conversion
The app uses Luxon.js to handle complex timezone calculations, including:
- Automatic DST (Daylight Saving Time) adjustments
- Accurate offset calculations
- Support for historical timezone changes

### Meeting Status Indicators
- 🎯 **Meeting is now!** - When the meeting time is current
- ⏳ **Meeting in X minutes** - For upcoming meetings today
- 📅 **Meeting today** - For meetings scheduled later today
- 📅 **Meeting in X days** - For future meetings
- ⏰ **Meeting time has passed** - For past meetings

### Responsive Design
The application automatically adapts to different screen sizes:
- **Desktop**: Side-by-side timezone cards with central difference display
- **Tablet**: Stacked layout with optimized spacing
- **Mobile**: Single column layout with rotated sync arrow

## Installation

1. Download all files to a folder
2. Open `index.html` in a web browser
3. Ensure internet connection (required for Luxon.js CDN)

No build process or server required - runs entirely in the browser!

## Browser Compatibility

The app requires a modern browser with support for:
- ES6 Classes
- CSS Grid and Flexbox
- HTML5 form inputs (datetime-local)
- Fetch API (for CDN loading)

## Contributing

Feel free to contribute improvements:
1. Fork the project
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

**Happy Meeting Scheduling! 🌍⏰**
