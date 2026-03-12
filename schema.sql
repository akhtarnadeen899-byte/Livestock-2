-- Database Schema for Cow Farm
-- Tracks cows and their medical history with withdrawal periods.

-- Table: Cows
-- Primary table for cow registration.
CREATE TABLE IF NOT EXISTS Cows (
    tag_id TEXT PRIMARY KEY,          -- Unique Tag ID for each cow
    name TEXT,                       -- Name or identifier
    breed TEXT,                      -- Breed of the cow
    birth_date DATE,                 -- Date of birth
    gender TEXT CHECK(gender IN ('Male', 'Female')),
    weight_kg REAL,
    on_farm BOOLEAN DEFAULT 1,       -- Current status on the farm
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: MedicalHistory
-- Records medical treatments and medication withdrawal periods.
CREATE TABLE IF NOT EXISTS MedicalHistory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tag_id TEXT NOT NULL,            -- Link to Cows table
    treatment_date DATE NOT NULL,    -- Date of treatment
    medication_name TEXT NOT NULL,   -- Name of the medication given
    dosage TEXT,                     -- Dosage administered
    reason TEXT,                     -- Reason for treatment (e.g., Illness, Routine)
    withdrawal_period_days INTEGER DEFAULT 0, -- Period required before milk/meat can be used
    withdrawal_end_date DATE,        -- Calculated date when withdrawal ends
    treated_by TEXT,                 -- Name of the vet or staff
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tag_id) REFERENCES Cows(tag_id) ON DELETE CASCADE
);

-- Index for faster lookups by tag_id
CREATE INDEX IF NOT EXISTS idx_medical_history_tag_id ON MedicalHistory(tag_id);

-- Table: BreedingRecords
-- Tracks insemination and calculates expected calving dates.
CREATE TABLE IF NOT EXISTS BreedingRecords (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tag_id TEXT NOT NULL,
    insemination_date DATE NOT NULL,
    bull_id TEXT,
    success BOOLEAN DEFAULT NULL,    -- Confirmed pregnancy
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tag_id) REFERENCES Cows(tag_id) ON DELETE CASCADE
);

-- View: BreedingOverview
-- Calculates Calving Date and Dry Date based on gestation (283 days) and dry period (60 days prior).
CREATE VIEW IF NOT EXISTS BreedingOverview AS
SELECT 
    b.tag_id,
    c.name,
    b.insemination_date,
    date(b.insemination_date, '+283 days') AS expected_calving_date,
    date(b.insemination_date, '+223 days') AS dry_date, -- 283 - 60 days
    CASE 
        WHEN date('now') >= date(b.insemination_date, '+223 days') AND date('now') < date(b.insemination_date, '+283 days') THEN 'Dry'
        WHEN date('now') >= date(b.insemination_date, '+283 days') THEN 'Calved/Overdue'
        ELSE 'Lactating/Pregnant'
    END AS status
FROM BreedingRecords b
JOIN Cows c ON b.tag_id = c.tag_id;
