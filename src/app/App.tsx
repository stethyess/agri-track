import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Download,
  Droplets,
  FileText,
  Gauge,
  Home,
  Image as ImageIcon,
  Leaf,
  LogOut,
  Menu,
  MessageSquare,
  Milk,
  PanelLeftClose,
  Search,
  Send,
  ShieldCheck,
  Sprout,
  Tractor,
  TrendingUp,
  Users,
  Wheat,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type Role = 'school' | 'officer' | 'admin';
type Page =
  | 'dashboard'
  | 'schools'
  | 'crops'
  | 'livestock'
  | 'activities'
  | 'reports'
  | 'chat'
  | 'assistant'
  | 'admin';

type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  schoolId?: string;
  county?: string;
  approved: boolean;
};

type School = {
  id: string;
  name: string;
  county: string;
  phone: string;
  status: 'approved' | 'pending' | 'suspended';
  health: number;
  activeProjects: number;
  officer: string;
};

type Crop = {
  id: string;
  schoolId: string;
  name: string;
  image: string;
  plantingDate: string;
  harvestDate: string;
  size: string;
  fertilizer: string;
  status: string;
  growth: number;
  health: 'Healthy' | 'Needs attention' | 'Disease risk';
};

type Animal = {
  id: string;
  schoolId: string;
  type: string;
  image: string;
  quantity: number;
  vaccination: string;
  feeding: string;
  production: string;
  health: number;
};

const cropImages = [
  'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1524593166156-312f362cada0?auto=format&fit=crop&w=900&q=80',
];

const animalImages = [
  'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551298457-c72eced6d0ae?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=900&q=80',
];

const counties = [
  'Nairobi',
  'Kiambu',
  'Machakos',
  'Nakuru',
  'Kisumu',
  'Uasin Gishu',
  'Meru',
  'Nyeri',
  'Kakamega',
  'Mombasa',
];

const cropNames = ['Maize', 'Beans', 'Tomatoes', 'Kale', 'Spinach', 'Potatoes'];
const animalTypes = ['Dairy cows', 'Goats', 'Poultry', 'Rabbits', 'Sheep'];

function createSchools(): School[] {
  return Array.from({ length: 20 }, (_, index) => ({
    id: `school_${index + 1}`,
    name: [
      'Green Valley High School',
      'Sunrise Mixed School',
      'Mavuno Secondary',
      'Lakeview Agriculture Club',
      'Hillcrest School Farm',
      'St. Mark Farm Academy',
      'Baraka Girls School',
      'Riverside Junior Farm',
      'Karibu Day School',
      'Uhuru Mixed Secondary',
      'Nuru High School',
      'Kijani STEM School',
      'Mwangaza Academy',
      'Harvest Ridge School',
      'Elimu Bora Secondary',
      'Savanna Learning Centre',
      'Acacia School Farm',
      'Pioneer Mixed School',
      'Tumaini High School',
      'Mlimani Agriculture School',
    ][index],
    county: counties[index % counties.length],
    phone: `+254 7${String(10 + index).padStart(2, '0')} 200 ${String(100 + index)}`,
    status: index === 3 ? 'pending' : index === 14 ? 'suspended' : 'approved',
    health: 72 + ((index * 7) % 24),
    activeProjects: 2 + (index % 5),
    officer: index % 2 === 0 ? 'Grace Wanjiku' : 'Daniel Otieno',
  }));
}

function createCrops(schools: School[]): Crop[] {
  return schools.flatMap((school, schoolIndex) =>
    Array.from({ length: 2 + (schoolIndex % 3) }, (_, index) => ({
      id: `crop_${school.id}_${index}`,
      schoolId: school.id,
      name: cropNames[(schoolIndex + index) % cropNames.length],
      image: cropImages[(schoolIndex + index) % cropImages.length],
      plantingDate: `2026-0${3 + (index % 3)}-${String(8 + index + (schoolIndex % 8)).padStart(2, '0')}`,
      harvestDate: `2026-0${7 + (index % 2)}-${String(10 + index + (schoolIndex % 9)).padStart(2, '0')}`,
      size: `${(0.4 + ((schoolIndex + index) % 6) * 0.25).toFixed(1)} acres`,
      fertilizer: ['Compost', 'DAP', 'CAN', 'Manure', 'NPK'][(schoolIndex + index) % 5],
      status: ['Germination', 'Vegetative', 'Flowering', 'Ready for harvest'][(schoolIndex + index) % 4],
      growth: 38 + ((schoolIndex * 9 + index * 13) % 58),
      health: (schoolIndex + index) % 9 === 0 ? 'Disease risk' : (schoolIndex + index) % 5 === 0 ? 'Needs attention' : 'Healthy',
    })),
  );
}

function createLivestock(schools: School[]): Animal[] {
  return schools.flatMap((school, schoolIndex) =>
    Array.from({ length: 1 + (schoolIndex % 3) }, (_, index) => ({
      id: `animal_${school.id}_${index}`,
      schoolId: school.id,
      type: animalTypes[(schoolIndex + index) % animalTypes.length],
      image: animalImages[(schoolIndex + index) % animalImages.length],
      quantity: 8 + ((schoolIndex + 1) * (index + 3)) % 96,
      vaccination: `2026-0${4 + (index % 4)}-${String(6 + (schoolIndex % 16)).padStart(2, '0')}`,
      feeding: ['Napier grass and minerals', 'Grower mash twice daily', 'Hay, silage, and salt lick', 'Vegetable scraps and pellets'][(schoolIndex + index) % 4],
      production: ['42 eggs daily', '18 litres milk daily', 'Manure for crop plots', 'Breeding stock monitored'][(schoolIndex + index) % 4],
      health: 70 + ((schoolIndex * 8 + index * 11) % 27),
    })),
  );
}

const schoolsSeed = createSchools();
const cropsSeed = createCrops(schoolsSeed);
const livestockSeed = createLivestock(schoolsSeed);

const usersSeed: User[] = [
  { id: 'admin_1', name: 'System Administrator', email: 'admin@agri.com', password: 'admin123', role: 'admin', approved: true },
  { id: 'officer_1', name: 'Grace Wanjiku', email: 'officer@agri.com', password: 'officer123', role: 'officer', county: 'Kiambu', approved: true },
  { id: 'school_1', name: 'Green Valley High School', email: 'greenvalley@school.com', password: 'school123', role: 'school', schoolId: 'school_1', county: 'Nairobi', approved: true },
];

const trendData = [
  { month: 'Jan', crops: 38, harvest: 16, livestock: 410, activities: 92 },
  { month: 'Feb', crops: 44, harvest: 18, livestock: 428, activities: 108 },
  { month: 'Mar', crops: 53, harvest: 25, livestock: 456, activities: 131 },
  { month: 'Apr', crops: 61, harvest: 33, livestock: 471, activities: 146 },
  { month: 'May', crops: 76, harvest: 44, livestock: 512, activities: 179 },
  { month: 'Jun', crops: 88, harvest: 51, livestock: 548, activities: 204 },
];

const weather = [
  { day: 'Today', temp: '24 C', label: 'Light rain', icon: CloudSun },
  { day: 'Thu', temp: '26 C', label: 'Cloudy', icon: CloudSun },
  { day: 'Fri', temp: '23 C', label: 'Showers', icon: Droplets },
  { day: 'Sat', temp: '27 C', label: 'Sunny', icon: CloudSun },
];

const activities = [
  { schoolId: 'school_1', title: 'Watered tomato greenhouse', time: '08:10', type: 'Watering', status: 'complete' },
  { schoolId: 'school_2', title: 'Weeded maize demonstration plot', time: '09:30', type: 'Weeding', status: 'complete' },
  { schoolId: 'school_3', title: 'Vaccinated poultry unit', time: '11:15', type: 'Vaccination', status: 'review' },
  { schoolId: 'school_4', title: 'Harvested kale beds', time: '14:00', type: 'Harvesting', status: 'complete' },
  { schoolId: 'school_5', title: 'Cleaned rabbit house', time: '16:20', type: 'Cleaning', status: 'pending' },
];

const messagesSeed = [
  { from: 'Green Valley High School', online: true, text: 'Uploaded leaf images from the kale plot. Yellow spotting is spreading on two rows.', time: '08:42' },
  { from: 'Grace Wanjiku', online: true, text: 'Reduce overhead irrigation and isolate affected beds. I recommend copper-based control after inspection.', time: '08:47' },
  { from: 'Mavuno Secondary', online: false, text: 'Our poultry vaccination reminder is due tomorrow. Please confirm the dosage schedule.', time: '09:12' },
];

function App() {
  const [route, setRoute] = useState<'home' | 'login' | 'register' | 'forgot' | 'app'>('home');
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState<Page>('dashboard');
  const [schools, setSchools] = useState<School[]>(schoolsSeed);
  const [crops, setCrops] = useState<Crop[]>(cropsSeed);
  const [livestock, setLivestock] = useState<Animal[]>(livestockSeed);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authError, setAuthError] = useState('');

  const scopedSchoolIds = useMemo(() => {
    if (!user) return schools.map((school) => school.id);
    return user.role === 'school' && user.schoolId ? [user.schoolId] : schools.map((school) => school.id);
  }, [schools, user]);

  const visibleCrops = crops.filter((crop) => scopedSchoolIds.includes(crop.schoolId));
  const visibleLivestock = livestock.filter((animal) => scopedSchoolIds.includes(animal.schoolId));

  const metrics = {
    schools: schools.filter((school) => school.status === 'approved').length,
    crops: visibleCrops.length,
    livestock: visibleLivestock.reduce((sum, item) => sum + item.quantity, 0),
    projects: schools.reduce((sum, school) => sum + school.activeProjects, 0),
    health: Math.round(schools.reduce((sum, school) => sum + school.health, 0) / schools.length),
  };

  function login(identifier: string, password: string, remember: boolean) {
    const loginId = identifier.trim().toLowerCase();
    const found = usersSeed.find((item) => (item.email.toLowerCase() === loginId || item.schoolId?.toLowerCase() === loginId || item.id.toLowerCase() === loginId) && item.password === password);
    if (!found) {
      setAuthError('Invalid email, school ID, or password.');
      return;
    }
    if (!found.approved) {
      setAuthError('Your account is pending admin approval.');
      return;
    }
    if (remember) localStorage.setItem('smart_agri_remembered_email', found.email);
    setUser(found);
    setPage(found.role === 'admin' ? 'admin' : 'dashboard');
    setRoute('app');
    setAuthError('');
  }

  function registerSchool(form: HTMLFormElement) {
    const data = new FormData(form);
    const password = String(data.get('password'));
    const confirm = String(data.get('confirm'));
    if (password !== confirm) {
      setAuthError('Passwords do not match.');
      return;
    }
    const nextSchool: School = {
      id: `school_${schools.length + 1}`,
      name: String(data.get('schoolName')),
      county: String(data.get('county')),
      phone: String(data.get('phone')),
      status: 'pending',
      health: 0,
      activeProjects: 0,
      officer: 'Unassigned',
    };
    setSchools([nextSchool, ...schools]);
    setAuthError('Pending Admin Approval. Your school registration has been submitted for review.');
  }

  if (route === 'home') {
    return <LandingPage metrics={metrics} onNavigate={setRoute} />;
  }

  if (route === 'login' || route === 'forgot') {
    return <LoginPage mode={route} error={authError} onLogin={login} onNavigate={setRoute} />;
  }

  if (route === 'register') {
    return <RegisterPage error={authError} onSubmit={registerSchool} onNavigate={setRoute} />;
  }

  return (
    <PlatformShell
      user={user}
      page={page}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      setPage={setPage}
      logout={() => {
        setUser(null);
        setRoute('home');
      }}
    >
      {page === 'dashboard' && <Dashboard user={user} schools={schools} metrics={metrics} crops={visibleCrops} livestock={visibleLivestock} setPage={setPage} />}
      {page === 'schools' && <SchoolsPage schools={schools} />}
      {page === 'crops' && <CropsPage crops={visibleCrops} schools={schools} setCrops={setCrops} user={user} />}
      {page === 'livestock' && <LivestockPage livestock={visibleLivestock} schools={schools} setLivestock={setLivestock} user={user} />}
      {page === 'activities' && <ActivitiesPage />}
      {page === 'reports' && <ReportsPage metrics={metrics} />}
      {page === 'chat' && <ChatPage />}
      {page === 'assistant' && <AssistantPage />}
      {page === 'admin' && <AdminPage schools={schools} setSchools={setSchools} />}
    </PlatformShell>
  );
}

function LandingPage({ metrics, onNavigate }: { metrics: any; onNavigate: (route: 'home' | 'login' | 'register' | 'forgot' | 'app') => void }) {
  const features = [
    { title: 'Crop Management', text: 'Track planting, growth, inputs, diseases, and harvest readiness.', icon: Sprout },
    { title: 'Livestock Tracking', text: 'Monitor herds, feeding, vaccination schedules, and production data.', icon: Milk },
    { title: 'Smart Reports', text: 'Generate monthly school, county, crop, and livestock performance reports.', icon: FileText },
    { title: 'AI Farm Assistant', text: 'Get guided farming answers, disease triage, and planting recommendations.', icon: Bot },
    { title: 'Real-time Chat', text: 'Connect schools and agriculture officers with photo updates and feedback.', icon: MessageSquare },
    { title: 'Farm Monitoring', text: 'Review school progress, health scores, and supervision history.', icon: Gauge },
  ];

  return (
    <main className="min-h-screen bg-[#f6f8f2] text-slate-950">
      <nav className="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 font-bold">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-700 text-white"><Leaf size={22} /></div>
            Smart AgriSchool
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('login')} className="rounded-lg px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">Login</button>
            <button onClick={() => onNavigate('register')} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800">Register School</button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,46,22,.82),rgba(20,83,45,.5)),url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center" />
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur"><ShieldCheck size={16} /> Trusted by school farm programs</div>
            <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">Smart Agriculture School Management Platform</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50">Digitally managing school farming activities and agricultural progress</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('register')} className="rounded-lg bg-white px-5 py-3 font-bold text-emerald-900 shadow-lg hover:bg-emerald-50">Register School</button>
              <button onClick={() => onNavigate('login')} className="rounded-lg border border-white/40 bg-white/10 px-5 py-3 font-bold text-white backdrop-blur hover:bg-white/20">Login</button>
              <a href="#features" className="rounded-lg border border-white/40 px-5 py-3 font-bold text-white hover:bg-white/10">Explore Features</a>
            </div>
          </div>
          <div className="rounded-lg border border-white/20 bg-white/92 p-4 shadow-2xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-700">Live farm command center</p>
                <h2 className="text-xl font-black">County Performance</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Online</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="cropFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#15803d" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#15803d" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d8e3d4" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="crops" stroke="#15803d" fill="url(#cropFill)" strokeWidth={3} />
                  <Line type="monotone" dataKey="harvest" stroke="#d97706" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-10 sm:px-6 lg:grid-cols-4">
        <Stat value={metrics.schools} label="Schools registered" />
        <Stat value={metrics.crops} label="Crops planted" />
        <Stat value={metrics.livestock} label="Livestock tracked" />
        <Stat value={metrics.projects} label="Active projects" />
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="font-bold text-emerald-700">Platform features</p>
          <h2 className="mt-2 text-3xl font-black">Built for real farm monitoring workflows</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3">
          {['The dashboard helped our agriculture club keep records every week.', 'Officers now review farm photos before visiting, which saves time.', 'The report view makes donor and ministry updates much easier.'].map((quote, index) => (
            <div key={quote} className="rounded-lg border border-slate-200 p-6 shadow-sm">
              <p className="text-slate-700">"{quote}"</p>
              <div className="mt-5 font-bold text-slate-950">{['Agriculture Teacher', 'County Officer', 'School Administrator'][index]}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-emerald-950 px-4 py-10 text-emerald-50 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-black">Smart AgriSchool</div>
            <p className="text-sm text-emerald-100">support@agri.com · +254 700 200 100 · Nairobi, Kenya</p>
          </div>
          <p className="text-sm text-emerald-100">Crop, livestock, and school farm monitoring platform</p>
        </div>
      </footer>
    </main>
  );
}

function LoginPage({ mode, error, onLogin, onNavigate }: { mode: string; error: string; onLogin: (email: string, password: string, remember: boolean) => void; onNavigate: any }) {
  const [identifier, setIdentifier] = useState(localStorage.getItem('smart_agri_remembered_email') || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  if (mode === 'forgot') {
    return (
      <AuthFrame title="Reset farm portal access" subtitle="Enter your email and an officer or administrator will receive the reset request.">
        <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
          <Field label="Email address"><input className="input" type="email" placeholder="school@example.com" /></Field>
          <button className="primary-btn w-full">Send reset request</button>
          <button type="button" onClick={() => onNavigate('login')} className="secondary-btn w-full">Back to login</button>
        </form>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame title="Login to monitoring console" subtitle="Use email or school ID to access dashboards, reports, chat, and approvals.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          onLogin(identifier, password, remember);
        }}
      >
        {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}
        <Field label="Email or School ID"><input className="input" value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="greenvalley@school.com or school_1" /></Field>
        <Field label="Password"><input className="input" value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Enter password" /></Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 font-semibold text-slate-700"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Remember Me</label>
          <button type="button" onClick={() => onNavigate('forgot')} className="font-bold text-emerald-700">Forgot Password</button>
        </div>
        <button className="primary-btn w-full">Login</button>
        <button type="button" onClick={() => onNavigate('register')} className="secondary-btn w-full">Register School</button>
        <div className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-900">
          Admin: admin@agri.com / admin123<br />
          Officer: officer@agri.com / officer123<br />
          School: greenvalley@school.com / school123
        </div>
      </form>
    </AuthFrame>
  );
}

function RegisterPage({ error, onSubmit, onNavigate }: { error: string; onSubmit: (form: HTMLFormElement) => void; onNavigate: any }) {
  return (
    <AuthFrame title="Register a school farm account" subtitle="Submissions enter Pending Admin Approval before dashboard access is enabled.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(event.currentTarget);
        }}
      >
        {error && <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">{error}</div>}
        <Field label="School Name"><input className="input" name="schoolName" required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email"><input className="input" type="email" name="email" required /></Field>
          <Field label="Phone"><input className="input" name="phone" required /></Field>
        </div>
        <Field label="County"><input className="input" name="county" required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password"><input className="input" type="password" name="password" required /></Field>
          <Field label="Confirm Password"><input className="input" type="password" name="confirm" required /></Field>
        </div>
        <button className="primary-btn w-full">Submit for Approval</button>
        <button type="button" onClick={() => onNavigate('login')} className="secondary-btn w-full">Already registered? Login</button>
      </form>
    </AuthFrame>
  );
}

function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen bg-[#f6f8f2] lg:grid-cols-[1fr_520px]">
      <section className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,83,45,.18),rgba(20,83,45,.84)),url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <Leaf size={44} />
          <h1 className="mt-6 max-w-xl text-5xl font-black leading-tight">Daily school farm intelligence in one place.</h1>
          <p className="mt-4 max-w-lg text-emerald-50">Monitor crops, livestock, officer feedback, reports, and farm health across every participating school.</p>
        </div>
      </section>
      <section className="flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl">
          <button onClick={() => window.location.reload()} className="mb-6 flex items-center gap-2 font-black text-emerald-800"><Leaf /> Smart AgriSchool</button>
          <h2 className="text-2xl font-black text-slate-950">{title}</h2>
          <p className="mb-6 mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}

function PlatformShell({ user, page, sidebarOpen, setSidebarOpen, setPage, logout, children }: any) {
  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['school', 'officer', 'admin'] },
    { id: 'schools', label: 'Schools', icon: Users, roles: ['officer', 'admin'] },
    { id: 'crops', label: 'Crops', icon: Sprout, roles: ['school', 'officer', 'admin'] },
    { id: 'livestock', label: 'Livestock', icon: Milk, roles: ['school', 'officer', 'admin'] },
    { id: 'activities', label: 'Activities', icon: Activity, roles: ['school', 'officer', 'admin'] },
    { id: 'reports', label: 'Reports', icon: FileText, roles: ['school', 'officer', 'admin'] },
    { id: 'chat', label: 'Chat', icon: MessageSquare, roles: ['school', 'officer', 'admin'] },
    { id: 'assistant', label: 'AI Assistant', icon: Bot, roles: ['school', 'officer', 'admin'] },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, roles: ['admin'] },
  ].filter((item) => item.roles.includes(user?.role || 'school'));

  return (
    <div className="min-h-screen bg-[#f5f7f0] text-slate-950">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-emerald-950/10 bg-emerald-950 text-white transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col p-4">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3 font-black"><div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-600"><Leaf /></div> Smart AgriSchool</div>
            <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X /></button>
          </div>
          <nav className="grid gap-2">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => { setPage(item.id); setSidebarOpen(false); }} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold transition ${page === item.id ? 'bg-white text-emerald-950 shadow' : 'text-emerald-50 hover:bg-white/10'}`}>
                  <Icon size={19} /> {item.label}
                </button>
              );
            })}
          </nav>
          <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-emerald-50 hover:bg-white/10"><LogOut size={19} /> Logout</button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-slate-200 p-2 lg:hidden" onClick={() => setSidebarOpen(true)}><Menu /></button>
              <button className="hidden rounded-lg border border-slate-200 p-2 lg:inline-flex"><PanelLeftClose /></button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input className="w-80 rounded-lg border border-slate-200 py-2 pl-10 pr-3 outline-none focus:border-emerald-600" placeholder="Search farms, schools, reports" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800 sm:flex"><CloudSun size={16} /> 24 C, light rain</div>
              <button className="relative rounded-lg border border-slate-200 p-2"><Bell /><span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-amber-500" /></button>
              <div className="text-right">
                <div className="text-sm font-black">{user?.name}</div>
                <div className="text-xs font-semibold uppercase text-slate-500">{user?.role}</div>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

function Dashboard({ user, schools, metrics, crops, livestock, setPage }: any) {
  const isOfficer = user?.role === 'officer';
  const isAdmin = user?.role === 'admin';
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-bold text-emerald-700">{isAdmin ? 'System overview' : isOfficer ? 'County monitoring workspace' : 'School farm workspace'}</p>
          <h1 className="mt-1 text-3xl font-black">Agricultural Monitoring Dashboard</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Live-style farm data, health scoring, supervision tasks, reports, weather, and officer recommendations.</p>
        </div>
        <button onClick={() => setPage('reports')} className="primary-btn"><Download size={18} /> Generate Report</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard title="Total Crops" value={metrics.crops} icon={Sprout} tone="emerald" />
        <MetricCard title="Livestock Count" value={metrics.livestock} icon={Milk} tone="amber" />
        <MetricCard title="Activities Today" value={activities.length} icon={Activity} tone="blue" />
        <MetricCard title="Farm Health Score" value={`${metrics.health}%`} icon={Gauge} tone="green" />
        <MetricCard title="Pending Reports" value={7} icon={FileText} tone="red" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <Panel title="Crop growth trends" action="6 month view">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="dashboardArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8d8" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area dataKey="crops" fill="url(#dashboardArea)" stroke="#15803d" strokeWidth={3} />
                <Line dataKey="harvest" stroke="#d97706" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Farm performance score" action="Live">
          <div className="grid place-items-center py-5">
            <div className="relative grid h-48 w-48 place-items-center rounded-full bg conic-gradient">
              <div className="grid h-36 w-36 place-items-center rounded-full bg-white text-center shadow-inner">
                <div className="text-4xl font-black text-emerald-800">{metrics.health}%</div>
                <div className="text-xs font-bold uppercase text-slate-500">Healthy</div>
              </div>
            </div>
          </div>
          <div className="grid gap-2 text-sm font-semibold text-slate-600">
            <div className="flex justify-between"><span>Crop vitality</span><span>91%</span></div>
            <div className="flex justify-between"><span>Livestock care</span><span>86%</span></div>
            <div className="flex justify-between"><span>Reporting discipline</span><span>78%</span></div>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Harvest statistics" action="Tonnes">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="harvest" fill="#d97706" radius={[6, 6, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Livestock population" action={`${livestock.length} units`}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={animalTypes.map((type: string) => ({ name: type, value: livestock.filter((item: Animal) => item.type === type).reduce((sum: number, item: Animal) => sum + item.quantity, 0) }))} dataKey="value" outerRadius={88} label>
                  {['#15803d', '#d97706', '#2563eb', '#65a30d', '#dc2626'].map((color) => <Cell key={color} fill={color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Monthly activities" action="Completed">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line dataKey="activities" stroke="#2563eb" strokeWidth={3} /></LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[.85fr_1.15fr_1fr]">
        <WeatherWidget />
        <TaskWidget />
        <RecentActivityWidget schools={schools} />
      </div>
    </div>
  );
}

function CropsPage({ crops, schools, setCrops, user }: any) {
  const [showForm, setShowForm] = useState(false);
  return (
    <PageWrap title="Crop Management" subtitle="Track crop images, planting dates, inputs, growth stage, and health indicators." action={<button className="primary-btn" onClick={() => setShowForm(!showForm)}><Sprout size={18} /> Add Crop</button>}>
      {showForm && (
        <InlineForm onSubmit={(form) => {
          const data = new FormData(form);
          setCrops((items: Crop[]) => [{
            id: `crop_new_${Date.now()}`,
            schoolId: user?.schoolId || schools[0].id,
            name: String(data.get('name')),
            image: cropImages[0],
            plantingDate: String(data.get('plantingDate')),
            harvestDate: String(data.get('harvestDate')),
            size: String(data.get('size')),
            fertilizer: String(data.get('fertilizer')),
            status: String(data.get('status')),
            growth: 12,
            health: 'Healthy',
          }, ...items]);
          setShowForm(false);
        }}>
          <Field label="Crop"><input className="input" name="name" required /></Field>
          <Field label="Upload crop image"><input className="input" type="file" accept="image/*" /></Field>
          <Field label="Planting date"><input className="input" type="date" name="plantingDate" required /></Field>
          <Field label="Harvest date"><input className="input" type="date" name="harvestDate" required /></Field>
          <Field label="Farm size"><input className="input" name="size" required /></Field>
          <Field label="Fertilizer used"><input className="input" name="fertilizer" required /></Field>
          <Field label="Crop status"><select className="input" name="status"><option>Germination</option><option>Vegetative</option><option>Flowering</option><option>Ready for harvest</option></select></Field>
        </InlineForm>
      )}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {crops.slice(0, 12).map((crop: Crop) => <CropCard key={crop.id} crop={crop} school={schools.find((school: School) => school.id === crop.schoolId)} />)}
      </div>
    </PageWrap>
  );
}

function LivestockPage({ livestock, schools, setLivestock, user }: any) {
  const [showForm, setShowForm] = useState(false);
  return (
    <PageWrap title="Livestock Management" subtitle="Monitor animal images, quantities, feeding records, vaccination reminders, production, and health." action={<button className="primary-btn" onClick={() => setShowForm(!showForm)}><Milk size={18} /> Add Animal</button>}>
      {showForm && (
        <InlineForm onSubmit={(form) => {
          const data = new FormData(form);
          setLivestock((items: Animal[]) => [{
            id: `animal_new_${Date.now()}`,
            schoolId: user?.schoolId || schools[0].id,
            type: String(data.get('type')),
            image: animalImages[0],
            quantity: Number(data.get('quantity')),
            vaccination: String(data.get('vaccination')),
            feeding: String(data.get('feeding')),
            production: String(data.get('production')),
            health: 88,
          }, ...items]);
          setShowForm(false);
        }}>
          <Field label="Animal type"><input className="input" name="type" required /></Field>
          <Field label="Animal image"><input className="input" type="file" accept="image/*" /></Field>
          <Field label="Quantity"><input className="input" type="number" name="quantity" required /></Field>
          <Field label="Vaccination record"><input className="input" type="date" name="vaccination" required /></Field>
          <Field label="Feeding record"><input className="input" name="feeding" required /></Field>
          <Field label="Production data"><input className="input" name="production" required /></Field>
        </InlineForm>
      )}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {livestock.slice(0, 12).map((animal: Animal) => <AnimalCard key={animal.id} animal={animal} school={schools.find((school: School) => school.id === animal.schoolId)} />)}
      </div>
    </PageWrap>
  );
}

function ActivitiesPage() {
  return (
    <PageWrap title="Activity Tracker" subtitle="Daily school farm tasks displayed as a supervision timeline.">
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative space-y-5 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-emerald-200">
          {activities.concat([
            { schoolId: 'school_6', title: 'Fed dairy cows and checked water troughs', time: '17:10', type: 'Feeding animals', status: 'complete' },
            { schoolId: 'school_7', title: 'Prepared nursery beds for spinach', time: 'Tomorrow', type: 'Planting', status: 'pending' },
          ]).map((item) => (
            <div key={`${item.title}-${item.time}`} className="relative flex gap-4">
              <div className="z-10 grid h-10 w-10 place-items-center rounded-full bg-emerald-700 text-white"><CheckCircle2 size={18} /></div>
              <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-black">{item.title}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600">{item.time}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{item.type} · {item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrap>
  );
}

function ReportsPage({ metrics }: any) {
  return (
    <PageWrap title="Reports & Analytics" subtitle="Download crop, livestock, farm activity, and monthly analytics reports with visual summaries." action={<button onClick={() => window.print()} className="primary-btn"><Download size={18} /> Download PDF</button>}>
      <div className="grid gap-6 xl:grid-cols-[1fr_.8fr]">
        <Panel title="Monthly analytics summary" action="May 2026">
          <div className="grid gap-4 sm:grid-cols-4">
            <MetricCard title="Crops" value={metrics.crops} icon={Wheat} tone="emerald" />
            <MetricCard title="Livestock" value={metrics.livestock} icon={Milk} tone="amber" />
            <MetricCard title="Health" value={`${metrics.health}%`} icon={Gauge} tone="green" />
            <MetricCard title="Reports" value="23" icon={FileText} tone="blue" />
          </div>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={trendData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="activities" fill="#15803d" radius={[6, 6, 0, 0]} /><Bar dataKey="harvest" fill="#d97706" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Report library" action="Ready">
          {['Crop performance report', 'Livestock performance report', 'Farm activities report', 'County monthly analytics', 'Disease watch summary'].map((report) => (
            <div key={report} className="mb-3 flex items-center justify-between rounded-lg border border-slate-200 p-4">
              <div className="flex items-center gap-3"><FileText className="text-emerald-700" /><span className="font-bold">{report}</span></div>
              <button className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800">Export</button>
            </div>
          ))}
        </Panel>
      </div>
    </PageWrap>
  );
}

function ChatPage() {
  return (
    <PageWrap title="Chat & Farm Monitoring" subtitle="Real-time school to agricultural officer communication, group discussions, image sharing, and recommendations.">
      <div className="grid min-h-[660px] gap-5 xl:grid-cols-[320px_1fr_320px]">
        <Panel title="Conversations" action="Live">
          <div className="space-y-3">
            {messagesSeed.map((message) => <div key={message.from} className="rounded-lg border border-slate-200 p-3 hover:bg-emerald-50"><div className="flex items-center justify-between"><strong>{message.from}</strong><span className={`h-2.5 w-2.5 rounded-full ${message.online ? 'bg-emerald-500' : 'bg-slate-300'}`} /></div><p className="mt-1 line-clamp-2 text-sm text-slate-600">{message.text}</p></div>)}
          </div>
        </Panel>
        <Panel title="Green Valley Support" action="Officer online">
          <div className="flex h-[500px] flex-col gap-3 overflow-auto rounded-lg bg-slate-50 p-4">
            {messagesSeed.map((message, index) => (
              <div key={message.text} className={`max-w-[78%] rounded-lg p-3 shadow-sm ${index === 1 ? 'ml-auto bg-emerald-700 text-white' : 'bg-white'}`}>
                <div className="text-xs font-bold opacity-80">{message.from} · {message.time}</div>
                <p className="mt-1 text-sm leading-6">{message.text}</p>
                {index === 0 && <div className="mt-3 grid grid-cols-2 gap-2"><div className="grid h-24 place-items-center rounded-lg bg-emerald-100 text-emerald-800"><ImageIcon /></div><div className="grid h-24 place-items-center rounded-lg bg-amber-100 text-amber-800"><ImageIcon /></div></div>}
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
            <input className="input" placeholder="Type recommendation or farm update" />
            <button className="secondary-btn"><ImageIcon size={18} /> Image</button>
            <button className="primary-btn"><Send size={18} /> Send</button>
          </div>
        </Panel>
        <Panel title="Monitoring notes" action="Recommendations">
          {['Inspect underside of kale leaves for aphids.', 'Upload wider image of irrigation layout.', 'Schedule officer visit for poultry unit.', 'Group discussion: county harvest clinic on Friday.'].map((note) => <div key={note} className="mb-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">{note}</div>)}
        </Panel>
      </div>
    </PageWrap>
  );
}

function AssistantPage() {
  const [answer, setAnswer] = useState('Ask about crop practices, livestock care, disease symptoms, planting schedules, or fertilizer recommendations.');
  return (
    <PageWrap title="AI Farm Assistant" subtitle="Guided farming support for schools and officers, including image-based disease triage workflow.">
      <div className="grid gap-6 xl:grid-cols-[1fr_.8fr]">
        <Panel title="Assistant chat" action="Smart guidance">
          <div className="mb-4 min-h-64 rounded-lg bg-emerald-50 p-5 text-emerald-950">
            <div className="mb-2 flex items-center gap-2 font-black"><Bot /> Recommendation</div>
            <p className="leading-7">{answer}</p>
          </div>
          <form onSubmit={(event) => { event.preventDefault(); const question = new FormData(event.currentTarget).get('question')?.toString().toLowerCase() || ''; setAnswer(makeAssistantAnswer(question)); }} className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <input className="input" name="question" placeholder="Example: Which fertilizer is best for maize at flowering?" />
            <button className="primary-btn">Ask</button>
          </form>
        </Panel>
        <Panel title="Image disease detection" action="Prototype">
          <div className="grid min-h-56 place-items-center rounded-lg border border-dashed border-emerald-300 bg-slate-50 p-6 text-center">
            <ImageIcon className="mx-auto text-emerald-700" size={44} />
            <p className="mt-3 font-bold">Upload crop image for disease triage</p>
            <p className="mt-1 text-sm text-slate-600">The assistant will suggest possible disease, confidence level, and next inspection steps.</p>
            <input className="input mt-4" type="file" accept="image/*" />
          </div>
          <div className="mt-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-900"><strong>Possible issue:</strong> leaf spot or nutrient deficiency. Confirm with field officer before treatment.</div>
        </Panel>
      </div>
    </PageWrap>
  );
}

function AdminPage({ schools, setSchools }: any) {
  return (
    <PageWrap title="Admin Panel" subtitle="Approve schools, manage users, publish announcements, monitor system health, and review reports.">
      <div className="grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
        <Panel title="School approvals and access control" action={`${schools.filter((school: School) => school.status === 'pending').length} pending`}>
          <div className="overflow-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead><tr className="border-b text-xs uppercase text-slate-500"><th className="py-3">School</th><th>County</th><th>Officer</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {schools.slice(0, 12).map((school: School) => (
                  <tr key={school.id} className="border-b border-slate-100">
                    <td className="py-4 font-bold">{school.name}</td><td>{school.county}</td><td>{school.officer}</td><td><StatusBadge status={school.status} /></td>
                    <td className="flex gap-2 py-3"><button onClick={() => setSchools((items: School[]) => items.map((item) => item.id === school.id ? { ...item, status: 'approved' } : item))} className="secondary-btn">Approve</button><button onClick={() => setSchools((items: School[]) => items.map((item) => item.id === school.id ? { ...item, status: 'suspended' } : item))} className="danger-btn">Suspend</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Admin tools" action="Management">
          {['User management', 'Announcements', 'System analytics', 'Report review', 'Monitoring tools'].map((tool) => <button key={tool} className="mb-3 flex w-full items-center justify-between rounded-lg border border-slate-200 p-4 text-left font-bold hover:bg-emerald-50"><span>{tool}</span><ShieldCheck className="text-emerald-700" /></button>)}
        </Panel>
      </div>
    </PageWrap>
  );
}

function SchoolsPage({ schools }: { schools: School[] }) {
  return (
    <PageWrap title="Agricultural Officer Dashboard" subtitle="View all schools, review farm progress, monitor county performance, and send recommendations.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {schools.map((school) => <div key={school.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-3"><div><h3 className="font-black">{school.name}</h3><p className="text-sm text-slate-600">{school.county} · {school.officer}</p></div><StatusBadge status={school.status} /></div><div className="mt-4"><div className="flex justify-between text-sm font-bold"><span>Progress</span><span>{school.health}%</span></div><Progress value={school.health} /></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-lg bg-emerald-50 p-3"><strong>{school.activeProjects}</strong><br />Projects</div><div className="rounded-lg bg-amber-50 p-3"><strong>{school.phone}</strong><br />Contact</div></div></div>)}
      </div>
    </PageWrap>
  );
}

function WeatherWidget() {
  return <Panel title="Weather forecast" action="Nairobi region"><div className="grid gap-3">{weather.map((item) => { const Icon = item.icon; return <div key={item.day} className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><div className="flex items-center gap-3"><Icon className="text-emerald-700" /><div><div className="font-bold">{item.day}</div><div className="text-sm text-slate-600">{item.label}</div></div></div><div className="font-black">{item.temp}</div></div>; })}</div></Panel>;
}

function TaskWidget() {
  return <Panel title="Upcoming farm tasks" action="Priority"><div className="space-y-3">{['Apply fertilizer to maize plot', 'Vaccinate poultry flock', 'Inspect drip irrigation lines', 'Submit May farm report'].map((task, index) => <div key={task} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"><span className={`h-3 w-3 rounded-full ${index === 0 ? 'bg-red-500' : index === 1 ? 'bg-amber-500' : 'bg-emerald-500'}`} /><span className="font-semibold">{task}</span></div>)}</div></Panel>;
}

function RecentActivityWidget({ schools }: { schools: School[] }) {
  return <Panel title="Recent activities" action="Today"><div className="space-y-3">{activities.map((item, index) => <div key={item.title} className="rounded-lg bg-slate-50 p-3"><div className="font-bold">{item.title}</div><div className="text-sm text-slate-600">{schools[index]?.name} · {item.time}</div></div>)}</div></Panel>;
}

function CropCard({ crop, school }: { crop: Crop; school: School }) {
  return <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><img src={crop.image} alt={crop.name} className="h-44 w-full object-cover" /><div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="text-xl font-black">{crop.name}</h3><p className="text-sm text-slate-600">{school?.name}</p></div><HealthBadge health={crop.health} /></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600"><p>Planted<br /><strong className="text-slate-950">{crop.plantingDate}</strong></p><p>Harvest<br /><strong className="text-slate-950">{crop.harvestDate}</strong></p><p>Size<br /><strong className="text-slate-950">{crop.size}</strong></p><p>Fertilizer<br /><strong className="text-slate-950">{crop.fertilizer}</strong></p></div><div className="mt-4"><div className="flex justify-between text-sm font-bold"><span>{crop.status}</span><span>{crop.growth}%</span></div><Progress value={crop.growth} /></div></div></article>;
}

function AnimalCard({ animal, school }: { animal: Animal; school: School }) {
  return <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><img src={animal.image} alt={animal.type} className="h-44 w-full object-cover" /><div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="text-xl font-black">{animal.type}</h3><p className="text-sm text-slate-600">{school?.name}</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800">{animal.quantity} tracked</span></div><div className="mt-4 space-y-2 text-sm text-slate-600"><p><strong className="text-slate-950">Vaccination:</strong> {animal.vaccination}</p><p><strong className="text-slate-950">Feeding:</strong> {animal.feeding}</p><p><strong className="text-slate-950">Production:</strong> {animal.production}</p></div><div className="mt-4"><div className="flex justify-between text-sm font-bold"><span>Health indicator</span><span>{animal.health}%</span></div><Progress value={animal.health} /></div><div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-900"><CalendarDays className="mr-2 inline" size={16} /> Vaccination reminder active</div></div></article>;
}

function MetricCard({ title, value, icon: Icon }: any) {
  return <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-sm font-bold text-slate-500">{title}</p><div className="mt-2 text-3xl font-black">{value}</div></div><div className="grid h-12 w-12 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><Icon /></div></div></div>;
}

function Panel({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-lg font-black">{title}</h2>{action && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{action}</span>}</div>{children}</section>;
}

function PageWrap({ title, subtitle, action, children }: { title: string; subtitle: string; action?: React.ReactNode; children: React.ReactNode }) {
  return <div className="space-y-6"><div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div><h1 className="text-3xl font-black">{title}</h1><p className="mt-2 max-w-3xl text-slate-600">{subtitle}</p></div>{action}</div>{children}</div>;
}

function InlineForm({ onSubmit, children }: { onSubmit: (form: HTMLFormElement) => void; children: React.ReactNode }) {
  return <form onSubmit={(event) => { event.preventDefault(); onSubmit(event.currentTarget); }} className="grid gap-4 rounded-lg border border-emerald-200 bg-white p-5 shadow-sm md:grid-cols-2 xl:grid-cols-3">{children}<div className="flex items-end"><button className="primary-btn w-full">Save record</button></div></form>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-2 text-sm font-bold text-slate-700"><span>{label}</span>{children}</label>;
}

function Progress({ value }: { value: number }) {
  return <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

function Stat({ value, label }: { value: number; label: string }) {
  return <div className="rounded-lg border border-emerald-900/10 bg-white p-5 shadow-sm"><div className="text-3xl font-black text-emerald-800">{value}</div><div className="mt-1 text-sm font-bold text-slate-600">{label}</div></div>;
}

function FeatureCard({ title, text, icon: Icon }: any) {
  return <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><Icon /></div><h3 className="text-lg font-black">{title}</h3><p className="mt-2 leading-6 text-slate-600">{text}</p></div>;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = { approved: 'bg-emerald-50 text-emerald-800', pending: 'bg-amber-50 text-amber-800', suspended: 'bg-red-50 text-red-800' };
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${styles[status]}`}>{status}</span>;
}

function HealthBadge({ health }: { health: string }) {
  const styles: Record<string, string> = { Healthy: 'bg-emerald-50 text-emerald-800', 'Needs attention': 'bg-amber-50 text-amber-800', 'Disease risk': 'bg-red-50 text-red-800' };
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${styles[health]}`}>{health}</span>;
}

function makeAssistantAnswer(question: string) {
  if (question.includes('fertilizer') || question.includes('maize')) return 'For maize, use soil-test guidance first. A typical schedule is DAP at planting, then CAN top dressing around knee height and before tasseling if rainfall is reliable. Record application date, amount, and plot size.';
  if (question.includes('disease') || question.includes('spots') || question.includes('image')) return 'Possible disease workflow: isolate the affected rows, upload close and wide images, inspect leaf undersides for pests, avoid overhead irrigation, and ask the officer to confirm before applying treatment.';
  if (question.includes('livestock') || question.includes('poultry') || question.includes('goat')) return 'Maintain clean housing, fresh water, vaccination dates, daily feeding records, and production logs. Sudden appetite loss, diarrhea, or reduced production should be escalated to the officer.';
  if (question.includes('plant') || question.includes('schedule')) return 'Use local rainfall forecasts, certified seed, and crop rotation. Add planting date, expected harvest date, spacing, fertilizer plan, and two reminder tasks before maturity.';
  return 'Recommended practice: keep records current, upload clear farm images, compare progress against the school calendar, and request officer review when health score drops below 80%.';
}

export default App;
