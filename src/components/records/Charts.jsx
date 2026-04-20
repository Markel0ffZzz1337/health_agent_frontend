import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const APPLE_BLUE = '#007AFF'
const GRAY_300 = '#E5E5E7'
const GRAY_500 = '#86868B'
const GREEN = '#34C759'
const ORANGE = '#FF9500'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl p-3 shadow-lg border border-[#E5E5E7]">
        <p className="text-[13px] font-medium text-[#1D1D1F] mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-[12px] text-[#3D3D3F]">
            <span style={{ color: entry.color }}>{entry.name}:</span> {entry.value}{entry.unit || ''}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function NutritionChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-[#86868B] text-sm">
        暂无营养数据
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRAY_300} vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={{ stroke: GRAY_300 }}
          tickLine={false}
          tickFormatter={(v) => v.slice(5)}
        />
        <YAxis
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={35}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,122,255,0.08)' }} />
        <Bar dataKey="calories" name="热量" unit="kcal" fill={APPLE_BLUE} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function MacroChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-[#86868B] text-sm">
        暂无营养数据
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barSize={12}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRAY_300} vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={{ stroke: GRAY_300 }}
          tickLine={false}
          tickFormatter={(v) => v.slice(5)}
        />
        <YAxis
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={35}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,122,255,0.08)' }} />
        <Bar dataKey="protein" name="蛋白质" unit="g" fill={GREEN} radius={[4, 4, 0, 0]} />
        <Bar dataKey="carbs" name="碳水" unit="g" fill={APPLE_BLUE} radius={[4, 4, 0, 0]} />
        <Bar dataKey="fat" name="脂肪" unit="g" fill={ORANGE} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function WeightChart({ data }) {
  const weightData = data?.filter((r) => r.weight != null) || []

  if (weightData.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-[#86868B] text-sm">
        暂无体重数据
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={weightData} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRAY_300} vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={{ stroke: GRAY_300 }}
          tickLine={false}
          tickFormatter={(v) => v.slice(5)}
        />
        <YAxis
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={35}
          domain={['auto', 'auto']}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-white rounded-xl p-3 shadow-lg border border-[#E5E5E7]">
                  <p className="text-[13px] font-medium text-[#1D1D1F]">{label}</p>
                  <p className="text-[12px] text-[#3D3D3F]">
                    <span style={{ color: APPLE_BLUE }}>体重:</span> {payload[0].value}kg
                  </p>
                </div>
              )
            }
            return null
          }}
          cursor={{ fill: 'rgba(0,122,255,0.08)' }}
        />
        <Bar dataKey="weight" name="体重" unit="kg" fill={APPLE_BLUE} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function CalorieBalanceChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-[#86868B] text-sm">
        暂无数据
      </div>
    )
  }

  const chartData = data.map((r) => ({
    date: r.date,
    name: r.date.slice(5),
    intake: r.calories || 0,
    burned: r.burned_calories || 0,
  }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRAY_300} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={{ stroke: GRAY_300 }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: GRAY_500, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={35}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-white rounded-xl p-3 shadow-lg border border-[#E5E5E7]">
                  <p className="text-[13px] font-medium text-[#1D1D1F] mb-2">{label}</p>
                  <p className="text-[12px] text-[#3D3D3F]">
                    <span style={{ color: APPLE_BLUE }}>摄入:</span> {payload[0].value}kcal
                  </p>
                  <p className="text-[12px] text-[#3D3D3F]">
                    <span style={{ color: ORANGE }}>消耗:</span> {payload[1].value}kcal
                  </p>
                </div>
              )
            }
            return null
          }}
          cursor={{ fill: 'rgba(0,122,255,0.08)' }}
        />
        <Bar dataKey="intake" name="摄入" unit="kcal" fill={APPLE_BLUE} radius={[4, 4, 0, 0]} />
        <Bar dataKey="burned" name="消耗" unit="kcal" fill={ORANGE} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
