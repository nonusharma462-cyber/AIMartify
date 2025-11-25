import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  define: {
    // Correctly inject process.env.API_KEY, defaulting to an empty string if not defined
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || ''),
  },
  // Treat the project root as the base for asset resolution
  // Fix: Added type assertion to `process.cwd()` to resolve TypeScript error regarding missing 'cwd' property,
  // as `process.cwd()` is valid in a Node.js context where vite.config.ts runs.
  root: (process as any).cwd(),
});