"use client"

import { useEffect } from "react"
import { Link } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { fetchPosts } from "@/lib/features/posts/postsSlice"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageSquare, Heart, Share2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

export default function HomePage() {
  const dispatch = useAppDispatch()
  const { posts, status, error } = useAppSelector((state) => state.posts)

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPosts())
    }
  }, [status, dispatch])

  if (status === "loading") {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold mb-4">Home</h1>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[150px]" />
                <Skeleton className="h-4 w-[100px]" />
              </div>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
            <CardFooter>
              <Skeleton className="h-10 w-full" />
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (status === "failed") {
    return (
      <div className="p-4 border rounded-md bg-destructive/10 text-destructive">
        <h1 className="text-2xl font-bold mb-4">Error</h1>
        <p>{error}</p>
        <Button variant="outline" className="mt-4" onClick={() => dispatch(fetchPosts())}>
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar>
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=User${post.userId}`} />
                <AvatarFallback>U{post.userId}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium">User {post.userId}</h3>
                <p className="text-sm text-muted-foreground">@user{post.userId}</p>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-medium mb-2">{post.title}</h4>
              <p className="text-muted-foreground">{post.body}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4 mr-2" />
                  <span>Like</span>
                </Button>
                <Link to={`/post/${post.id}`}>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    <span>Comment</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  <span>Share</span>
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
