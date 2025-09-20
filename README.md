# LeoAnime - Anime Streaming Platform

A modern, responsive anime streaming platform built with HTML, CSS, and JavaScript. Features a dark theme with deep purple accents and a clean, user-friendly interface.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Theme**: Modern dark interface with deep purple (#151738) primary color
- **6 Complete Pages**: Home, Anime List, Watch, About Us, Contact, and Account
- **Image Slider**: WowSlider integration for featured anime showcase
- **Bootstrap Integration**: Responsive grid system and components
- **Font Awesome Icons**: Beautiful icons throughout the interface
- **Form Validation**: HTML5 validation for contact and account forms
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 📁 Project Structure

```
LeoAnime/
├── html/
│   ├── index.html          # Home page
│   ├── anime-list.html     # Anime catalog
│   ├── watch.html          # Video player page
│   ├── about.html          # About us page
│   ├── contact.html        # Contact form
│   └── account.html        # Login/Register forms
├── css/
│   ├── style.css           # Main stylesheet
│   └── wowslider.css       # Slider styles
├── js/
│   └── wowslider.js        # Slider functionality
├── images/
│   ├── jujutsu_kaisen.jpg
│   ├── anime_collage.jpg
│   ├── suzume.jpeg
│   └── ...
├── videos/
│   └── sample-anime.mp4
└── README.md
```

## 🎨 Design Features

### Color Scheme
- **Primary**: #151738 (Deep Purple)
- **Secondary**: #1e1e2e (Dark Gray)
- **Accent**: #6c5ce7 (Purple)
- **Text**: #ffffff (White) / #b2b2b2 (Light Gray)

### Layout Elements
- **Header**: Navigation with brand logo and menu items
- **Main**: Content sections with proper semantic HTML
- **Aside**: Sidebar content for additional information
- **Footer**: Links and social media icons

### CSS Grid & Flexbox
- Anime grid layout using CSS Grid
- Flexible navigation with Flexbox
- Responsive design with media queries

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 576px - 767px
- **Small Mobile**: Below 576px

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Grid, Flexbox, and animations
- **JavaScript**: Interactive functionality and slider
- **Bootstrap 5.3**: Responsive framework
- **Font Awesome 6.4**: Icon library
- **WowSlider**: Custom image slider implementation

## 📋 Pages Overview

### 1. Home Page (index.html)
- Hero section with call-to-action
- Featured anime slider
- Category browsing cards
- Platform statistics

### 2. Anime List (anime-list.html)
- Filterable anime catalog
- Grid layout with hover effects
- Pagination system
- Rating and genre information

### 3. Watch Page (watch.html)
- Video player interface
- Episode list sidebar
- Related anime recommendations
- Comments section

### 4. About Us (about.html)
- Company story and mission
- Team member profiles
- Platform statistics table
- Timeline of achievements

### 5. Contact (contact.html)
- Contact form with validation
- Company information
- FAQ section
- Social media links

### 6. Account (account.html)
- Login form
- Registration form
- Quick account creation
- Form validation and user experience

## 🎯 Key Features Implementation

### HTML5 Validation
- Required field validation
- Email format validation
- Password strength requirements
- Custom validation messages

### CSS Grid Layout
```css
.anime-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
}
```

### Flexbox Navigation
```css
.navbar-nav {
    display: flex;
    align-items: center;
    gap: 1rem;
}
```

### Media Queries
```css
@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 2.5rem;
    }
}
```

## 🚀 Getting Started

1. **Clone or Download**: Get the project files
2. **Open**: Navigate to the `html` folder
3. **Launch**: Open `index.html` in your web browser
4. **Explore**: Navigate through all pages using the menu

## 🌐 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📱 Mobile Features

- Touch-friendly navigation
- Swipe gestures for slider
- Optimized form inputs
- Responsive images and videos

## ♿ Accessibility Features

- ARIA labels and roles
- Keyboard navigation support
- High contrast mode support
- Screen reader compatibility
- Focus indicators

## 🎨 Customization

### Colors
Update CSS variables in `style.css`:
```css
:root {
    --primary-color: #151738;
    --accent-color: #6c5ce7;
    /* ... */
}
```

### Fonts
Change font family in the body selector:
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

## 📄 License

This project is created for educational purposes. All anime images and content are used for demonstration only.

## 🤝 Contributing

This is a demonstration project. Feel free to use it as a template for your own anime streaming platform!

## 📞 Support

For questions or issues, please refer to the contact page or create an issue in the repository.

---

**LeoAnime** - Your ultimate destination for anime streaming! 🎌
