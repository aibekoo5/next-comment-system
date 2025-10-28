"use client"

import type React from "react"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Send, Phone, Video, MoreHorizontal } from "lucide-react"

const conversations = [
  {
    id: 1,
    name: "Jane Smith",
    username: "janesmith",
    lastMessage: "Hey, how are you doing?",
    time: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "John Doe",
    username: "johndoe",
    lastMessage: "Can we meet tomorrow?",
    time: "1h ago",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Alex Johnson",
    username: "alexj",
    lastMessage: "Thanks for the help!",
    time: "3h ago",
    unread: 0,
    online: false,
  },
  {
    id: 4,
    name: "Sarah Williams",
    username: "sarahw",
    lastMessage: "I'll check and let you know",
    time: "1d ago",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Mike Brown",
    username: "mikeb",
    lastMessage: "See you at the meeting",
    time: "2d ago",
    unread: 0,
    online: false,
  },
]

const messages = [
  {
    id: 1,
    sender: "Jane Smith",
    username: "janesmith",
    content: "Hey there! How's it going?",
    time: "10:30 AM",
    isMe: false,
  },
  {
    id: 2,
    sender: "Me",
    content: "Hi Jane! I'm doing well, thanks for asking. How about you?",
    time: "10:32 AM",
    isMe: true,
  },
  {
    id: 3,
    sender: "Jane Smith",
    username: "janesmith",
    content: "I'm good too! Just working on some projects. Did you finish that report?",
    time: "10:35 AM",
    isMe: false,
  },
  {
    id: 4,
    sender: "Me",
    content: "Yes, I just sent it over to the team. Should be in your inbox now.",
    time: "10:40 AM",
    isMe: true,
  },
  {
    id: 5,
    sender: "Jane Smith",
    username: "janesmith",
    content: "Perfect! I'll take a look at it right away. Thanks for getting it done so quickly.",
    time: "10:42 AM",
    isMe: false,
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      // In a real app, you would send this to an API
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

  return (
    <div className="flex h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
      {/* Conversations List */}
      <div className="w-1/3 border-r flex flex-col">
        <div className="p-3 border-b">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages" className="pl-8" />
          </div>
        </div>

        <ScrollArea className="flex-1">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-3 flex items-center gap-3 hover:bg-muted/50 cursor-pointer ${
                selectedConversation.id === conversation.id ? "bg-muted" : ""
              }`}
              onClick={() => setSelectedConversation(conversation)}
            >
              <div className="relative">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conversation.username}`} />
                  <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {conversation.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium truncate">{conversation.name}</h3>
                  <span className="text-xs text-muted-foreground">{conversation.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
              </div>
              {conversation.unread > 0 && (
                <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground">
                  {conversation.unread}
                </div>
              )}
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="p-3 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedConversation.username}`} />
              <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium">{selectedConversation.name}</h3>
              <p className="text-xs text-muted-foreground">{selectedConversation.online ? "Online" : "Offline"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[70%] ${message.isMe ? "bg-primary text-primary-foreground" : "bg-muted"} rounded-lg p-3`}
                >
                  {!message.isMe && (
                    <div className="flex items-center gap-2 mb-1">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.username}`} />
                        <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium">{message.sender}</span>
                    </div>
                  )}
                  <p>{message.content}</p>
                  <p className="text-xs mt-1 opacity-70 text-right">{message.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-3 border-t">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
