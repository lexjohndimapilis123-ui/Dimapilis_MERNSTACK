function studentCard({name, studentNum, course, section}){
    return(
        <div>
        <props className= "text-xl text-blue-500">
            Name: {name}<br></br>
            Student Number {studentNum}<br></br>
            Course {course}<br></br>
            Section {section}<br></br>
        </props>
        </div>

    )
}
export default studentCard