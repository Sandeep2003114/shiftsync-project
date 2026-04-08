const validateJob = (req, res, next) => {
    const { name, company_name, hourly_wage } = req.body || {};

    if (!name || !company_name || hourly_wage === undefined) {
        return res.status(400).json({
            error: 'name, company_name, and hourly_wage are required'
        });
    }

    if (typeof name !== 'string' || typeof company_name !== 'string') {
        return res.status(400).json({
            error: 'name and company_name must be strings'
        });
    }

    if (isNaN(hourly_wage) || Number(hourly_wage) <= 0) {
        return res.status(400).json({
            error: 'hourly_wage must be a number greater than 0'
        });
    }

    next();
};

const validateJobId = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(id) || Number(id) <= 0) {
        return res.status(400).json({
            error: 'id must be a positive number'
        });
    }

    next();
};

module.exports = {
    validateJob,
    validateJobId
};