const API_BASE = 'http://127.0.0.1:8000'

// Chat API
export const chatApi = {
  sendMessage: async (message) => {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })
    return response.json()
  },

  uploadFoodImage: async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await fetch(`${API_BASE}/api/upload_food`, {
      method: 'POST',
      body: formData,
    })
    return response.json()
  },
}

// History API
export const historyApi = {
  getHistory: async () => {
    const response = await fetch(`${API_BASE}/api/history`)
    return response.json()
  },
}

// Records API (structured data for charts)
export const recordsApi = {
  getRecords: async () => {
    const response = await fetch(`${API_BASE}/api/records`)
    return response.json()
  },
}

// Metrics API
export const metricsApi = {
  syncAppleHealth: async (activeCalories) => {
    const response = await fetch(`${API_BASE}/apple_health`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active_calories: activeCalories }),
    })
    return response.json()
  },

  recordWeight: async (weight) => {
    const response = await fetch(`${API_BASE}/api/weight`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight }),
    })
    return response.json()
  },

  recordFood: async (food) => {
    const response = await fetch(`${API_BASE}/api/food`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(food),
    })
    return response.json()
  },

  calculateNutrition: async (profile) => {
    const response = await fetch(`${API_BASE}/api/nutrition-calculator`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })
    return response.json()
  },
}
