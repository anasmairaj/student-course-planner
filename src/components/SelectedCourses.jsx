import { useCourses } from "../context/CourseContext";
function SelectedCourses() {
    const {selected, removeCourse, clearCourses} = useCourses();

    return (
        <section>
            <h2>My Courses</h2>

            {selected.length === 0 ? (
                <p>No courses selected yet.</p>
            ) : (
                <>
                <ul>
                    {selected.map((course) => (
                        <li key = {course.id}>
                            {course.title} ({course.credits} credits)
                            <button onClick={() => removeCourse(course.id)}>Remove</button>
                        </li>
                        ))}
                </ul>
                <button onClick={clearCourses}>Clear all</button>
                </>
            )}
        </section>
    )
}

export default SelectedCourses