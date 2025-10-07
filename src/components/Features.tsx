
import { Code, Users, Trophy, Clock, Zap, Shield } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Code,
      title: 'Interactive Coding Environment',
      description: 'Practice coding directly in your browser with our advanced IDE that supports multiple programming languages.',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience at top tech companies like Google, Microsoft, and Apple.',
      color: 'bg-green-500'
    },
    {
      icon: Trophy,
      title: 'Project-Based Learning',
      description: 'Build real-world projects that you can showcase in your portfolio and impress potential employers.',
      color: 'bg-purple-500'
    },
    {
      icon: Clock,
      title: 'Learn at Your Pace',
      description: 'Flexible scheduling allows you to learn whenever convenient. Access courses 24/7 from anywhere.',
      color: 'bg-orange-500'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Get immediate feedback on your code with our AI-powered assessment system and automated testing.',
      color: 'bg-red-500'
    },
    {
      icon: Shield,
      title: 'Career Support',
      description: 'Receive job placement assistance, resume reviews, and interview preparation to land your dream job.',
      color: 'bg-indigo-500'
    }
  ];

  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose CodingSharks?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide everything you need to master programming and launch your tech career, 
            with cutting-edge tools and expert guidance every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.color} rounded-2xl text-white mb-6`}>
                <feature.icon className="h-8 w-8 animate-bounce-gentle" style={{animationDelay: `${index * 0.2}s`}} />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg animate-pulse-slow">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;