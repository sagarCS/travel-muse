# TravelMuse - AI-Powered Personalized Travel Discovery Platform

A stunning Next.js 14 application powered by **Contentstack** for headless CMS and **Contentstack Personalize** for delivering AI-powered personalized travel recommendations.

![TravelMuse Preview](https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200)

## 🌟 Features

- **AI-Powered Personalization**: Get travel recommendations tailored to your preferences
- **Beautiful Modern UI**: Distinctive design with warm terracotta and ocean color palette
- **Contentstack Integration**: Headless CMS for flexible content management
- **Personalize Edge SDK**: Real-time personalized content delivery
- **Responsive Design**: Optimized for all devices
- **Dynamic Content**: Destinations, guides, itineraries, and more

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Contentstack account (free tier available)

### Installation

1. **Clone and install dependencies**

```bash
cd DXP
npm install
```

2. **Configure environment variables**

Create a `.env.local` file:

```env
# Contentstack Configuration
CONTENTSTACK_API_KEY=your_api_key_here
CONTENTSTACK_DELIVERY_TOKEN=your_delivery_token_here
CONTENTSTACK_MANAGEMENT_TOKEN=your_management_token_here
CONTENTSTACK_ENVIRONMENT=development
CONTENTSTACK_REGION=us

# Contentstack Personalize Configuration (optional)
PERSONALIZE_PROJECT_UID=your_personalize_project_uid
PERSONALIZE_EDGE_API_URL=https://personalize-edge.contentstack.com

# Demo Mode (uses mock data when Contentstack is not configured)
DEMO_MODE=true
```

3. **Run in demo mode (no Contentstack required)**

```bash
npm run dev
```

The app works out of the box with mock data!

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Contentstack Setup

### 1. Create Content Types

Run the setup script to create all necessary content types:

```bash
npm run setup-contentstack
```

This creates:
- **Destination**: Travel destinations with details
- **Travel Guide**: In-depth travel guides
- **Activity**: Things to do
- **Accommodation**: Places to stay
- **Itinerary**: Day-by-day trip plans
- **Testimonial**: User reviews
- **Author**: Content creators

### 2. Seed Sample Content

Populate your stack with sample travel content:

```bash
npm run seed
```

### 3. Add Images

After seeding:
1. Go to Contentstack Assets
2. Upload images for each destination and guide
3. Link assets to your entries
4. Publish entries to make them live

## 🎨 Personalization with Contentstack

### Setting Up Personalize

1. **Enable Personalize** for your organization (contact Contentstack support)

2. **Create a Personalize Project** linked to your stack

3. **Define Attributes** for user segmentation:
   - `travel_style`: adventure, relaxation, cultural, luxury, etc.
   - `budget_range`: budget, mid-range, luxury, ultra-luxury
   - `interests`: beaches, mountains, food, history, etc.

4. **Create Audiences**:
   - Adventure Seekers
   - Relaxation Lovers
   - Cultural Explorers
   - Luxury Travelers
   - Budget Backpackers

5. **Build Experiences** with Entry Variants for personalized content

### Integration Architecture

```
┌─────────────────┐     ┌──────────────────┐
│   User Visits   │────▶│   Next.js App    │
│   TravelMuse    │     │   (SSR/Edge)     │
└─────────────────┘     └────────┬─────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
              ▼                  ▼                  ▼
    ┌─────────────────┐ ┌───────────────┐ ┌────────────────┐
    │  Contentstack   │ │  Personalize  │ │   User Data    │
    │    Delivery     │ │   Edge SDK    │ │   (Cookies)    │
    │      API        │ │               │ │                │
    └─────────────────┘ └───────────────┘ └────────────────┘
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **CMS**: Contentstack
- **Personalization**: Contentstack Personalize Edge SDK
- **Language**: TypeScript

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── destinations/       # Destinations pages
│   ├── guides/             # Travel guides
│   ├── itineraries/        # Trip itineraries
│   ├── personalize/        # Personalization wizard
│   └── page.tsx            # Home page
├── components/             # React components
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── FeaturedDestinations.tsx
│   └── ...
├── lib/                    # Utilities & integrations
│   ├── contentstack.ts     # Contentstack SDK setup
│   ├── personalize.ts      # Personalize integration
│   └── mock-data.ts        # Demo data
scripts/
├── seed-content.mjs        # Content seeding script
└── setup-content-types.mjs # Content type setup
```

## 🎯 Key Pages

| Page | Description |
|------|-------------|
| `/` | Home with hero, featured destinations, AI recommendations |
| `/destinations` | Browse all destinations with filters |
| `/destinations/[slug]` | Individual destination details |
| `/guides` | Travel guides and tips |
| `/itineraries` | Pre-planned trip itineraries |
| `/personalize` | AI-powered preference wizard |
| `/experiences` | Unique travel experiences (coming soon) |

## 🔧 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run setup-contentstack  # Create content types
npm run seed         # Seed sample content
```

## 📚 Documentation Links

- [Contentstack Documentation](https://www.contentstack.com/docs)
- [Contentstack Personalize](https://www.contentstack.com/docs/personalize)
- [Personalize Edge SDK](https://www.contentstack.com/docs/personalize/developer-guides/sdk/personalize-edge-sdk)
- [Next.js with Personalize](https://www.contentstack.com/docs/personalize/developer-guides/recommended-architecture-for-edge-and-ssr-personalization/setup-next-js-website-with-personalize-launch)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using [Contentstack](https://www.contentstack.com) and [Next.js](https://nextjs.org)
