import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  mobileMenuOpen: boolean;
  activeFeatureTab: "mobile" | "admin";
  heroCarouselIndex: number; // Add this line
}

const initialState: UiState = {
  mobileMenuOpen: false,
  activeFeatureTab: "mobile",
  heroCarouselIndex: 0, // Add this line
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setActiveTab: (state, action: PayloadAction<"mobile" | "admin">) => {
      state.activeFeatureTab = action.payload;
    },
    setHeroIndex: (state, action: PayloadAction<number>) => {
      state.heroCarouselIndex = action.payload;
    },
    nextHeroSlide: (state) => {
      state.heroCarouselIndex = (state.heroCarouselIndex + 1) % 3; // Cycle through 3 slides
    },
  },
});

export const { toggleMobileMenu, setActiveTab, setHeroIndex, nextHeroSlide } =
  uiSlice.actions;
export default uiSlice.reducer;
