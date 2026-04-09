import React, { useState, useEffect, createContext } from "react";

// TODO: Use useState to create state for theme (light/dark)
// TODO: Create a toggle function to switch between light and dark
// TODO: Pass theme and toggle function in the Provider value
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [textColor, setTextColor] = useState('white');
  const [navbarColor, setNavBarColor] = useState('#419b92');
  const [backgroundColor, setBackgroundColor] = useState('#4b5e9d');
  const [recommendColor, setRecommendColor] = useState('#298dcc');
      
  useEffect(() => {
    document.body.style.backgroundColor = backgroundColor;
  }, [backgroundColor]);

  const toggleTheme = () => {
      setTextColor(textColor === 'white' ? 'black': 'white');
      setNavBarColor(navbarColor === '#419b92' ? '#ADE7E1' : '#419b92');
      setBackgroundColor(backgroundColor === "#4b5e9d" ? "#ADC0FF": '#4b5e9d');
      setRecommendColor(recommendColor === '#298dcc' ? '#95d5fc' : '#298dcc');
  }

  


  return <ThemeContext.Provider value={{textColor, navbarColor, backgroundColor, recommendColor, toggleTheme}}>{children}</ThemeContext.Provider>;
}

