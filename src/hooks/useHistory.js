import { useState, useEffect } from 'react'
import { historyApi } from '../services/api'

export function useHistory() {
  const [history, setHistory] = useState('加载中...')
  const [isLoading, setIsLoading] = useState(true)

  const fetchHistory = async () => {
    setIsLoading(true)
    try {
      const data = await historyApi.getHistory()
      setHistory(data.data || data.history)
    } catch (error) {
      setHistory('无法连接到后端，请确保 Python 的 server.py 正在运行！')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  return { history, isLoading, refetch: fetchHistory }
}
