import { useState } from 'react'
import { FolderSearch } from 'lucide-react'
import useBackgtoundColor from '../../hooks/useBackgtoundColor'

interface MessengerProps {
  onChatSelect: (chat: { id: string; name: string }) => void
}

export default function Messenger({ onChatSelect }: MessengerProps) {
  const folders = ['Все', 'Групповые', 'Личные', 'Чаты задач', 'Избранные']
  const [currentFolder, setCurrentFolder] = useState('Все')
  const color = useBackgtoundColor((state) => state.color)

  // Mock data for chats
  const chats = [
    { id: '1', name: 'Команда разработки', lastMessage: 'Когда дедлайн?', time: '10:30' },
    { id: '2', name: 'Дизайнеры', lastMessage: 'Макеты передалли ', time: '09:15' },
    { id: '3', name: 'Менеджер проекта', lastMessage: 'Обновите статус задачы', time: 'Вчера' },
  ]

  return (
    <div className="w-[30%]" style={{ backgroundColor: color }}>
      <nav className="messenger-nav">
        {folders.map((folder) => (
          <button
            key={folder}
            className={`folder ${currentFolder === folder ? 'active' : ''}`}
            onClick={() => setCurrentFolder(folder)}
          >
            {folder}
          </button>
        ))}
      </nav>
      <div className="section-chats">
        {chats.length === 0 ? (
          <div className="folderIsEmpty">
            <FolderSearch color="#6b7280" size={48} />
            <h3 className="folderEmptyTitle">Чатов пока нет</h3>
            <p className="folderEmptyText">Начните новый чат, чтобы общаться с коллегами</p>
            <button className="folderEmptyNewChat">Создать новый чат</button>
          </div>
        ) : (
          <div className="chats-list">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className="chat-item"
                onClick={() => onChatSelect({ id: chat.id, name: chat.name })}
              >
                <div className="chat-avatar">
                  <div className="avatar-placeholder">{chat.name[0]}</div>
                </div>
                <div className="chat-info">
                  <div className="chat-name">{chat.name}</div>
                  <div className="chat-last-message">{chat.lastMessage}</div>
                </div>
                <div className="chat-time">{chat.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
