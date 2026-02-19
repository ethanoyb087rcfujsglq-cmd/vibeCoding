import React, { useState } from 'react';
import { Terminal, Sparkles, Rocket, Code2, Zap, Layout, Github, CheckCircle } from 'lucide-react';

const App = () => {
  const [vibeScore, setVibeScore] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);
  const [status, setStatus] = useState("等待初始化...");

  const boostVibe = () => {
    setIsDeploying(true);
    setStatus("正在注入 AI 能量...");
    
    let progress = vibeScore;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setIsDeploying(false);
        setStatus("系统状态：绝对完美 (100%)");
      }
      setVibeScore(progress);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">
      {/* 背景光效 */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      {/* 导航栏 */}
      <nav className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <Sparkles className="text-purple-400 w-5 h-5" />
            <span>Vibe<span className="text-purple-400">Code</span></span>
          </div>
          <div className="hidden md:flex gap-6 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">文档</a>
            <a href="#" className="hover:text-white transition-colors">组件</a>
            <a href="#" className="hover:text-white transition-colors">部署指南</a>
          </div>
          <a href="#" className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-medium transition-all border border-white/5 flex items-center gap-2">
            <Github className="w-4 h-4" />
            <span>Star on GitHub</span>
          </a>
        </div>
      </nav>

      {/* 主要内容区域 */}
      <main className="max-w-6xl mx-auto px-6 pt-20 pb-32">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            V1.0 Yarn 部署就绪
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-purple-100 to-slate-400 bg-clip-text text-transparent">
            编写代码，<br />
            顺应心流。
          </h1>
          
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            这是一个用于练习现代前端部署的样板项目。
            它包含了 React 组件、Tailwind 样式以及交互逻辑，
            是你测试 Yarn 构建和 GitHub Pages 部署流程的完美起点。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={boostVibe}
              disabled={isDeploying || vibeScore === 100}
              className={`px-8 py-4 rounded-xl font-bold text-white transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-purple-500/25 ${
                vibeScore === 100 
                  ? 'bg-green-500 hover:bg-green-600 cursor-default' 
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500'
              }`}
            >
              {vibeScore === 100 ? <CheckCircle className="w-5 h-5"/> : <Rocket className="w-5 h-5" />}
              {vibeScore === 100 ? "部署成功" : "启动 Vibe Check"}
            </button>
            <button className="px-8 py-4 rounded-xl font-bold text-slate-300 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-all">
              阅读文档
            </button>
          </div>
        </div>

        {/* 交互演示区域 (Dashboard Mockup) */}
        <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 opacity-20 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Terminal className="text-slate-400" />
                系统状态面板
              </h3>
              <p className="text-slate-400 mb-6">
                当你点击上方按钮时，这里的状态会实时更新。如果部署后你能看到进度条走动，说明 JavaScript 执行正常。
              </p>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-300">Vibe Level</span>
                  <span className="text-purple-400">{vibeScore}%</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ease-out"
                    style={{ width: `${vibeScore}%` }}
                  ></div>
                </div>
                <div className="p-3 bg-black/30 rounded-lg border border-white/5 font-mono text-xs text-green-400">
                  {`> ${status}`}
                  <span className="animate-pulse">_</span>
                </div>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-4">
              <FeatureCard 
                icon={<Code2 className="text-blue-400" />} 
                title="React" 
                desc="基于组件的架构"
              />
              <FeatureCard 
                icon={<Layout className="text-purple-400" />} 
                title="Tailwind" 
                desc="原子化 CSS 引擎"
              />
              <FeatureCard 
                icon={<Zap className="text-yellow-400" />} 
                title="Vite" 
                desc="极速构建体验"
              />
              <FeatureCard 
                icon={<Rocket className="text-pink-400" />} 
                title="Deploy" 
                desc="GitHub Pages Ready"
              />
            </div>
          </div>
        </div>

      </main>

      <footer className="border-t border-white/10 bg-slate-950 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>© 2026 Vibe Coding Template. Designed for Deployment Practice.</p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-purple-500/30 transition-all group">
    <div className="mb-3 p-2 bg-slate-900 rounded-lg w-fit group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="font-bold text-slate-200 mb-1">{title}</h4>
    <p className="text-xs text-slate-500">{desc}</p>
  </div>
);

export default App;
