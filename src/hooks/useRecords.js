import { useState, useEffect } from 'react'
import { recordsApi } from '../services/api'

export function useRecords() {
  const [records, setRecords] = useState([])
  const [summary, setSummary] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const fetchRecords = async () => {
    setIsLoading(true)
    try {
      const data = await recordsApi.getRecords()
      if (data.status === 'success') {
        setRecords(data.data.records || [])
        setSummary(data.data.summary || {})
      }
    } catch (error) {
      console.error('Failed to fetch records:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  return { records, summary, isLoading, refetch: fetchRecords }
}
