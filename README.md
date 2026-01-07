# React Learning Project

Welcome! This is your optimized React starter project built with Vite. It's set up with best practices for beginners.

## Getting Started

### Run the Development Server
```bash
npm run dev
```
Then open the URL shown in your terminal (usually `http://localhost:5173`)

The page will automatically reload when you make changes!

## Project Structure

```
├── src/
│   ├── components/     # Put your React components here
│   ├── App.jsx         # Main App component - start editing here!
│   ├── App.css         # Styles for App component
│   ├── main.jsx        # Entry point (don't need to touch this)
│   └── index.css       # Global styles
├── public/             # Static files (images, fonts, etc.)
├── index.html          # HTML template
└── package.json        # Project dependencies and scripts
```

## Available Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Starts development server with hot reload |
| `npm run build` | Creates optimized production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code for errors and style issues |

## Beginner-Friendly Optimizations

### 1. Fast Development with Vite
- Instant server startup
- Lightning-fast Hot Module Replacement (HMR)
- Changes appear immediately without full page reload

### 2. Clean Component Structure
- `src/components/` folder ready for organizing your components
- Each component should be in its own file
- Example: `src/components/Button.jsx`

### 3. ESLint for Code Quality
- Automatically catches common mistakes
- Helps you write cleaner code
- Run `npm run lint` to check your code

### 4. Git Already Set Up
- Version control is ready to use
- After making changes, commit them:
  ```bash
  git add .
  git commit -m "Describe your changes"
  ```

## Tips for Learning React

### Create Your First Component
1. Create a new file: `src/components/MyComponent.jsx`
2. Write your component:
   ```jsx
   function MyComponent() {
     return <h2>Hello from MyComponent!</h2>
   }

   export default MyComponent
   ```
3. Import and use it in `App.jsx`:
   ```jsx
   import MyComponent from './components/MyComponent'

   // Then use it in your JSX
   <MyComponent />
   ```

### Understanding the Code
- `App.jsx` - Your main component with a simple counter example
- `useState` - React Hook for adding state to components
- `onClick` - Event handler for button clicks
- `.css` files - Keep styles organized alongside components

## Next Steps

1. Edit `src/App.jsx` to change the content
2. Create new components in `src/components/`
3. Experiment with React Hooks like `useState` and `useEffect`
4. Add more styling to make it your own

## Learning Resources

- [React Official Docs](https://react.dev) - Best place to learn React
- [Vite Documentation](https://vite.dev) - Learn about the build tool
- [JavaScript.info](https://javascript.info) - Brush up on JavaScript basics

## Need Help?

- Check the console in your browser DevTools (F12) for errors
- Read error messages carefully - they usually tell you what's wrong
- Use `console.log()` to debug your code

Happy coding!
