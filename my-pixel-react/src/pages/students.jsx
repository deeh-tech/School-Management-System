import { useState, useEffect } from 'react';

import { getStudents } from './services/api';

function Students() {

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        getStudents()

            .then(data => {
                setStudents(data);
            })

            .catch(error => {
                setError(error.message);
            })

            .finally(() => {
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <main>Loading students...</main>;
    }

    if (error) {
        return <main>Error: {error}</main>;
    }
     return (

        <main>

            <h2>Our Students</h2>

            {students.map(student => (

                <div className="student-card" key={student.id}>

                    <h3>{student.name}</h3>

                    <p>Email: {student.email}</p>

                    <p>Course: {student.course}</p>

                </div>

            ))}

        </main>

    );

}

export default Students;