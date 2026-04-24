# BOXpad - Customer Support Inbox

A modern customer support inbox application built with **Next.js 16**, **React 19**, and **TypeScript**. This project implements a pixel-accurate reproduction of the provided Figma design featuring a multi-panel inbox layout with real-time API integration.

![BOXpad Screenshot](./screenshots/main-app.png)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd test-assesment

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Tailwind CSS v4** | Utility-first styling (all components) |
| **lucide-react** | Icon library |

## 🔌 APIs Used

| API | Endpoint | Usage |
|---|---|---|
| **DummyJSON** | `https://dummyjson.com/users?limit=10&skip=9` | Sidebar users list |
| **DummyJSON** | `https://dummyjson.com/users?limit=9` | Chat list conversations |
| **DummyJSON** | `https://dummyjson.com/comments?limit=8` | Chat messages |
| **DummyJSON** | `https://dummyjson.com/users/2` | Contact details panel |

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind v4 theme, animations & tokens
│   ├── layout.tsx           # Root layout with Inter font
│   └── page.tsx             # Main page (loading → dashboard)
├── components/              # Flat file structure — no nested folders
│   ├── LoadingScreen.tsx    # Animated splash with ring portal
│   ├── TopNav.tsx           # Top navigation bar
│   ├── Sidebar.tsx          # Inbox sidebar (fetches own data)
│   ├── ChatList.tsx         # Conversation list (fetches own data)
│   ├── ChatArea.tsx         # Message area (fetches own data)
│   ├── DetailsPanel.tsx     # Contact details (fetches own data)
│   └── SkeletonBlock.tsx    # Reusable skeleton primitives
├── hooks/
│   └── useApi.ts            # Generic API hook with loading/error
├── lib/
│   └── constants.ts         # Avatar colors & utility functions
└── types/
    └── index.ts             # TypeScript type definitions
```

## ✨ Features

### UI Implementation
- **Loading Screen**: Animated dark-themed splash with glowing ring portal, floating icons, and app preview card
- **Progressive Skeleton Loading**: Each section starts as skeleton; as its API data arrives, it animates (blur→clear + slide-up) into populated content
- **4-Panel Layout**: Sidebar, Chat List, Chat Area, and Details Panel
- **100% API-driven**: No static/hardcoded data — all content fetched from dummyjson.com

### Component Architecture
- **Reusable components** with clear separation of concerns
- **Tailwind CSS** utility classes for all styling — easy to maintain
- **TypeScript interfaces** for type-safe props
- **Custom hooks** for API data fetching

### API Integration
- **Loading states**: Skeleton/shimmer UI while data fetches
- **Error handling**: Graceful fallbacks when API calls fail
- **Data transformation**: Raw API responses mapped to app-specific types
- **Refetch capability**: Manual refetch support via custom hook

### Interactions
- **Collapsible sections**: Teams, Users, Channels in sidebar
- **Chat selection**: Click conversations to select (highlights with accent)
- **Search**: Filter conversations by name
- **Auto-scroll**: Chat area scrolls to latest message
- **Hover effects**: Smooth transitions on interactive elements
- **Phase transitions**: Loading → Skeleton → Ready with smooth animations

## 🎨 Design Decisions

1. **Tailwind CSS only**: All styling uses Tailwind utility classes for consistency and maintainability. Complex animations (ring glow, shimmer) are defined as custom keyframes in `globals.css` with Tailwind theme integration.

2. **Static + API data hybrid**: Chat messages use static data matching the Figma design for accuracy, while users and contact details are fetched from APIs to demonstrate integration skills.

3. **Phase-based loading**: Three-phase loading (splash → skeleton → ready) creates a premium feel while allowing API data to load in the background.

4. **Minimal dependencies**: Only `lucide-react` added beyond the Next.js starter. No unnecessary packages.

## 📝 Assumptions

- The Figma design shows a desktop-focused layout; the implementation prioritizes desktop viewport accuracy.
- Chat conversation messages are static to match the exact Figma conversation flow.
- User counts in the sidebar are randomly generated since no API provides this specific data.
- The "BOXpad" branding is used as the primary brand name based on the most prominent Figma screens.

## 📋 License

This project is for assessment purposes only.
