# 🌿 AyurSpace

**Your Digital Ayurveda Companion**

A modern, feature-rich React Native mobile application that brings the ancient wisdom of Ayurveda to your fingertips. Identify medicinal plants with AI-powered scanning, get personalized health recommendations, discover traditional remedies, and explore comprehensive plant encyclopedia with stunning visuals.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-593D88?style=for-the-badge)

## ✨ Features

### 🏠 Holistic Dashboard

- **Personalized Wellness Metrics**: Track your wellness score, active remedies, and herbs grown
- **Dynamic Greeting**: Time-based personalized greetings
- **Quick Stats**: At-a-glance view of your Ayurvedic journey
- **Featured Content**: Daily tips, seasonal remedies, and plant highlights
- **Smart Recommendations**: Dosha-based suggestions

### 📚 Plant Encyclopedia (Discover)

- **30+ Ayurvedic Plants**: Comprehensive database with real images from Unsplash
- **Enhanced Plant Details**:
  - Parallax hero images with smooth scroll animations
  - Animated headers that appear on scroll
  - Growing status badges (Easy/Medium/Hard)
  - Interactive tabs: Overview, Uses, Preparation/Safety, Cultivation
  - Health benefits pills with color-coded doshas
  - Share functionality for plant information
  - Bookmark and "Add to My Herbs" features
- **Advanced Filtering**: Search by name, category, dosha type, difficulty, season
- **Beautiful Card Interface**: High-quality images with ratings and dosha indicators
- **Detailed Information**:
  - Scientific names, family, and English translations
  - Ayurvedic properties (taste, energy, effect, potency)
  - Medical uses with proper dosage instructions
  - Precautions and contraindications
  - Growing tips and harvest time
  - Seasonal suitability

### 📸 Advanced Plant Scanner

- **Dual Recognition System**:
  - **Cloud-based**: Google Cloud Vision API + Plant.id API integration
  - **Local Recognition**: Enhanced offline identification with 30+ plants
  - **Smart Toggle**: Switch between cloud and local modes
- **Multiple Input Methods**:
  - Live camera capture with flash support
  - Gallery image selection
  - Drag-and-drop support
- **Comprehensive Results**:
  - Confidence scores and match percentages
  - Detailed plant information
  - Similar plants suggestions
- **History Tracking**:
  - Recently scanned plants
  - Timestamps and identification methods
  - Quick access to previous scans
- **Share & Export**:
  - Export as PDF with full plant details
  - Share as text via messaging apps
  - Social media sharing
  - Email with attachments
  - Copy to clipboard
  - Generate plant care reports
- **Care Guide System**:
  - Growing conditions (sunlight, water, soil, temperature)
  - Propagation methods and harvesting tips
  - Common problems and solutions
  - Seasonal care instructions
  - Container gardening tips
  - Companion planting suggestions

### 💬 AI Chat Assistant

- **Conversational AI**: Get instant Ayurvedic guidance
- **Smart Suggestions**: Pre-populated questions for easy start
- **Context-Aware**: Understands follow-up questions
- **Message History**: Track your wellness conversations
- **Topics Covered**: Plants, remedies, doshas, diet, lifestyle
- **User-Friendly UI**: Modern chat interface with typing indicators

### 🌿 Comprehensive Remedies Library

- **45+ Traditional Remedies**: Curated collection from ancient texts
- **Smart Filtering**:
  - Search by name, ingredients, or ailments
  - Filter by category (Digestion, Immunity, Stress, Skin, etc.)
  - Difficulty level and preparation time
- **Detailed Instructions**:
  - Step-by-step preparation methods
  - Ingredient lists with quantities
  - Dosage and timing recommendations
  - Storage guidelines
- **Interactive Features**:
  - Bookmark favorite remedies
  - Mark as "Tried" with feedback
  - Share remedies with friends
  - Rate and review
- **Categories**:
  - Digestion & Gut Health
  - Immunity Boosters
  - Stress & Mental Wellness
  - Skin & Beauty Care
  - Respiratory Health
  - General Wellness

### 🌅 Wellness Hub

- **Daily Routines**: Seasonal Dinacharya guides
- **Dosha Balance Tips**: Personalized lifestyle recommendations
- **Yoga Integration**: Asanas for each dosha type
- **Meditation Guides**: Mindfulness practices
- **Seasonal Wisdom**: Ritucharya (seasonal routines)
- **Progress Tracking**: Monitor your wellness journey

### 👤 Enhanced Personal Profile

- **Dosha Assessment**:
  - Comprehensive quiz with 20+ questions
  - Detailed dosha breakdown (Vata, Pitta, Kapha percentages)
  - Personalized recommendations based on results
  - Visual dosha chart
- **Personal Information Management**:
  - Edit profile (name, email, phone)
  - Join date tracking
  - Profile statistics
- **Saved Collections**:
  - Bookmarked remedies with timestamps
  - Favorite plants library
  - Herbs you're growing
  - Recently viewed items
- **Activity Tracking**:
  - Remedies tried count
  - Plants scanned history
  - Wellness score
- **Settings & Preferences**:
  - Notification controls
  - Display preferences (dark mode ready)
  - Auto-backup settings
  - Language selection (EN/HI/MR)
  - Unit preferences (metric/imperial)
- **Health Goals Management**:
  - Set and track wellness objectives
  - Progress monitoring
  - Goal-based recommendations
- **Help & Support**:
  - In-app help center
  - Feedback submission
  - About information

### 🎨 Modern Drawer Navigation

- **Smooth Side Slide**: Elegant animation from left edge
- **Enhanced Design**:
  - Gradient backgrounds on navigation cards
  - Icon shadows matching theme colors
  - Descriptive text under each navigation item
  - Spring animations on press
- **Quick Access Section**: Fast shortcuts to Camera, Chat, and Wellness
- **Language Selector**: Switch between English, Hindi (हिंदी), and Marathi (मराठी)
- **Beautiful Branding**: Logo, tagline, and version information

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.0.0
npm >= 9.0.0
expo-cli >= 6.0.0
```

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/PratikPisal4304/AyurSpace.git
cd AyurSpace
```

2. **Install dependencies**

```bash
npm install
```

3. **Install required Expo packages**

```bash
npx expo install expo-linear-gradient
```

4. **Start the development server**

```bash
npx expo start
```

5. **Run on device/emulator**

- Press `a` for Android
- Press `i` for iOS
- Press `w` for Web
- Scan QR code with Expo Go app on your mobile device

### Environment Setup (Optional)

For full functionality with cloud services:

1. **Google Cloud Vision API** (for plant identification)

   - Create a Google Cloud project
   - Enable Vision API
   - Add API key to your environment

2. **Plant.id API** (for advanced plant recognition)
   - Sign up at plant.id
   - Get API key
   - Add to environment configuration

## 📱 Screenshots

[Add screenshots here]

## 🏗️ Project Structure

```
AyurSpace/
├── app/                    # App screens (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home/Dashboard screen
│   │   ├── discover.tsx   # Plant encyclopedia
│   │   ├── camera.tsx     # Advanced plant scanner
│   │   ├── chat.tsx       # AI chat assistant
│   │   ├── remedies.tsx   # Remedies library
│   │   ├── wellness.tsx   # Wellness hub
│   │   └── profile.tsx    # User profile & settings
│   ├── plant-detail.tsx   # Enhanced plant detail view
│   ├── remedy-detail.tsx  # Remedy detail view
│   ├── _layout.tsx        # Root layout with navigation
│   └── +not-found.tsx     # 404 error page
│
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/       # Common UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── CustomDrawer.tsx   # Enhanced side drawer
│   │   │   ├── BilingualText.tsx
│   │   │   ├── PlantCard.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── DoshaQuiz.tsx
│   │   └── ui/           # Specific UI components
│   │
│   ├── modules/          # Feature modules
│   │   ├── camera/       # Scanner module
│   │   ├── chat/         # Chat module
│   │   ├── encyclopedia/ # Plant details
│   │   ├── profile/      # Profile features
│   │   └── remedies/     # Remedies features
│   │
│   ├── constants/        # App constants
│   │   ├── Colors.ts     # Sacred color palette
│   │   ├── DesignTokens.ts  # Design system tokens
│   │   └── Theme.ts      # Theme configuration
│   │
│   ├── data/            # Static data
│   │   ├── plants.json  # 30+ plants with real images
│   │   ├── remediesData.ts  # 45+ remedies
│   │   ├── wellnessData.ts  # Wellness content
│   │   ├── doshaData.ts     # Dosha information
│   │   └── mockData.ts      # Mock data utilities
│   │
│   ├── services/        # Business logic & API services
│   │   ├── plantIdentification.ts  # AI identification
│   │   ├── shareService.ts         # Share functionality
│   │   └── plantCareService.ts     # Care guide generation
│   │
│   ├── store/           # State management (Zustand)
│   │   ├── useLanguageStore.ts  # i18n state
│   │   ├── useUserStore.ts      # User data
│   │   ├── usePlantsStore.ts    # Plants state
│   │   └── useRemediesStore.ts  # Remedies state
│   │
│   ├── i18n/            # Internationalization
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── en.json  # English
│   │       ├── hi.json  # Hindi (हिंदी)
│   │       └── mr.json  # Marathi (मराठी)
│   │
│   ├── db/              # Database configuration
│   │   ├── client.ts    # SQLite client
│   │   └── schema.ts    # Database schema
│   │
│   ├── types/           # TypeScript types
│   │   ├── index.ts     # Shared types
│   │   └── json.d.ts    # JSON module declarations
│   │
│   ├── hooks/           # Custom React hooks
│   │   └── useColorScheme.ts
│   │
│   └── utils/           # Utility functions
│       └── mockData.ts
│
├── assets/              # Static assets
│   ├── fonts/          # Custom fonts
│   └── images/         # App images
│
├── .github/            # GitHub configuration
├── docs/               # Documentation
│   ├── FEATURES.md
│   ├── SCANNER_COMPLETE.md
│   ├── STATE_MANAGEMENT.md
│   └── DESIGN_SYSTEM.md
│
├── app.json            # Expo configuration
├── tsconfig.json       # TypeScript configuration
├── babel.config.js     # Babel configuration
├── package.json        # Dependencies
└── README.md          # This file
```

## 🛠️ Tech Stack

### Core Technologies

- **Framework**: React Native 0.76+ with Expo SDK 54
- **Language**: TypeScript 5.3+
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand 4.5+ (lightweight & performant)
- **Database**: SQLite with expo-sqlite
- **Internationalization**: i18next + react-i18next

### UI & Styling

- **Components**: Custom React Native components
- **Icons**: @expo/vector-icons (Ionicons, MaterialCommunityIcons)
- **Animations**: React Native Animated API + Reanimated
- **Gradients**: expo-linear-gradient
- **Styling**: StyleSheet API with custom Design Tokens system

### Features & Services

- **Camera**: expo-camera + expo-image-picker
- **AI Integration**: Google Cloud Vision API + Plant.id API
- **Share**: Native Share API + expo-sharing
- **PDF Generation**: Custom PDF export functionality
- **Storage**: AsyncStorage for local data persistence
- **Safe Area**: react-native-safe-area-context

### Development Tools

- **Package Manager**: npm
- **Bundler**: Metro (Expo's default)
- **Type Checking**: TypeScript compiler
- **Code Quality**: ESLint (ready to configure)
- **Version Control**: Git + GitHub

## 🎨 Design System

### Sacred Color Palette

AyurSpace uses a carefully crafted color system inspired by Ayurvedic elements:

```typescript
// Primary Colors
Primary Green: #16a34a    // Growth, healing, nature
Tulsi (Sacred Basil): #16a34a
Neem Green: #15803d

// Secondary Colors
Saffron: #f97316         // Energy, vitality
Turmeric: #eab308        // Purification, warmth
Lotus Pink: #ec4899      // Beauty, enlightenment

// Neutral Tones
Earth Brown: #78716c     // Grounding, stability
Stone Gray: #737373      // Balance, clarity
Cream: #fafaf9          // Purity, space
White: #ffffff          // Clarity, peace

// Dosha Colors
Vata (Air): #60a5fa     // Light blue
Pitta (Fire): #f87171   // Warm red
Kapha (Earth): #4ade80  // Earth green
```

### Typography Scale

```typescript
xxxl: 36px   // Hero titles
xxl: 32px    // Major headings
xl: 28px     // Section headings
lg: 24px     // Subsections
base: 16px   // Body text
sm: 14px     // Secondary text
xs: 12px     // Captions, labels
```

### Spacing System

```typescript
xxxs: 2px    // Micro spacing
xxs: 4px     // Tight spacing
xs: 8px      // Small gaps
sm: 12px     // Compact spacing
md: 16px     // Standard spacing
lg: 24px     // Comfortable spacing
xl: 32px     // Large spacing
xxl: 40px    // Extra large
xxxl: 48px   // Maximum spacing
```

### Border Radius

```typescript
sm: 8px      // Small elements
base: 12px   // Default
md: 16px     // Cards
lg: 20px     // Large cards
xl: 24px     // Modal/drawer
full: 9999px // Pills/circles
```

### Component Patterns

- **Cards**: Elevated with subtle shadows, rounded corners
- **Buttons**: Solid primary, outlined secondary, text tertiary
- **Icons**: Consistent sizing (20px, 24px, 28px, 32px)
- **Animations**: Spring-based for natural feel (tension: 65, friction: 11)
- **Gradients**: Subtle overlays for depth and visual interest

## 📦 Key Dependencies

```json
{
  "expo": "~54.0.19",
  "react": "18.3.1",
  "react-native": "0.76.5",
  "expo-router": "~4.0.14",

  "zustand": "^4.5.0",
  "i18next": "^23.17.0",
  "react-i18next": "^15.1.3",

  "expo-linear-gradient": "~14.0.1",
  "expo-camera": "~16.0.9",
  "expo-image-picker": "~16.0.3",
  "expo-sharing": "~13.0.0",

  "@react-native-async-storage/async-storage": "^2.1.0",
  "expo-sqlite": "~15.0.3",

  "@expo/vector-icons": "^14.0.4",
  "react-native-safe-area-context": "4.12.0",
  "react-native-reanimated": "~3.16.4",

  "typescript": "~5.3.3"
}
```

### Development Dependencies

```json
{
  "@babel/core": "^7.25.2",
  "@types/react": "~18.3.12",
  "@types/react-native": "^0.73.0"
}
```

## 🔧 Configuration

### Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
@/components/*  → src/components/*
@/constants/*   → src/constants/*
@/modules/*     → src/modules/*
@/types/*       → src/types/*
@/utils/*       → src/utils/*
```

Configured in:

- `tsconfig.json` (TypeScript)
- `babel.config.js` (Metro bundler)

## 🧪 Testing

```bash
# Run tests (to be implemented)
npm test

# Run linter
npm run lint

# Type checking
npm run type-check
```

## 📝 Development Guidelines

### Code Style

- Use TypeScript for all new files
- Follow React hooks best practices
- Use functional components
- Implement proper error handling
- Add comments for complex logic

### Component Structure

```typescript
// Imports
import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Types
interface Props {
  title: string;
}

// Component
export const MyComponent: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    // styles
  },
});
```

## 🌟 Feature Highlights

### State Management

- **Zustand Stores**: Lightweight state management for plants, remedies, user data, and language
- **AsyncStorage Integration**: Persistent data across app sessions
- **Optimized Re-renders**: Selector-based subscriptions for performance

### Animations & Interactions

- **Smooth Transitions**: Spring animations for natural feel
- **Parallax Effects**: Immersive scrolling experiences
- **Interactive Feedback**: Scale, fade, and slide animations
- **Gesture Support**: Swipe, press, and scroll gestures

### Accessibility

- **Screen Reader Support**: Proper labels and hints
- **Color Contrast**: WCAG AA compliant
- **Touch Targets**: Minimum 44x44pt for all interactive elements
- **Keyboard Navigation**: Full keyboard support (web)

### Performance Optimizations

- **Lazy Loading**: Components load on demand
- **Image Optimization**: Cached with proper sizing
- **Memoization**: React.memo and useMemo for expensive computations
- **Native Driver**: Hardware-accelerated animations

### Internationalization (i18n)

- **3 Languages**: English, Hindi (हिंदी), Marathi (मराठी)
- **RTL Support Ready**: Prepared for right-to-left languages
- **Dynamic Switching**: Change language without app restart
- **Persistent Preference**: Language choice saved locally

## 🌟 Future Roadmap

### Phase 1 (Q1 2025) ✅ Completed

- [x] Core app architecture with Expo Router
- [x] Plant encyclopedia with 30+ plants
- [x] Advanced plant scanner with dual recognition
- [x] AI chat assistant interface
- [x] Comprehensive remedies library
- [x] Enhanced user profile with dosha quiz
- [x] Side drawer navigation with animations
- [x] State management with Zustand
- [x] Multi-language support (EN/HI/MR)
- [x] Share & export functionality
- [x] Plant care guide system

### Phase 2 (Q2 2025) 🚧 In Progress

- [ ] Backend API integration
- [ ] Real AI chat with GPT/Claude
- [ ] User authentication (OAuth, Email)
- [ ] Cloud synchronization
- [ ] Push notifications
- [ ] Social features (follow, community)
- [ ] Advanced dosha tracking
- [ ] Personalized recommendations engine

### Phase 3 (Q3 2025) 📋 Planned

- [ ] AR plant identification
- [ ] Voice assistant integration
- [ ] Video tutorials for remedies
- [ ] Wellness program builder
- [ ] Ayurvedic diet planner
- [ ] Sleep & meditation tracker
- [ ] Marketplace for authentic products
- [ ] Connect with Ayurvedic practitioners

### Phase 4 (Q4 2025) 🔮 Future

- [ ] Wearable device integration
- [ ] Advanced analytics dashboard
- [ ] Offline mode with full functionality
- [ ] Widget support (iOS & Android)
- [ ] Apple Watch & Wear OS apps
- [ ] Family health tracking
- [ ] Research collaboration platform
- [ ] API for third-party developers

## 🤝 Contributing

Contributions are welcome! We appreciate your interest in improving AyurSpace.

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Make your changes**
   - Follow the coding standards
   - Add comments for complex logic
   - Update documentation as needed
4. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
5. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
6. **Open a Pull Request**
   - Describe your changes in detail
   - Link any related issues
   - Add screenshots for UI changes

### Contribution Guidelines

- **Code Style**: Follow TypeScript best practices
- **Commits**: Use conventional commits (feat, fix, docs, etc.)
- **Testing**: Test on both iOS and Android
- **Documentation**: Update README and inline docs
- **Performance**: Ensure no performance regressions

### Areas to Contribute

- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- 🌐 Translations
- ♿ Accessibility improvements
- ⚡ Performance optimizations

## � Authors & Credits

### Development Team

- **Pratik Pisal** - _Lead Developer_ - [@PratikPisal4304](https://github.com/PratikPisal4304)

### Special Thanks

- Ancient Ayurvedic practitioners and scholars for preserving timeless wisdom
- [Unsplash](https://unsplash.com) photographers for beautiful plant images
- Open source community for amazing tools and libraries
- Expo team for excellent developer experience
- React Native community for continuous innovation

### Image Credits

All plant images sourced from Unsplash with proper attribution:

- High-quality, royalty-free botanical photography
- Professional nature photographers worldwide

## 🙏 Acknowledgments

- **Charaka Samhita** & **Sushruta Samhita** - Ancient Ayurvedic texts
- **National Institute of Indian Medical Heritage (NIIMH)** - Research resources
- **Ayush Ministry, Government of India** - Guidelines and standards
- **Traditional Ayurvedic practitioners** - Knowledge sharing
- **Botany experts** - Plant identification guidance

## 📞 Support & Contact

### Get Help

- 📧 Email: pratikpisal4304@gmail.com
- 💬 Issues: [GitHub Issues](https://github.com/PratikPisal4304/AyurSpace/issues)
- 📖 Documentation: [Wiki](https://github.com/PratikPisal4304/AyurSpace/wiki)

### Community

- 🌟 Star this repo if you find it helpful
- 🐦 Follow for updates
- 💬 Share your feedback

## 🔗 Important Links

- 📱 [Live Demo](https://expo.dev/@pratikpisal/ayurspace) _(coming soon)_
- 📚 [Full Documentation](./docs/README.md)
- 🎨 [Design System](./DESIGN_SYSTEM.md)
- 🚀 [Feature List](./FEATURES.md)
- 📸 [Scanner Guide](./SCANNER_COMPLETE.md)
- 🔄 [State Management](./STATE_MANAGEMENT.md)
- 📝 [Changelog](./CHANGELOG.md) _(coming soon)_
- 🐛 [Known Issues](https://github.com/PratikPisal4304/AyurSpace/issues)

## ⚖️ Legal & Disclaimer

### Medical Disclaimer

> **Important**: AyurSpace is for educational and informational purposes only. It is not intended to diagnose, treat, cure, or prevent any disease. Always consult with a qualified Ayurvedic practitioner or healthcare provider before starting any new health regimen, herbal supplement, or treatment.

### License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### Privacy

- We respect your privacy
- No data is collected without consent
- All user data stored locally
- Optional cloud sync (coming soon) with encryption

### Usage Rights

- Free for personal use
- Educational use permitted
- Commercial use requires attribution
- Modifications must maintain license

---

<div align="center">

### Made with ❤️ and ancient wisdom

**AyurSpace** - Bridging traditional Ayurveda with modern technology

[⬆ Back to Top](#-ayurspace)

</div>
