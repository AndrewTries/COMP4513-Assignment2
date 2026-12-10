# COMP 4513 Assignment 2

Art Dashboard is a React single-page application for browsing galleries, artists, and paintings. It also provides filtering, sorting, item favouriting and painting details.

## Links

- **Live application:** [Firebase Hosting](https://assignment-2-4bfcd.web.app/)
- **Server API:** [Render API](https://comp4513-assignment1-4lpi.onrender.com/)
- **API server source:** [COMP4513-Assignment1](https://github.com/AndrewTries/COMP4513-Assignment1)
- **Frontend repository:** [COMP4513-Assignment2](https://github.com/AndrewTries/COMP4513-Assignment2)

## Built With

### Dependancies
- **[React](https://react.dev/)** - User interface
- **[Vite](https://vite.dev/)** - Frontend build tool   
- **[Typescript](https://www.typescriptlang.org/)** - Programming Langauge  
- **[Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite)** - CSS Framework for styling        
- **[shadcn](https://ui.shadcn.com/docs/installation)** - Prebuilt UI Widgets   
- **[React Router](https://reactrouter.com/start/declarative/routing)** - Routing (Declarative)
- **[React Leaflet](https://react-leaflet.js.org/docs/start-setup/)** - Map display           
- **[Zustand](https://zustand.docs.pmnd.rs/)** - State Management  
- **[Render](https://render.com/)** - Assignment 1 API hosting
- **[Firebase](https://console.firebase.google.com/)** - Application hosting
- **[Cloudinary](https://cloudinary.com/)** - Painting and artist images

Data is retrieved from the hosted Assignment 1 Node API rather than directly from Supabase.

## Running Locally

```bash
npm install
npm run dev
```

Create the production build with:

```bash
npm run build
```