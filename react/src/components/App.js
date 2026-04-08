import React, { useEffect, useState } from 'react';
import './styles.css';

function App() {
    const [jobs, setJobs] = useState([]);
    const [shifts, setShifts] = useState([]);

    const [loadingJobs, setLoadingJobs] = useState(true);
    const [loadingShifts, setLoadingShifts] = useState(true);

    const [jobError, setJobError] = useState('');
    const [shiftError, setShiftError] = useState('');
    const [success, setSuccess] = useState('');

    const [jobForm, setJobForm] = useState({
        name: '',
        company_name: '',
        hourly_wage: ''
    });

    const [shiftForm, setShiftForm] = useState({
        job_id: '',
        date: '',
        start_time: '',
        end_time: '',
        hours_worked: '',
        earnings: ''
    });

    const jobsUrl = 'http://localhost:3002/api/v1/jobs';
    const shiftsUrl = 'http://localhost:3002/api/v1/shifts';

    const fetchJobs = async () => {
        try {
            setLoadingJobs(true);
            setJobError('');

            const response = await fetch(jobsUrl, {
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error(`Jobs request failed: ${response.status}`);
            }

            const data = await response.json();
            setJobs(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
            setJobError('Failed to load jobs');
        } finally {
            setLoadingJobs(false);
        }
    };

    const fetchShifts = async () => {
        try {
            setLoadingShifts(true);
            setShiftError('');

            const response = await fetch(shiftsUrl, {
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error(`Shifts request failed: ${response.status}`);
            }

            const data = await response.json();
            setShifts(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
            setShiftError('Failed to load shifts');
        } finally {
            setLoadingShifts(false);
        }
    };

    useEffect(() => {
        fetchJobs();
        fetchShifts();
    }, []);

    const handleJobChange = (event) => {
        const { name, value } = event.target;
        setJobForm({
            ...jobForm,
            [name]: value
        });
    };

    const handleShiftChange = (event) => {
        const { name, value } = event.target;
        setShiftForm({
            ...shiftForm,
            [name]: value
        });
    };

    const handleJobSubmit = async (event) => {
        event.preventDefault();
        setJobError('');
        setShiftError('');
        setSuccess('');

        try {
            const response = await fetch(jobsUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: jobForm.name,
                    company_name: jobForm.company_name,
                    hourly_wage: Number(jobForm.hourly_wage)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setJobError(data.error || 'Failed to add job');
                return;
            }

            setSuccess('Job added successfully');
            setJobForm({
                name: '',
                company_name: '',
                hourly_wage: ''
            });

            fetchJobs();
        } catch (err) {
            console.error(err);
            setJobError('Failed to add job');
        }
    };

    const handleShiftSubmit = async (event) => {
        event.preventDefault();
        setJobError('');
        setShiftError('');
        setSuccess('');

        try {
            const response = await fetch(shiftsUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    job_id: Number(shiftForm.job_id),
                    date: shiftForm.date,
                    start_time: shiftForm.start_time,
                    end_time: shiftForm.end_time,
                    hours_worked: Number(shiftForm.hours_worked),
                    earnings: Number(shiftForm.earnings)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setShiftError(data.error || 'Failed to add shift');
                return;
            }

            setSuccess('Shift added successfully');
            setShiftForm({
                job_id: '',
                date: '',
                start_time: '',
                end_time: '',
                hours_worked: '',
                earnings: ''
            });

            fetchShifts();
        } catch (err) {
            console.error(err);
            setShiftError('Failed to add shift');
        }
    };

    return (
        <div className="page">
            <div className="container">
                <header className="header">
                    <h1>ShiftSync</h1>
                    <p>Your shift and income tracker</p>
                </header>

                {jobError && <p className="message error">{jobError}</p>}
                {shiftError && <p className="message error">{shiftError}</p>}
                {success && <p className="message success">{success}</p>}

                <div className="grid">
                    <section className="card">
                        <h2>Add Job</h2>
                        <form onSubmit={handleJobSubmit} className="form">
                            <input
                                type="text"
                                name="name"
                                placeholder="Job Title"
                                value={jobForm.name}
                                onChange={handleJobChange}
                            />
                            <input
                                type="text"
                                name="company_name"
                                placeholder="Company Name"
                                value={jobForm.company_name}
                                onChange={handleJobChange}
                            />
                            <input
                                type="number"
                                name="hourly_wage"
                                placeholder="Hourly Wage"
                                value={jobForm.hourly_wage}
                                onChange={handleJobChange}
                            />
                            <button type="submit">Add Job</button>
                        </form>
                    </section>

                    <section className="card">
                        <h2>Add Shift</h2>
                        <form onSubmit={handleShiftSubmit} className="form">
                            <select
                                name="job_id"
                                value={shiftForm.job_id}
                                onChange={handleShiftChange}
                            >
                                <option value="">Select Job</option>
                                {jobs.map((job) => (
                                    <option key={job.id} value={job.id}>
                                        {job.name} - {job.company_name}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="date"
                                name="date"
                                value={shiftForm.date}
                                onChange={handleShiftChange}
                            />
                            <input
                                type="time"
                                name="start_time"
                                value={shiftForm.start_time}
                                onChange={handleShiftChange}
                            />
                            <input
                                type="time"
                                name="end_time"
                                value={shiftForm.end_time}
                                onChange={handleShiftChange}
                            />
                            <input
                                type="number"
                                name="hours_worked"
                                placeholder="Hours Worked"
                                value={shiftForm.hours_worked}
                                onChange={handleShiftChange}
                            />
                            <input
                                type="number"
                                name="earnings"
                                placeholder="Earnings"
                                value={shiftForm.earnings}
                                onChange={handleShiftChange}
                            />
                            <button type="submit">Add Shift</button>
                        </form>
                    </section>
                </div>

                <div className="grid">
                    <section className="card">
                        <h2>Jobs</h2>
                        {loadingJobs ? (
                            <p>Loading jobs...</p>
                        ) : jobs.length === 0 ? (
                            <p>No jobs found.</p>
                        ) : (
                            <ul className="list">
                                {jobs.map((job) => (
                                    <li key={job.id} className="list-item">
                                        <strong>{job.name}</strong><br />
                                        {job.company_name}<br />
                                        ${job.hourly_wage}/hour
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="card">
                        <h2>Shifts</h2>
                        {loadingShifts ? (
                            <p>Loading shifts...</p>
                        ) : shifts.length === 0 ? (
                            <p>No shifts found.</p>
                        ) : (
                            <ul className="list">
                                {shifts.map((shift) => (
                                    <li key={shift.id} className="list-item">
                                        <strong>{shift.job_name}</strong><br />
                                        {shift.company_name}<br />
                                        Date: {shift.date}<br />
                                        Time: {shift.start_time} - {shift.end_time}<br />
                                        Hours: {shift.hours_worked}<br />
                                        Earnings: ${shift.earnings}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}

export default App;