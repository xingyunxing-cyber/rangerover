# 科研工作站 — 个人学术网站

> 融合 PINNs 深度学习、自媒体创作与力学仿真分析的个人科研展示平台
> 设计风格参考 [Cursor](https://cursor.com) 官网，采用深色主题 + 渐变高亮 + 卡片式布局

---

## 预览

- **首页 Hero**：全屏暗色背景 + 动态光晕 + 网格纹理，突出"以计算之力，探索科学前沿"主题
- **PINNs 板块**：神经网络动态可视化、代码示例、项目卡片
- **自媒体板块**：数据统计、文章列表、平台链接
- **力学分析板块**：固体力学应力场 + 流体力学流线图可视化、案例展示

## 技术栈

| 分类 | 技术 |
|------|------|
| 构建工具 | [Vite](https://vitejs.dev/) 8.x |
| 前端框架 | [React](https://react.dev/) 19 + TypeScript |
| 样式方案 | [Tailwind CSS](https://tailwindcss.com/) v4 |
| 动画库 | [Framer Motion](https://www.framer.com/motion/) |
| 图标库 | [Lucide React](https://lucide.dev/) |
| 字体 | Inter + Noto Sans SC + JetBrains Mono |

## 项目结构

```
├── index.html                 # 入口 HTML
├── public/
│   └── favicon.svg            # 网站图标
├── src/
│   ├── main.tsx               # React 挂载入口
│   ├── App.tsx                # 主应用组件
│   ├── index.css              # 全局样式 & Tailwind 配置
│   └── components/
│       ├── Navbar.tsx         # 顶部导航栏（固定定位、滚动透明变模糊）
│       ├── Hero.tsx           # 首页全屏 Hero 区域
│       ├── SectionHeader.tsx  # 通用板块标题组件
│       ├── FeatureCard.tsx    # 通用特性卡片组件
│       ├── PINNsSection.tsx   # PINNs 深度学习板块
│       ├── MediaSection.tsx   # 个人自媒体板块
│       ├── MechanicsSection.tsx # 固体力学 & 流体力学板块
│       └── Footer.tsx         # 页脚 + 联系方式
├── vite.config.ts             # Vite 配置
├── tsconfig.json              # TypeScript 配置
├── package.json               # 依赖管理
└── eslint.config.js           # ESLint 配置
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 设计亮点

1. **深色主题**：纯黑底色 `#000` 配合低对比度边框与微光效果，营造沉浸感
2. **渐变文字**：蓝→紫→青渐变 / 橙→红→粉渐变 / 绿→青→蓝渐变，为不同板块赋予视觉区分
3. **动态可视化**：
   - 神经网络节点脉冲动画（PINNs 板块）
   - 应力场彩虹色条可视化（固体力学）
   - 流线图路径动画（流体力学）
4. **滚动动画**：基于 `useInView` 的卡片入场动画，渐入 + 上移效果
5. **毛玻璃导航**：滚动后导航栏变为半透明 + 模糊背景
6. **响应式设计**：完美适配桌面、平板与移动端

## 自定义指南

- **修改个人信息**：编辑 `Footer.tsx` 中的联系方式与链接
- **更新项目数据**：编辑各 Section 组件中的数据数组（如 `projects`、`articles`、`solidCases` 等）
- **调整配色**：修改 `index.css` 中的 `@theme` 变量
- **添加实际链接**：替换各组件中 `href="#"` 的占位链接

## 许可证

MIT License
