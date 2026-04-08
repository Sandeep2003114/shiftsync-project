const shiftsModel = require('../models/shiftsModel');

const getShifts = async (req, res) => {
    try {
        const { job_id, limit, offset } = req.query;
        const shifts = await shiftsModel.getAllShifts(job_id, limit, offset);

        const shiftsWithLinks = shifts.map((shift) => ({
            ...shift,
            links: {
                self: `/api/v1/shifts/${shift.id}`,
                job: `/api/v1/jobs/${shift.job_id}`
            }
        }));

        res.json(shiftsWithLinks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getShift = async (req, res) => {
    try {
        const id = req.params.id;
        const shift = await shiftsModel.getShiftById(id);

        if (!shift) {
            return res.status(404).json({ error: 'Shift not found' });
        }

        res.json({
            ...shift,
            links: {
                self: `/api/v1/shifts/${shift.id}`,
                job: `/api/v1/jobs/${shift.job_id}`
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const addShift = async (req, res) => {
    try {
        const { job_id, date, start_time, end_time, hours_worked, earnings } = req.body;

        const newShift = await shiftsModel.createShift(
            job_id,
            date,
            start_time,
            end_time,
            hours_worked,
            earnings
        );

        res.status(201).json({
            ...newShift,
            links: {
                self: `/api/v1/shifts/${newShift.id}`,
                job: `/api/v1/jobs/${newShift.job_id}`
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getShifts,
    getShift,
    addShift
};