import { useCourses } from "../context/CourseContext";
import { useTheme } from "../context/ThemeContext";

function Header () {
    const { selected, warning } = useCourses();
    const { theme, toggleTheme } = useTheme();
    const totalCredits = selected.reduce((sum, c) => sum + c.credits, 0);

    return (
        <header>
            <h1>Student Course Planner</h1>
            <p>Selected courses: {selected.length}</p>
            <p>Total credits: {totalCredits}</p>
            {/* below Total credits */}
            {warning && <p className="warning">{warning}</p>}
            <button onClick={toggleTheme}>
                {theme === "light" ? "Dark mode" : "Light mode"}
            </button>
        </header>
    )
}

export default Header;