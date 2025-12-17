import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectCard } from './components/ProjectCard';
import { StatsChart } from './components/StatsChart';
import { LoginPage } from './components/LoginPage';
import { PROJECTS, MOCK_ACTIVITIES } from './constants';
import { ViewState, Project, Activity } from './types';
import { Bell, Search, Menu, UserCircle, Calendar, Zap, Wifi, Activity as ActivityIcon } from 'lucide-react';

const App: React.FC = () => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // App states
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Real-time states
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [chartData, setChartData] = useState<{time: string, value: number}[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [totalUsers, setTotalUsers] = useState(24500);
  const [activeResources, setActiveResources] = useState(142000);
  const [systemLoad, setSystemLoad] = useState(12);

  // Initialize chart data
  useEffect(() => {
    if (!isAuthenticated) return;

    const initialData = [];
    for (let i = 20; i > 0; i--) {
      const d = new Date();
      d.setSeconds(d.getSeconds() - i * 3);
      initialData.push({
        time: d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        value: 20 + Math.random() * 30
      });
    }
    setChartData(initialData);

    // Initial activities
    const initialActivities = MOCK_ACTIVITIES.slice(0, 4).map((msg, idx) => ({
      id: idx,
      message: msg,
      project: 'System',
      time: new Date().toLocaleTimeString('uz-UZ', {hour: '2-digit', minute:'2-digit'}),
      type: 'info' as const
    }));
    setActivities(initialActivities);
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Clock timer
    const clockTimer = setInterval(() => setCurrentTime(new Date()), 1000);

    // 1. Chart Data Simulation (Every 2 seconds)
    const chartTimer = setInterval(() => {
      setChartData(prev => {
        const now = new Date();
        if (prev.length === 0) return [];
        const newValue = Math.max(10, Math.min(95, prev[prev.length - 1].value + (Math.random() - 0.5) * 20));
        const newEntry = {
          time: now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          value: newValue
        };
        return [...prev.slice(1), newEntry];
      });

      // Update system load visual
      setSystemLoad(prev => Math.floor(Math.max(5, Math.min(100, prev + (Math.random() - 0.5) * 10))));
    }, 2000);

    // 2. Project Stats Simulation (Every 3 seconds - random updates)
    const statsTimer = setInterval(() => {
      setProjects(prevProjects => prevProjects.map(p => {
        // Randomly decide to update this project or not
        if (Math.random() > 0.7) return p;

        const newStats = p.stats.map(s => {
          if (typeof s.value === 'number') {
            // Add slight fluctuation
            const change = Math.floor(Math.random() * 3) * (Math.random() > 0.4 ? 1 : -1);
            return { ...s, value: Math.max(0, s.value + change) };
          }
          return s;
        });
        return { ...p, stats: newStats };
      }));
      
      // Update global user count slightly
      if (Math.random() > 0.5) {
        setTotalUsers(prev => prev + (Math.random() > 0.4 ? 1 : 0));
      }
    }, 3000);

    // 3. Activity Feed Simulation (Every 5-8 seconds)
    const activityTimer = setInterval(() => {
      const randomMsg = MOCK_ACTIVITIES[Math.floor(Math.random() * MOCK_ACTIVITIES.length)];
      const newActivity: Activity = {
        id: Date.now(),
        message: randomMsg,
        project: 'JizPI ARM',
        time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        type: 'info'
      };
      
      setActivities(prev => [newActivity, ...prev.slice(0, 5)]); // Keep last 6 activities
    }, 6500);

    return () => {
      clearInterval(clockTimer);
      clearInterval(chartTimer);
      clearInterval(statsTimer);
      clearInterval(activityTimer);
    };
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView(ViewState.DASHBOARD);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('uz-UZ', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Section */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Xush kelibsiz, Admin!</h2>
                <p className="text-gray-500 mt-2">
                  JizPI ARM yagona monitoring markazi (Real-vaqt rejimi).
                </p>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-2 text-gray-600">
                <Calendar size={18} className="text-blue-500" />
                <span className="font-medium">{formatDate(currentTime)}</span>
                <span className="text-gray-300">|</span>
                <span className="font-mono">{currentTime.toLocaleTimeString('uz-UZ')}</span>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg shadow-blue-200">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <UserCircle size={100} />
                </div>
                <p className="text-blue-100 text-sm font-medium mb-1">Jami Foydalanuvchilar</p>
                <h3 className="text-3xl font-bold tabular-nums">{totalUsers.toLocaleString('uz-UZ')}</h3>
                <div className="mt-4 flex items-center gap-2 text-sm text-blue-100">
                   <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                   </span>
                   <span>Ayni damda faol</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg shadow-emerald-200">
                <p className="text-emerald-100 text-sm font-medium mb-1">Raqamli Resurslar</p>
                <h3 className="text-3xl font-bold tabular-nums">{activeResources.toLocaleString('uz-UZ')}</h3>
                <div className="mt-4 flex items-center text-sm text-emerald-100 bg-white/10 w-fit px-2 py-1 rounded">
                  <Zap size={14} className="mr-1" />
                  <span>Barcha tizimlar aloqada</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg shadow-purple-200">
                <p className="text-purple-100 text-sm font-medium mb-1">Server Yuklamasi</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-3xl font-bold tabular-nums">{systemLoad}%</h3>
                  <span className={`text-sm mb-1 ${systemLoad > 80 ? 'text-red-300' : 'text-purple-200'}`}>
                    {systemLoad > 80 ? 'Yuqori yuklama' : 'Normal'}
                  </span>
                </div>
                <div className="mt-4 w-full bg-black/20 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="h-full bg-white/80 transition-all duration-500 ease-out" 
                    style={{ width: `${systemLoad}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Wifi size={20} className="text-green-500 animate-pulse" />
                  <h3 className="text-xl font-bold text-gray-800">Faol Web Loyihalar</h3>
                </div>
                <button className="text-sm text-blue-600 font-medium hover:underline">
                  Barchasini ko'rish
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            {/* Chart & Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
              <div className="lg:col-span-2 min-h-[400px]">
                <StatsChart data={chartData} />
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Jonli Harakatlar</h3>
                  <ActivityIcon size={18} className="text-blue-500" />
                </div>
                <div className="space-y-4 flex-1 overflow-y-auto">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors cursor-default animate-fade-in-up">
                      <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-800 leading-snug">{activity.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{activity.project} • {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2 text-sm text-center text-gray-500 hover:text-blue-600 transition-colors border-t border-gray-100">
                  Tarixni ochish
                </button>
              </div>
            </div>
          </div>
        );
      
      case ViewState.ANALYTICS:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="bg-blue-50 p-6 rounded-full mb-4">
              <StatsChart data={chartData} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Tahliliy Ma'lumotlar</h2>
            <p className="text-gray-500 mt-2 max-w-md">
              Hozirda ma'lumotlar real vaqt rejimida yig'ilmoqda. To'liq hisobot har oyning 1-sanasida shakllantiriladi.
            </p>
          </div>
        );

      case ViewState.SETTINGS:
        return (
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Tizim Sozlamalari</h2>
              <p className="text-sm text-gray-500">Monitoring parametrlarini sozlash</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between py-2">
                <div>
                  <h4 className="font-medium text-gray-800">Jonli Yangilanish</h4>
                  <p className="text-sm text-gray-500">Ma'lumotlarni avtomatik yangilash (AJAX)</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                </div>
              </div>
              <hr className="border-gray-100" />
              <div className="flex items-center justify-between py-2">
                <div>
                  <h4 className="font-medium text-gray-800">Server Ogohlantirishlari</h4>
                  <p className="text-sm text-gray-500">Yuklama 80% dan oshganda xabar berish</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gray-50 flex justify-end gap-3">
              <button className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium">Bekor qilish</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Saqlash</button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} onLogout={handleLogout} />

      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-20">
        <span className="font-bold text-lg">JizPI ARM</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-800 text-white p-4 absolute w-full z-20 shadow-xl">
           <button onClick={() => { setCurrentView(ViewState.DASHBOARD); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Boshqaruv</button>
           <button onClick={() => { setCurrentView(ViewState.ANALYTICS); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Statistika</button>
           <button onClick={() => { setCurrentView(ViewState.SETTINGS); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Sozlamalar</button>
           <button onClick={handleLogout} className="block w-full text-left py-2 text-red-400">Chiqish</button>
        </div>
      )}

      {/* Main Content Area */}
      <div className="md:ml-64 transition-all duration-300">
        {/* Top Header */}
        <header className="bg-white sticky top-0 z-10 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div className="relative w-64 md:w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="ISBN, ID raqam yoki hujjat qidirish..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-200">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Tizim barqaror
            </div>

            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-gray-800">Sardor Aliyev</p>
                <p className="text-xs text-gray-500">ARM Direktori</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 border border-blue-200 shadow-sm">
                <UserCircle size={24} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;