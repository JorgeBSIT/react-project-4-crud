import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Create() {
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState({
        name: "",
        course: "",
        email: "",
        phone: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8800/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if(response.ok) {
                navigate("/")
            } else {
                console.error("Failed to create student");
            }
        } catch(error) {
            console.error("Error creating student:", error);
        }
    };

    return (
        <>
        <div>
            <h1>Create Student</h1>
        </div>
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input 
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <br />
                <br />

                <label htmlFor="course">Course:</label>
                <input
                    type="text"
                    name="course"
                    id="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                />
                <br />
                <br />

                <label htmlFor="email">Email:</label>
                <input
                    type="text"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <br />
                <br />

                <label htmlFor="phone">Phone no.:</label>
                <input
                    type="text"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
                <br />
                <br />

                <Link to="/">back</Link>
                <button type="submit">submit</button>
            </form>
        </div>
        </>
    )
}

export default Create