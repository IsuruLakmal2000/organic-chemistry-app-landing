export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">🧪</span>
              </div>
              <span className="text-white font-bold text-2xl">Organic Quest</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Transform your organic chemistry learning experience with our gamified educational app. 
              Master complex reactions through interactive quests and challenges.
            </p>
            
            {/* Social icons */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors group">
                <span className="text-lg group-hover:scale-110 transition-transform">🐦</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors group">
                <span className="text-lg group-hover:scale-110 transition-transform">📹</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors group">
                <span className="text-lg group-hover:scale-110 transition-transform">📱</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors group">
                <span className="text-lg group-hover:scale-110 transition-transform">📷</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Download section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-white font-semibold text-lg mb-2">Download Organic Quest</h3>
              <p className="text-white/70">Available on iOS and Android</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/20">
                <span>📱</span>
                <div className="text-left">
                  <div className="text-xs text-white/70">Download on the</div>
                  <div className="font-bold">App Store</div>
                </div>
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/20">
                <span>🤖</span>
                <div className="text-left">
                  <div className="text-xs text-white/70">Get it on</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white/60 text-sm mb-4 md:mb-0">
            © {currentYear} Organic Quest. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <span className="text-white/60">Made with</span>
            <span className="text-red-400 text-lg">❤️</span>
            <span className="text-white/60">for chemistry students</span>
          </div>
        </div>

        {/* Fun chemistry fact */}
        <div className="mt-8 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center">
          <div className="flex items-center justify-center space-x-2 text-white/80">
            <span className="text-lg">💡</span>
            <span className="text-sm">
              Did you know? There are over 10 million known organic compounds! Start mastering them today.
            </span>
            <span className="text-lg">⚛️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
