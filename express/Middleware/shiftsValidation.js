const validateShift = (req, res, next) => {
    const { job_id, date, start_time, end_time, hours_worked, earnings } = req.body || {};

    if (!job_id || !date || !start_time || !end_time || hours_worked === undefined || earnings === undefined) {
        return res.status(400).json({
            error: 'job_id, date, start_time, end_time, hours_worked, and earnings are required'
        });
    }

    if (isNaN(job_id) || Number(job_id) <= 0) {
        return res.status(400).json({
            error: 'job_id must be a positive number'
        });
    }

    if (isNaN(hours_worked) || Number(hours_worked) < 0) {
        return res.status(400).json({
            error: 'hours_worked must be a number 0 or greater'
        });
    }

    if (isNaN(earnings) || Number(earnings) < 0) {
        return res.status(400).json({
            error: 'earnings must be a number 0 or greater'
        });
    }

    next();
};

const validateShiftId = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(id) || Number(id) <= 0) {
        return res.status(400).json({
            error: 'id must be a positive number'
        });
    }

    next();
};

module.exports = {
    validateShift,
    validateShiftId
};