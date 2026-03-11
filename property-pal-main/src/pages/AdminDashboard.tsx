import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Home,
    Users,
    MessageSquare,
    Settings,
    LogOut,
    Plus,
    TrendingUp,
    DollarSign,
    MapPin,
    ShieldCheck,
    Bell
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockProperties } from '@/data/mockProperties';
import { useEffect } from 'react';

export default function AdminDashboard() {
    const { user, isAdmin, signOut, loading } = useAuth();
    const navigate = useNavigate();

    // Protect the route
    useEffect(() => {
        if (!loading && (!user || !isAdmin)) {
            navigate('/admin/login');
        }
    }, [user, isAdmin, loading, navigate]);

    if (loading || !user || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    const handleSignOut = async () => {
        await signOut();
        navigate('/admin/login');
    };

    const stats = [
        { label: 'Total Properties', value: mockProperties.length, icon: Home, trend: '+12%' },
        { label: 'Active Listings', value: '42', icon: TrendingUp, trend: '+5%' },
        { label: 'Total Revenue', value: '$25.4k', icon: DollarSign, trend: '+18%' },
        { label: 'Pending Inquiries', value: '18', icon: MessageSquare, trend: '-2%' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col shrink-0 overflow-y-auto">
                <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-slate-900" />
                    </div>
                    <span className="font-display font-bold text-lg">Admin Panel</span>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-4">
                    <Button variant="ghost" className="w-full justify-start gap-3 bg-slate-800 text-white hover:bg-slate-700">
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <Home className="w-5 h-5" />
                        Properties
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <Users className="w-5 h-5" />
                        Users
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <MessageSquare className="w-5 h-5" />
                        Inquiries
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Button>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Button
                        variant="ghost"
                        onClick={handleSignOut}
                        className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-red-900/40 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                    <h1 className="text-xl font-display font-bold text-slate-900">Dashboard Overview</h1>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" className="relative text-slate-500 rounded-full border-slate-200">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </Button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-slate-900 leading-tight">Admin User</p>
                                <p className="text-xs text-slate-500">{user?.email}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                                <Users className="w-5 h-5 text-slate-500" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="p-8 space-y-8 animate-in fade-in duration-500">
                    {/* Welcome Section */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-display font-bold text-slate-900">Welcome back, Admin!</h2>
                            <p className="text-slate-500 mt-1">Here's what's happening with your property platform today.</p>
                        </div>
                        <Button className="bg-slate-900 hover:bg-slate-800 h-11 px-6 gap-2">
                            <Plus className="w-5 h-5" />
                            Add New Property
                        </Button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, i) => (
                            <Card key={i} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                                            <stat.icon className="w-6 h-6 text-slate-600" />
                                        </div>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {stat.trend}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                                        <p className="text-2xl font-display font-bold text-slate-900 mt-1">{stat.value}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Table / List Section */}
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Recent Properties */}
                        <Card className="lg:col-span-2 border-slate-200 shadow-sm overflow-hidden">
                            <CardHeader className="border-b border-slate-100 bg-white p-6">
                                <CardTitle className="text-lg font-bold">Recent Listings</CardTitle>
                                <CardDescription>Comprehensive list of recent properties added to the platform.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold border-b border-slate-100">
                                            <tr>
                                                <th className="px-6 py-4">Property</th>
                                                <th className="px-6 py-4">Location</th>
                                                <th className="px-6 py-4">Price</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {mockProperties.slice(0, 5).map((property) => (
                                                <tr key={property.id} className="hover:bg-slate-50/50 transition-colors group">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-12 h-12 rounded-md bg-slate-200 overflow-hidden shrink-0">
                                                                <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                                                            </div>
                                                            <span className="font-semibold text-slate-900 truncate max-w-[150px]">{property.title}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600">
                                                        <div className="flex items-center gap-1.5">
                                                            <MapPin className="w-4 h-4 text-slate-400" />
                                                            {property.location.city}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 font-semibold text-slate-900">
                                                        ${(property.price / 1000).toFixed(1)}k
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            Active
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900">Edit</Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="p-4 border-t border-slate-100 bg-slate-50/50 text-center">
                                    <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-900 font-bold">
                                        View All Properties
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Activity / Inquiries */}
                        <Card className="border-slate-200 shadow-sm">
                            <CardHeader className="border-b border-slate-100 p-6">
                                <CardTitle className="text-lg font-bold">Latest Inquiries</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-6">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="flex gap-4 relative">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                                                <Users className="w-5 h-5 text-slate-500" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-bold text-slate-900 truncate">New message from Customer {i}</p>
                                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">Hello, I'm interested in the Beachfront Condo...</p>
                                                <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">2 hours ago</p>
                                            </div>
                                            <div className="w-2 h-2 bg-blue-500 rounded-full self-center"></div>
                                        </div>
                                    ))}
                                    <Button variant="outline" className="w-full text-slate-600 border-slate-200 hover:bg-slate-50">
                                        See All Messages
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
