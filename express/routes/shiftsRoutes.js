const express = require('express');
const router = express.Router();
const shiftsController = require('../controllers/ShiftsController');
const { validateShift, validateShiftId } = require('../Middleware/shiftsValidation');

router.get('/', shiftsController.getShifts);
router.get('/:id', validateShiftId, shiftsController.getShift);
router.post('/', validateShift, shiftsController.addShift);

module.exports = router;