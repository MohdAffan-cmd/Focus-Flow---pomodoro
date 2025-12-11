# FocusFlow - Pomodoro Timer

A modern, minimalist Pomodoro timer application built with React and TypeScript. Designed for deep focus and productivity with a beautiful, distraction-free interface.

![FocusFlow Pomodoro Timer](https://img.shields.io/badge/React-19.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue) ![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)

## ✨ Features

- **Three Timer Modes**: Focus (50 min), Short Break (10 min), Long Break (20 min)
- **Beautiful UI**: Glassmorphism design with smooth animations
- **Dark/Light Theme**: Toggle between dark and light modes
- **Keyboard Shortcuts**: 
  - `Space` - Start/Pause timer
  - `Escape` - Reset timer
- **Sound Notifications**: Audio feedback when timer completes
- **Session History**: Track your focus sessions (UI ready)
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Privacy First**: No cookies, no tracking, no data storage

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Pomodoro

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **CSS3** - Modern styling with custom properties

## 📱 Usage

1. **Select a Mode**: Choose between Focus, Short Break, or Long Break
2. **Start Timer**: Click "Start" or press `Space`
3. **Control Timer**: Use Pause, Skip, or Reset buttons
4. **Theme Toggle**: Switch between dark and light modes via the header
5. **Keyboard Shortcuts**: Use Space and Escape for quick control

## 🎨 Design Philosophy

- **Minimalist**: Clean interface without distractions
- **Focus-Oriented**: Large, clear timer display
- **Modern Aesthetics**: Glassmorphism and smooth animations
- **Accessible**: Built with accessibility in mind

## 📝 Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Navigation and theme toggle
│   ├── Hero.tsx          # Hero section with CTA
│   ├── ModeTabs.tsx      # Timer mode selection
│   ├── TimerCard.tsx     # Main timer display
│   ├── ActionTabs.tsx    # Timer controls
│   └── FeatureCard.tsx  # Feature showcase cards
├── App.tsx              # Main application logic
├── App.css              # Global styles
└── main.tsx             # Entry point
```

## 🔮 Future Enhancements

- [ ] Local storage for session history
- [ ] Customizable timer durations
- [ ] Statistics and analytics
- [ ] Task management integration
- [ ] Export session logs
- [ ] PWA support

## 👨‍💻 Author

**Mohammad Affan**

- Built with 💚 using React and TypeScript
- Open-source friendly — feel free to adapt

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Design inspired by modern productivity apps
- Built for portfolio demonstration

---

Made with 💚 by Affan
