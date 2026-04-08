DROP TABLE IF EXISTS shifts;
DROP TABLE IF EXISTS jobs;

CREATE TABLE jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    hourly_wage REAL NOT NULL CHECK(hourly_wage > 0)
);

CREATE TABLE shifts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    hours_worked REAL NOT NULL CHECK(hours_worked >= 0),
    earnings REAL NOT NULL CHECK(earnings >= 0),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

INSERT INTO jobs (name, company_name, hourly_wage) VALUES
('Security Guard', 'Securitas', 20.50),
('Warehouse Associate', 'Amazon', 19.00);

INSERT INTO shifts (job_id, date, start_time, end_time, hours_worked, earnings) VALUES
(1, '2026-04-01', '08:00', '16:00', 8, 164.00),
(2, '2026-04-02', '09:00', '17:00', 8, 152.00);