import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-on-surface antialiased bg-background min-h-screen font-manrope">
      <Navbar />

      <main className="pt-40">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-margin-desktop mb-24">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-headline-xl md:text-5xl font-black text-on-surface mb-6 leading-[1.1] tracking-tight">
              Take control of your spending with <span className="text-primary">Finora Lite</span>.
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
              A minimalist, elegant tool designed to help you track every penny without the complexity of traditional banking apps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/login" className="bg-primary text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 text-center">
                Start Tracking for Free
              </Link>
              <button className="bg-white border-2 border-outline/20 px-10 py-4 rounded-2xl font-bold text-lg text-on-surface-variant hover:bg-surface-variant/10 transition-all flex items-center justify-center gap-3">
                <span className="material-symbols-outlined !text-2xl">play_circle</span>
                Watch Demo
              </button>
            </div>
          </div>
          
          {/* Dashboard Preview */}
          <div className="relative w-full max-w-5xl mx-auto mt-20 rounded-[2.5rem] overflow-hidden float-shadow border-8 border-white/40 group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500"></div>
            <img 
              alt="Finora Lite Dashboard Preview" 
              className="w-full h-auto scale-[1.01] group-hover:scale-100 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD2iYJy3c1zt7zRMiyMfsq71iAs2YgBBbHKdWJlyoDKAmnisDyXZbQYFsESk3rse_y8tgqoW4kcYxQoEXjqBgG0AozFJmivaLa2pe2gVLa0hKFr7hwdcbLGtFp7thMIENQVyngZL83q-ArIi5TO371ramy3wMUvaB0_CAoEusLFhfVqmFn071VWuVmm8mLVch25lAwhphyX-VaeXiUwUYeYc_Dt0iJMYu-rGQQuueZcXuMYzIGFaV8QpPjdmaVuCKjTlnpCz195I4"
            />
          </div>
        </section>

        {/* Statistics Cards Preview */}
        <section className="max-w-container-max mx-auto px-margin-desktop py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-[2rem] float-shadow border border-outline/5 relative overflow-hidden group hover:border-primary/20 transition-colors">
              <div className="absolute top-0 right-0 p-6">
                <span className="material-symbols-outlined text-primary/30 text-5xl">account_balance_wallet</span>
              </div>
              <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Total Balance</p>
              <h3 className="text-4xl font-black text-on-surface">$12,450.80</h3>
              <div className="mt-6 flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined !text-xl">trending_up</span>
                <span className="text-sm">+2.4% this month</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-[2rem] float-shadow border border-outline/5 relative overflow-hidden group hover:border-primary/20 transition-colors">
              <div className="absolute top-0 right-0 p-6">
                <span className="material-symbols-outlined text-primary/30 text-5xl">savings</span>
              </div>
              <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Monthly Savings</p>
              <h3 className="text-4xl font-black text-on-surface">$2,100.00</h3>
              <div className="mt-6 flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined !text-xl">check_circle</span>
                <span className="text-sm">85% of goal reached</span>
              </div>
              <div className="mt-4 w-full bg-outline/10 h-3 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[85%] rounded-full shadow-[0_0_10px_rgba(0,108,73,0.3)]"></div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-[2rem] float-shadow border border-outline/5 relative overflow-hidden group hover:border-primary/20 transition-colors">
              <div className="absolute top-0 right-0 p-6">
                <span className="material-symbols-outlined text-primary/30 text-5xl">category</span>
              </div>
              <p className="text-label-md font-bold text-on-surface-variant/60 uppercase tracking-widest mb-2">Top Category</p>
              <h3 className="text-4xl font-black text-on-surface">Lifestyle</h3>
              <div className="mt-6 flex items-center gap-3">
                <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">Travel</span>
                <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">Dining</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-surface-container-low/50 py-24 border-y border-outline/5">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="flex flex-col gap-6 p-2">
                <div className="w-16 h-16 bg-primary-fixed rounded-[1.25rem] flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined !text-3xl">sync</span>
                </div>
                <h4 className="text-2xl font-black text-on-surface">Real-time Tracking</h4>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Sync your accounts instantly across all devices. We support over 10,000 global financial institutions for seamless data flow.
                </p>
              </div>
              <div className="flex flex-col gap-6 p-2">
                <div className="w-16 h-16 bg-primary-fixed rounded-[1.25rem] flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined !text-3xl">insights</span>
                </div>
                <h4 className="text-2xl font-black text-on-surface">Smart Analytics</h4>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Beautiful charts that make sense. Our AI-driven insights categorize your spending and predict future trends automatically.
                </p>
              </div>
              <div className="flex flex-col gap-6 p-2">
                <div className="w-16 h-16 bg-primary-fixed rounded-[1.25rem] flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined !text-3xl">verified_user</span>
                </div>
                <h4 className="text-2xl font-black text-on-surface">Secure by Design</h4>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Bank-grade encryption for your data. We use AES-256 and never sell your financial information to third parties.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-container-max mx-auto px-margin-desktop py-32 text-center">
          <div className="bg-primary p-20 md:p-32 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_white,_transparent)] scale-150"></div>
            <h2 className="text-4xl md:text-6xl font-black relative z-10 mb-10 leading-tight tracking-tighter">
              Join 10,000+ users managing their wealth with ease.
            </h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center relative z-10">
              <button className="bg-white text-primary px-12 py-5 rounded-2xl font-black text-xl hover:bg-surface-bright transition-all shadow-xl active:scale-95">
                Create Your Account
              </button>
              <button className="bg-white/10 backdrop-blur-xl border border-white/30 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all active:scale-95">
                Talk to an Expert
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
