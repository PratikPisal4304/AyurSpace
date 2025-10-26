# 🌿 AyurSpace

**Your Digital Ayurveda Companion**

A modern React Native mobile application that brings the ancient wisdom of Ayurveda to your fingertips. Identify medicinal plants, get personalized health recommendations, and discover traditional remedies.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

### 📚 Plant Encyclopedia

- Browse comprehensive database of Ayurvedic plants
- Detailed information on medicinal properties
- Dosha-specific plant recommendations
- Beautiful card-based interface

### 📸 Plant Scanner

- AI-powered plant identification
- Camera integration for real-time scanning
- Upload from gallery
- Instant results with detailed information

### 💬 AI Chat Assistant

- Conversational AI for Ayurvedic guidance
- Ask about plants, remedies, and doshas
- Suggested questions for easy start
- Message history tracking

### 🌿 Remedies Library

- Curated collection of traditional remedies
- Filter by category and health goals
- Step-by-step preparation instructions
- Ingredient lists with substitutes

### 👤 Personal Profile

- Dosha type assessment
- Save favorite plants and remedies
- Customizable settings
- Track your wellness journey

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.0.0
npm >= 9.0.0
expo-cli
```

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd AyurSpace
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npx expo start
```

4. **Run on device/emulator**

- Press `a` for Android
- Press `i` for iOS
- Scan QR code with Expo Go app

## 📱 Screenshots

[Add screenshots here]

## 🏗️ Project Structure

```
AyurSpace/
├── app/                    # App screens (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Encyclopedia screen
│   │   ├── camera.tsx     # Plant scanner
│   │   ├── chat.tsx       # AI chat
│   │   ├── remedies.tsx   # Remedies library
│   │   └── profile.tsx    # User profile
│   └── _layout.tsx        # Root layout
│
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/       # Common UI components
│   │   └── ui/           # Specific UI components
│   │
│   ├── modules/          # Feature modules
│   │   ├── camera/
│   │   ├── chat/
│   │   ├── encyclopedia/
│   │   ├── profile/
│   │   └── remedies/
│   │
│   ├── constants/        # App constants
│   │   ├── Colors.ts    # Color palette
│   │   └── Theme.ts     # Theme configuration
│   │
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   ├── store/           # State management (Zustand)
│   ├── services/        # API services
│   └── db/              # Database (SQLite)
│
├── assets/              # Static assets
│   ├── fonts/
│   └── images/
│
└── babel.config.js      # Babel configuration
```

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **UI Components**: Custom components with React Native
- **Icons**: @expo/vector-icons (Ionicons)
- **State Management**: Zustand (ready to integrate)
- **Database**: SQLite (ready to integrate)
- **Styling**: StyleSheet with custom design system

## 🎨 Design System

### Color Palette

```typescript
Primary Green: #22c55e    // Nature, health
Earth Tones: #eab308      // Warmth, tradition
Neutral Gray: #737373     // Balance, clarity
White: #ffffff           // Purity, space
```

### Typography

- **Title**: Bold, 28px
- **Heading**: Bold, 20px
- **Body**: Regular, 16px
- **Caption**: Regular, 14px

### Spacing

```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
```

## 📦 Key Dependencies

```json
{
  "@expo/vector-icons": "Latest",
  "@react-navigation/native": "Latest",
  "expo": "~52.0.0",
  "expo-router": "Latest",
  "react-native-safe-area-context": "Latest",
  "react-native-reanimated": "Latest"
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

## 🌟 Future Roadmap

- [ ] Real camera integration
- [ ] AI plant identification API
- [ ] AI chat backend integration
- [ ] User authentication
- [ ] Cloud synchronization
- [ ] Offline mode
- [ ] Push notifications
- [ ] Dosha assessment quiz
- [ ] Social sharing
- [ ] Multi-language support
- [ ] Accessibility improvements
- [ ] Dark mode
- [ ] Widget support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Pratik Pisal** - Initial work

## 🙏 Acknowledgments

- Ancient Ayurvedic practitioners and scholars
- Open source community
- Expo team for amazing tools
- React Native community

## 📞 Support

For support, email support@ayurspace.com or join our Slack channel.

## 🔗 Links

- [Documentation](docs/README.md)
- [API Reference](docs/API.md)
- [Features List](FEATURES.md)
- [Changelog](CHANGELOG.md)

---

Made with ❤️ and ancient wisdom

