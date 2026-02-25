interface Props {
  onGetStarted: () => void;
}

export default function Landing({ onGetStarted }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-sky-50 to-white">
      <header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-teal-700">WeatherDash</h1>
        <button
          onClick={onGetStarted}
          className="px-5 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer"
        >
          Open Dashboard
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-20 pb-32">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-teal-600 font-medium mb-3 tracking-wide uppercase text-sm">Free &amp; No Sign-up Required</p>
          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Your cities.<br />Their weather.<br />
            <span className="text-teal-600">One dashboard.</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Track real-time weather conditions across multiple cities worldwide.
            Search, add, and organize your personal weather dashboard — all in your browser.
          </p>
          <button
            onClick={onGetStarted}
            className="px-8 py-3 bg-teal-600 text-white rounded-xl font-semibold text-lg hover:bg-teal-700 transition-colors shadow-lg shadow-teal-200 cursor-pointer"
          >
            Get Started
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '🔍',
              title: 'Search Any City',
              desc: 'Find cities worldwide with instant search powered by Open-Meteo geocoding.',
            },
            {
              icon: '📊',
              title: 'Live Conditions',
              desc: 'See temperature, humidity, wind speed, and conditions updated in real time.',
            },
            {
              icon: '💾',
              title: 'Saved Locally',
              desc: 'Your city list persists in your browser. No accounts, no tracking, just weather.',
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-8 shadow-sm border border-teal-50 text-center">
              <span className="text-4xl mb-4 block">{f.icon}</span>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="text-center py-6 text-gray-400 text-sm">
        Weather data from Open-Meteo. No API key required.
      </footer>
    </div>
  );
}
