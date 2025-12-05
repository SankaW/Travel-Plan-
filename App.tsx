import React, { useState } from 'react';
import { ITINERARY_DATA, SAFETY_TIPS, TRANSPORT_TIPS } from './constants';
import { DayPlan, ItineraryItem } from './types';
import { InfoCard } from './components/InfoCard';
import { AIChat } from './components/AIChat';
import { DayMap } from './components/DayMap';

function App() {
  const [activeDay, setActiveDay] = useState<string>('day1');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [initialChatQuery, setInitialChatQuery] = useState('');

  const currentDay = ITINERARY_DATA.find(d => d.id === activeDay) || ITINERARY_DATA[0];

  const handleLocate = (itemName: string) => {
    setInitialChatQuery(`Where is ${itemName}? Show me on the map.`);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            <h1 className="font-serif text-2xl font-bold text-mexico-green">
              Viva CDMX
            </h1>
            <button 
              onClick={() => { setInitialChatQuery(''); setIsChatOpen(true); }}
              className="text-sm bg-mexico-green text-white px-4 py-2 rounded-full font-medium hover:bg-mexico-green/90 transition-colors flex items-center gap-2"
            >
              <span>Ask AI Guide</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </button>
          </div>
        </div>
        {/* Day Scroller */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-2 overflow-x-auto no-scrollbar">
          <div className="flex space-x-2">
            {ITINERARY_DATA.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeDay === day.id
                    ? 'bg-mexico-slate text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {day.date.split('(')[0]}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
        
        {/* Header Section */}
        <header className="space-y-4">
          <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg bg-gray-900">
             {/* Use a high quality abstract pattern or color block if specific image fails, but here we use a seed based on day title */}
            <img 
              src={`https://picsum.photos/seed/${currentDay.id}header/1000/400`} 
              alt={currentDay.title}
              className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="text-mexico-gold font-bold tracking-wider uppercase text-sm mb-1">{currentDay.date}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white shadow-black drop-shadow-lg">
                {currentDay.title}
              </h2>
            </div>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed font-light border-l-4 border-mexico-gold pl-4 bg-white p-4 rounded-r-xl shadow-sm">
            {currentDay.summary}
          </p>
        </header>

        {/* Timeline */}
        <div className="relative space-y-8 pl-4 sm:pl-0">
          <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-gray-200 hidden sm:block"></div>
          
          {currentDay.items.map((item, index) => (
            <div key={item.id} className="relative flex flex-col sm:flex-row gap-6 group">
              {/* Timeline Dot */}
              <div className="absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-mexico-green ring-4 ring-white shadow-sm mt-1.5 hidden sm:block z-10 group-hover:scale-125 transition-transform duration-300"></div>
              
              {/* Time Column */}
              <div className="sm:w-24 flex-shrink-0 pt-1">
                <span className="font-mono font-bold text-mexico-green text-sm bg-mexico-green/10 px-2 py-1 rounded inline-block">
                  {item.time}
                </span>
              </div>

              {/* Content Card */}
              <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                   {/* Image Thumbnail - Semantic random image based on type/id */}
                   <div className="h-32 md:h-auto md:w-32 bg-gray-200 flex-shrink-0 overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/${item.id}thumb/300/300`} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                   </div>
                   
                   <div className="p-5 flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                          <span className={`inline-block mt-1 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide
                            ${item.type === 'food' ? 'bg-orange-100 text-orange-700' : 
                              item.type === 'transport' ? 'bg-blue-100 text-blue-700' :
                              item.type === 'logistics' ? 'bg-gray-100 text-gray-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                            {item.type}
                          </span>
                        </div>
                        <button 
                          onClick={() => handleLocate(item.locationName)}
                          className="text-gray-400 hover:text-mexico-red transition-colors p-2"
                          title="View on Map"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </button>
                      </div>
                      
                      <p className="mt-3 text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                      {item.tips && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tips.map((tip, i) => (
                            <span key={i} className="bg-yellow-50 text-yellow-800 text-xs px-2 py-1 rounded border border-yellow-100 flex items-center gap-1">
                              <span className="text-yellow-500">★</span> {tip}
                            </span>
                          ))}
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Day Map Section */}
        <DayMap day={currentDay} />

        <div className="grid md:grid-cols-2 gap-6 pt-2">
            <InfoCard 
              title="Safety Tips" 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
              colorClass="bg-red-50 border-red-100"
            >
              <ul className="space-y-2 text-sm text-gray-700">
                {SAFETY_TIPS.map((tip, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-mexico-red font-bold">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard 
              title="Transport Guide" 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>}
              colorClass="bg-blue-50 border-blue-100"
            >
               <div className="space-y-4">
                 {TRANSPORT_TIPS.map((mode, idx) => (
                   <div key={idx} className="flex justify-between items-start text-sm pb-2 border-b border-blue-100 last:border-0">
                      <div>
                        <span className="font-bold text-gray-900 block">{mode.mode}</span>
                        <span className="text-gray-500 text-xs">{mode.note}</span>
                      </div>
                      <span className="font-mono text-blue-700 font-medium whitespace-nowrap ml-2 bg-white px-2 py-1 rounded">{mode.cost}</span>
                   </div>
                 ))}
               </div>
            </InfoCard>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-mexico-slate text-mexico-cream py-8 text-center text-sm">
        <p className="font-serif italic opacity-75">Enjoy your 4 days in Mexico City!</p>
        <p className="opacity-50 mt-2">© 2024 Hotel Nava Guest Planner</p>
      </footer>

      {/* AI Chat Modal */}
      <AIChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)}
        initialQuery={initialChatQuery}
      />
    </div>
  );
}

export default App;