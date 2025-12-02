<<<<<<< HEAD
# LunaLunch — Night-Shift Meal Delivery Prototype
*A front-end UX prototype for overnight healthcare teams.*

---

## Overview

LunaLunch is an interactive front-end prototype demonstrating how a night-shift meal subscription service could function inside a hospital setting. It models the UX journey for staff without requiring any backend logic, authentication, or database integration.

The prototype includes:

- Landing page  
- Sign-in screen  
- Multi-step meal selection wizard  
- Final confirmation screen  

Its purpose is to communicate the concept, navigation, and interface design—not to serve as a production system.

---

## Project Goals

- Present the service concept clearly  
- Demonstrate the full user journey with no backend dependencies  
- Provide a deployable front-end demo for stakeholder evaluation  
- Establish a foundation that can later expand into a full application  

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| UI Framework | React 18 | Component and state logic |
| Bundler | Vite | Fast development & optimized builds |
| Routing | React Router | Multi-page flows |
| Styling | Custom CSS | Theme, gradients, card layouts |
| Deployment | (Optional) Vercel or GitHub Pages | Hosting the prototype |

All UI components are custom-coded.

---

## React + Vite (Template Information)

This project uses the standard **React + Vite** setup.  
Vite provides HMR, fast refresh, and a minimal ESLint configuration.

Two official plugins are available:

- `@vitejs/plugin-react` — uses Babel (or oxc through rolldown-vite)  
- `@vitejs/plugin-react-swc` — uses SWC

### React Compiler  
Not enabled due to performance impact. Installation guide:  
https://react.dev/learn/react-compiler/installation

### ESLint Configuration  
For production apps, TypeScript with type-aware lint rules is recommended:  
https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts

---

## Project Structure

```
lunalunch/
├── src/
│ ├── components/ # Shared layout + UI components
│ ├── pages/ # Landing, Sign-in, Wizard flows
│ ├── assets/ # Images, logos, GIFs
│ ├── styles.css # Full application theme
│ ├── App.jsx # Routing configuration
│ └── main.jsx # App bootstrap
├── index.html
├── package.json
└── vite.config.js
```


---

## Running the Prototype Locally

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Local URL
```
http://localhost:5173
```

### User Flows

#### 1. Landing Page
- Service decription
- Benefits for overnight healthcare workers
- Call-to-action buttons

#### 2. Sign-In Screen
- Mock SSO-style login
- No real authentication logic

#### 3. Meal Wizard
Step-by-step flow:
1. Choose delivery window (12-hour time format)
2. Select main meal
3. Select add-ons
4. Review order


#### 4. Confirmation Screen
Displays selected:
- Delivery window
- Meal
- Add-ons

### Visual Design Principles
Theme intended for tired night-shift uses
- Deep blues and violets
- Soft lighting and glow accents
- Starfield overlay
- Rounded, low-contrast card edges
- Minidalistic text hierarchy

### Future Development (Optional)
Potential enhancements:
- Backend API integration
- Staff authentication (hospital SSO or badge)
- Admin dashboard
- Real order submission & tracking
- Notifications
- Persistent user profiles

### License
Prototype is provided for conceptual and demonstation purposes only.
Not intended for production deployment without futher engineering.

### Credits
**Author** Yusuf Osmanzai  



