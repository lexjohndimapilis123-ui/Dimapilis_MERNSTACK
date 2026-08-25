function studentCourses({courseCode, sub, time, room}){
    return(
        <div>
        <props className= "text-xl text-blue-500">
            Course code: {courseCode}<br></br>
            Sub name {sub}<br></br>
            Time {time}<br></br>
            Room {room}<br></br>
        </props>
        </div>

    )
}
export default studentCourses