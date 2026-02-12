

import { createApp } from "./organisms.js";

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("root");
  const app = createApp();
  root.appendChild(app);
});
