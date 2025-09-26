export const validateInputs = (note) => {
  const errors = {};

  if (!note.title?.trim()) errors.title = "Title is required";
  if (!note.content?.trim()) errors.content = "Content is required";

  return errors;
};
