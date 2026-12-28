import { createContext, useContext, useEffect, useState } from "react";

export const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [selected, setSelected] = useState(
    () => JSON.parse(localStorage.getItem("courses")) || []
  );
  const [warning, setWarning] = useState("");

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(selected));
  }, [selected]);

  function addCourse(course) {
    const total = selected.reduce((sum, c) => sum + c.credits, 0);

    if (total + course.credits > 10) {
      setWarning(`Cannot add ${course.title}: the limit is 10 credits.`);
      return;
    }

    setWarning("");
    setSelected((prev) => [...prev, course]);
  }

  function removeCourse(id) {
    setWarning("");
    setSelected((prev) => prev.filter((c) => c.id !== id));
  }

  function clearCourses() {
    setWarning("");
    setSelected([]);
  }

  return (
    <CourseContext.Provider
      value={{ selected, warning, addCourse, removeCourse, clearCourses }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  return useContext(CourseContext);
}