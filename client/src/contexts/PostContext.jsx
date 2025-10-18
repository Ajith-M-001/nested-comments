// PostContext.js

import { createContext, useContext } from "react";

// The Context Object (a constant)
export const PostContext = createContext();

// The custom hook
export function usePost() {
  return useContext(PostContext);
}
