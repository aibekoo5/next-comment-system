"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { fetchPostById } from "@/lib/features/posts/postsSlice"
import { fetchCommentsByPostId, addComment, deleteComment } from "@/lib/features/comments/commentsSlice"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MessageSquare, Heart, Share2, ArrowLeft, Trash2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Link } from "react-router-dom"

export default function PostPage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const { selectedPost, status: postStatus, error: postError } = useAppSelector((state) => state.posts)
  const { comments, status: commentsStatus, error: commentsError } = useAppSelector((state) => state.comments)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    body: "",
  })

  useEffect(() => {
    if (id) {
      dispatch(fetchPostById(Number.parseInt(id)))
      dispatch(fetchCommentsByPostId(Number.parseInt(id)))
    }
  }, [id, dispatch])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (id && formData.name && formData.email && formData.body) {
      dispatch(
        addComment({
          postId: Number.parseInt(id),
          name: formData.name,
          email: formData.email,
          body: formData.body,
        }),
      )
      setFormData({ name: "", email: "", body: "" })
    }
  }

  const handleDeleteComment = (commentId: number) => {
    dispatch(deleteComment(commentId))
  }

  const isLoading = postStatus === "loading" || commentsStatus === "loading"
  const hasError = postStatus === "failed" || commentsStatus === "failed"

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center mb-4">
          <Link to="/home">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              <span>Back</span>
            </Button>
          </Link>
        </div>

        <Card>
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
        </Card>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Comments</h2>
          {[1, 2, 3].map((i) => (
            <Card key={i} className="mb-4">
              <CardHeader className="flex flex-row items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[120px]" />
                  <Skeleton className="h-3 w-[180px]" />
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (hasError) {
    return (
      <div className="p-4 border rounded-md bg-destructive/10 text-destructive">
        <h1 className="text-2xl font-bold mb-4">Error</h1>
        <p>{postError || commentsError}</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => {
            if (id) {
              dispatch(fetchPostById(Number.parseInt(id)))
              dispatch(fetchCommentsByPostId(Number.parseInt(id)))
            }
          }}
        >
          Try Again
        </Button>
      </div>
    )
  }

  if (!selectedPost) {
    return (
      <div className="p-4 border rounded-md">
        <h1 className="text-2xl font-bold mb-4">Post not found</h1>
        <Link to="/home">
          <Button>Go back to home</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <Link to="/home">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span>Back</span>
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar>
            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=User${selectedPost.userId}`} />
            <AvatarFallback>U{selectedPost.userId}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">User {selectedPost.userId}</h3>
            <p className="text-sm text-muted-foreground">@user{selectedPost.userId}</p>
          </div>
        </CardHeader>
        <CardContent>
          <h2 className="text-xl font-bold mb-2">{selectedPost.title}</h2>
          <p className="text-muted-foreground">{selectedPost.body}</p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex space-x-4">
            <Button variant="ghost" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              <span>Like</span>
            </Button>
            <Button variant="ghost" size="sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              <span>Comment</span>
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              <span>Share</span>
            </Button>
          </div>
        </CardFooter>
      </Card>

      <div className="mt-6">
        <h2 className="text-xl font-bold mb-4">Comments ({comments.length})</h2>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your email"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="body">Comment</Label>
                  <Textarea
                    id="body"
                    name="body"
                    value={formData.body}
                    onChange={handleInputChange}
                    placeholder="Write your comment here..."
                    required
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Post Comment
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {comments.map((comment) => (
          <Card key={comment.id} className="mb-4">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${comment.name}`} />
                  <AvatarFallback>{comment.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-medium text-sm">{comment.name}</h4>
                  <p className="text-xs text-muted-foreground">{comment.email}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDeleteComment(comment.id)} className="h-8 w-8">
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{comment.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
