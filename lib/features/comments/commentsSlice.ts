"use client"

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"

export interface Comment {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

interface NewComment {
  postId: number
  name: string
  email: string
  body: string
}

interface CommentsState {
  comments: Comment[]
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: CommentsState = {
  comments: [],
  status: "idle",
  error: null,
}

export const fetchCommentsByPostId = createAsyncThunk("comments/fetchCommentsByPostId", async (postId: number) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
  if (!response.ok) {
    throw new Error("Failed to fetch comments")
  }
  return (await response.json()) as Comment[]
})

export const addComment = createAsyncThunk("comments/addComment", async (newComment: NewComment) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/comments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newComment),
  })

  if (!response.ok) {
    throw new Error("Failed to add comment")
  }

  return (await response.json()) as Comment
})

export const deleteComment = createAsyncThunk("comments/deleteComment", async (commentId: number) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/comments/${commentId}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete comment")
  }

  return commentId
})

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch comments
      .addCase(fetchCommentsByPostId.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchCommentsByPostId.fulfilled, (state, action: PayloadAction<Comment[]>) => {
        state.status = "succeeded"
        state.comments = action.payload
      })
      .addCase(fetchCommentsByPostId.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to fetch comments"
      })

      // Add comment
      .addCase(addComment.pending, (state) => {
        state.status = "loading"
      })
      .addCase(addComment.fulfilled, (state, action: PayloadAction<Comment>) => {
        state.status = "succeeded"
        // JSONPlaceholder doesn't actually create the resource on the server,
        // but it returns the new comment with a fake ID. In a real app, the server would
        // create the resource and return the real ID.
        state.comments.unshift(action.payload)
      })
      .addCase(addComment.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to add comment"
      })

      // Delete comment
      .addCase(deleteComment.pending, (state) => {
        state.status = "loading"
      })
      .addCase(deleteComment.fulfilled, (state, action: PayloadAction<number>) => {
        state.status = "succeeded"
        // JSONPlaceholder doesn't actually delete the resource on the server,
        // but we can update our local state to reflect the deletion
        state.comments = state.comments.filter((comment) => comment.id !== action.payload)
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to delete comment"
      })
  },
})

export default commentsSlice.reducer
