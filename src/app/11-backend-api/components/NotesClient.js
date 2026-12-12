"use client";

import { useState, useEffect } from "react";

export default function NotesClient() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Edit states
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  // Fetch posts
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/notes");

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data.posts || []);
      } catch (error) {
        console.error(error);
      }
    }

    fetchPosts();
  }, []);

  // CREATE POST
  async function handleAddNote(e) {
    e.preventDefault();

    if (!title.trim() || !body.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create note");
      }

      const createdPost = await response.json();

      setPosts((prev) => [createdPost, ...prev]);
      setTitle("");
      setBody("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  // DELETE POST
  async function handleDelete(id) {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete note");
      }

      await response.json();

      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  // START EDITING
  function handleEdit(post) {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditBody(post.body);
  }

  // UPDATE POST
  async function handleUpdate(id) {
    if (!editTitle.trim() || !editBody.trim()) return;

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: editTitle,
          body: editBody,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();

        console.error("Status:", response.status);
        console.error("Backend error:", errorData);

        throw new Error("Failed to update note");
      }

      const updatedPost = await response.json();

      setPosts((prev) =>
        prev.map((post) => (post.id === id ? updatedPost : post)),
      );

      setEditingId(null);
      setEditTitle("");
      setEditBody("");
    } catch (error) {
      console.error(error);
    }
  }

  // CANCEL EDITING
  function handleCancel() {
    setEditingId(null);
    setEditTitle("");
    setEditBody("");
  }

  return (
    <div>
      <h1>Hyper Notes - Backend Integration</h1>

      {/* CREATE FORM */}
      <form onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Note content..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding..." : "Add Note"}
        </button>
      </form>

      <hr />

      {/* POSTS LIST */}
      {posts.map((post) => (
        <div key={post.id}>
          {editingId === post.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <textarea
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
              />

              <button onClick={() => handleUpdate(post.id)}>Save</button>

              <button onClick={handleCancel}>Cancel</button>
            </>
          ) : (
            <>
              <h2>{post.title}</h2>
              <p>{post.body}</p>

              <button onClick={() => handleEdit(post)}>Edit</button>

              <button onClick={() => handleDelete(post.id)}>Delete</button>
            </>
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}
