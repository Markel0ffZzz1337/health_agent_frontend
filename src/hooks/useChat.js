import { useState } from 'react'
import { chatApi } from '../services/api'

export function useChat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '你好！我是你的 AI 营养师。告诉我你今天吃了什么，或者直接传张美食照片给我吧！' }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = async (input) => {
    if (!input.trim() || isLoading) return

    setMessages(prev => [...prev, { role: 'user', content: input }])
    setIsLoading(true)

    try {
      const data = await chatApi.sendMessage(input)
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: '网络错误：无法连接到大脑中枢。' }])
    } finally {
      setIsLoading(false)
    }
  }

  const uploadImage = async (file, fileInputRef) => {
    if (!file) return

    setMessages(prev => [...prev, { role: 'user', content: `*[上传了图片: ${file.name}]*` }])
    setIsLoading(true)

    try {
      const data = await chatApi.uploadFoodImage(file)
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: '图片上传失败，请检查网络。' }])
    } finally {
      setIsLoading(false)
      if (fileInputRef?.current) fileInputRef.current.value = ''
    }
  }

  return { messages, isLoading, sendMessage, uploadImage }
}
