import { Play, Star, Users, BookOpen } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-orange-50 py-20 relative overflow-hidden" id="home">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🦈 Dive Deep into Coding
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Master Coding with the 
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent"> Sharks</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Join thousands of students learning to code with our expert instructors. 
              From beginner to advanced, we'll help you navigate the waters of programming.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg">
                Start Free Trial
              </button>

              <button className="flex items-center justify-center bg-white text-gray-700 px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-all transform hover:scale-105">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t">
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="flex items-center justify-center text-orange-500 mb-2">
                  <Users className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-gray-600">Active Students</div>
              </div>

              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="flex items-center justify-center text-orange-500 mb-2">
                  <BookOpen className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">200+</div>
                <div className="text-gray-600">Courses</div>
              </div>

              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="flex items-center justify-center text-orange-500 mb-2">
                  <Star className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900">4.9</div>
                <div className="text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-white rounded-2xl shadow-2xl p-8">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Live Coding
              </div>

              <img
                src="https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Students learning to code"
                className="rounded-lg w-full h-64 object-cover mb-6"
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Python Fundamentals</h3>
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="ml-1 text-sm">4.9</span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Progress: 75%</span>
                  <span>12 lessons remaining</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-20 -left-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-sm font-medium">2,847 students online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;