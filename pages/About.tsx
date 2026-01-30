
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Header */}
      <section className="bg-blue-900 py-32 text-center text-white px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1544427928-c49cdfebf194?auto=format&fit=crop&q=80&w=2000" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-yellow-400 font-black uppercase tracking-[0.5em] text-xs mb-6 block">Since 1977</span>
          <h1 className="text-6xl font-bold mb-8 serif">Our Journey of Faith</h1>
          <p className="text-xl text-blue-100 font-light leading-relaxed">
            The Bible Society of Rwanda (BSR) is a non-denominational, non-profit organization dedicated to the service of the churches of Rwanda.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-12 bg-white rounded-[3rem] shadow-xl border border-gray-50 text-center">
            <div className="text-5xl mb-6">📖</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 serif">Translation</h3>
            <p className="text-gray-500 font-light">Ensuring the Holy Scriptures are available in Kinyarwanda and other local dialects with absolute accuracy.</p>
          </div>
          <div className="p-12 bg-white rounded-[3rem] shadow-xl border border-gray-50 text-center">
            <div className="text-5xl mb-6">🤝</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 serif">Unity</h3>
            <p className="text-gray-500 font-light">Working alongside all Christian denominations to foster reconciliation and faith across Rwanda.</p>
          </div>
          <div className="p-12 bg-white rounded-[3rem] shadow-xl border border-gray-50 text-center">
            <div className="text-5xl mb-6">🕊️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 serif">Access</h3>
            <p className="text-gray-500 font-light">Publishing and distributing Bibles at affordable prices so every household can hear the Word.</p>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 serif text-blue-950">A Legacy of Light</h2>
          <div className="space-y-16 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-blue-200"></div>
            
            {[
              { year: "1977", title: "Inauguration", desc: "The Bible Society of Rwanda was officially established as part of the United Bible Societies." },
              { year: "1994", title: "Ministry of Healing", desc: "Post-genocide, BSR focused on trauma healing and bringing the message of hope to a grieving nation." },
              { year: "2015", title: "Modern Translation", desc: "Completed the most accurate modern Kinyarwanda translation for the contemporary generation." },
              { year: "2024", title: "Digital Transformation", desc: "Launched our first AI-powered scripture assistant and digital reflection portal." }
            ].map((item, idx) => (
              <div key={idx} className={`flex items-center gap-12 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="w-1/2 flex justify-end">
                   <div className={`${idx % 2 === 0 ? 'text-right' : 'text-left'} w-full`}>
                      <span className="text-blue-700 font-black text-2xl block mb-2">{item.year}</span>
                      <h4 className="text-xl font-bold text-gray-900 mb-2 serif">{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                   </div>
                </div>
                <div className="relative z-10 w-8 h-8 bg-blue-700 rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
