import React, { useState } from 'react';
import { 
  Clock, Users, Star, Play, CheckCircle, Award, 
  Calendar, User, Globe, Download, ArrowRight,
  BookOpen, Code, Target, Trophy, MessageCircle
} from 'lucide-react';

interface CourseDetailProps {
  courseId: string;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showDemoModal, setShowDemoModal] = useState(false);

  // Course data - in a real app, this would come from an API
  const courseData = {
    'python-bootcamp': {
      title: 'Complete Python Bootcamp',
      subtitle: 'From Zero to Hero in Python Programming',
      level: 'Beginner',
      duration: '12 weeks',
      students: 15420,
      rating: 4.9,
      reviews: 2847,
      price: 89,
      originalPrice: 149,
      instructor: {
        name: 'Dr. Sarah Johnson',
        title: 'Senior Python Developer at Google',
        experience: '8+ years',
        students: 25000,
        rating: 4.9,
        image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      image: 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg?auto=compress&cs=tinysrgb&w=800',
      videoUrl: 'https://example.com/demo-video',
      description: 'Master Python programming from absolute beginner to advanced level. This comprehensive bootcamp covers everything you need to become a professional Python developer.',
      highlights: [
        'Build 10+ real-world projects',
        'Learn web development with Django',
        'Master data analysis with Pandas',
        'Understand machine learning basics',
        'Get job-ready skills',
        'Lifetime access to course materials'
      ],
      curriculum: [
        {
          module: 'Python Fundamentals',
          lessons: 12,
          duration: '8 hours',
          topics: ['Variables & Data Types', 'Control Structures', 'Functions', 'Error Handling']
        },
        {
          module: 'Object-Oriented Programming',
          lessons: 8,
          duration: '6 hours',
          topics: ['Classes & Objects', 'Inheritance', 'Polymorphism', 'Encapsulation']
        },
        {
          module: 'Web Development with Django',
          lessons: 15,
          duration: '12 hours',
          topics: ['Django Setup', 'Models & Views', 'Templates', 'Authentication', 'Deployment']
        },
        {
          module: 'Data Science Essentials',
          lessons: 10,
          duration: '8 hours',
          topics: ['NumPy', 'Pandas', 'Matplotlib', 'Data Visualization', 'Basic ML']
        }
      ],
      projects: [
        'Personal Portfolio Website',
        'E-commerce Web Application',
        'Data Analysis Dashboard',
        'Weather Prediction Model',
        'Social Media Bot'
      ],
      skills: ['Python Programming', 'Web Development', 'Data Analysis', 'Problem Solving', 'API Integration'],
      requirements: [
        'No prior programming experience required',
        'Computer with internet connection',
        'Willingness to learn and practice'
      ]
    },
    'react-masterclass': {
      title: 'React.js Masterclass',
      subtitle: 'Build Modern Web Applications',
      level: 'Intermediate',
      duration: '10 weeks',
      students: 12890,
      rating: 4.8,
      reviews: 1923,
      price: 99,
      originalPrice: 179,
      instructor: {
        name: 'Mike Chen',
        title: 'Frontend Architect at Meta',
        experience: '6+ years',
        students: 18000,
        rating: 4.8,
        image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
      videoUrl: 'https://example.com/react-demo',
      description: 'Master React.js and build production-ready web applications. Learn modern React patterns, hooks, state management, and deployment strategies.',
      highlights: [
        'Build 8 production-ready projects',
        'Master React Hooks & Context',
        'Learn Redux & State Management',
        'Implement authentication systems',
        'Deploy to cloud platforms',
        'Industry best practices'
      ],
      curriculum: [
        {
          module: 'React Fundamentals',
          lessons: 10,
          duration: '7 hours',
          topics: ['Components', 'JSX', 'Props', 'State', 'Event Handling']
        },
        {
          module: 'Advanced React Patterns',
          lessons: 12,
          duration: '9 hours',
          topics: ['Hooks', 'Context API', 'Custom Hooks', 'Performance Optimization']
        },
        {
          module: 'State Management',
          lessons: 8,
          duration: '6 hours',
          topics: ['Redux', 'Redux Toolkit', 'Async Actions', 'Middleware']
        },
        {
          module: 'Full-Stack Integration',
          lessons: 10,
          duration: '8 hours',
          topics: ['API Integration', 'Authentication', 'Testing', 'Deployment']
        }
      ],
      projects: [
        'Task Management App',
        'E-commerce Platform',
        'Social Media Dashboard',
        'Real-time Chat Application',
        'Portfolio Website'
      ],
      skills: ['React.js', 'JavaScript ES6+', 'Redux', 'API Integration', 'Testing'],
      requirements: [
        'Basic JavaScript knowledge',
        'HTML & CSS fundamentals',
        'Familiarity with ES6+ features'
      ]
    },
    'machine-learning': {
      title: 'Machine Learning Fundamentals',
      subtitle: 'Master AI and Data Science',
      level: 'Advanced',
      duration: '14 weeks',
      students: 8340,
      rating: 4.9,
      reviews: 1456,
      price: 149,
      originalPrice: 249,
      instructor: {
        name: 'Dr. Emily Rodriguez',
        title: 'AI Research Scientist at OpenAI',
        experience: '10+ years',
        students: 15000,
        rating: 4.9,
        image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      image: 'https://images.pexels.com/photos/8721318/pexels-photo-8721318.jpeg?auto=compress&cs=tinysrgb&w=800',
      videoUrl: 'https://example.com/ml-demo',
      description: 'Comprehensive machine learning course covering algorithms, neural networks, and practical AI applications for real-world problems.',
      highlights: [
        'Build 12+ ML projects',
        'Master popular algorithms',
        'Learn neural networks & deep learning',
        'Work with real datasets',
        'Deploy ML models to production',
        'Industry-standard tools & frameworks'
      ],
      curriculum: [
        {
          module: 'ML Foundations',
          lessons: 15,
          duration: '12 hours',
          topics: ['Statistics', 'Linear Algebra', 'Python for ML', 'Data Preprocessing']
        },
        {
          module: 'Supervised Learning',
          lessons: 18,
          duration: '15 hours',
          topics: ['Regression', 'Classification', 'Decision Trees', 'Ensemble Methods']
        },
        {
          module: 'Unsupervised Learning',
          lessons: 12,
          duration: '10 hours',
          topics: ['Clustering', 'Dimensionality Reduction', 'Association Rules']
        },
        {
          module: 'Deep Learning',
          lessons: 20,
          duration: '18 hours',
          topics: ['Neural Networks', 'CNN', 'RNN', 'Transfer Learning', 'Model Deployment']
        }
      ],
      projects: [
        'House Price Prediction',
        'Image Classification System',
        'Recommendation Engine',
        'Natural Language Processing',
        'Time Series Forecasting'
      ],
      skills: ['Machine Learning', 'Python', 'TensorFlow', 'Scikit-learn', 'Data Analysis'],
      requirements: [
        'Strong Python programming skills',
        'Basic statistics knowledge',
        'Linear algebra fundamentals'
      ]
    }
  };

  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return <div>Course not found</div>;
  }

  const DemoRegistrationModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Book Your Free Demo Class</h3>
        <p className="text-gray-600 mb-6">
          Experience our teaching methodology with a free 30-minute demo session.
        </p>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your full name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your email"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your phone number"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
              <option>Morning (9 AM - 12 PM)</option>
              <option>Afternoon (12 PM - 5 PM)</option>
              <option>Evening (5 PM - 8 PM)</option>
            </select>
          </div>
          
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => setShowDemoModal(false)}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all"
            >
              Book Demo
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
                course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {course.level} Level
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {course.title}
              </h1>
              
              <p className="text-xl text-blue-100 mb-6">
                {course.subtitle}
              </p>
              
              <p className="text-blue-200 mb-8 leading-relaxed">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-orange-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-orange-400" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-400 fill-current" />
                  <span>{course.rating} ({course.reviews} reviews)</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
                >
                  Book Free Demo Class
                </button>
                
                <button className="flex items-center justify-center bg-white bg-opacity-10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-20 transition-all">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Preview
                </button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src={course.image}
                alt={course.title}
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900">
                      ${course.price}
                    </div>
                    <div className="text-sm text-gray-500 line-through">
                      ${course.originalPrice}
                    </div>
                  </div>
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'curriculum', label: 'Curriculum' },
                { id: 'projects', label: 'Projects' },
                { id: 'instructor', label: 'Instructor' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'text-orange-500 border-b-2 border-orange-500'
                      : 'text-gray-600 hover:text-orange-500'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {course.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Skills You'll Gain</h3>
                  <div className="flex flex-wrap gap-3">
                    {course.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h3>
                  <ul className="space-y-2">
                    {course.requirements.map((req, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h3>
                {course.curriculum.map((module, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold text-gray-900">{module.module}</h4>
                      <div className="flex items-center text-sm text-gray-500 space-x-4">
                        <span className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-1" />
                          {module.lessons} lessons
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {module.duration}
                        </span>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      {module.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-center">
                          <Play className="h-4 w-4 text-orange-500 mr-2" />
                          <span className="text-gray-700">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Real-World Projects</h3>
                <div className="grid gap-6">
                  {course.projects.map((project, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white font-bold text-lg mr-4">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">{project}</h4>
                          <p className="text-gray-600">Build a complete {project.toLowerCase()} from scratch</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="bg-white rounded-2xl shadow-sm border p-8">
                <div className="flex items-start space-x-6">
                  <img
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.instructor.name}</h3>
                    <p className="text-lg text-gray-600 mb-4">{course.instructor.title}</p>
                    
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-500">{course.instructor.experience}</div>
                        <div className="text-sm text-gray-600">Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-500">{course.instructor.students.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Students Taught</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-500">{course.instructor.rating}</div>
                        <div className="text-sm text-gray-600">Rating</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed">
                      {course.instructor.name} is a seasoned professional with extensive experience in the tech industry. 
                      Known for making complex concepts easy to understand, they have helped thousands of students 
                      launch successful careers in technology.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Enrollment Card */}
              <div className="bg-white rounded-2xl shadow-lg border p-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ${course.price}
                  </div>
                  <div className="text-lg text-gray-500 line-through mb-4">
                    ${course.originalPrice}
                  </div>
                  <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold inline-block">
                    Limited Time Offer
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <button
                    onClick={() => setShowDemoModal(true)}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Book Free Demo Class
                  </button>
                  
                  <button className="w-full bg-gray-100 text-gray-800 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors">
                    Enroll Now
                  </button>
                </div>
                
                <div className="text-center text-sm text-gray-600">
                  30-day money-back guarantee
                </div>
              </div>

              {/* Course Features */}
              <div className="bg-white rounded-2xl shadow-sm border p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">This course includes:</h4>
                <div className="space-y-3">
                  {[
                    { icon: Clock, text: `${course.duration} of content` },
                    { icon: Download, text: 'Downloadable resources' },
                    { icon: Globe, text: 'Access on mobile and TV' },
                    { icon: Award, text: 'Certificate of completion' },
                    { icon: MessageCircle, text: 'Direct instructor support' },
                    { icon: Trophy, text: 'Lifetime access' }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <feature.icon className="h-5 w-5 text-orange-500 mr-3" />
                      <span className="text-gray-700">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Share Course */}
              <div className="bg-white rounded-2xl shadow-sm border p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Share this course</h4>
                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Facebook
                  </button>
                  <button className="flex-1 bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-500 transition-colors">
                    Twitter
                  </button>
                  <button className="flex-1 bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-900 transition-colors">
                    LinkedIn
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Registration Modal */}
      {showDemoModal && <DemoRegistrationModal />}
    </div>
  );
};

export default CourseDetail;