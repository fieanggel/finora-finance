import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function FinancialGuides() {
  const guides = [
    {
      category: "Investing",
      title: "Stock Market Basics for Beginners",
      time: "10 min read",
      image: "https://images.unsplash.com/photo-1611974717482-58074900a604?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "Management",
      title: "Debt Consolidation: Is it right for you?",
      time: "8 min read",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
    },
    {
      category: "Planning",
      title: "The Ultimate Retirement Planning Guide",
      time: "15 min read",
      image: "https://images.unsplash.com/photo-1559526324-4b87b2e37456?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="text-on-surface antialiased bg-background min-h-screen font-manrope">
      <Navbar />
      
      <main className="pt-40 pb-20">
        <section className="max-w-container-max mx-auto px-margin-desktop mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">Featured Guide</span>
              <h1 className="text-4xl md:text-6xl font-black text-on-surface mb-8 leading-tight tracking-tighter">
                Smart Investing for a <span className="text-primary">Better Future</span>.
              </h1>
              <p className="text-body-lg text-on-surface-variant mb-10 leading-relaxed">
                Learn the fundamentals of wealth building and financial security with our expert-curated guides and articles.
              </p>
              <button className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-lg hover:shadow-xl transition-all">
                Start Reading
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] rotate-3 scale-105"></div>
              <img 
                src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=1200" 
                alt="Financial Planning" 
                className="relative z-10 rounded-[3rem] shadow-2xl border-4 border-white/50"
              />
            </div>
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-margin-desktop py-20">
          <h2 className="text-3xl font-black mb-12 tracking-tight text-center md:text-left">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {guides.map((guide, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[2rem] mb-6 shadow-lg border border-outline/5">
                  <img 
                    src={guide.image} 
                    alt={guide.title} 
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur text-primary rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                      {guide.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-black text-on-surface mb-3 group-hover:text-primary transition-colors leading-tight">
                  {guide.title}
                </h3>
                <div className="flex items-center gap-2 text-on-surface-variant/60 text-sm font-bold">
                  <span className="material-symbols-outlined !text-lg">schedule</span>
                  {guide.time}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
