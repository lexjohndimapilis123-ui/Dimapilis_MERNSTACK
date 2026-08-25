function PersonalInfo({ fullName, idNumber, course, yearLevel }) {
    return (
        <p className="text-xl text-blue-500">
            Full Name: {fullName} <br></br>
            ID Number: {idNumber}<br></br>
            course: {course}<br></br>
            Year Level: {yearLevel}<br></br>
        </p>
    )
}

export default PersonalInfo