import MessageBubble from './MessageBubble'

export default function ChatWindow({ messages, isLoading }) {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#F5F5F7] pb-36">
      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="bg-white rounded-2xl rounded-bl-none px-5 py-4 shadow-sm">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#007AFF] rounded-full animate-bounce" style={{animationDelay: '0ms'}} />
              <div className="w-2 h-2 bg-[#007AFF] rounded-full animate-bounce" style={{animationDelay: '150ms'}} />
              <div className="w-2 h-2 bg-[#007AFF] rounded-full animate-bounce" style={{animationDelay: '300ms'}} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
