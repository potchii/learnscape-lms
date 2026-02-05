import Link from "next/link";
import {
    GraduationCap,
    Users,
    ShieldCheck,
    LayoutDashboard,
    Zap,
    Target,
    Eye,
    Check,
    Star,
    UserCircle,
    Trello,
    Heart,
    Settings,
    BookOpen,
    Calendar,
    BarChart3,
    MessageSquare,
    Monitor,
    CheckCircle
} from "lucide-react";

export default function HomePage() {
    return (
        <div className="antialiased text-slate-900 bg-slate-50 selection:bg-blue-100">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-900 rounded-lg">
                                <GraduationCap className="text-white w-6 h-6" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-900">
                                LearnScape<span className="text-blue-600">.</span>
                            </span>
                        </div>
                        <div className="hidden md:flex items-center space-x-10">
                            <a className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors" href="#about">
                                Philosophy
                            </a>
                            <a className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors" href="#features">
                                Platform
                            </a>
                            <a className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors" href="#vision">
                                Mission
                            </a>
                            <div className="h-4 w-px bg-slate-200"></div>
                            <Link href="/login" className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors">
                                Log in
                            </Link>
                            <Link href="/signup" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all">
                                Request Access
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]"></div>
                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="max-w-xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-8 font-mono">
                                System v2.4 — Brightfield Primary
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8">
                                Modern learning for a digital generation.
                            </h1>
                            <p className="text-lg lg:text-xl text-slate-500 mb-10 leading-relaxed font-light">
                                LearnScape is an engineered environment for academic excellence, providing teachers and students with the precision tools needed for collaborative education.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center gap-5">
                                <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group">
                                    Explore the Platform
                                    <Monitor className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <a href="#about" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 font-semibold rounded-full hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                                    Read Case Study
                                </a>
                            </div>
                            <div className="mt-12 flex items-center gap-6 text-slate-400">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500" />
                                    <span className="text-xs font-mono uppercase tracking-wider">Cloud Native</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-blue-500" />
                                    <span className="text-xs font-mono uppercase tracking-wider">Role-Based Access</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-2xl relative z-10">
                                <img
                                    alt="Primary school students collaborating with tablets in a modern classroom"
                                    className="w-full h-full object-cover"
                                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-3xl -z-10 opacity-20"></div>
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-slate-200 rounded-full -z-10 blur-3xl opacity-50"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-24 bg-white border-y border-slate-100" id="about">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="grid lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Designed for Brightfield.</h2>
                            <p className="text-slate-500 leading-relaxed font-light mb-8">
                                We've replaced administrative friction with architectural clarity. LearnScape isn't just a portal; it's the digital foundation of our primary school curriculum.
                            </p>
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <GraduationCap className="text-blue-600 w-8 h-8 mb-4" />
                                <h4 className="font-bold text-slate-900 mb-2">Academic Excellence</h4>
                                <p className="text-sm text-slate-500">
                                    Every feature is mapped directly to the primary learning objectives of the Brightfield curriculum.
                                </p>
                            </div>
                        </div>
                        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
                            <div className="group p-10 border border-slate-100 rounded-[2rem] hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center mb-8">
                                    <Users className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Unified Ecosystem</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    A singular source of truth for students, educators, and parents. Real-time data synchronization ensures everyone stays aligned on progress and milestones.
                                </p>
                            </div>
                            <div className="group p-10 border border-slate-100 rounded-[2rem] hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-8">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Privacy by Design</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Engineered with advanced security protocols to protect student data. Compliant with international educational privacy standards.
                                </p>
                            </div>
                            <div className="group p-10 border border-slate-100 rounded-[2rem] hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                                <div className="w-12 h-12 bg-slate-200 text-slate-900 rounded-xl flex items-center justify-center mb-8">
                                    <LayoutDashboard className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Modular Interface</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    A clean, distraction-free UI designed specifically for primary-aged users, focusing on legibility and ease of navigation.
                                </p>
                            </div>
                            <div className="group p-10 border border-slate-100 rounded-[2rem] hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-8">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Next-Gen Performance</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Built on a modern technology stack to ensure sub-second page loads even on slower school network connections.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 relative overflow-hidden" id="vision">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]"></div>
                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
                    <div className="grid lg:grid-cols-2 gap-10">
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 p-12 rounded-[2.5rem]">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                                    <Target className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold">The Mission</h2>
                            </div>
                            <p className="text-slate-600 mb-8 leading-relaxed font-light text-lg">
                                To deliver a pedagogical infrastructure that eliminates technical barriers, allowing teachers to teach and students to discover their full potential.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Check className="text-blue-600 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">Empowerment through tooling</span>
                                </div>
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Check className="text-blue-600 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">Digital literacy integration</span>
                                </div>
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Check className="text-blue-600 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">Holistic student development</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 p-12 rounded-[2.5rem]">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                                    <Eye className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold">The Vision</h2>
                            </div>
                            <p className="text-slate-600 mb-8 leading-relaxed font-light text-lg">
                                We envision Brightfield Primary as a global model for digital education, where technology and human connection exist in perfect pedagogical harmony.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Star className="text-yellow-500 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">AI-driven personalized insights</span>
                                </div>
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Star className="text-yellow-500 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">Global classroom connectivity</span>
                                </div>
                                <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
                                    <Star className="text-yellow-500 w-5 h-5" />
                                    <span className="text-slate-700 font-medium">Sustainable digital ecosystems</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-900 text-white" id="features">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">System Capabilities.</h2>
                        <p className="text-slate-400 max-w-2xl font-light text-lg">
                            A comprehensive suite of modules designed to handle every facet of the primary school experience.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800 border border-slate-800 rounded-3xl overflow-hidden">
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <UserCircle className="w-10 h-10 text-blue-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Student Hub</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Interactive assignments and personal growth tracking for young learners.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <Trello className="w-10 h-10 text-emerald-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Educator Portal</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Curriculum management and automated assessment tools for teachers.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <Heart className="w-10 h-10 text-rose-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Parent Connect</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Transparent insight into student progress and school announcements.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <Settings className="w-10 h-10 text-slate-400 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Administration</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Robust controls for school-wide settings and data management.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <BookOpen className="w-10 h-10 text-purple-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Resource Library</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Centralized repository for digital textbooks and media assets.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <Calendar className="w-10 h-10 text-amber-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Attendance</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Automated tracking with instant notifications for guardians.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <BarChart3 className="w-10 h-10 text-cyan-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Analytics</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Visual performance metrics at individual and class levels.
                            </p>
                        </div>
                        <div className="bg-slate-900 p-10 hover:bg-slate-800/50 transition-colors">
                            <MessageSquare className="w-10 h-10 text-indigo-500 mb-6" />
                            <h4 className="font-bold text-lg mb-3">Communications</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                Secure messaging bridge between home and classroom.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center relative z-10">
                    <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
                        Ready to evolve?
                    </h2>
                    <p className="text-slate-500 text-lg lg:text-xl max-w-2xl mx-auto mb-12 font-light">
                        Deploy LearnScape for your classroom and set a new standard for educational technology.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link href="/signup" className="w-full sm:w-auto px-12 py-5 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                            Request a Demo
                        </Link>
                        <Link href="#about" className="w-full sm:w-auto px-12 py-5 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-50 transition-all border border-slate-200">
                            Download Specification
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-200 py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-slate-900 rounded-md">
                                    <GraduationCap className="text-white w-4 h-4" />
                                </div>
                                <span className="font-bold text-lg text-slate-900 tracking-tight">LearnScape.</span>
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed font-light">
                                The official digital learning partner of Brightfield Primary School. Engineering the future of education.
                            </p>
                        </div>
                        <div>
                            <h5 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">Platform</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#features">Core Modules</a></li>
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#about">Security Stack</a></li>
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#vision">API Documentation</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">Brightfield</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><Link className="text-slate-600 hover:text-blue-600 transition-colors" href="/login">Teacher Login</Link></li>
                                <li><Link className="text-slate-600 hover:text-blue-600 transition-colors" href="/login">Student Portal</Link></li>
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#about">Support Desk</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">Legal</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#about">Privacy Policy</a></li>
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#about">Terms of Use</a></li>
                                <li><a className="text-slate-600 hover:text-blue-600 transition-colors" href="#about">Data Processing</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        <p>© 2024 LearnScape Systems. All rights reserved.</p>
                        <div className="flex gap-8">
                            <a className="hover:text-blue-600 transition-colors" href="#about">Twitter / X</a>
                            <a className="hover:text-blue-600 transition-colors" href="#about">LinkedIn</a>
                            <a className="hover:text-blue-600 transition-colors" href="#about">GitHub</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
