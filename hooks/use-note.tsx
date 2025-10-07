import { useState } from "react";

export const useNote = () => {
  const [isEditing, setIsEditing] = useState(false);

  return { isEditing, setIsEditing };
};
