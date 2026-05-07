import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Play,
  BookOpen,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  ArrowUpRight,
  Video,
  PenTool,
  Mic,
} from 'lucide-react'
import SectionHeader from './SectionHeader'

const contentTypes = [
  {
    icon: Video,
    label: '视频教程',
    count: '50+',
    color: 'text-red-400 bg-red-500/10',
  },
  {
    icon: PenTool,
    label: '技术博客',
    count: '120+',
    color: 'text-orange-400 bg-orange-500/10',
  },
  {
    icon: Mic,
    label: '播客访谈',
    count: '30+',
    color: 'text-pink-400 bg-pink-500/10',
  },
]

const articles = [
  {
    date: '2026 年 4 月',
    category: '深度学习',
    title: '从零开始理解物理信息神经网络 (PINNs)',
    desc: '一篇面向初学者的 PINNs 入门指南，从数学基础到代码实现，手把手教你构建第一个物理约束模型。',
    readTime: '15 分钟',
    views: '12.5K',
    likes: '856',
  },
  {
    date: '2026 年 3 月',
    category: '有限元分析',
    title: 'ABAQUS 二次开发：Python 脚本自动化建模',
    desc: '系统讲解如何利用 Python 对 ABAQUS 进行二次开发，实现参数化建模与批量仿真分析。',
    readTime: '12 分钟',
    views: '8.3K',
    likes: '621',
  },
  {
    date: '2026 年 2 月',
    category: '流体力学',
    title: 'OpenFOAM 湍流模型选择指南',
    desc: '对比 k-ε、k-ω SST、LES 等主流湍流模型的适用场景，附带完整的案例验证与网格收敛分析。',
    readTime: '20 分钟',
    views: '15.2K',
    likes: '1.2K',
  },
]

const stats = [
  { label: '全网粉丝', value: '50K+', icon: Heart },
  { label: '文章阅读量', value: '500K+', icon: Eye },
  { label: '视频播放量', value: '2M+', icon: Play },
  { label: '互动评论', value: '10K+', icon: MessageCircle },
]

export default function MediaSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="media" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 radial-gradient-purple" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="📱 自媒体平台"
          title={
            <>
              知识分享，<span className="gradient-text-warm">让学术不再枯燥</span>
            </>
          }
          subtitle="将复杂的科研内容转化为通俗易懂的视频与文章，助力更多人走进计算力学与 AI 的世界"
        />

        {/* Stats bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-gradient-border p-6 text-center"
            >
              <stat.icon className="w-6 h-6 mx-auto mb-3 text-zinc-500" />
              <div className="text-2xl md:text-3xl font-bold gradient-text-warm mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Content types */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {contentTypes.map((type, i) => (
            <motion.div
              key={type.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/5 border border-white/10"
            >
              <div className={`w-8 h-8 rounded-lg ${type.color} flex items-center justify-center`}>
                <type.icon size={16} />
              </div>
              <div>
                <div className="text-sm font-medium">{type.label}</div>
                <div className="text-xs text-zinc-500">{type.count} 内容</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Article list */}
        <div className="space-y-4 mb-12">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="card-gradient-border p-6 md:p-8 group cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs text-zinc-600">{article.date}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400">
                      {article.category}
                    </span>
                    <span className="text-xs text-zinc-600">
                      <BookOpen size={12} className="inline mr-1" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-orange-400 transition-colors flex items-center gap-2">
                    {article.title}
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{article.desc}</p>
                </div>
                <div className="flex md:flex-col gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> {article.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart size={12} /> {article.likes}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Platform links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {['Bilibili', '知乎', '微信公众号', 'YouTube', 'GitHub'].map((platform) => (
            <a
              key={platform}
              href="#"
              className="px-5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2"
            >
              {platform}
              <TrendingUp size={12} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
