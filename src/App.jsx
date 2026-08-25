import PersonalInfo from "./components/StudentCard"
import CourseInfo from "./components/Courses"

function App() {
    return (
        <div>
            <PersonalInfo
                fullName="Lex John Dimapilis"
                idNumber="202400104"
                course="BSCS"
                yearLevel="3-6"
            />

            <br></br>

            <CourseInfo
                subject="Comprog"
                code="Dcit"
                description="Introduction to Coding"
                instructor="Sir A"
                time="3-5"
            />
        </div>
    )
}

export default App