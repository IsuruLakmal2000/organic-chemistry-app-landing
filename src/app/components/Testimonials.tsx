export default function Testimonials() {
  const testimonials = [
    {
      name: "Emma Rodriguez",
      role: "Pre-Med Student",
      avatar: "👩‍🎓",
      quote: "Organic Quest made me love chemistry for the first time! The gamification keeps me motivated.",
      rating: 5,
      background: "from-pink-500 to-rose-500"
    },
    {
      name: "Marcus Chen",
      role: "High School Senior",
      avatar: "👨‍🎓",
      quote: "I improved my grades while having fun. This app is a game-changer for chemistry students!",
      rating: 5,
      background: "from-blue-500 to-cyan-500"
    },
    {
      name: "Dr. Sarah Wilson",
      role: "Chemistry Teacher",
      avatar: "👩‍🏫",
      quote: "My students are more engaged than ever. Organic Quest makes complex concepts accessible.",
      rating: 5,
      background: "from-green-500 to-emerald-500"
    },
    {
      name: "Jake Thompson",
      role: "College Freshman",
      avatar: "👨‍💻",
      quote: "The leaderboard feature motivated me to study more. I'm now in the top 10 of my class!",
      rating: 5,
      background: "from-purple-500 to-indigo-500"
    }
  ];

  return (
    <section className="py-20 relative bg-white">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-20 left-10 text-8xl text-yellow-400">⭐</div>
        <div className="absolute bottom-20 right-10 text-6xl text-purple-400">💫</div>
        <div className="absolute top-1/2 left-1/4 text-4xl text-blue-400">✨</div>
        <div className="absolute bottom-1/3 right-1/4 text-5xl text-green-400">🌟</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">Students Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of students who have transformed their chemistry learning experience with Organic Quest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white backdrop-blur-md rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.background} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Rating stars */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 text-center mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                {/* User info */}
                <div className="flex flex-col items-center">
                  <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {testimonial.avatar}
                  </div>
                  <h4 className="text-gray-900 font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>

                {/* Achievement badge */}
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
                    ⚡ Top Performer
                  </span>
                </div>
              </div>

              {/* Glowing effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.background} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Social proof stats */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-gradient-to-r from-blue-50 to-purple-50 backdrop-blur-md rounded-2xl p-8 border border-gray-200">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">4.9</div>
              <p className="text-gray-600 text-sm">App Store Rating</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50K+</div>
              <p className="text-gray-600 text-sm">Downloads</p>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">98%</div>
              <p className="text-gray-600 text-sm">Would Recommend</p>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Ready to join our community of successful chemistry students?</p>
          <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-2xl font-bold hover:from-yellow-600 hover:to-orange-600 transition-all transform hover:scale-105 shadow-lg">
            Start Your Journey Today ✨
          </button>
        </div>
      </div>
    </section>
  );
}
