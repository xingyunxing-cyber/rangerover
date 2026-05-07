import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Box,
  Waves,
  ArrowRight,
  Settings,
  BarChart3,
  Grid3x3,
  Wind,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import FeatureCard from './FeatureCard'

const solidCases = [
  {
    title: '复合材料层合板分析',
    desc: '多尺度分析方法预测碳纤维复合材料的渐进损伤与失效行为',
    tools: ['ABAQUS', 'Python', 'UMAT'],
    image: '🔩',
  },
  {
    title: '接触与摩擦力学',
    desc: '非线性接触问题的有限元分析，涵盖大变形与材料非线性',
    tools: ['ANSYS', 'APDL', 'Python'],
    image: '⚙️',
  },
  {
    title: '断裂力学与疲劳分析',
    desc: '基于 XFEM 和内聚力模型的裂纹扩展预测与寿命评估',
    tools: ['ABAQUS', 'Franc3D', 'MATLAB'],
    image: '🔬',
  },
]

const fluidCases = [
  {
    title: '翼型绕流仿真',
    desc: '高雷诺数下 NACA 翼型的气动特性分析与优化设计',
    tools: ['OpenFOAM', 'ParaView', 'Python'],
    image: '✈️',
  },
  {
    title: '多相流模拟',
    desc: 'VOF 方法模拟气液两相流动，研究液滴撞击与破碎过程',
    tools: ['Fluent', 'UDF', 'MATLAB'],
    image: '💧',
  },
  {
    title: '流固耦合分析',
    desc: '风载荷作用下柔性结构的双向流固耦合动态响应分析',
    tools: ['STAR-CCM+', 'ABAQUS', 'Python'],
    image: '🌊',
  },
]

const capabilities = [
  { icon: Grid3x3, label: '有限元分析', desc: '高精度网格划分与求解' },
  { icon: Wind, label: 'CFD 仿真', desc: '计算流体动力学分析' },
  { icon: Settings, label: '多物理场', desc: '流固热耦合计算' },
  { icon: BarChart3, label: '后处理分析', desc: '数据可视化与报告' },
]

/* 简化的应力场可视化 */
function StressFieldViz() {
  return (
    <svg viewBox="0 0 300 150" className="w-full h-auto">
      <defs>
        <linearGradient id="stress-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="30%" stopColor="#10b981" />
          <stop offset="60%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      {/* Beam shape with stress coloring */}
      <rect x="30" y="40" width="240" height="70" rx="4" fill="url(#stress-grad)" opacity="0.7" />
      {/* Grid lines */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={30 + i * 20} y1="40"
          x2={30 + i * 20} y2="110"
          stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"
        />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="30" y1={40 + i * 23.3}
          x2="270" y2={40 + i * 23.3}
          stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"
        />
      ))}
      {/* Fixed support */}
      <rect x="20" y="35" width="10" height="80" fill="#333" rx="2" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line
          key={`s-${i}`}
          x1="20" y1={40 + i * 16}
          x2="10" y2={48 + i * 16}
          stroke="#555" strokeWidth="1.5"
        />
      ))}
      {/* Force arrow */}
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <line x1="270" y1="75" x2="290" y2="75" stroke="#ef4444" strokeWidth="2" />
        <polygon points="288,70 295,75 288,80" fill="#ef4444" />
        <text x="278" y="68" fill="#ef4444" fontSize="8" textAnchor="middle">F</text>
      </motion.g>
      {/* Legend */}
      <rect x="100" y="125" width="100" height="8" rx="4" fill="url(#stress-grad)" />
      <text x="95" y="142" fill="#666" fontSize="7" textAnchor="end">低</text>
      <text x="205" y="142" fill="#666" fontSize="7">高</text>
      <text x="150" y="142" fill="#888" fontSize="7" textAnchor="middle">von Mises 应力</text>
    </svg>
  )
}

/* 简化的流场可视化 */
function FlowFieldViz() {
  const streamlines = Array.from({ length: 7 }).map((_, i) => {
    const y = 25 + i * 18
    const amplitude = i < 2 || i > 4 ? 5 : 15 - Math.abs(i - 3) * 3
    return { y, amplitude }
  })

  return (
    <svg viewBox="0 0 300 150" className="w-full h-auto">
      <defs>
        <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      {/* Airfoil shape */}
      <ellipse cx="150" cy="75" rx="50" ry="15" fill="#222" stroke="#444" strokeWidth="1" />
      {/* Streamlines */}
      {streamlines.map((sl, i) => (
        <motion.path
          key={i}
          d={`M 20,${sl.y} Q 100,${sl.y - sl.amplitude} 150,${sl.y} Q 200,${sl.y + sl.amplitude} 280,${sl.y}`}
          fill="none"
          stroke="url(#flow-grad)"
          strokeWidth="1"
          strokeDasharray="4 2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
          opacity={0.6}
        />
      ))}
      {/* Velocity arrows */}
      {[40, 80, 120, 200, 240].map((x, i) => (
        <motion.g
          key={`arrow-${i}`}
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
        >
          <line x1={x} y1={20} x2={x + 12} y2={20} stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
          <polygon points={`${x + 10},17 ${x + 15},20 ${x + 10},23`} fill="#06b6d4" opacity="0.5" />
        </motion.g>
      ))}
      {/* Labels */}
      <text x="150" y="145" fill="#888" fontSize="8" textAnchor="middle">速度流线图</text>
    </svg>
  )
}

export default function MechanicsSection() {
  const solidRef = useRef(null)
  const fluidRef = useRef(null)
  const solidInView = useInView(solidRef, { once: true, margin: '-100px' })
  const fluidInView = useInView(fluidRef, { once: true, margin: '-100px' })

  return (
    <section id="mechanics" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 radial-gradient-cyan" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="🔬 固体力学 & 流体力学"
          title={
            <>
              精密仿真，<span className="gradient-text-green">洞察力学本质</span>
            </>
          }
          subtitle="从微观材料到宏观结构，从层流到湍流，用数值方法揭示力学问题的内在规律"
        />

        {/* Capabilities row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-gradient-border p-5 text-center"
            >
              <cap.icon className="w-8 h-8 mx-auto mb-3 text-cyan-500" />
              <div className="font-medium text-sm mb-1">{cap.label}</div>
              <div className="text-xs text-zinc-500">{cap.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Solid Mechanics */}
        <div ref={solidRef} className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={solidInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Box className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">固体力学分析</h3>
              <p className="text-sm text-zinc-500">Solid Mechanics & Structural Analysis</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Visualization */}
            <FeatureCard
              icon={<Box className="w-8 h-8 text-blue-500" />}
              title="应力场可视化"
              description="有限元后处理展示结构应力分布与变形模态"
              glowClass="glow-blue"
            >
              <div className="mt-4 code-block p-4">
                <StressFieldViz />
              </div>
            </FeatureCard>

            {/* Case cards */}
            <div className="space-y-4">
              {solidCases.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={solidInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="card-gradient-border p-5 group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{c.image}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors flex items-center gap-2">
                        {c.title}
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h4>
                      <p className="text-sm text-zinc-400 mb-2">{c.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {c.tools.map((tool) => (
                          <span key={tool} className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Fluid Mechanics */}
        <div ref={fluidRef}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={fluidInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Waves className="w-5 h-5 text-cyan-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">流体力学分析</h3>
              <p className="text-sm text-zinc-500">Computational Fluid Dynamics</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Case cards */}
            <div className="space-y-4">
              {fluidCases.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={fluidInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="card-gradient-border p-5 group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{c.image}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                        {c.title}
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h4>
                      <p className="text-sm text-zinc-400 mb-2">{c.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {c.tools.map((tool) => (
                          <span key={tool} className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Visualization */}
            <FeatureCard
              icon={<Waves className="w-8 h-8 text-cyan-500" />}
              title="流场可视化"
              description="CFD 仿真结果的流线与速度场分布展示"
              glowClass="glow-cyan"
            >
              <div className="mt-4 code-block p-4">
                <FlowFieldViz />
              </div>
            </FeatureCard>
          </div>
        </div>
      </div>
    </section>
  )
}
