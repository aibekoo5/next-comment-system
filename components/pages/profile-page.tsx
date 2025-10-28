import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, MapPin, Link2, Edit, Settings } from "lucide-react"

export default function ProfilePage() {
  return (
    <div>
      <div className="relative mb-8">
        <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-t-lg"></div>
        <div className="absolute -bottom-16 left-4 border-4 border-background rounded-full">
          <Avatar className="h-32 w-32">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
        <div className="absolute top-4 right-4 flex space-x-2">
          <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="icon" className="bg-background/80 backdrop-blur-sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-16 ml-4">
        <h1 className="text-2xl font-bold">Belgisiz Bireu</h1>
        <p className="text-muted-foreground">@jumbaqzhan</p>

        <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            Barsakelmes, MARS
          </div>
          <div className="flex items-center">
            <Link2 className="h-4 w-4 mr-1" />
            empty.com
          </div>
          <div className="flex items-center">
            <CalendarDays className="h-4 w-4 mr-1" />
            Joined January 1025
          </div>
        </div>

        <div className="flex gap-6 mt-4">
          <div>
            <span className="font-bold">256</span> <span className="text-muted-foreground">Following</span>
          </div>
          <div>
            <span className="font-bold">1.2k</span> <span className="text-muted-foreground">Followers</span>
          </div>
        </div>
      </div>

      <Tabs defaultValue="posts" className="mt-8">
        <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
          <TabsTrigger
            value="posts"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none px-4 py-2"
          >
            Posts
          </TabsTrigger>
          <TabsTrigger
            value="media"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none px-4 py-2"
          >
            Media
          </TabsTrigger>
          <TabsTrigger
            value="likes"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none px-4 py-2"
          >
            Likes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="mt-4 space-y-4">
          {[1, 2, 3].map((post) => (
            <Card key={post}>
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar>
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">Belgisiz Bireu</h3>
                  <p className="text-sm text-muted-foreground">@jumbaqzhan · 1215h ago</p>
                </div>
              </CardHeader>
              <CardContent>
                <p>This is post #{post} on my profile. Check out my latest updates!</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="media" className="mt-4">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="aspect-square bg-muted rounded-md flex items-center justify-center">
                <span className="text-muted-foreground">Image {item}</span>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="likes" className="mt-4 space-y-4">
          {[1, 2].map((post) => (
            <Card key={post}>
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${post}`} />
                  <AvatarFallback>U{post}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">User {post}</h3>
                  <p className="text-sm text-muted-foreground">@user{post} · 3h ago</p>
                </div>
              </CardHeader>
              <CardContent>
                <p>This is a post that John liked. Content from another user.</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
