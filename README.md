# FinLens - Smart Financial Management Platform

A futuristic, full-stack responsive web application for student loan management and financial wellness tracking.

## Features

### 1. Dashboard (Home Page)
- Animated circular progress chart showing total student loan balance and percentage cleared
- Time-series chart tracking debt payoff progress over time
- Monthly payment display with color-coded status indicators (green for on-time, orange for pending)
- Financial Wellness Score with dynamic color transitions (red→yellow→green) based on repayment trends
- Quick action buttons for common tasks

### 2. Budget Allocator & Transaction Manager
- Automatic 50/30/20 budget allocation system
- Interactive budget cards with real-time balance tracking
  - Needs (50%)
  - Wants (30%)
  - Savings (20%)
- Smart transaction categorization with emoji icons
- Weekly spending heatmap chart
- Real-time budget alerts when limits are near
- Transaction filtering by category

### 3. Opportunities Hub
- Card grid displaying scholarships, grants, mentorships, and part-time jobs
- Advanced filtering by type, income potential, and eligibility
- AI-powered matching system showing top 3 best-fit opportunities
- Match score badges (color-coded by percentage)
- Application tracking with confetti celebrations
- Search functionality

### 4. User Profile Page
- Editable personal information with validation
- Financial goals tracking with progress bars
- Visual loan payment timeline with milestones
- Dark/light mode toggle with smooth animations
- Notification preferences
- Connected accounts management
- Security settings (2FA, password management)

### 5. AI Financial Coach Chatbot ⚡ **POWERED BY CLAUDE API**
- **Real AI Integration**: Uses Claude 3.5 Sonnet via Anthropic API
- **Personalized Responses**: AI has access to your complete financial profile
- **Context-Aware Conversations**: Maintains conversation history for natural dialogue
- Intelligent help with:
  - Budget planning and analysis
  - Debt payoff strategies
  - Savings recommendations
  - Investment basics
  - Credit score improvement
  - Opportunity matching
- Quick question buttons
- Real-time typing indicators
- Message history with timestamps
- Automatic fallback to mock responses if API fails

## Design Features

- **Glassmorphism UI**: Modern frosted glass effect with backdrop blur
- **Glowing Gradients**: Smooth color transitions using cyan, purple, and pink
- **Smooth Animations**: Powered by Framer Motion
- **Confetti Celebrations**: Achievement rewards using canvas-confetti
- **Responsive Design**: Mobile-first approach with optimized layouts
- **Futuristic Theme**: Animated background with floating gradient orbs
- **Custom Scrollbars**: Gradient-styled scrollbars
- **Neumorphism Effects**: Soft shadows and depth

## Tech Stack

- **Frontend**: React 19
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Charts**: Chart.js + React-Chartjs-2
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Effects**: Canvas Confetti
- **AI**: Anthropic Claude API (Claude 3.5 Sonnet)
- **Build Tool**: Vite
- **Fonts**: Inter & Outfit (Google Fonts)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory and add your Claude API key:
```env
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

**Note**: The AI chatbot will work with real Claude API responses when the API key is configured. If the API is unavailable, it automatically falls back to intelligent mock responses.

## Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
FinLens/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Main header with net worth counter
│   │   ├── Navigation.jsx      # Sidebar & mobile navigation
│   │   ├── GlassCard.jsx       # Reusable glassmorphic card
│   │   └── AIChatbot.jsx       # Claude-powered AI chatbot
│   ├── pages/
│   │   ├── Dashboard.jsx       # Home page with charts
│   │   ├── BudgetManager.jsx   # Budget tracking & transactions
│   │   ├── OpportunitiesHub.jsx # Scholarships & opportunities
│   │   └── Profile.jsx         # User settings & timeline
│   ├── utils/
│   │   ├── mockData.js         # Financial data
│   │   └── claudeAPI.js        # Claude API integration
│   ├── hooks/
│   │   └── useTheme.js         # Dark/light mode hook
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── .env                        # Environment variables (API key)
├── .gitignore                  # Git ignore rules
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Key Features Breakdown

### Dashboard Metrics
- Total loan balance: $45,000
- Amount cleared: $12,000 (26.7%)
- Monthly payment: $450
- Financial wellness score: 72/100
- Net worth tracking with animated counter

### Budget Allocation
- Monthly income: $2,500
- Needs: $1,250 (50%)
- Wants: $750 (30%)
- Savings: $500 (20%)
- Real-time spending tracking
- Alert system at 80% budget usage

### Opportunities
- 8 opportunities available
- Match scores from 65% to 95%
- Total value: $20,800+ in scholarships/grants
- Part-time job listings
- Mentorship programs

### AI Coach Capabilities
- Budget analysis
- Debt payoff strategies
- Savings recommendations
- Opportunity matching
- Financial literacy education
- Personalized insights

## Color Palette

- Primary Cyan: #06b6d4
- Primary Purple: #8b5cf6
- Primary Pink: #ec4899
- Success Green: #10b981
- Warning Orange: #f59e0b
- Danger Red: #ef4444
- Background: Slate 950 with gradient overlays

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Lazy loading for route-based code splitting
- Optimized chart rendering
- Debounced search and filter operations
- Efficient React re-rendering with proper memoization
- Responsive images and assets

## Future Enhancements

- Integration with real financial APIs (Plaid, Yodlee)
- Real-time notifications
- Multi-user support
- Data export functionality
- Advanced analytics dashboard
- Mobile app (React Native)
- Social features (community, mentorship matching)
- Machine learning for spending predictions

## License

MIT

## Author

Built with Claude Code
