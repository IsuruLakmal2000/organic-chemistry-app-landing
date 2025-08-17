export default function Blog() {
  const blogPosts = [
    {
      title: "Top 10 Tips to Master Organic Reactions",
      excerpt: "Learn the essential strategies that will help you understand and memorize organic chemistry reactions faster.",
      category: "Study Tips",
      readTime: "5 min read",
      image: "🧪",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      title: "Understanding Stereochemistry Made Simple",
      excerpt: "Break down complex stereochemistry concepts into digestible, easy-to-understand visual guides.",
      category: "Concepts",
      readTime: "7 min read",
      image: "🔬",
      gradient: "from-green-500 to-blue-500"
    },
    {
      title: "How Gamification Transforms Learning",
      excerpt: "Discover the science behind gamified learning and why it's so effective for chemistry students.",
      category: "Learning",
      readTime: "4 min read",
      image: "🎮",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Common Organic Chemistry Mistakes to Avoid",
      excerpt: "Learn from the most frequent errors students make and how to prevent them in your studies.",
      category: "Tips",
      readTime: "6 min read",
      image: "⚠️",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="blog" className="py-20 relative bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-20 right-20 text-6xl text-blue-500">📚</div>
        <div className="absolute bottom-20 left-20 text-4xl text-green-500">✍️</div>
        <div className="absolute top-1/2 left-10 text-3xl text-purple-500">💡</div>
        <div className="absolute bottom-1/3 right-10 text-5xl text-orange-500">📖</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Latest from Our <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Blog</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest chemistry learning tips, study guides, and educational insights from our experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={index}
              className="group bg-white backdrop-blur-md rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
            >
              {/* Image/Icon section */}
              <div className={`relative h-48 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
                  {post.image}
                </div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-700 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-white/90 text-sm font-medium">
                  {post.readTime}
                </div>
              </div>

              {/* Content section */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 text-sm font-medium group-hover:text-blue-700 transition-colors">
                    Read More →
                  </span>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <span className="text-xs">👀</span>
                    <span className="text-xs">{Math.floor(Math.random() * 500) + 100}</span>
                  </div>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            </article>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="mt-16 bg-gradient-to-r from-purple-100 to-blue-100 backdrop-blur-md rounded-2xl p-8 border border-purple-200 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Stay Updated with Chemistry Tips 📧
            </h3>
            <p className="text-gray-600 mb-6">
              Get weekly study tips, reaction mechanisms, and learning strategies delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* CTA to blog */}
        <div className="mt-12 text-center">
          <button className="bg-white border border-gray-300 text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all transform hover:scale-105 shadow-sm">
            Read More on the Blog 📚
          </button>
        </div>
      </div>
    </section>
  );
}
