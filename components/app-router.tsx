"use client"

import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom"
import MainLayout from "@/components/layouts/main-layout"
import HomePage from "@/components/pages/home-page"
import PostPage from "@/components/pages/post-page"
import ProfilePage from "@/components/pages/profile-page"
import ExplorePage from "@/components/pages/explore-page"
import NotificationsPage from "@/components/pages/notifications-page"
import MessagesPage from "@/components/pages/messages-page"
import BookmarksPage from "@/components/pages/bookmarks-page"
import SettingsPage from "@/components/pages/settings-page"
import ErrorPage from "@/components/pages/error-page"

// This component scrolls to top when navigating
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function AppRouter() {
  // Check if we're in a browser environment
  if (typeof window === "undefined") {
    return null
  }

  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<HomePage />} />
          <Route path="post/:id" element={<PostPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="bookmarks" element={<BookmarksPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </Router>
  )
}
