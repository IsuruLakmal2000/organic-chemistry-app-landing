export default function CallToAction() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-green-600">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-300 rounded-full animate-bounce"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-white/80 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-8 h-8 bg-green-300 rounded-full animate-ping"></div>
        <div className="absolute bottom-10 right-10 w-5 h-5 bg-blue-300 rounded-full animate-bounce delay-300"></div>
        
        {/* Floating elements */}
        <div className="absolute top-1/4 left-1/4 text-6xl animate-spin-slow opacity-30 text-white">⚛️</div>
        <div className="absolute top-3/4 right-1/4 text-4xl animate-bounce opacity-30 text-white">🧪</div>
        <div className="absolute top-1/2 left-1/6 text-5xl animate-pulse opacity-30 text-white">⚗️</div>
        <div className="absolute bottom-1/4 right-1/6 text-3xl animate-spin-slow opacity-30 text-white">🔬</div>
      </div>

      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-green-600/20 backdrop-blur-sm"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Main headline */}
        <div className="mb-8">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Start Your Chemistry
            <br />
            <span className="bg-gradient-to-r from-yellow-300 via-green-300 to-blue-300 bg-clip-text text-transparent">
              Adventure Today!
            </span>
          </h2>
          <p className="text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto leading-relaxed">
            Join over 50,000 students who are mastering organic chemistry through gamification. 
            Transform your learning experience now!
          </p>
        </div>

        {/* Features highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="text-white font-bold mb-2">Start Instantly</h3>
            <p className="text-white/90 text-sm">No registration required. Download and start learning immediately.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
            <div className="text-4xl mb-3">💯</div>
            <h3 className="text-white font-bold mb-2">100% Free</h3>
            <p className="text-white/90 text-sm">Core features are completely free. Premium features available.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-white font-bold mb-2">Proven Results</h3>
            <p className="text-white/90 text-sm">95% of users improve their chemistry grades within 30 days.</p>
          </div>
        </div>

        {/* Download buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button className="group bg-black text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-800 transition-all transform hover:scale-105 shadow-2xl min-w-[200px]">
            <span className="text-2xl group-hover:scale-110 transition-transform">📱</span>
            <div className="text-left">
              <div className="text-xs text-gray-300">Download on the</div>
              <div className="text-lg font-bold">App Store</div>
            </div>
          </button>
          <button className="group bg-black text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-gray-800 transition-all transform hover:scale-105 shadow-2xl min-w-[200px]">
            <span className="text-2xl group-hover:scale-110 transition-transform">🤖</span>
            <div className="text-left">
              <div className="text-xs text-gray-300">Get it on</div>
              <div className="text-lg font-bold">Google Play</div>
            </div>
          </button>
        </div>

        {/* Social proof */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-300 mb-1">50K+</div>
              <p className="text-white/90 text-sm">Downloads</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-300 mb-1">4.9⭐</div>
              <p className="text-white/90 text-sm">Rating</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-300 mb-1">200+</div>
              <p className="text-white/90 text-sm">Levels</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-300 mb-1">95%</div>
              <p className="text-white/90 text-sm">Success Rate</p>
            </div>
          </div>
        </div>

        {/* Urgency element */}
        <div className="bg-gradient-to-r from-yellow-400/30 to-orange-400/30 backdrop-blur-md rounded-2xl p-6 border border-yellow-300/50">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="text-2xl">🔥</span>
            <h3 className="text-xl font-bold text-yellow-200">Limited Time Offer</h3>
            <span className="text-2xl">🔥</span>
          </div>
          <p className="text-white/95 mb-4">
            Download now and get premium features free for your first month!
          </p>
          <div className="text-sm text-yellow-200 font-medium">
            ⏰ Offer expires in 24 hours
          </div>
        </div>
      </div>
    </section>
  );
}
