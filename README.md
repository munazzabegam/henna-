# Mehendi Designs - React App

A beautiful React application for showcasing and managing Mehendi (Henna) designs with booking capabilities.

## Features

- 🖼️ **Gallery View**: Masonry grid layout showcasing all designs
- 🔍 **Search & Filter**: Search by title/tags and filter by category
- 📱 **Responsive Design**: Mobile-friendly interface
- 👑 **Admin Panel**: Create and manage new design posts
- 📞 **Contact Form**: Customer inquiry system
- 📅 **Booking System**: Request bookings for specific designs
- ❤️ **Like/Save**: Local storage for favorite designs
- ☁️ **Cloudinary Integration**: Image upload and hosting

## Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS with masonry grid
- **Image Hosting**: Cloudinary

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:4000

# Cloudinary Configuration (for image uploads)
REACT_APP_CLOUDINARY_NAME=your_cloudinary_name
REACT_APP_CLOUDINARY_PRESET=your_upload_preset
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Gallery.jsx          # Main gallery with search/filter
│   ├── PostCard.jsx         # Individual design card
│   ├── PostDetail.jsx       # Detailed view of a design
│   ├── AdminPanel.jsx       # Admin interface for creating posts
│   ├── ContactForm.jsx      # Customer contact form
│   └── BookingForm.jsx      # Booking request form
├── api.js                   # API helper functions
├── App.jsx                  # Main app with routing
├── main.jsx                 # App entry point
└── index.css                # Styles and masonry grid
```

## Backend Requirements

The app expects a backend API with these endpoints:

- `GET /posts` - Fetch all design posts
- `GET /posts/:id` - Fetch specific post details
- `POST /posts` - Create new post
- `POST /contacts` - Submit contact form
- `POST /bookings` - Submit booking request

## Cloudinary Setup

1. Create a Cloudinary account
2. Create an upload preset (unsigned)
3. Set CORS settings to allow your domain
4. Add credentials to `.env` file

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

- **Categories**: Modify category options in `Gallery.jsx` and `AdminPanel.jsx`
- **Styling**: Update `src/index.css` for custom themes
- **API**: Modify `src/api.js` for different backend endpoints

## Notes

- Currently uses localStorage for likes - replace with proper user auth + database
- Image uploads require Cloudinary setup
- Backend endpoints must be implemented separately
- Consider adding pagination, infinite scroll, and admin authentication

## License

Made with ❤️ by Mehendi Team
