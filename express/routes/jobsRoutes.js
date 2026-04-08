const express = require('express');
const router = express.Router();
const jobsController = require('../controllers/jobsController');
const { validateJob, validateJobId } = require('../Middleware/jobsValidation');

router.get('/', jobsController.getJobs);
router.post('/', validateJob, jobsController.addJob);
router.delete('/:id', validateJobId, jobsController.deleteJob);

module.exports = router;