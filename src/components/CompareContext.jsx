import React, { createContext, useState } from "react";

export const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = (data) => {
    if (compareList.length < 3) {
      if (!compareList.some(item => item.name === data.name)) {
        setCompareList([...compareList, data]);
      }
    } else {
      window.alert("Compare list is full. Please reset.")
      console.warn("Compare list is full (max 3 items).");
    }
  };

  const resetCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider value={{ compareList, addToCompare, resetCompare }}>
      {children}
    </CompareContext.Provider>
  );
};
