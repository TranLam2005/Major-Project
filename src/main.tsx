import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { Toaster } from "sonner";

import { TooltipProvider } from "@/components/ui/tooltip";

import App from "./App";

import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <TooltipProvider delayDuration={300}>
        <App />

        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={2500}
        />
      </TooltipProvider>
    </BrowserRouter>
  </StrictMode>
);