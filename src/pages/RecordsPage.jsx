import { useState, useEffect } from 'react'
import { metricsApi } from '../services/api'
import { useRecords } from '../hooks/useRecords'
import { NutritionChart, MacroChart, WeightChart, CalorieBalanceChart } from '../components/records/Charts'

const GOALS = [
  { value: 'cut', label: '减脂', desc: '每日减少约500kcal' },
  { value: 'bulk', label: '增肌', desc: '每日增加约300kcal' },
  { value: 'maintain', label: '保持', desc: '维持当前体重' },
  { value: 'recomp', label: '提升运动状态', desc: '略有热量赤字' },
]

export default function RecordsPage() {
  const { records, summary, refetch } = useRecords()

  // Profile state
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile')
    return saved ? JSON.parse(saved) : {
      weight: '',
      height: '',
      age: '',
      gender: 'male',
      body_fat: '',
      goal: 'maintain',
    }
  })
  const [recommendation, setRecommendation] = useState(null)
  const [showProfileForm, setShowProfileForm] = useState(() => {
    const saved = localStorage.getItem('userProfile')
    return !saved  // show form only if no saved profile
  })

  // Quick entry state
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState('')
  const [weight, setWeight] = useState('')
  const [weightMsg, setWeightMsg] = useState('')
  const [foodEntry, setFoodEntry] = useState({
    food_name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  })
  const [foodMsg, setFoodMsg] = useState('')

  // Load saved recommendation
  useEffect(() => {
    const saved = localStorage.getItem('nutritionRecommendation')
    if (saved) setRecommendation(JSON.parse(saved))
  }, [])

  // Auto-calculate if we have saved profile data
  useEffect(() => {
    if (profile.weight && profile.height && profile.age && profile.body_fat && !recommendation) {
      handleCalculate(false)
    }
  }, [])

  const handleCalculate = async (showForm = true) => {
    if (!profile.weight || !profile.height || !profile.age || !profile.body_fat) {
      setShowProfileForm(true)
      return
    }
    try {
      const res = await metricsApi.calculateNutrition({
        weight: parseFloat(profile.weight),
        height: parseFloat(profile.height),
        age: parseInt(profile.age),
        gender: profile.gender,
        body_fat: parseFloat(profile.body_fat),
        goal: profile.goal,
      })
      if (res.status === 'success') {
        setRecommendation(res.data)
        localStorage.setItem('userProfile', JSON.stringify(profile))
        localStorage.setItem('nutritionRecommendation', JSON.stringify(res.data))
        setShowProfileForm(false)
      }
    } catch (e) {
      console.error('Calculation failed', e)
    }
  }

  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  const handleSyncAppleHealth = async () => {
    const val = prompt('请输入今日活动能量 (kcal):')
    if (!val) return
    setIsSyncing(true)
    setSyncMsg('')
    try {
      const res = await metricsApi.syncAppleHealth(parseFloat(val))
      setSyncMsg(res.message || '同步成功')
      refetch()
    } catch {
      setSyncMsg('同步失败')
    } finally {
      setIsSyncing(false)
    }
  }

  const handleRecordWeight = async () => {
    if (!weight) return
    try {
      const res = await metricsApi.recordWeight(parseFloat(weight))
      setWeightMsg(res.message || '已记录')
      setWeight('')
      refetch()
    } catch {
      setWeightMsg('记录失败')
    }
  }

  const handleSubmitFood = async (e) => {
    e.preventDefault()
    if (!foodEntry.food_name || !foodEntry.calories) return
    try {
      const res = await metricsApi.recordFood({
        food_name: foodEntry.food_name,
        calories: parseFloat(foodEntry.calories),
        protein: parseFloat(foodEntry.protein) || 0,
        carbs: parseFloat(foodEntry.carbs) || 0,
        fat: parseFloat(foodEntry.fat) || 0,
      })
      setFoodMsg(res.message || '已记录')
      setFoodEntry({ food_name: '', calories: '', protein: '', carbs: '', fat: '' })
      refetch()
    } catch {
      setFoodMsg('记录失败')
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#F5F5F7]">
      <header className="bg-white border-b border-[#E5E5E7] px-6 py-4">
        <h1 className="text-xl font-semibold text-[#1D1D1F] tracking-tight">数据记录</h1>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-6 space-y-5 pb-12">

        {/* Recommendation Card - always show if we have data */}
        {recommendation && !showProfileForm && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-[#1D1D1F]">每日营养目标</h2>
                <p className="text-[12px] text-[#86868B]">{recommendation.goal_label} · BMR {recommendation.bmr}kcal · TDEE {recommendation.tdee}kcal</p>
              </div>
              <button
                onClick={() => setShowProfileForm(true)}
                className="text-[13px] text-[#007AFF] hover:text-[#0056CC]"
              >
                编辑
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: '热量', value: recommendation.target_calories, unit: 'kcal', color: '#007AFF' },
                { label: '蛋白质', value: recommendation.protein_grams, unit: 'g', color: '#34C759' },
                { label: '碳水', value: recommendation.carbs_grams, unit: 'g', color: '#007AFF' },
                { label: '脂肪', value: recommendation.fat_grams, unit: 'g', color: '#FF9500' },
              ].map(({ label, value, unit, color }) => (
                <div key={label} className="text-center">
                  <p className="text-[11px] text-[#86868B] uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-2xl font-semibold" style={{ color }}>{value}</p>
                  <p className="text-[11px] text-[#86868B]">{unit}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Form Modal */}
        {showProfileForm && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E5E7]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#1D1D1F]">设置身体数据</h2>
              {recommendation && (
                <button onClick={() => setShowProfileForm(false)} className="text-[#86868B] hover:text-[#1D1D1F]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] text-[#86868B] block mb-1">体重 (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="70"
                    value={profile.weight}
                    onChange={(e) => handleProfileChange('weight', e.target.value)}
                    className="w-full py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                  />
                </div>
                <div>
                  <label className="text-[12px] text-[#86868B] block mb-1">身高 (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="175"
                    value={profile.height}
                    onChange={(e) => handleProfileChange('height', e.target.value)}
                    className="w-full py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                  />
                </div>
                <div>
                  <label className="text-[12px] text-[#86868B] block mb-1">年龄</label>
                  <input
                    type="number"
                    placeholder="30"
                    value={profile.age}
                    onChange={(e) => handleProfileChange('age', e.target.value)}
                    className="w-full py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                  />
                </div>
                <div>
                  <label className="text-[12px] text-[#86868B] block mb-1">体脂率 (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="20"
                    value={profile.body_fat}
                    onChange={(e) => handleProfileChange('body_fat', e.target.value)}
                    className="w-full py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] text-[#86868B] block mb-1">性别</label>
                <div className="flex gap-2">
                  {[{ value: 'male', label: '男' }, { value: 'female', label: '女' }].map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => handleProfileChange('gender', value)}
                      className={`flex-1 py-2.5 text-[14px] rounded-xl border transition-colors ${
                        profile.gender === value
                          ? 'bg-[#007AFF] text-white border-[#007AFF]'
                          : 'bg-[#F5F5F7] text-[#3D3D3F] border-transparent hover:bg-[#E8E8ED]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[12px] text-[#86868B] block mb-2">目标</label>
                <div className="grid grid-cols-2 gap-2">
                  {GOALS.map(({ value, label, desc }) => (
                    <button
                      key={value}
                      onClick={() => handleProfileChange('goal', value)}
                      className={`p-3 text-left rounded-xl border transition-colors ${
                        profile.goal === value
                          ? 'bg-[#007AFF] text-white border-[#007AFF]'
                          : 'bg-[#F5F5F7] text-[#3D3D3F] border-transparent hover:bg-[#E8E8ED]'
                      }`}
                    >
                      <p className="text-[13px] font-medium">{label}</p>
                      <p className={`text-[11px] ${profile.goal === value ? 'text-white/70' : 'text-[#86868B]'}`}>{desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleCalculate()}
                className="w-full py-3 bg-[#007AFF] text-white text-[15px] font-medium rounded-xl hover:bg-[#0071E3] active:bg-[#005BB5] transition-colors mt-2"
              >
                计算营养目标
              </button>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: '日均摄入', value: summary.avg_calories || 0, unit: 'kcal', color: '#007AFF' },
            { label: '日均蛋白', value: summary.avg_protein || 0, unit: 'g', color: '#34C759' },
            { label: '最新体重', value: summary.latest_weight ? summary.latest_weight.toFixed(1) : '--', unit: 'kg', color: '#FF9500' },
          ].map(({ label, value, unit, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-[11px] text-[#86868B] uppercase tracking-wider mb-1">{label}</p>
              <p className="text-2xl font-semibold" style={{ color }}>{value}</p>
              <p className="text-[11px] text-[#86868B]">{unit}</p>
            </div>
          ))}
        </div>

        {/* Calorie Intake Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#1D1D1F]">每日热量摄入</h2>
              <p className="text-[12px] text-[#86868B]">单位: kcal</p>
            </div>
            {recommendation && (
              <div className="text-right">
                <p className="text-[13px] text-[#007AFF] font-medium">{recommendation.target_calories} kcal</p>
                <p className="text-[11px] text-[#86868B]">目标</p>
              </div>
            )}
          </div>
          <NutritionChart data={records} />
        </div>

        {/* Macro Distribution Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#1D1D1F]">营养素分布</h2>
              <p className="text-[12px] text-[#86868B]">蛋白质 / 碳水 / 脂肪 (g)</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#86868B]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#34C759]" /> 蛋白</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#007AFF]" /> 碳水</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FF9500]" /> 脂肪</span>
            </div>
          </div>
          <MacroChart data={records} />
        </div>

        {/* Calorie Balance Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#1D1D1F]">摄入 vs 消耗</h2>
              <p className="text-[12px] text-[#86868B]">每日热量对比</p>
            </div>
          </div>
          <CalorieBalanceChart data={records} />
        </div>

        {/* Weight Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-semibold text-[#1D1D1F] mb-1">体重趋势</h2>
          <p className="text-[12px] text-[#86868B] mb-4">单位: kg</p>
          <WeightChart data={records} />
        </div>

        {/* Quick Entry Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-semibold text-[#1D1D1F] mb-4">快速录入</h2>
          <div className="space-y-4">
            {/* Weight */}
            <div>
              <p className="text-[13px] text-[#86868B] mb-2">体重记录</p>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.1"
                  placeholder="kg"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="flex-1 py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                />
                <button
                  onClick={handleRecordWeight}
                  className="px-5 py-2.5 bg-[#007AFF] text-white text-[14px] font-medium rounded-xl hover:bg-[#0071E3] active:bg-[#005BB5] transition-colors"
                >
                  记录
                </button>
              </div>
              {weightMsg && <p className="text-[12px] text-[#34C759] mt-1.5">{weightMsg}</p>}
            </div>

            {/* Food */}
            <div>
              <p className="text-[13px] text-[#86868B] mb-2">饮食记录</p>
              <form onSubmit={handleSubmitFood} className="space-y-2">
                <input
                  type="text"
                  placeholder="食物名称"
                  value={foodEntry.food_name}
                  onChange={(e) => setFoodEntry({ ...foodEntry, food_name: e.target.value })}
                  className="w-full py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]"
                />
                <div className="grid grid-cols-4 gap-2">
                  <input type="number" placeholder="kcal" value={foodEntry.calories} onChange={(e) => setFoodEntry({ ...foodEntry, calories: e.target.value })} className="py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]" />
                  <input type="number" step="0.1" placeholder="蛋白(g)" value={foodEntry.protein} onChange={(e) => setFoodEntry({ ...foodEntry, protein: e.target.value })} className="py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]" />
                  <input type="number" step="0.1" placeholder="碳水(g)" value={foodEntry.carbs} onChange={(e) => setFoodEntry({ ...foodEntry, carbs: e.target.value })} className="py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]" />
                  <input type="number" step="0.1" placeholder="脂肪(g)" value={foodEntry.fat} onChange={(e) => setFoodEntry({ ...foodEntry, fat: e.target.value })} className="py-2.5 px-3 text-[14px] bg-[#F5F5F7] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007AFF] text-[#1D1D1F] placeholder-[#86868B]" />
                </div>
                <button type="submit" className="w-full py-2.5 bg-[#007AFF] text-white text-[14px] font-medium rounded-xl hover:bg-[#0071E3] active:bg-[#005BB5] transition-colors">
                  提交
                </button>
              </form>
              {foodMsg && <p className="text-[12px] text-[#34C759] mt-1.5">{foodMsg}</p>}
            </div>

            {/* Apple Health */}
            <div>
              <p className="text-[13px] text-[#86868B] mb-2">Apple Health 同步</p>
              <button
                onClick={handleSyncAppleHealth}
                disabled={isSyncing}
                className="w-full py-2.5 bg-[#F5F5F7] text-[#007AFF] text-[14px] font-medium rounded-xl hover:bg-[#E8E8ED] active:bg-[#D8D8DD] transition-colors disabled:opacity-40"
              >
                {isSyncing ? '同步中...' : '同步活动能量'}
              </button>
              {syncMsg && <p className="text-[12px] text-[#86868B] mt-1.5">{syncMsg}</p>}
            </div>
          </div>
        </div>

        {/* History List */}
        {records.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="text-base font-semibold text-[#1D1D1F] mb-3">详细记录</h2>
            <div className="space-y-2">
              {records.slice().reverse().map((r) => (
                <div key={r.date} className="flex items-center justify-between py-2.5 border-b border-[#F2F2F7] last:border-0">
                  <span className="text-[13px] text-[#1D1D1F] font-medium">{r.date}</span>
                  <div className="flex items-center gap-4 text-[12px] text-[#86868B]">
                    {r.weight && <span>{r.weight}kg</span>}
                    <span>{r.calories}kcal</span>
                    <span className="text-[#34C759]">P:{r.protein}g</span>
                    <span className="text-[#007AFF]">C:{r.carbs}g</span>
                    <span className="text-[#FF9500]">F:{r.fat}g</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
