import Messenger from './messenger'
import { MessageCircleOff } from 'lucide-react'
export default function Chat() {
  return (
    <div className="chat">
      <div className="flex flex-col items-center gap-3">
        <MessageCircleOff color="#2e3542" size={50} />
        <p className="chat__change">Выберите, кому хотели бы написать</p>
      </div>
    </div>
  )
}
