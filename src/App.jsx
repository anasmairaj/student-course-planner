import Header from "./components/Header"
import CourseList from "./components/CourseList";
import SelectedCourses from "./components/SelectedCourses";
import { useTheme } from "./context/ThemeContext";


function App() {
  const {theme}= useTheme();
  return (
    <div className={theme}>
      <Header/>
      <CourseList/>
      <SelectedCourses/>
    </div>
  );
}

export default App;