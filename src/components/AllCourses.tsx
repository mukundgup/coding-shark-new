import React, { useState } from 'react';
import { Clock, Users, Star, ChevronRight, Search, Filter } from 'lucide-react';

interface AllCoursesProps {
  onViewCourse?: (courseId: string) => void;
}

const AllCourses: React.FC<AllCoursesProps> = ({ onViewCourse }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'data', name: 'Data Science' },
    { id: 'ai', name: 'AI/ML' },
    { id: 'backend', name: 'Backend' },
    // { id: 'devops', name: 'DevOps' }
  ];

  const courses = [
    {
      id: 'python-bootcamp',
      title: 'Complete Python Bootcamp',
      category: 'data',
      level: 'Beginner',
      duration: '40 hours',
      students: 15420,
      rating: 4.9,
      price: 89,
      originalPrice: 149,
      instructor: 'Dr. Sarah Johnson',
      image: 'https://images.pexels.com/photos/1181373/pexels-photo-1181373.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master Python from basics to advanced concepts with hands-on projects',
      tags: ['Python', 'Programming', 'Data Science', 'Web Development']
    },
    {
      id: 'react-masterclass',
      title: 'React.js Masterclass',
      category: 'web',
      level: 'Intermediate',
      duration: '35 hours',
      students: 12890,
      rating: 4.8,
      price: 99,
      originalPrice: 179,
      instructor: 'Mike Chen',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Build modern web applications with React, Redux, and modern JavaScript',
      tags: ['React', 'JavaScript', 'Frontend', 'Web Development']
    },
    // {
    //   id: 'machine-learning',
    //   title: 'Machine Learning Fundamentals',
    //   category: 'ai',
    //   level: 'Advanced',
    //   duration: '50 hours',
    //   students: 8340,
    //   rating: 4.9,
    //   price: 149,
    //   originalPrice: 249,
    //   instructor: 'Dr. Emily Rodriguez',
    //   image: 'https://images.pexels.com/photos/8721318/pexels-photo-8721318.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Learn ML algorithms, neural networks, and practical AI applications',
    //   tags: ['Machine Learning', 'AI', 'Python', 'Data Science']
    // },
    // {
    //   id: 'ios-development',
    //   title: 'iOS App Development',
    //   category: 'mobile',
    //   level: 'Intermediate',
    //   duration: '45 hours',
    //   students: 6720,
    //   rating: 4.7,
    //   price: 119,
    //   originalPrice: 199,
    //   instructor: 'Alex Thompson',
    //   image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Create stunning iOS apps using Swift and the latest iOS frameworks',
    //   tags: ['iOS', 'Swift', 'Mobile', 'App Development']
    // },
    {
      id: 'fullstack-web',
      title: 'Full Stack Web Development',
      category: 'web',
      level: 'Beginner',
      duration: '60 hours',
      students: 22100,
      rating: 4.8,
      price: 159,
      originalPrice: 279,
      instructor: 'David Kumar',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Complete web development course covering frontend and backend technologies',
      tags: ['Full Stack', 'JavaScript', 'Node.js', 'React']
    },
    {
      id: 'data-science-r',
      title: 'Data Science with R',
      category: 'data',
      level: 'Intermediate',
      duration: '42 hours',
      students: 9560,
      rating: 4.6,
      price: 109,
      originalPrice: 189,
      instructor: 'Lisa Park',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Statistical analysis, data visualization, and machine learning with R',
      tags: ['R', 'Statistics', 'Data Analysis', 'Visualization']
    },
    // {
    //   id: 'android-development',
    //   title: 'Android App Development',
    //   category: 'mobile',
    //   level: 'Intermediate',
    //   duration: '48 hours',
    //   students: 7890,
    //   rating: 4.7,
    //   price: 129,
    //   originalPrice: 219,
    //   instructor: 'James Wilson',
    //   image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Build powerful Android applications using Kotlin and modern Android development',
    //   tags: ['Android', 'Kotlin', 'Mobile', 'App Development']
    // },
    {
      id: 'nodejs-backend',
      title: 'Node.js Backend Development',
      category: 'backend',
      level: 'Intermediate',
      duration: '38 hours',
      students: 11200,
      rating: 4.8,
      price: 99,
      originalPrice: 169,
      instructor: 'Maria Garcia',
      image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Master server-side development with Node.js, Express, and databases',
      tags: ['Node.js', 'Express', 'Backend', 'API Development']
    },
    // {
    //   id: 'devops-fundamentals',
    //   title: 'DevOps Fundamentals',
    //   category: 'devops',
    //   level: 'Advanced',
    //   duration: '55 hours',
    //   students: 5430,
    //   rating: 4.9,
    //   price: 179,
    //   originalPrice: 299,
    //   instructor: 'Robert Chen',
    //   image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400',
    //   description: 'Learn CI/CD, containerization, cloud deployment, and infrastructure automation',
    //   tags: ['DevOps', 'Docker', 'Kubernetes', 'AWS', 'CI/CD']
    // }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.students - a.students;
      case 'rating':
        return b.rating - a.rating;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return 0; // Would use actual date in real app
      default:
        return 0;
    }
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              All Courses
            </h1>
            <p className="text-xl text-blue-200 mb-8">
              Discover our comprehensive catalog of programming courses
            </p>
            
            {/* Search and Filter */}
            <div className="max-w-2xl mx-auto">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search courses, technologies, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-orange-400" />
                  <span className="text-sm">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white bg-opacity-10 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white border-opacity-20 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="popular" className="text-gray-900">Most Popular</option>
                    <option value="rating" className="text-gray-900">Highest Rated</option>
                    <option value="price-low" className="text-gray-900">Price: Low to High</option>
                    <option value="price-high" className="text-gray-900">Price: High to Low</option>
                    <option value="newest" className="text-gray-900">Newest</option>
                  </select>
                </div>
                
                <div className="text-sm text-blue-200">
                  {sortedCourses.length} courses found
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 shadow-sm'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedCourses.map((course) => (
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
                  <span className="line-through text-gray-300 mr-2">${course.originalPrice}</span>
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

                <div className="flex flex-wrap gap-2 mb-4">
                  {course.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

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
                  
                  <button 
                    onClick={() => onViewCourse?.(course.id)}
                    className="flex items-center text-orange-500 hover:text-orange-600 transition-colors"
                  >
                    <span className="text-sm font-semibold">View Course</span>
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedCourses.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllCourses;