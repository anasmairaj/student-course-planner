import { useCourses } from "../context/CourseContext";

function CourseCard({ course }) {

  const {selected, addCourse} = useCourses();
  const isAdded = selected.some((c) => c.id === course.id);

  return (
    <div className="card">
      <h3>{course.title}</h3>
      <p>Instructor: {course.instructor}</p>
      <p>Credits: {course.credits}</p>
      <button onClick={() => addCourse(course)} disabled = {isAdded}>
        {isAdded ? "Added" : "Add"}
      </button>
    </div>
  );
}

export default CourseCard;