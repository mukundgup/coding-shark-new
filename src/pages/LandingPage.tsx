
import { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Courses from '../components/Courses';
import Testimonials from '../components/Testimonials';
// import Pricing from '../components/Pricing';
import Footer from '../components/Footer';
import CourseRouter from '../components/CourseRouter';
import BlogPage from './BlogPage';


function LandingPage() {
  const [currentView, setCurrentView] = useState<'home' | 'courses' | 'all-courses'>('home');

  if (currentView === 'courses' || currentView === 'all-courses') {
    return <CourseRouter />;
  }

  return (
    <div className="min-h-screen">
      <Header onNavigate={(view) => setCurrentView(view as 'home' | 'courses' | 'all-courses')} />
      <Hero />
      <Features />
      <Courses onViewCourse={() => setCurrentView('courses')} />
      <Testimonials />
      {/* <Pricing /> */}
      <BlogPage/>
      <Footer />
    </div>
  );
}

export default LandingPage;