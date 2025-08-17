export default function Features() {
  const features = [
    {
      icon: "🎮",
      title: "Quests & Levels",
      description: "Unlock levels by solving chemistry challenges.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: "🧪",
      title: "Interactive Reactions",
      description: "Practice reactions with fun mini-games.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: "🏆",
      title: "Leaderboards & Achievements",
      description: "Compete with friends & climb ranks.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: "📚",
      title: "Learn & Revise",
      description: "Clear explanations + practice for every reaction.",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="features" className="py-20 relative bg-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl text-purple-500">⚛️</div>
        <div className="absolute top-20 right-20 text-4xl text-blue-500">🧬</div>
        <div className="absolute bottom-20 left-20 text-5xl text-green-500">⚗️</div>
        <div className="absolute bottom-10 right-10 text-3xl text-orange-500">🔬</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Learn Chemistry the <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Fun Way</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your chemistry learning experience with gamified lessons, interactive challenges, and real-time progress tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white backdrop-blur-md rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10 text-center">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Glowing effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-gradient-to-br from-green-50 to-green-100 backdrop-blur-md rounded-2xl p-8 border border-green-200">
            <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
            <p className="text-gray-700">Active Students</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 backdrop-blur-md rounded-2xl p-8 border border-blue-200">
            <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
            <p className="text-gray-700">Chemistry Challenges</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 backdrop-blur-md rounded-2xl p-8 border border-purple-200">
            <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
            <p className="text-gray-700">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
