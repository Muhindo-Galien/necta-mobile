# Nectar App

A React Native mobile application built with Expo, TypeScript, and Tailwind CSS using Native Tailwind.

## 🚀 Features

- **Modern Architecture**: Built with React Native and Expo
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework with Native Tailwind
- **Clean Code**: Follows React Native best practices and patterns
- **Responsive Design**: Optimized for various screen sizes

## 🛠 Tech Stack

- React Native
- Expo
- TypeScript
- Tailwind CSS
- Native Tailwind
- React Native SVG

## 📱 Screens

- **Login Screen**: Clean authentication interface with Google sign-in

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd necta-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

### Running the App

- **iOS**: `npm run ios`
- **Android**: `npm run android`
- **Web**: `npm run web`

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## 🎨 Styling

This project uses Tailwind CSS with Native Tailwind for styling. The configuration is in `tailwind.config.js`.

## 🔧 Configuration Files

- `babel.config.js` - Babel configuration with Native Tailwind
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `metro.config.js` - Metro bundler configuration
- `app.json` - Expo app configuration

## 📝 Development

### Adding New Components

1. Create your component in `src/components/`
2. Export it from the components index file
3. Use TypeScript interfaces for props

### Adding New Screens

1. Create your screen in `src/screens/`
2. Add proper navigation if needed
3. Follow the existing screen structure

## 🚀 Building for Production

```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```

## 🤝 Contributing

1. Follow the existing code style
2. Use TypeScript for all new code
3. Add proper types and interfaces
4. Test on both iOS and Android

## 📄 License

This project is licensed under the MIT License.
