import axios from "axios";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

interface Student {
    id: number,
    name: String,
    course: String,
    email: String,
    phone: String
}

function Home() {
    const [students, setStudents] = React.useState<Student[]>([]);

    useEffect(() => {
        axios.get<Student[]>("http://localhost:8800/student")
        .then(res => setStudents(res.data))
        .catch(err => console.log(err))
    }, []);

    const handleDelete = (id: number) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }
    
        axios.delete(`http://localhost:8800/delete/${id}`)
            .then(() => {
                // remove deleted student from UI
                setStudents(prev => prev.filter(student => student.id !== id));
            })
            .catch(err => console.error(err));
    };

    return (
        <>
        <div>
            <h1>Student List</h1>
        </div>
        <div>
            <Link to='/create'>Add+</Link>
        </div>
        <div>
            <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Email</th>
                    <th>Phone No.</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((data) => (
                        <tr key={data.id}>
                            <td>{data.id}</td>
                            <td>{data.name}</td>
                            <td>{data.course}</td>
                            <td>{data.email}</td>
                            <td>{data.phone}</td>
                            <td>
                                <Link to={`/read/${data.id}`}>read</Link>
                                <Link to={`/update/${data.id}`}>edit</Link>
                                <button onClick={() => handleDelete(data.id)}>delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
            </table>
        </div>
        </>
    )
}

export default Home