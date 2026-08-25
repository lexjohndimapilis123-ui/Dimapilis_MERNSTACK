import StudentCard from "./assets/studentCard"
import StudentCourses from "./assets/studentCourses"

function App(){
  return(
    <div>
    <StudentCard
    name = "Lex John"
    studentNum = {202400104}
    course = "BSCS"
    section = "3-6"
    />

    <StudentCourses
    courseCode = "ITEC 101"
    sub = "Html"
    time = "11:00"
    room = "ccl305"
    />

    </div>
  )
}
export default App