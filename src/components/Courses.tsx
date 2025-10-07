import React, { useState } from 'react';
import { Clock, Users, Star, ChevronRight } from 'lucide-react';

interface CoursesProps {
  onViewCourse?: () => void;
}

const Courses: React.FC<CoursesProps> = ({ onViewCourse }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'data', name: 'Data Science' },
    { id: 'ai', name: 'AI/ML' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Complete Python Bootcamp',
      category: 'data',
      level: 'Beginner',
      duration: '40 hours',
      students: 15420,
      rating: 4.9,
      price: 89,
      instructor: 'Sarah Johnson',
      image: 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master Python from basics to advanced concepts with hands-on projects'
    },
    {
      id: 2,
      title: 'React.js Masterclass',
      category: 'web',
      level: 'Intermediate',
      duration: '35 hours',
      students: 12890,
      rating: 4.8,
      price: 99,
      instructor: 'Mike Chen',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Build modern web applications with React, Redux, and modern JavaScript'
    },
    // {
    //   id: 3,
    //   title: 'Machine Learning Fundamentals',
    //   category: 'ai',
    //   level: 'Advanced',
    //   duration: '50 hours',
    //   students: 8340,
    //   rating: 4.9,
    //   price: 149,
    //   instructor: 'Dr. Emily Rodriguez',
    //   image: 'https://images.pexels.com/photos/8721318/pexels-photo-8721318.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Learn ML algorithms, neural networks, and practical AI applications'
    // },
    // {
    //   id: 4,
    //   title: 'iOS App Development',
    //   category: 'mobile',
    //   level: 'Intermediate',
    //   duration: '45 hours',
    //   students: 6720,
    //   rating: 4.7,
    //   price: 119,
    //   instructor: 'Alex Thompson',
    //   image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Create stunning iOS apps using Swift and the latest iOS frameworks'
    // },
    {
      id: 5,
      title: 'Full Stack Web Development',
      category: 'web',
      level: 'Beginner',
      duration: '60 hours',
      students: 22100,
      rating: 4.8,
      price: 159,
      instructor: 'David Kumar',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Complete web development course covering frontend and backend technologies'
    },
    {
      id: 6,
      title: 'Data Science with R',
      category: 'data',
      level: 'Intermediate',
      duration: '42 hours',
      students: 9560,
      rating: 4.6,
      price: 109,
      instructor: 'Lisa Park',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Statistical analysis, data visualization, and machine learning with R'
    }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-20 bg-gray-50" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Popular Courses
          </h2>
          <p className="text-xl text-gray-600">
            Choose from our comprehensive catalog of programming courses
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(course.level)}`}>
                  {course.level}
                </div>
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ${course.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {course.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex items-center text-yellow-500 mr-2">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm ml-1">{course.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">by {course.instructor}</span>
                  </div>
                  
                  <button className="flex items-center text-orange-500 hover:text-orange-600 transition-colors"
                    onClick={() => onViewCourse?.()}
                  >
                    <span className="text-sm font-semibold">Enroll</span>
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;