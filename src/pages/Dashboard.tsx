import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Phone,
  TrendingUp,
  Calendar,
  Settings,
  User,
  LogOut,
  ChevronDown,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

// Mock analytics data
const analyticsData = [
  { date: 'Jan 1', views: 45, clicks: 12 },
  { date: 'Jan 5', views: 52, clicks: 18 },
  { date: 'Jan 9', views: 78, clicks: 25 },
  { date: 'Jan 13', views: 110, clicks: 42 },
  { date: 'Jan 17', views: 95, clicks: 38 },
  { date: 'Jan 21', views: 130, clicks: 55 },
  { date: 'Jan 25', views: 145, clicks: 62 },
  { date: 'Jan 29', views: 168, clicks: 71 },
];

const statsCards = [
  {
    title: 'Ukupno pregleda',
    value: '1,234',
    change: '+12.5%',
    positive: true,
    icon: Eye,
  },
  {
    title: 'Pozivi ove nedelje',
    value: '47',
    change: '+8.2%',
    positive: true,
    icon: Phone,
  },
  {
    title: 'Stopa konverzije',
    value: '3.8%',
    change: '+0.4%',
    positive: true,
    icon: TrendingUp,
  },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background dark">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold">M</span>
          </div>
          <span className="font-display font-bold text-lg text-sidebar-foreground">
            Majstor<span className="text-accent">naKlik</span>
          </span>
        </div>

        <nav className="p-4 space-y-1">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Pregled</span>
          </Link>
          <Link
            to="/dashboard/profil"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <User className="w-5 h-5" />
            <span>Moj profil</span>
          </Link>
          <Link
            to="/dashboard/kalendar"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <Calendar className="w-5 h-5" />
            <span>Kalendar</span>
          </Link>
          <Link
            to="/dashboard/podesavanja"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span>Podešavanja</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="flex-1" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                  MP
                </div>
                <span className="hidden md:inline text-foreground">Marko Petrović</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" />
                Profil
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-4 h-4 mr-2" />
                Podešavanja
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="w-4 h-4 mr-2" />
                Odjava
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold text-foreground">
              Dobrodošli nazad, Marko!
            </h1>
            <p className="text-muted-foreground mt-1">
              Evo pregleda vaše aktivnosti za ovaj mesec.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {statsCards.map((stat) => (
              <div key={stat.title} className="stats-card">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground">{stat.title}</span>
                  <stat.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  <span className={`text-sm font-medium ${stat.positive ? 'text-success' : 'text-destructive'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="stats-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-foreground">Aktivnost profila</h2>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Pregledi</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Pozivi</span>
                </div>
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                  />
                  <Area
                    type="monotone"
                    dataKey="clicks"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorClicks)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="stats-card">
              <h3 className="font-semibold mb-4 text-foreground">Brze akcije</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <User className="w-4 h-4 mr-2" />
                  Ažurirajte profil
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Upravljajte uslugama
                </Button>
              </div>
            </div>

            <div className="stats-card">
              <h3 className="font-semibold mb-4 text-foreground">Nedavni pozivi</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">+381 64 *** **67</span>
                  <span className="text-muted-foreground">Pre 2 sata</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">+381 63 *** **43</span>
                  <span className="text-muted-foreground">Pre 5 sati</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">+381 62 *** **21</span>
                  <span className="text-muted-foreground">Juče</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
