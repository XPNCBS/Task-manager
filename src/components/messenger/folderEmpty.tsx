import { FolderSearch } from "lucide-react"
export default function folderEmpty(currentFolder){
    
    return(
        <section className="section-chats">
        <div className="folderIsEmpty">
          <FolderSearch color="#2e3542" size={48} />
          <h2 className="folderEmptyTitle">Папка "{currentFolder}" пуста</h2>
          <p className="folderEmptyText">
            Чат появится когда вы создадите новый чат
          </p>
          <button className="folderEmptyNewChat"> Новый чат</button>
        </div>
      </section>
    )
}