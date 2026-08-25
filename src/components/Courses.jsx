function CourseInfo({ subject, code, description, instructor, time }) {
    return (
        <p className="text-xl text-green-500">
            Subject: {subject} <br></br>
            Code: {code}<br></br>
            Description: {description}<br></br>
            Instructor: {instructor}<br></br>
            Time: {time}<br></br>
        </p>
    )
}

export default CourseInfo