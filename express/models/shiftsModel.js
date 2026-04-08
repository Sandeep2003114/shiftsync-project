const db = require('../database/db');

const getAllShifts = (job_id, limit, offset) => {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT
                shifts.id,
                shifts.job_id,
                jobs.name AS job_name,
                jobs.company_name,
                shifts.date,
                shifts.start_time,
                shifts.end_time,
                shifts.hours_worked,
                shifts.earnings
            FROM shifts
            JOIN jobs ON shifts.job_id = jobs.id
        `;

        const params = [];

        if (job_id) {
            sql += ` WHERE shifts.job_id = ?`;
            params.push(job_id);
        }

        if (limit) {
            sql += ` LIMIT ?`;
            params.push(Number(limit));

            if (offset) {
                sql += ` OFFSET ?`;
                params.push(Number(offset));
            }
        }

        db.all(sql, params, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
};

const getShiftById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT
                shifts.id,
                shifts.job_id,
                jobs.name AS job_name,
                jobs.company_name,
                shifts.date,
                shifts.start_time,
                shifts.end_time,
                shifts.hours_worked,
                shifts.earnings
            FROM shifts
            JOIN jobs ON shifts.job_id = jobs.id
            WHERE shifts.id = ?
        `;

        db.get(sql, [id], (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row);
            }
        });
    });
};

const createShift = (job_id, date, start_time, end_time, hours_worked, earnings) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO shifts (job_id, date, start_time, end_time, hours_worked, earnings)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.run(sql, [job_id, date, start_time, end_time, hours_worked, earnings], function (err) {
            if (err) {
                reject(err);
            } else {
                resolve({
                    id: this.lastID,
                    job_id,
                    date,
                    start_time,
                    end_time,
                    hours_worked,
                    earnings
                });
            }
        });
    });
};

module.exports = {
    getAllShifts,
    getShiftById,
    createShift
};