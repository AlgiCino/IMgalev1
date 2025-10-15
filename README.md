# Imperium Gate Real Estate Dubai

A comprehensive real estate platform showcasing luxury properties and developments from leading developers in Dubai, featuring AI-powered search capabilities and multi-language support.

## 🏗️ Project Structure

```
imperium-gate-ai/
├── public/
│   ├── favicon.ico
│   ├── manifest.json
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── data/
│   └── lib/
├── App.tsx
├── index.tsx
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd imperium-gate-ai
```

2. Install dependencies:
```bash
npm install
```

3. Create environment files:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Data Structure

The application uses a structured JSON data system organized by developers:

```
data/
├── damac/
│   ├── damac_links.json
│   └── [project-name]/
│       └── [project-name].json
├── emaar/
├── nakheel/
└── sobha/
```

Each project JSON file contains:
- Project details (name, location, price, etc.)
- Images and media
- Specifications
- Amenities
- Availability information

## 🎨 Features

### Core Pages
- **Homepage** - Main landing page with hero section
- **AI Assistant** - AI-powered property search and recommendations
- **Projects Overview** - Browse all real estate projects
- **Developer Projects** - View projects by specific developers
- **Project Details** - Detailed view of individual projects
- **Admin Panel** - Content management system

### Components
- Responsive design with mobile support
- Multi-language support (English/Arabic)
- Dark/light theme toggle
- Loading states and error handling
- SEO optimization with sitemap and robots.txt

### Services
- Gemini AI integration for property analysis
- Real-time data fetching
- Internationalization (i18n)

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Environment Variables

Create a `.env.local` file with the following variables:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_APP_TITLE=Imperium Gate Real Estate Dubai
VITE_BASE_URL=http://localhost:3000
```

## 📱 Responsive Design

The application is fully responsive and supports:
- Mobile devices (320px and above)
- Tablets (768px and above)
- Desktops (1024px and above)
- Dark mode support

## 🌍 Internationalization

Support for multiple languages:
- English (default)
- Arabic (RTL support)

Language switching is available through the language switcher component.

## 🔧 Technologies Used

- **Frontend**: React, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **AI**: Google Gemini API
- **State Management**: React Hooks
- **Routing**: React Router
- **Internationalization**: Custom i18n implementation
- **Deployment**: Vercel/Netlify compatible

## 📊 Data Management

### Adding New Projects

1. Create a new folder in the appropriate developer directory under `data/`
2. Create a JSON file with the project data following the existing structure
3. Add the project to the developer's links file
4. The project will automatically appear in the application

### Data Structure Example

```json
{
  "id": "project-unique-id",
  "name": {
    "en": "Project Name English",
    "ar": "اسم المشروع بالعربية"
  },
  "developer": "Developer Name",
  "location": {
    "en": "Location English",
    "ar": "الموقع بالعربية"
  },
  "price": {
    "starting": 1000000,
    "currency": "AED"
  },
  "images": [
    "image1.jpg",
    "image2.jpg"
  ],
  "specifications": {
    "bedrooms": [1, 2, 3],
    "bathrooms": 2,
    "area": "1200 sqft"
  },
  "amenities": [
    "Swimming Pool",
    "Gym",
    "Parking"
  ],
  "description": {
    "en": "Project description in English",
    "ar": "وصف المشروع بالعربية"
  }
}
```

## 🤖 AI Assistant Features

- Property search and filtering
- Price predictions and market analysis
- Personalized recommendations
- Natural language queries
- Multi-language support

## 🚨 Error Handling

The application includes comprehensive error handling:
- Network error recovery
- Loading states
- User-friendly error messages
- Graceful degradation

## 📈 Performance

- Optimized bundle size
- Lazy loading components
- Image optimization
- Caching strategies
- Fast rendering

## 🔒 Security

- Environment variable protection
- Input validation
- Secure API calls
- CORS configuration

## 🎯 SEO Optimization

- Sitemap generation
- Robots.txt configuration
- Meta tags and descriptions
- Structured data
- Mobile-first indexing

## 🧪 Testing

- Component testing with Jest
- End-to-end testing with Cypress
- Accessibility testing
- Performance testing

## 📦 Deployment

### Production Build

```bash
npm run build
```

### Environment Configuration

Set the following environment variables for production:

```env
NODE_ENV=production
VITE_GEMINI_API_KEY=your_production_api_key
VITE_BASE_URL=https://yourdomain.com
```

## 📚 API Documentation

API endpoints are documented and available at `/api/docs` when running the application.

## 🆘 Support

For issues and support:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include screenshots and error messages when possible

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- Vite for fast development
- Tailwind CSS for styling
- All contributors and team members

## 📞 Contact

For business inquiries and support, please contact the development team.
