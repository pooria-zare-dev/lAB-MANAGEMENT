"use client";
import { Provider } from "react-redux";
import React from "react";
import { store } from "../Redux/store";
function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}

export default ReduxProvider;
