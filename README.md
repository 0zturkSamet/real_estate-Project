# 🏠 RealTor - Modern Real Estate Platform

A full-stack real estate application built with Next.js 15, TypeScript, and PostgreSQL. Browse, search, and explore properties for rent or sale with a modern, responsive interface.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![Prisma](https://img.shields.io/badge/Prisma-6.1-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-316192)

## ✨ Features

- 🔍 **Advanced Property Search** - Filter by price, location, rooms, amenities, and more
- 🏡 **Property Listings** - Browse properties for rent or sale with detailed information
- 📱 **Responsive Design** - Mobile-first design using Chakra UI
- 🎨 **Modern UI/UX** - Clean, intuitive interface with smooth animations
- 🔐 **Type-Safe** - Full TypeScript implementation for better code quality
- 📊 **Database Integration** - PostgreSQL with Prisma ORM for scalability
- 🐳 **Docker Support** - Containerized PostgreSQL for easy development
- ✅ **Testing Ready** - Jest and React Testing Library configured
- 🎯 **SEO Optimized** - Proper meta tags and static generation where possible

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (Pages Router)
- **Language**: TypeScript 5.7
- **UI Library**: Chakra UI 2.10
- **State Management**: React Hooks
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: React Icons
- **HTTP Client**: Axios

### Backend & Database
- **Database**: PostgreSQL 16
- **ORM**: Prisma 6.1
- **API**: RapidAPI (Bayut Real Estate API)
- **Container**: Docker & Docker Compose

### Developer Tools
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Testing**: Jest + React Testing Library
- **Type Checking**: TypeScript Compiler
- **Version Control**: Git

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- **Docker** and **Docker Compose** (for database)
- **Git**

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd real_estate-Project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your RapidAPI key:

```env
# RapidAPI Configuration
# Get your API key from: https://rapidapi.com/apidojo/api/bayut
NEXT_PUBLIC_RAPIDAPI_KEY=your_api_key_here
RAPIDAPI_HOST=bayut.p.rapidapi.com

# Database (PostgreSQL via Docker)
DATABASE_URL="postgresql://realestate_user:realestate_password@localhost:5432/realestate_db?schema=public"
```

> **Note**: Sign up at [RapidAPI](https://rapidapi.com/apidojo/api/bayut) to get your free API key for the Bayut Real Estate API.

### 4. Start the PostgreSQL database

```bash
npm run docker:up
```

This will start a PostgreSQL container using Docker Compose.

### 5. Set up the database schema

```bash
npm run db:push
```

This will create the necessary tables in your PostgreSQL database using Prisma.

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run tests in watch mode |
| `npm run test:ci` | Run tests in CI mode |
| `npm run docker:up` | Start Docker containers |
| `npm run docker:down` | Stop Docker containers |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:studio` | Open Prisma Studio (database GUI) |
| `npm run db:generate` | Generate Prisma Client |

## 🗂️ Project Structure

```
real_estate-Project/
├── components/          # React components
│   ├── Footer.tsx
│   ├── ImageScrollBar.tsx
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── Property.tsx
│   └── SearchFilters.tsx
├── lib/                 # Shared libraries
│   └── prisma.ts        # Prisma client instance
├── pages/               # Next.js pages
│   ├── api/             # API routes
│   ├── property/        # Property detail pages
│   ├── _app.tsx         # Custom App component
│   ├── index.tsx        # Home page
│   └── search.tsx       # Search page
├── prisma/              # Prisma schema and migrations
│   └── schema.prisma
├── public/              # Static files
├── styles/              # Global styles
├── utils/               # Utility functions
│   ├── fetchApi.ts      # API fetching utilities
│   └── filterData.ts    # Filter configuration
├── .env.example         # Environment variables template
├── .env.local           # Environment variables (gitignored)
├── docker-compose.yml   # Docker configuration
├── next.config.js       # Next.js configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## 🗄️ Database Schema

The application uses PostgreSQL with Prisma ORM. Key models:

- **User**: User accounts
- **Favorite**: Saved properties for users
- **PropertyView**: Track property view counts

To view and edit your database visually:

```bash
npm run db:studio
```

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_RAPIDAPI_KEY` | RapidAPI key for Bayut API | ✅ Yes |
| `RAPIDAPI_HOST` | RapidAPI host (default: bayut.p.rapidapi.com) | ✅ Yes |
| `DATABASE_URL` | PostgreSQL connection string | ✅ Yes |

## 🧪 Testing

Run the test suite:

```bash
# Watch mode
npm run test

# CI mode (single run)
npm run test:ci
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add your environment variables
4. Deploy!

For the database, consider using:
- [Supabase](https://supabase.com) (Free PostgreSQL)
- [Railway](https://railway.app) (Free tier available)
- [Neon](https://neon.tech) (Serverless PostgreSQL)

## 🎨 Customization

### Changing the Color Scheme

Edit the Chakra UI theme in `pages/_app.tsx`:

```typescript
<ChakraProvider theme={customTheme}>
```

### Adding New Filters

Add new filter options in `utils/filterData.ts`.

### Modifying the Database Schema

1. Edit `prisma/schema.prisma`
2. Run `npm run db:push` to apply changes

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Quality

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety

Run all checks:

```bash
npm run lint
npm run type-check
npm run format
```

## 🐛 Troubleshooting

### Database Connection Issues

If you can't connect to the database:

```bash
# Stop and remove containers
npm run docker:down

# Start fresh
npm run docker:up

# Push schema again
npm run db:push
```

### API Rate Limiting

If you hit rate limits with RapidAPI:
- The free tier has limited requests
- Consider upgrading your plan
- Implement caching for frequently accessed data

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [RapidAPI Bayut API](https://rapidapi.com/apidojo/api/bayut)

## 📄 License

This project is licensed under the MIT License.

## 🌟 Acknowledgments

- Property data provided by [Bayut](https://www.bayut.com) via RapidAPI
- UI components from [Chakra UI](https://chakra-ui.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons)

---

**Happy Coding!** 🚀
