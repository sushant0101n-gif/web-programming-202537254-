
import { Link } from 'react-router-dom';
import courses from '../courses';

function Courses() {
  return (
    <div>
      <h1>Available Courses</h1>
      <p>Explore our available courses below.</p>

      {courses.map((course) => (
        <div className="course-card" key={course.id}>
          <h2>{course.title}</h2>

          <p>Instructor: {course.instructor}</p>
          <p>Credits: {course.credits}</p>

          <Link to={`/courses/${course.id}`}>
            View Details →
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Courses;
