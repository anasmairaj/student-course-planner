import { useState } from "react";
import { courses } from "../data/courses";
import CourseCard from "./CourseCard";

function CourseList() {
  const [search, setSearch] = useState("");

  const filtered = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h2>Available Courses</h2>
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="course-grid">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default CourseList;