export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] px-4 py-3 rounded-2xl ${
        isUser
          ? 'bg-[#007AFF] text-white rounded-br-md'
          : 'bg-white text-[#1D1D1F] rounded-bl-md shadow-sm'
      }`}>
        <p className="text-[15px] leading-relaxed">{message.content}</p>
      </div>
    </div>
  )
}
