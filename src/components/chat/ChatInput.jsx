import { useState, useRef } from 'react'

export default function ChatInput({ onSend, onUpload, disabled }) {
  const [input, setInput] = useState('')
  const fileInputRef = useRef(null)

  const handleSend = () => {
    if (input.trim()) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      onUpload(file, fileInputRef)
    }
  }

  return (
    <div className="max-w-3xl mx-auto flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-lg border border-[#E5E5E7]">
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleUpload}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={disabled}
        className="p-2 text-[#8E8E93] hover:text-[#007AFF] transition-colors disabled:opacity-40"
        title="上传美食照片"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>
      <input
        type="text"
        className="flex-1 py-2 text-[15px] focus:outline-none text-[#1D1D1F] placeholder-[#8E8E93]"
        placeholder="输入消息..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={disabled}
      />
      <button
        onClick={handleSend}
        disabled={disabled || !input.trim()}
        className="p-2 text-[#007AFF] hover:text-[#0056CC] transition-colors disabled:opacity-30"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </div>
  )
}
