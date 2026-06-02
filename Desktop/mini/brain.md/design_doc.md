# Design Document: Street Fleece (Luxury x Streetwear)

## 1. Project Overview
- **Brand Name:** Street Fleece
- **Vibe:** Luxury x Streetwear Hybrid (Amiri-inspired: high-end textures, raw edges, clean layouts).
- **Core Goal:** A professional, secure e-commerce platform with a high-end feel and seamless user experience.

## 2. Technical Stack (Modern Web)
- **Framework:** React 19 (Latest)
- **Styling:** Tailwind CSS (for speed and consistency)
- **State Management:** React Context API or Zustand (for Cart/Auth)
- **Authentication:** Google OAuth 2.0 (using Firebase Auth or NextAuth/Auth.js)
- **Icons:** Lucide-react (Premium-look icons)
- **Routing:** React Router
- **Security:** Secure storage for client data, protected routes, and input validation.

## 3. Visual Strategy (Amiri Inspiration)
- **Palette:** Deep Black, Crisp White, and "Grit" accents (Slate/Charcoal).
- **Typography:** Bold, uppercase sans-serif for headings (Street) + Elegant serif/sans-serif for body (Luxury).
- **Hero:** High-resolution video or wide-angle editorial shot.
- **Interactions:** "Hidden" navigation that appears on scroll, smooth parallax, and sophisticated transitions.

## 4. Site Structure & Navigation
- **Global Nav:** Logo (Center), Shop, Collections, About, Contact, Search, Cart, Account.
- **Pages:**
  - **Home:** Editorial layout with featured "Street Fleece" collections.
  - **Shop All:** Dynamic filtering system.
    - *Categories:* Hoodies, Caps, Singlets, Boxers, Joggers, Beanies, Shirts, Summer Shorts.
  - **Product Page:** High-detail view with size selection and "Luxury Specs".
  - **Auth:** Login/Create Account with Google Integration.
  - **Cart:** Side-drawer with real-time price calculation.

## 5. Implementation Roadmap (The "Stages")

### Stage 1: Foundation & Architecture
- Initialize React 19 + Tailwind CSS.
- Set up folder structure (Components, Pages, Hooks, Context, Assets).
- Configure Global Theme (Colors, Fonts).

### Stage 2: Navigation & Core Layout
- Build Responsive Navbar (Mobile-first).
- Create Footer with brand info.
- Implement the "Amiri-style" Hero section.

### Stage 3: The Shop & Product System
- Create Mock Data for all categories (Hoodies to Boxers).
- Build the "Shop All" page with the requested Category Filtering (No dropdowns, clean selection tabs).
- Implement Product Cards with hover effects.

### Stage 4: Cart & State Management
- Set up Cart Context.
- Implement Add/Remove/Update logic.
- Real-time total calculation.

### Stage 5: Security & Authentication
- Integrate Google Account login.
- Build Login/Account UI.
- Secure private user data views.

### Stage 6: Pages & Refinement
- About Us, Contact Us, and FAQ pages.
- Final polish: Responsive testing across all devices, animations, and SEO.

## 6. Feedback
- Does this stage-by-stage breakdown work for you?
- Should I start with **Stage 1: Foundation & Architecture**?
