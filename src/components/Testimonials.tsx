import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Jennifer Adams',
      role: 'Software Engineer at Google',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'CodingSharks transformed my career completely. The instructors are world-class and the curriculum is exactly what the industry needs. I landed my dream job at Google within 6 months!',
      rating: 5,
      course: 'Full Stack Development'
    },
    {
      id: 2,
      name: 'Marcus Thompson',
      role: 'Data Scientist at Netflix',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'The machine learning course was incredibly comprehensive. The hands-on projects gave me the confidence to tackle real-world problems. Now I\'m building recommendation systems at Netflix!',
      rating: 5,
      course: 'Machine Learning Fundamentals'
    },
    {
      id: 3,
      name: 'Sarah Chen',
      role: 'Mobile Developer at Uber',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'As a complete beginner, I was nervous about learning to code. The supportive community and excellent instruction made all the difference. I now develop apps used by millions!',
      rating: 5,
      course: 'iOS Development'
    },
    {
      id: 4,
      name: 'Alex Rodriguez',
      role: 'Frontend Developer at Microsoft',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
      content: 'The React masterclass was exactly what I needed to level up my skills. The projects were challenging but rewarding, and the instructor\'s feedback was invaluable.',
      rating: 5,
      course: 'React.js Masterclass'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            See how CodingSharks students are making waves in tech
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up transform hover:scale-105"
              style={{animationDelay: `${testimonial.id * 0.2}s`}}
            >
              <div className="flex items-start space-x-4">
                <Quote className="h-8 w-8 text-orange-500 mt-1 flex-shrink-0 animate-pulse" />
                <div className="flex-1">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="flex text-yellow-500 mr-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current animate-twinkle" style={{animationDelay: `${i * 0.1}s`}} />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {testimonial.course}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg">
            Read More Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;