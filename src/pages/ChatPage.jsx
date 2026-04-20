import { useChat } from '../hooks/useChat'
import { useHistory } from '../hooks/useHistory'
import ChatWindow from '../components/chat/ChatWindow'
import ChatInput from '../components/chat/ChatInput'

export default function ChatPage() {
  const { messages, isLoading, sendMessage, uploadImage } = useChat()
  const { history, refetch } = useHistory()

  const handleSend = (input) => {
    sendMessage(input)
    setTimeout(refetch, 1000)
  }

  const handleUpload = (file, fileInputRef) => {
    uploadImage(file, fileInputRef)
    setTimeout(refetch, 1000)
  }

  return (
    <div className="flex-1 flex flex-col relative bg-[#F5F5F7]">
      <header className="bg-white border-b border-[#E5E5E7] px-6 py-4">
        <h1 className="text-xl font-semibold text-[#1D1D1F] tracking-tight">私人营养助手</h1>
      </header>

      <ChatWindow messages={messages} isLoading={isLoading} />

      <div className="absolute bottom-6 left-6 right-6">
        <ChatInput onSend={handleSend} onUpload={handleUpload} disabled={isLoading} />
      </div>

      <div className="hidden">
        <pre className="text-xs whitespace-pre-wrap leading-relaxed font-mono">{history}</pre>
      </div>
    </div>
  )
}
