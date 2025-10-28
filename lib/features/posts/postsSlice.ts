"use client"

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

interface PostsState {
  posts: Post[]
  selectedPost: Post | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: PostsState = {
  posts: [],
  selectedPost: null,
  status: "idle",
  error: null,
}

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts")
  if (!response.ok) {
    throw new Error("Failed to fetch posts")
  }
  return (await response.json()) as Post[]
})

export const fetchPostById = createAsyncThunk("posts/fetchPostById", async (postId: number) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
  if (!response.ok) {
    throw new Error("Failed to fetch post")
  }
  return (await response.json()) as Post
})

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all posts
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => {
        state.status = "succeeded"
        state.posts = action.payload
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to fetch posts"
      })

      // Fetch single post
      .addCase(fetchPostById.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchPostById.fulfilled, (state, action: PayloadAction<Post>) => {
        state.status = "succeeded"
        state.selectedPost = action.payload
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to fetch post"
      })
  },
})

export default postsSlice.reducer
