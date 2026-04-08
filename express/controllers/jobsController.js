const jobsModel = require('../models/jobsModel');

const getJobs = async (req, res) => {
    try {
        const jobs = await jobsModel.getAllJobs();

        const jobsWithLinks = jobs.map((job) => ({
            ...job,
            links: {
                self: `/api/v1/jobs/${job.id}`,
                shifts: `/api/v1/shifts?job_id=${job.id}`
            }
        }));

        res.json(jobsWithLinks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const addJob = async (req, res) => {
    try {
        const { name, company_name, hourly_wage } = req.body;

        const newJob = await jobsModel.createJob(name, company_name, hourly_wage);

        res.status(201).json({
            ...newJob,
            links: {
                self: `/api/v1/jobs/${newJob.id}`,
                shifts: `/api/v1/shifts?job_id=${newJob.id}`
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteJob = async (req, res) => {
    try {
        const id = req.params.id;
        const changes = await jobsModel.deleteJobById(id);

        if (changes === 0) {
            return res.status(404).json({ error: 'Job not found' });
        }

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getJobs,
    addJob,
    deleteJob
};