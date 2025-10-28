import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, TrendingUp, Users, ImageIcon } from "lucide-react"

export default function ExplorePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Explore</h1>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search for topics, users, or posts" className="pl-10" />
      </div>

      <Tabs defaultValue="trending">
        <TabsList>
          <TabsTrigger value="trending">
            <TrendingUp className="h-4 w-4 mr-2" />
            Trending
          </TabsTrigger>
          <TabsTrigger value="people">
            <Users className="h-4 w-4 mr-2" />
            People
          </TabsTrigger>
          <TabsTrigger value="media">
            <ImageIcon className="h-4 w-4 mr-2" />
            Media
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trending" className="mt-4 space-y-4">
          {[1, 2, 3, 4, 5].map((post) => (
            <Card key={post}>
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${post}`} />
                  <AvatarFallback>U{post}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">User {post}</h3>
                  <p className="text-sm text-muted-foreground">@user{post} · 2h ago</p>
                </div>
              </CardHeader>
              <CardContent>
                <p>This is a trending post #{post}. Check out what's popular today!</p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" size="sm">
                  Like
                </Button>
                <Button variant="ghost" size="sm">
                  Comment
                </Button>
                <Button variant="ghost" size="sm">
                  Share
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="people" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((user) => (
              <Card key={user}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${user}`} />
                      <AvatarFallback>U{user}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">User {user}</h3>
                      <p className="text-sm text-muted-foreground">@user{user}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Follow
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="media" className="mt-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
              <div key={item} className="aspect-square bg-muted rounded-md flex items-center justify-center">
                <span className="text-muted-foreground">Media {item}</span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
