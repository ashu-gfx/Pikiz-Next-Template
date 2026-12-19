"use client";

import { createContext, useContext } from "react";

interface LayoutState {
  mobileNavOpen: boolean;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

export const LayoutContext = createContext<LayoutState>({
  mobileNavOpen: false,
  toggleMobileNav: () => {},
  closeMobileNav: () => {},
  sidebarOpen: false,
  setSidebarOpen: () => {},
});

export const useLayout = () => useContext(LayoutContext);
