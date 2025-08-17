export default function PhoneShowcase() {
  const screens = [
    {
      title: "Interactive Levels",
      description: "Progress through chemistry topics with game-like levels",
      content: (
        <div className="text-center h-full flex flex-col justify-center">
          <div className="text-4xl mb-3">🎯</div>
          <h4 className="text-lg font-bold mb-2">Level 8</h4>
          <p className="text-sm mb-3">Substitution Reactions</p>
          <div className="space-y-2">
            <div className="bg-green-500 text-white text-xs py-1 px-2 rounded">✓ SN1 Mechanisms</div>
            <div className="bg-green-500 text-white text-xs py-1 px-2 rounded">✓ SN2 Mechanisms</div>
            <div className="bg-yellow-500 text-white text-xs py-1 px-2 rounded">🔒 E1 Reactions</div>
          </div>
        </div>
      )
    },
    {
      title: "Global Leaderboard",
      description: "Compete with students worldwide and track your ranking",
      content: (
        <div className="text-center h-full flex flex-col justify-center">
          <div className="text-4xl mb-3">🏆</div>
          <h4 className="text-lg font-bold mb-3">Leaderboard</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between bg-yellow-400/20 p-2 rounded">
              <span>🥇 Alex Chen</span>
              <span>2,847 pts</span>
            </div>
            <div className="flex justify-between bg-gray-400/20 p-2 rounded">
              <span>🥈 Sarah Kim</span>
              <span>2,756 pts</span>
            </div>
            <div className="flex justify-between bg-orange-400/20 p-2 rounded">
              <span>🥉 You</span>
              <span>2,645 pts</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Quiz Challenges",
      description: "Test your knowledge with interactive chemistry quizzes",
      content: (
        <div className="text-center h-full flex flex-col justify-center">
          <div className="text-4xl mb-3">❓</div>
          <h4 className="text-lg font-bold mb-3">Quick Quiz</h4>
          <p className="text-sm mb-3">Which mechanism is this?</p>
          <div className="text-2xl mb-3">⚛️ → 🧪</div>
          <div className="space-y-1 text-xs">
            <button className="w-full bg-blue-500/20 p-2 rounded">A) SN1</button>
            <button className="w-full bg-blue-500/20 p-2 rounded">B) SN2</button>
            <button className="w-full bg-green-500 text-white p-2 rounded">C) E2 ✓</button>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-20 relative bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Experience <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Organic Quest</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how our app transforms complex chemistry concepts into engaging, interactive experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {screens.map((screen, index) => (
            <div key={index} className="text-center">
              {/* Phone mockup */}
              <div className="relative mx-auto w-64 h-80 mb-6">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-[2rem] p-4 relative overflow-hidden">
                    {/* Screen content */}
                    <div className="relative z-10 text-white h-full">
                      {screen.content}
                    </div>
                    
                    {/* Glowing overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-[2rem]"></div>
                  </div>
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-2xl opacity-20 scale-110"></div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{screen.title}</h3>
                <p className="text-gray-600 leading-relaxed">{screen.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature highlights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">⚡</div>
            <h4 className="text-gray-900 font-semibold mb-2">Instant Feedback</h4>
            <p className="text-gray-600 text-sm">Get immediate results and explanations</p>
          </div>
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">🎨</div>
            <h4 className="text-gray-900 font-semibold mb-2">Visual Learning</h4>
            <p className="text-gray-600 text-sm">Interactive molecular visualizations</p>
          </div>
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="text-gray-900 font-semibold mb-2">Progress Tracking</h4>
            <p className="text-gray-600 text-sm">Monitor your learning journey</p>
          </div>
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">🎁</div>
            <h4 className="text-gray-900 font-semibold mb-2">Rewards System</h4>
            <p className="text-gray-600 text-sm">Unlock achievements and badges</p>
          </div>
        </div>
      </div>
    </section>
  );
}
