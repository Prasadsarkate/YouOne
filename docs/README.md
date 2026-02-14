# ChatYou - Premium Video Chat Platform

ChatYou is a modern, feature-rich random video chat application built with React, TypeScript, and Supabase. It connects users globally for spontaneous conversations and offers premium features for creators and power users.

## Features

- **Random Video Chat**: Connect with strangers instantly in 1-on-1 video calls.
- **Group Chat**: Create or join group video rooms with multiple participants.
- **Matching Preferences**: Filter matches by interests and language.
- **Premium Features**:
    - **Gender Filter**: Priority matching based on gender (Premium only).
    - **Ad-free Experience**: Enjoy uninterrupted chatting.
- **Creator Program**:
    - Monetize your presence with subscriptions.
    - Creator Dashboard for earnings and analytics.
- **Secure & Private**: WebRTC for peer-to-peer connections and strict privacy policies.
- **Hindi UI Support**: Fully localized interface for Hindi-speaking users.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL, Auth, Realtime)
- **WebRTC**: PeerJS for video/audio streaming
- **State Management**: React Context API
- **UI Components**: Radix UI, Lucide Icons

## Getting Started

### Prerequisites

- Node.js (v20+)
- npm (v10+)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd ChatYou
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add your Supabase credentials:
    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

## Project Structure

```
d:/projects/ChatYou/
├── src/
│   ├── components/       # Reusable UI components
│   ├── config/           # App configuration (Feature flags, constants)
│   ├── contexts/         # Global state (Auth, User, Matching)
│   ├── db/               # Supabase client and API functions
│   ├── hooks/            # Custom React hooks
│   ├── locales/          # i18n translation files
│   ├── pages/            # Application pages/routes
│   ├── lib/             # Utilities and helper functions
│   └── types/            # TypeScript type definitions
├── public/               # Static assets
└── ...
```

## Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
