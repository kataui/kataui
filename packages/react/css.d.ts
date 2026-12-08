// Tells TypeScript that importing CSS for its side effect is fine.
// The app's bundler (Next, Vite…) does the actual loading.
declare module "*.css";
declare module "@kataui/tokens";
