import axios from "axios";
import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone: string
}

function Update() {
    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <p>Invalid student ID</p>;
    }

    const [formData, setFormData] = React.useState({
        id: Number(id),
        name: "",
        course: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        axios.get(`http://localhost:8800/read/${id}`)
        .then(res => setFormData(res.data))
        .catch(err => console.log(err))
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    };

    const navigate = useNavigate();
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        axios.put(`http://localhost:8800/update/${id}`, formData)
        .then(() => navigate('/'))
        .catch(err => console.error(err));
    };

    return (
    <>
        <div>
            <h1>Update Student</h1>
        </div>
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Name: </label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <br /><br />

                <label htmlFor="">Course: </label>
                <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                />
                <br /><br />

                <label htmlFor="">Email: </label>
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <br /><br />

                <label htmlFor="">Phone No.: </label>
                <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />
                <br /><br />

                <Link to="/">Back</Link>
                <button type="submit">update</button>
            </form>
        </div>
    </>
    )
}

export default Update