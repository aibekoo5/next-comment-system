"use client"

import { useEffect, useState } from "react"
import { Provider } from "react-redux"
import { store } from "@/lib/store"
import AppRouter from "@/components/app-router"

export default function Home() {
  // Use this to prevent hydration mismatch
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Only render the app after client-side hydration is complete
  if (!isMounted) {
    return null
  }

  return (
    <Provider store={store}>
      <AppRouter />
    </Provider>
  )
}
