export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 left-20 w-8 h-8 bg-purple-500 rounded-full animate-ping"></div>
        <div className="absolute top-60 left-1/3 w-5 h-5 bg-blue-500 rounded-full animate-bounce delay-300"></div>
        
        {/* Floating molecules */}
        <div className="absolute top-32 right-1/4 text-4xl animate-spin-slow opacity-60">⚛️</div>
        <div className="absolute bottom-32 left-1/4 text-3xl animate-bounce opacity-60">🧪</div>
        <div className="absolute top-1/2 right-10 text-2xl animate-pulse opacity-60">⚗️</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">#1 Gamified App</span> for Learning Organic Chemistry
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Turn boring reactions into fun quests. Learn, play, and master organic chemistry like never before.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
                <span>📱</span>
                <div className="text-left">
                  <div className="text-xs text-gray-300">Download on the</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </button>
              <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
                <span>🤖</span>
                <div className="text-left">
                  <div className="text-xs text-gray-300">Get it on</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative">
            <div className="relative mx-auto w-80 h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
              {/* Phone frame */}
              <div className="w-full h-full bg-gradient-to-br from-purple-600 via-blue-600 to-green-500 rounded-[2.5rem] p-6 relative overflow-hidden">
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-[2.5rem]"></div>
                
                {/* Mock app interface */}
                <div className="relative z-10 text-white text-center h-full flex flex-col justify-center">
                  <div className="text-6xl mb-4">🧪</div>
                  <h3 className="text-2xl font-bold mb-2">Level 12</h3>
                  <p className="text-sm mb-4">Alkene Reactions</p>
                  <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                    <div className="text-lg mb-2">⚛️ + 🔥 = ?</div>
                    <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                      <div className="bg-yellow-400 h-2 rounded-full w-3/4"></div>
                    </div>
                    <p className="text-xs">Progress: 75%</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Glow effect behind phone */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-3xl opacity-30 scale-150"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
