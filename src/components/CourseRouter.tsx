import { useState } from 'react';
import CourseDetail from '../components/CoursesDetail';
import AllCourses from './AllCourses';
import Header from './Header';
import Footer from './Footer';

const CourseRouter = () => {
  const [currentCourse, setCurrentCourse] = useState<string | null>(null);
  const [, setShowAllCourses] = useState(true);

  const handleNavigate = (view: 'home' | 'courses' | 'all-courses') => {
    if (view === 'home') {
      // Navigate back to home - this would be handled by parent component
      window.location.reload();
    } else if (view === 'all-courses') {
      setCurrentCourse(null);
      setShowAllCourses(true);
    }
  };

  const handleViewCourse = (courseId: string) => {
    setCurrentCourse(courseId);
    setShowAllCourses(false);
  };
  if (currentCourse) {
    return (
      <div>
        <Header onNavigate={(view) => handleNavigate(view as 'home' | 'courses' | 'all-courses')} />
        <CourseDetail courseId={currentCourse} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={(view) => handleNavigate(view as 'home' | 'courses' | 'all-courses')} />
      <AllCourses onViewCourse={handleViewCourse} />
      <Footer />
    </div>
  );
};

export default CourseRouter;