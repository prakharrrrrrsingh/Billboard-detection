# Billboard Violation Detection App

A comprehensive mobile application and admin dashboard for detecting and reporting unauthorized billboards using AI-powered computer vision analysis.

## 📚 Documentation

**📖 [View Full Documentation](./docs/)**

The project includes comprehensive documentation built with Mintify:

- **Getting Started**: Quick setup and installation guide
- **Mobile App**: Complete setup and AI analysis guide
- **Admin Dashboard**: Management interface overview
- **API Reference**: Backend integration details

### Running Documentation Locally

```bash
# Install Mintify
npm install -g mintlify

# Start documentation server
mintlify dev

# Or use npm script
npm run docs:dev
```

The documentation will be available at `http://localhost:3000`

## 🚀 Features

### Mobile App (React Native/Expo)
- **Smart Camera Interface**: Capture billboard images with real-time guidance
- **AI-Powered Analysis**: Automatic detection of size, placement, and structural violations
- **GPS Integration**: Precise location tagging and verification against permitted billboards
- **Gamification**: Points system, leaderboards, and user engagement features
- **Privacy-First**: Transparent data handling with user consent

### Admin Dashboard
- **Real-time Analytics**: Violation statistics and trends
- **Interactive Heatmap**: Geographic visualization of violation hotspots
- **Report Management**: Review, verify, and export violation reports
- **Regulatory Compliance**: Export functionality for municipal reporting

### Backend Services
- **Supabase Integration**: Real-time database and authentication
- **Edge Functions**: AI processing and external API integration
- **Scalable Architecture**: Modular design for easy scaling

## 🛠️ Technology Stack

- **Frontend**: React Native (Expo) with TypeScript
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **AI/ML**: Computer vision simulation with real-world integration points
- **Maps**: Location services and geographic data processing
- **Authentication**: Supabase Auth with email/password
- **Storage**: Supabase Storage for image uploads

## 📱 Mobile App Setup

### Prerequisites
- Node.js 18+ and npm
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Camera Permissions
The app requires camera and location permissions:
- Camera: For capturing billboard images
- Location: For GPS tagging and proximity verification

## 🗄️ Database Schema

### Tables
- **billboards**: Permitted billboard registry with licensing info
- **reports**: User-submitted violation reports with AI analysis
- **users**: User profiles with gamification stats

### Security
- Row Level Security (RLS) enabled on all tables
- User authentication required for data access
- Privacy-compliant data handling

## 🤖 AI Analysis Pipeline

### Violation Detection
1. **Size Analysis**: Compare billboard dimensions against permitted limits
2. **Placement Check**: Verify location compliance using GPS and map data
3. **Structural Assessment**: Detect damage, rust, or safety hazards
4. **Content Review**: Check for inappropriate or unauthorized content

### Confidence Scoring
- High (80%+): Immediate flagging recommended
- Medium (60-79%): Manual review suggested
- Low (<60%): Uncertain, requires additional validation

## 🎯 Gamification System

### Point Structure
- **Size Violation**: 50 points (high severity)
- **Placement Issue**: 25 points (medium severity)
- **Minor Issues**: 10 points (low severity)

### Achievements
- **First Reporter**: Submit your first violation report
- **Eagle Eye**: 90%+ verification rate on 10+ reports
- **Community Guardian**: Top 10 on monthly leaderboard

## 👨‍💼 Admin Dashboard

Access the admin dashboard at `/admin/index.html` for:
- Real-time violation statistics
- Geographic heatmap of reported violations
- Report management and verification tools
- Export functionality for regulatory compliance

### Key Metrics
- Total reports submitted
- Pending reviews
- Verification rates
- User engagement analytics

## 🔒 Privacy & Ethics

### Data Protection
- Minimal data collection (location + image only)
- No facial recognition or personal identification
- Transparent privacy policy and user consent
- Secure data transmission and storage

### Ethical Guidelines
- Focus on public safety and regulatory compliance
- Respect for private property rights
- No harassment or vigilante enforcement
- Professional reporting standards

## 🚀 Deployment

### Mobile App
```bash
# Build for production
expo build:web

# Deploy to app stores
expo build:ios
expo build:android
```

### Admin Dashboard
The admin dashboard is a static web application that can be deployed to any web server or CDN.

## 🔧 Configuration

### Environment Variables
Create a `.env` file with:
```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Map Integration
Configure Google Maps API for enhanced location services and violation mapping.

## 📊 Analytics & Reporting

### Municipal Reports
- Weekly violation summaries
- Geographic violation clusters
- Trend analysis and recommendations
- Compliance statistics

### Performance Metrics
- AI accuracy rates
- User engagement levels
- Report processing times
- System reliability metrics

## 🤝 Contributing

This app promotes civic engagement while respecting privacy and property rights. Contributions should maintain these core values while improving functionality and user experience.

## 📄 License

This project is designed for municipal use and civic engagement. Please ensure compliance with local regulations when deploying.