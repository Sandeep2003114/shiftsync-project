const db = require('../database/db');

const getAllJobs = () => {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM jobs', [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
};

const createJob = (name, company_name, hourly_wage) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO jobs (name, company_name, hourly_wage)
            VALUES (?, ?, ?)
        `;

        db.run(sql, [name, company_name, hourly_wage], function (err) {
            if (err) {
                reject(err);
            } else {
                resolve({
                    id: this.lastID,
                    name,
                    company_name,
                    hourly_wage
                });
            }
        });
    });
};

const deleteJobById = (id) => {
    return new Promise((resolve, reject) => {
        db.run('DELETE FROM jobs WHERE id = ?', [id], function (err) {
            if (err) {
                reject(err);
            } else {
                resolve(this.changes);
            }
        });
    });
};

module.exports = {
    getAllJobs,
    createJob,
    deleteJobById
};