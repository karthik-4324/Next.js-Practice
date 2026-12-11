"use server";

export async function createNote(prevState, formData) {
  const title = formData.get("title");
  const content = formData.get("content");

  if (typeof title !== "string" || !title.trim()) {
    return {
      success: false,
      message: "Title is required",
    };
  }

  if (typeof content !== "string" || !content.trim()) {
    return {
      success: false,
      message: "Content is required",
    };
  }

  return {
    success: true,
    message: "Note created successfully!",
  };
}
