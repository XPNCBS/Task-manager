import { useState } from 'react'
import Messenger from '../components/messenger/messenger'
import Chat from '../components/messenger/chat'

export default function MessengerPage() {
  const [selectedChat, setSelectedChat] = useState<{ id: string; name: string } | null>(null)

  return (
    <div className="flex h-[100%]">
      <Messenger onChatSelect={setSelectedChat} />
      <Chat chatId={selectedChat?.id} recipientName={selectedChat?.name} />
    </div>
  )
}
