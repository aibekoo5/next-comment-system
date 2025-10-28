import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Heart, MessageSquare, UserPlus, Star } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "like",
    user: "Jane Smith",
    username: "janesmith",
    content: "liked your post",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "comment",
    user: "John Doe",
    username: "johndoe",
    content: "commented on your post",
    time: "3 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "follow",
    user: "Alex Johnson",
    username: "alexj",
    content: "started following you",
    time: "5 hours ago",
    read: true,
  },
  {
    id: 4,
    type: "mention",
    user: "Sarah Williams",
    username: "sarahw",
    content: "mentioned you in a comment",
    time: "1 day ago",
    read: true,
  },
  {
    id: 5,
    type: "like",
    user: "Mike Brown",
    username: "mikeb",
    content: "liked your comment",
    time: "2 days ago",
    read: true,
  },
]

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "like":
      return <Heart className="h-4 w-4 text-red-500" />
    case "comment":
      return <MessageSquare className="h-4 w-4 text-blue-500" />
    case "follow":
      return <UserPlus className="h-4 w-4 text-green-500" />
    case "mention":
      return <Star className="h-4 w-4 text-yellow-500" />
    default:
      return <Bell className="h-4 w-4" />
  }
}

export default function NotificationsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Notifications</h1>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread</TabsTrigger>
          <TabsTrigger value="mentions">Mentions</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4 space-y-2">
          {notifications.map((notification) => (
            <Card key={notification.id} className={notification.read ? "" : "bg-muted/30"}>
              <CardContent className="p-4 flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${notification.username}`} />
                  <AvatarFallback>{notification.user.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {getNotificationIcon(notification.type)}
                    <p>
                      <span className="font-medium">{notification.user}</span> {notification.content}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{notification.time}</p>
                </div>
                {!notification.read && <div className="h-2 w-2 rounded-full bg-primary"></div>}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="unread" className="mt-4 space-y-2">
          {notifications
            .filter((n) => !n.read)
            .map((notification) => (
              <Card key={notification.id} className="bg-muted/30">
                <CardContent className="p-4 flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${notification.username}`} />
                    <AvatarFallback>{notification.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {getNotificationIcon(notification.type)}
                      <p>
                        <span className="font-medium">{notification.user}</span> {notification.content}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.time}</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="mentions" className="mt-4 space-y-2">
          {notifications
            .filter((n) => n.type === "mention")
            .map((notification) => (
              <Card key={notification.id} className={notification.read ? "" : "bg-muted/30"}>
                <CardContent className="p-4 flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${notification.username}`} />
                    <AvatarFallback>{notification.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {getNotificationIcon(notification.type)}
                      <p>
                        <span className="font-medium">{notification.user}</span> {notification.content}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.time}</p>
                  </div>
                  {!notification.read && <div className="h-2 w-2 rounded-full bg-primary"></div>}
                </CardContent>
              </Card>
            ))}
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button variant="outline">Mark all as read</Button>
      </div>
    </div>
  )
}
