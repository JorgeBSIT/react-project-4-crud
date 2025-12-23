import axios from "axios";
import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom"

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone: string
}

function Read() {
    const { id } = useParams<{ id: string }>();
    const [student, setStudent] = React.useState<Student | null>(null);

    useEffect(() => {
        axios.get(`http://localhost:8800/read/${id}`)
        .then(res => setStudent(res.data))
        .catch(err => console.log(err))
    }, [id]);

    if (!student) {
        return <div>
            <p>Student not found.</p>
        </div>;
    }

    return (
        <>
            <div>
                <h1>Student Details</h1>
            </div>
            <div>
                <label htmlFor="">Name: {student.name}</label>
                <br />
                <br />

                <label htmlFor="">Course: {student.course}</label>
                <br />
                <br />

                <label htmlFor="">Email: {student.email}</label>
                <br />
                <br />

                <label htmlFor="">Phone No.: {student.phone}</label>
                <br />
                <br />
                
                <Link to="/">back</Link>
                <button>update</button>
            </div>
        </>
    )
}

export default Read