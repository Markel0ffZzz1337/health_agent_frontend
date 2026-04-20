import { useState } from 'react'
import { metricsApi } from '../services/api'

export function useMetrics() {
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncMessage, setSyncMessage] = useState('')

  const syncAppleHealth = async (activeCalories) => {
    setIsSyncing(true)
    setSyncMessage('')
    try {
      const data = await metricsApi.syncAppleHealth(activeCalories)
      setSyncMessage(data.message || '同步成功')
      return data
    } catch (error) {
      setSyncMessage('同步失败，请检查网络')
      throw error
    } finally {
      setIsSyncing(false)
    }
  }

  return { isSyncing, syncMessage, syncAppleHealth }
}
