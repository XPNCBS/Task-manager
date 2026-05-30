interface ModalWrapProps {
  children: React.ReactNode
  setIsOpen: (isOpen: boolean) => void
  onClose?: () => void
}

export default function ModalWrap({ children, setIsOpen ,onClose}: ModalWrapProps) {
  const closeModal = () => {setIsOpen(false)
    if (onClose) {
      onClose()
    }
  }
  const handleContentClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation()

  }
  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={handleContentClick}>
        {children}
      </div>
    </div>
  )
}
