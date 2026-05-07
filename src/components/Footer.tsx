import { motion } from 'framer-motion'
import { GitFork, Mail, ArrowUpRight } from 'lucide-react'

const links = {
  研究方向: [
    { label: 'PINNs 深度学习', href: '#pinns' },
    { label: '固体力学分析', href: '#mechanics' },
    { label: '流体力学仿真', href: '#mechanics' },
    { label: '多物理场耦合', href: '#mechanics' },
  ],
  内容平台: [
    { label: 'Bilibili', href: '#' },
    { label: '知乎', href: '#' },
    { label: '微信公众号', href: '#' },
    { label: 'GitHub', href: '#' },
  ],
  资源: [
    { label: '代码仓库', href: '#' },
    { label: '论文笔记', href: '#' },
    { label: '教程合集', href: '#' },
    { label: '工具推荐', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            一起<span className="gradient-text">探索科学</span>的边界
          </h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-lg mx-auto">
            无论是学术合作、技术交流还是项目咨询，欢迎随时联系
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:contact@example.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Mail size={18} />
              发送邮件
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/10 font-medium hover:bg-white/15 transition-all"
            >
              <GitFork size={18} />
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                R
              </div>
              <span className="font-semibold">研究工作站</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              融合 AI 与力学仿真的个人科研平台，致力于推动计算科学的前沿探索与知识传播。
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-sm font-medium mb-4 text-zinc-300">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-zinc-500 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            © 2026 研究工作站. 保留所有权利.
          </p>
          <div className="flex items-center gap-6 text-sm text-zinc-600">
            <a href="#" className="hover:text-zinc-400 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">使用条款</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
