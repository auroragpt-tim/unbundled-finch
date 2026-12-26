import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./brand.css";

const root = createRoot(document.getElementById("root")!);

// Keep the color studio out of normal development and production builds.
// The explicit preview command listens on loopback only.
if (import.meta.env.DEV && import.meta.env.MODE === "theme-preview" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) {
  import("./theme-preview").then(({ default: ThemePreview }) => {
    root.render(<ThemePreview><App /></ThemePreview>);
  });
} else {
  root.render(<App />);
}
