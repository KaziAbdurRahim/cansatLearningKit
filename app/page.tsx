import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&h=1080&fit=crop"
          alt="Space background"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-space-darker/90 via-space-dark/80 to-space-darker/90"></div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Stars decoration */}
          <div className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-white rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-700"></div>

          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-fade-in">
            CanSat Training Kit
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Master the art of CanSat technology with our comprehensive learning platform. 
            Build, launch, and analyze your own satellite missions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link 
              href="/register"
              className="btn btn-primary btn-lg px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Get Started
            </Link>
            <Link 
              href="/courses"
              className="btn btn-outline btn-lg px-8 py-3 text-lg font-semibold border-2 hover:bg-white hover:text-space-dark transition-all"
            >
              Browse Courses
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="card bg-base-200/50 backdrop-blur-sm border border-base-300">
              <div className="card-body">
                <h3 className="card-title text-cyan-400">🚀 Learn by Doing</h3>
                <p className="text-gray-400">Hands-on courses with real-world projects</p>
              </div>
            </div>
            <div className="card bg-base-200/50 backdrop-blur-sm border border-base-300">
              <div className="card-body">
                <h3 className="card-title text-purple-400">📡 Expert Guidance</h3>
                <p className="text-gray-400">Learn from industry experts and educators</p>
              </div>
            </div>
            <div className="card bg-base-200/50 backdrop-blur-sm border border-base-300">
              <div className="card-body">
                <h3 className="card-title text-blue-400">🏆 Earn Certificates</h3>
                <p className="text-gray-400">Get certified upon course completion</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

