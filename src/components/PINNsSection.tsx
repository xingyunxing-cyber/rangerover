import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Brain,
  Cpu,
  Layers,
  GitBranch,
  Zap,
  BookOpen,
  ArrowRight,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import FeatureCard from './FeatureCard'

const projects = [
  {
    title: 'Navier-Stokes 方程求解',
    desc: '基于 PINNs 求解不可压缩流体的 NS 方程，实现无网格数值模拟',
    tags: ['PyTorch', 'PDE', '流体力学'],
    status: '已完成',
  },
  {
    title: '弹性力学逆问题',
    desc: '利用物理约束神经网络进行材料参数识别与应力场重构',
    tags: ['TensorFlow', '逆问题', '固体力学'],
    status: '进行中',
  },
  {
    title: '热传导方程预测',
    desc: '基于时空神经网络的瞬态温度场预测与热源反演',
    tags: ['JAX', '传热', '时序预测'],
    status: '已完成',
  },
]

const techStack = [
  { name: 'PyTorch', icon: Zap },
  { name: 'DeepXDE', icon: Layers },
  { name: 'JAX', icon: Cpu },
  { name: 'NVIDIA Modulus', icon: GitBranch },
]

/* 简化的神经网络可视化 SVG */
function NeuralNetworkViz() {
  const layers = [3, 5, 6, 5, 3]
  const width = 300
  const height = 200
  const layerGap = width / (layers.length + 1)

  const nodes: { x: number; y: number; layer: number }[] = []
  layers.forEach((count, li) => {
    const x = layerGap * (li + 1)
    for (let ni = 0; ni < count; ni++) {
      const y = (height / (count + 1)) * (ni + 1)
      nodes.push({ x, y, layer: li })
    }
  })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto opacity-60">
      {/* Connections */}
      {nodes.map((from, fi) =>
        nodes
          .filter((to) => to.layer === from.layer + 1)
          .map((to, ti) => (
            <motion.line
              key={`${fi}-${ti}`}
              x1={from.x} y1={from.y}
              x2={to.x} y2={to.y}
              stroke="url(#grad)"
              strokeWidth={0.5}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: (fi + ti) * 0.1 }}
            />
          ))
      )}
      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x} cy={node.y} r={3}
          fill={node.layer === 0 || node.layer === layers.length - 1 ? '#3b82f6' : '#8b5cf6'}
          initial={{ scale: 0 }}
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
        />
      ))}
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function PINNsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pinns" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 radial-gradient" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="🧠 Physics-Informed Neural Networks"
          title={
            <>
              用神经网络<span className="gradient-text">求解物理方程</span>
            </>
          }
          subtitle="将物理定律嵌入深度学习，实现数据与物理双驱动的科学计算范式"
        />

        {/* Main feature showcase */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Neural network visualization card */}
          <FeatureCard
            icon={<Brain className="w-10 h-10 text-blue-500" />}
            title="物理约束神经网络"
            description="通过在损失函数中嵌入偏微分方程残差，实现无需标注数据的物理场预测。支持正问题与逆问题求解。"
            glowClass="glow-blue"
          >
            <div className="mt-4 p-4 code-block">
              <NeuralNetworkViz />
              <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                <span>输入层 (x, t, μ)</span>
                <span>隐藏层 × 4</span>
                <span>输出层 (u, v, p)</span>
              </div>
            </div>
          </FeatureCard>

          {/* Code showcase card */}
          <FeatureCard
            icon={<Cpu className="w-10 h-10 text-purple-500" />}
            title="优雅的 API 设计"
            description="简洁直观的代码接口，从定义物理方程到训练模型只需数行代码，让科研工作更加高效。"
            glowClass="glow-purple"
          >
            <div className="mt-4 code-block p-4 text-sm overflow-x-auto">
              <pre className="text-zinc-300">
                <code>{`# 定义 PDE 残差
def pde_residual(net, x, t):
    u = net(x, t)
    u_t = grad(u, t)
    u_xx = grad(grad(u, x), x)
    # 热传导方程: ∂u/∂t = α·∂²u/∂x²
    return u_t - alpha * u_xx

# 训练 PINNs 模型
model = PINN(layers=[2, 64, 64, 64, 1])
model.fit(pde_loss=pde_residual,
          boundary=bc_data,
          epochs=10000)`}</code>
              </pre>
            </div>
          </FeatureCard>
        </div>

        {/* Project cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-6 mb-12">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-gradient-border p-6 group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  proj.status === '已完成'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                  {proj.status}
                </span>
                <ArrowRight size={14} className="text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
              <h4 className="font-semibold mb-2">{proj.title}</h4>
              <p className="text-sm text-zinc-400 mb-4">{proj.desc}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded bg-white/5 text-zinc-500">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <span className="text-sm text-zinc-600">技术栈：</span>
          {techStack.map((tech) => (
            <div key={tech.name} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/5">
              <tech.icon size={16} className="text-zinc-500" />
              <span className="text-sm text-zinc-400">{tech.name}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/5">
            <BookOpen size={16} className="text-zinc-500" />
            <span className="text-sm text-zinc-400">更多论文复现...</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
