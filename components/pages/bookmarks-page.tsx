import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Heart, Share2, Bookmark } from "lucide-react"

const bookmarkedPosts = [
  {
    id: 1,
    user: {
      name: "Jane Smith",
      username: "janesmith",
      avatar: "janesmith",
    },
    title: "10 Tips for Better React Code",
    content: "Here are my top 10 tips for writing cleaner, more maintainable React code...",
    time: "2 days ago",
    likes: 42,
    comments: 8,
  },
  {
    id: 2,
    user: {
      name: "John Doe",
      username: "johndoe",
      avatar: "johndoe",
    },
    title: "Understanding Redux Toolkit",
    content: "Redux Toolkit simplifies Redux setup and reduces boilerplate. Here's how to get started...",
    time: "1 week ago",
    likes: 78,
    comments: 15,
  },
  {
    id: 3,
    user: {
      name: "Alex Johnson",
      username: "alexj",
      avatar: "alexj",
    },
    title: "CSS Grid vs Flexbox",
    content: "When should you use CSS Grid and when should you use Flexbox? Let's compare...",
    time: "2 weeks ago",
    likes: 56,
    comments: 12,
  },
]

const bookmarkedMedia = [
  {
    id: 1,
    title: "React Conference 2023",
    type: "video",
  },
  {
    id: 2,
    title: "Web Development Roadmap",
    type: "image",
  },
  {
    id: 3,
    title: "JavaScript Tips and Tricks",
    type: "video",
  },
  {
    id: 4,
    title: "UI Design Inspiration",
    type: "image",
  },
  {
    id: 5,
    title: "Coding Setup Tour",
    type: "video",
  },
  {
    id: 6,
    title: "Frontend Architecture Diagram",
    type: "image",
  },
]

export default function BookmarksPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Bookmarks</h1>

      <Tabs defaultValue="posts">
        <TabsList>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="mt-4 space-y-4">
          {bookmarkedPosts.map((post) => (
            <Card key={post.id}>
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user.avatar}`} />
                  <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{post.user.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    @{post.user.username} · {post.time}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium mb-2">{post.title}</h4>
                <p className="text-muted-foreground">{post.content}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="flex space-x-4">
                  <Button variant="ghost" size="sm">
                    <Heart className="h-4 w-4 mr-2" />
                    <span>{post.likes}</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    <span>{post.comments}</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    <span>Share</span>
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <Bookmark className="h-4 w-4 mr-2 fill-current" />
                  <span>Saved</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="media" className="mt-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {bookmarkedMedia.map((media) => (
              <Card key={media.id} className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  {media.type === "video" ? (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center mb-2">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-foreground border-b-8 border-b-transparent ml-1"></div>
                      </div>
                      <span className="text-sm">Video</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center mb-2">
                        <Bookmark className="h-6 w-6" />
                      </div>
                      <span className="text-sm">Image</span>
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-sm">{media.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button variant="outline">Manage bookmarks</Button>
      </div>
    </div>
  )
}
