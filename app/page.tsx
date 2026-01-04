'use client';

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Music, 
  Moon, 
  Sun, 
  Code2, 
  Sparkles,
  ArrowRight,
  Mail,
  ArrowLeft,
  ChevronRight,
  Twitter
} from 'lucide-react';

// --- 类型定义 ---
interface ArticleContent {
  id: string;
  title: string;
  text: string;
}

interface Article {
  id: number;
  title: string;
  category: string;
  desc: string;
  date: string;
  content: ArticleContent[];
}

interface Project {
  name: string;
  desc: string;
  stars: string;
  tech: string;
}

interface MusicItem {
  name: string;
  artist: string;
  cover: string;
}

type ViewMode = 'home' | 'article';

// --- 数据配置 ---
const ARTICLES: Article[] = [
  { 
    id: 1, 
    title: '深入理解 Next.js 14 App Router', 
    category: '技术', 
    desc: '探索 React Server Components 与现代路由的结合。', 
    date: '2023.11',
    content: [
      { id: 'intro', title: '前言', text: 'Next.js 14 的 App Router 引入了全新的范式，彻底改变了我们构建 React 应用的方式。它不仅提升了开发体验，更在性能优化上迈出了一大步。' },
      { id: 'rsc', title: 'React Server Components', text: 'Server Components 允许我们在服务器端运行组件，减少了发送到浏览器的 JavaScript 负载。这意味着更快的首屏渲染和更好的 SEO。' },
      { id: 'routing', title: '新型路由机制', text: '通过文件系统路由和布局（Layouts），我们可以更轻松地管理复杂的 UI 结构。嵌套路由使得页面间的状态保持变得异常简单。' },
      { id: 'streaming', title: '流式渲染 (Streaming)', text: '流式渲染允许服务器将组件按块发送到浏览器，用户可以先看到页面的重要部分，而无需等待整个页面加载完成。' },
      { id: 'summary', title: '总结', text: '转向 App Router 可能需要一定的学习曲线，但它带来的长期收益是显而易见的。它是未来 Web 开发的风向标。' }
    ]
  },
  { 
    id: 2, 
    title: '我的 2023 总结：从零到一的开源之路', 
    category: '生活', 
    desc: '关于坚持、社区与个人成长的思考。', 
    date: '2023.12',
    content: [
      { id: 'start', title: '缘起', text: '2023年初，我决定深耕开源领域。起初只是为了解决自己的痛点，没想到收到了社区的积极反馈。' },
      { id: 'growth', title: '成长与挑战', text: '管理一个开源项目不仅是写代码，更多的是关于沟通、文档编写和解决 Issue。在这个过程中，我的技术视野得到了极大扩展。' },
      { id: 'future', title: '展望 2024', text: '未来一年，我计划继续优化现有工具，并尝试探索 AI 与传统开发流结合的可能性。' }
    ]
  },
  { 
    id: 3, 
    title: 'Tailwind CSS 的设计哲学', 
    category: '设计', 
    desc: '为什么实用优先的 CSS 框架改变了前端开发流程？', 
    date: '2023.10', 
    content: [] 
  },
];

const PROJECTS: Project[] = [
  { name: 'Awesome UI Library', desc: '一套基于高性能基准测试的组件系统', stars: '1.2k', tech: 'React / TS' },
  { name: 'Next Starter Kit', desc: '开箱即用的工程化模板，集成 CI/CD', stars: '850', tech: 'Next.js' },
  { name: 'AI Explorer', desc: '探索大语言模型边界的交互式实验项目', stars: '430', tech: 'Python' },
];

const MUSIC_LIST: MusicItem[] = [
  { name: 'Nuvole Bianche', artist: 'Ludovico Einaudi', cover: 'https://images.unsplash.com/photo-1507838596058-a7628c73e5e3?w=200&h=200&fit=crop' },
  { name: 'Stay', artist: 'The Kid LAROI', cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=200&h=200&fit=crop' },
  { name: 'Lemon', artist: '米津玄師', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
];

const SKILLS: string[] = ['Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'Rust', 'Figma'];

// --- 装饰性 SVG 组件 ---
const DecorativeBG: React.FC<{ type: 'about' | 'articles' | 'projects' | 'detail' }> = ({ type }) => {
  const commonClasses = "absolute -z-10 opacity-[0.05] dark:opacity-[0.1] text-zinc-900 dark:text-white pointer-events-none transition-all duration-1000";
   
  switch(type) {
    case 'about':
      return (
        <svg className={`${commonClasses} top-0 -left-20 w-[600px] h-[600px]`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="0.5" />
          <path d="M12 2a10 10 0 0 1 10 10" strokeWidth="1" />
        </svg>
      );
    case 'articles':
      return (
        <svg className={`${commonClasses} -bottom-20 -right-20 w-[500px] h-[500px] rotate-12`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeWidth="0.5" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeWidth="0.5" />
        </svg>
      );
    case 'projects':
      return (
        <svg className={`${commonClasses} top-1/2 -translate-y-1/2 -left-40 w-[700px] h-[700px]`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth="0.2" />
          <path d="M8 21h8" strokeWidth="0.5" /><path d="M12 17v4" strokeWidth="0.5" />
        </svg>
      );
    case 'detail':
      return (
        <svg className={`${commonClasses} top-0 right-0 w-[800px] h-[800px]`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="0.1" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // 初始化暗色模式（修复 SSR 水合问题）
  useEffect(() => {
    // 检查本地存储或系统偏好
    const isDark = localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // 切换暗色模式
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // 处理文章点击
  const handleArticleClick = (article: Article): void => {
    setSelectedArticle(article);
    setCurrentView('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 处理返回主页
  const handleBackHome = (): void => {
    setCurrentView('home');
    setSelectedArticle(null);
  };

  if (currentView === 'article' && selectedArticle) {
    return (
      <div className={`min-h-screen transition-colors duration-500 font-sans ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900'}`}>
        <DecorativeBG type="detail" />
         
        {/* 详情页导航 */}
        <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md">
          <button 
            onClick={handleBackHome}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Home
          </button>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>

        <main className="max-w-7xl mx-auto pt-32 px-8 md:px-24 flex flex-col lg:flex-row gap-16 pb-32">
          {/* 左侧：文章列表/内容 */}
          <article className="flex-1 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-blue-500 font-bold uppercase tracking-widest">{selectedArticle.category}</span>
                <span className="text-xs text-zinc-400 font-mono">{selectedArticle.date}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                {selectedArticle.title}
              </h1>
              <p className="text-xl text-zinc-500 dark:text-zinc-400 italic border-l-4 border-zinc-200 dark:border-zinc-800 pl-6 leading-relaxed">
                {selectedArticle.desc}
              </p>
            </header>

            <div className="space-y-16">
              {selectedArticle.content.length > 0 ? selectedArticle.content.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-32 space-y-4">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <span className="text-zinc-200 dark:text-zinc-800 font-mono text-lg">#</span>
                    {section.title}
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                    {section.text}
                  </p>
                </section>
              )) : (
                <div className="py-20 text-center text-zinc-400">文章内容正在撰写中...</div>
              )}
            </div>
          </article>

          {/* 右侧：文章目录 */}
          <aside className="w-full lg:w-64">
            <div className="sticky top-32 space-y-8 animate-in fade-in slide-in-from-right-4 duration-1000">
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">Table of Contents</h3>
                <nav className="flex flex-col gap-3">
                  {selectedArticle.content.map((section) => (
                    <a 
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-sm text-zinc-500 hover:text-blue-500 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900'}`}>
       
      {/* 顶部导航 */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm">
        <div className="text-lg font-bold tracking-tighter uppercase">Cbiu Room.</div>
        <div className="flex items-center gap-8">
          <a href="#about" className="text-xs font-medium uppercase tracking-widest text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors">Intro</a>
          <a href="#articles" className="text-xs font-medium uppercase tracking-widest text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors">Work</a>
          <a href="#projects" className="text-xs font-medium uppercase tracking-widest text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors">Code</a>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      <main className="relative">
         
        {/* Section: Hero */}
        <section id="about" className="relative min-h-screen flex items-center px-8 md:px-24 overflow-hidden pt-20">
          <DecorativeBG type="about" />
          <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-16">
            <div className="flex-1 space-y-10">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight">
                  Chibiao <br /> Wu.
                </h1>
                <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
                  你好，我是一位热爱构建极致体验的开发者。我坚信代码是艺术，而简约是最高级的表达。
                </p>
              </div>
               
              <div className="flex flex-wrap gap-x-12 gap-y-6 pt-6">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">Stack</span>
                  <div className="flex gap-3 text-sm font-medium">
                      {SKILLS.slice(0, 3).join(' / ')}
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">Social</span>
                  <div className="flex gap-4">
                    <a href="#" className="hover:text-blue-500 transition-colors dark:text-zinc-400"><Github className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-blue-400 transition-colors dark:text-zinc-400"><Twitter className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-red-400 transition-colors dark:text-zinc-400"><Mail className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-tr from-blue-500 to-purple-500 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-pulse"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[3rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-2">
                <img 
                  src="/avatar.jpg" 
                  alt="Avatar" 
                  className="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center shadow-xl rotate-12">
                <Code2 className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Section: Articles */}
        <section id="articles" className="relative py-32 px-8 md:px-24 border-t border-zinc-100 dark:border-zinc-900">
          <DecorativeBG type="articles" />
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <h2 className="text-5xl font-bold">Featured Insights</h2>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-xs text-sm leading-relaxed">记录关于技术探索、设计思考以及生活随机灵感的文字。</p>
            </div>
             
            <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {ARTICLES.map((art) => (
                <div 
                  key={art.id} 
                  onClick={() => handleArticleClick(art)}
                  className="group flex flex-col md:flex-row md:items-center py-10 transition-all hover:px-4 cursor-pointer"
                >
                  <span className="text-sm font-mono text-zinc-400 md:w-32 mb-4 md:mb-0">{art.date}</span>
                  <div className="flex-1 space-y-1">
                    <h3 className="text-2xl font-semibold group-hover:text-blue-500 transition-colors flex items-center gap-3">
                      {art.title}
                      <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{art.desc}</p>
                  </div>
                  <span className="hidden md:block text-[10px] uppercase tracking-widest px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-full text-zinc-400">
                    {art.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Projects */}
        <section id="projects" className="relative py-32 px-8 md:px-24 bg-zinc-50/50 dark:bg-zinc-900/20">
          <DecorativeBG type="projects" />
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4 space-y-6">
              <h2 className="text-5xl font-bold leading-tight">Open Source</h2>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                我热爱开源。这些是我在 GitHub 上维护的一些项目，旨在解决实际问题并提升开发体验。
              </p>
              <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest group">
                View All Repos <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
             
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
              {PROJECTS.map((p) => (
                <div key={p.name} className="flex flex-col justify-between p-1 border-b border-zinc-200 dark:border-zinc-800 h-64 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors pb-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <h4 className="text-2xl font-bold tracking-tight">{p.name}</h4>
                      <span className="text-xs font-mono text-zinc-400">★ {p.stars}</span>
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{p.tech}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Music */}
        <section className="py-32 px-8 md:px-24">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 w-full">
              <h2 className="text-4xl font-bold">Listening.</h2>
              <div className="space-y-6">
                {MUSIC_LIST.map((m, i) => (
                  <div key={i} className="flex items-center gap-6 group cursor-pointer">
                    <span className="text-xs font-mono text-zinc-300 dark:text-zinc-700">0{i+1}</span>
                    <div className="flex-1 border-b border-zinc-100 dark:border-zinc-900 py-4 flex justify-between items-center group-hover:border-zinc-300 dark:group-hover:border-zinc-700 transition-colors">
                      <div>
                        <h4 className="font-medium">{m.name}</h4>
                        <p className="text-xs text-zinc-500">{m.artist}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Music className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-80 h-80 bg-zinc-100 dark:bg-zinc-900 rounded-[4rem] overflow-hidden rotate-3 relative shadow-2xl">
                <img 
                  src={MUSIC_LIST[0].cover} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110" 
                  alt="Music Cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <p className="text-white text-xs font-medium tracking-widest uppercase">Currently Spinning</p>
                </div>
            </div>
          </div>
        </section>

        {/* Section: AI */}
        <section className="py-40 text-center px-8 border-t border-zinc-100 dark:border-zinc-900">
            <Sparkles className="w-8 h-8 mx-auto mb-6 text-zinc-300 animate-pulse" />
            <h2 className="text-2xl font-bold mb-2 italic tracking-tight">AI Experiment is coming soon.</h2>
            <p className="text-zinc-400 text-sm">正在构建智能问答模块，敬请期待。</p>
        </section>

      </main>

      <footer className="px-8 md:px-24 py-20 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-400">
        <div className="text-xs font-medium uppercase tracking-[0.3em]">© 2024 PORTFOLIO</div>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-zinc-950 dark:hover:text-white transition-colors">Email</a>
        </div>
      </footer>
    </div>
  );
}