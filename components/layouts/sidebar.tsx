"use client"

import { Link } from "react-router-dom"
import { User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const trendingTopics = [
  { id: 1, name: "#Technology", posts: "12.5k posts" },
  { id: 2, name: "#Programming", posts: "8.2k posts" },
  { id: 3, name: "#ReactJS", posts: "5.7k posts" },
  { id: 4, name: "#WebDev", posts: "4.3k posts" },
]

export default function Sidebar() {
  return (
    <aside className="w-64 border-r hidden md:block">
      <div className="p-4 h-full flex flex-col gap-4">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium mb-2">Trending Topics</h3>
            <ul className="space-y-2">
              {trendingTopics.map((topic) => (
                <li key={topic.id}>
                  <Link to="/explore" className="text-sm hover:text-primary">
                    <div className="font-medium">{topic.name}</div>
                    <div className="text-xs text-muted-foreground">{topic.posts}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium mb-2">Who to follow</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-2">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Aibek Kemel</div>
                    <div className="text-xs text-muted-foreground">@kemel</div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-2">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Qasym-Jomart Tokaev</div>
                    <div className="text-xs text-muted-foreground">@tokaev</div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  )
}
