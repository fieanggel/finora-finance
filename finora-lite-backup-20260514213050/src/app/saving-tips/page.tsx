import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SavingTips() {
  const tips = [
    {
      title: "The 50/30/20 Rule",
      description: "Allocate 50% of your income to needs, 30% to wants, and 20% to savings and debt repayment.",
      icon: "account_balance",
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Build an Emergency Fund",
      description: "Aim to save at least 3-6 months of living expenses for unexpected situations.",
      icon: "emergency_home",
      color: "bg-red-50 text-red-600"
    },
    {
      title: "Automate Your Savings",
      description: "Set up automatic transfers to your savings account on payday to ensure you save first.",
      icon: "sync_saved_locally",
      color: "bg-green-50 text-green-600"
    },
    {
      title: "Track Small Expenses",
      description: "Small daily purchases like coffee can add up. Use Finora Lite to track every penny.",
      icon: "receipt_long",
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "Set Clear Goals",
      description: "Whether it's a new home or a vacation, having a specific goal makes saving easier.",
      icon: "ads_click",
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Review Subscriptions",
      description: "Regularly audit your recurring payments and cancel services you no longer use.",
      icon: "unsubscribe",
      color: "bg-slate-50 text-slate-600"
    }
  ];

  return (
    <div className="text-on-surface antialiased bg-background min-h-screen font-manrope">
      <Navbar />
      
      <main className="pt-40 pb-20">
        <section className="max-w-container-max mx-auto px-margin-desktop mb-16 text-center">
          <h1 className="text-headline-xl md:text-5xl font-black text-on-surface mb-6 tracking-tight">
            Master the Art of <span className="text-primary">Saving</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Practical tips and strategies to help you grow your wealth and achieve financial freedom, one step at a time.
          </p>
        </section>

        <section className="max-w-container-max mx-auto px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tips.map((tip, index) => (
              <div key={index} className="bg-white p-8 rounded-[2.5rem] float-shadow border border-outline/5 hover:border-primary/20 transition-all group">
                <div className={`w-14 h-14 ${tip.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined !text-3xl">{tip.icon}</span>
                </div>
                <h3 className="text-xl font-black text-on-surface mb-3">{tip.title}</h3>
                <p className="text-on-surface-variant leading-relaxed text-sm">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-margin-desktop mt-32">
          <div className="bg-primary-container p-12 md:p-20 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">Ready to start your saving journey?</h2>
              <p className="text-white/80 text-lg">Download our comprehensive saving checklist and start tracking today.</p>
            </div>
            <button className="bg-white text-primary px-10 py-4 rounded-2xl font-black text-lg hover:shadow-xl transition-all whitespace-nowrap">
              Download Checklist
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
