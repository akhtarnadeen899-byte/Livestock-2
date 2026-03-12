export const initialData = {
    cows: [
        { tag_id: "COW-001", name: "Bessie", breed: "Holstein", birth_date: "2022-03-15", gender: "Female", weight_kg: 650, on_farm: true },
        { tag_id: "COW-002", name: "Goldie", breed: "Jersey", birth_date: "2021-11-20", gender: "Female", weight_kg: 480, on_farm: true },
        { tag_id: "COW-003", name: "Luna", breed: "Angus", birth_date: "2023-01-10", gender: "Female", weight_kg: 520, on_farm: true },
        { tag_id: "COW-004", name: "Bella", breed: "Guernsey", birth_date: "2020-05-05", gender: "Female", weight_kg: 550, on_farm: true },
        { tag_id: "COW-005", name: "Daisy", breed: "Holstein", birth_date: "2022-06-12", gender: "Female", weight_kg: 610, on_farm: true },
        { tag_id: "COW-006", name: "Molly", breed: "Hereford", birth_date: "2021-08-30", gender: "Female", weight_kg: 590, on_farm: true },
        { tag_id: "COW-007", name: "Rosie", breed: "Jersey", birth_date: "2023-02-14", gender: "Female", weight_kg: 460, on_farm: true },
        { tag_id: "COW-008", name: "Ginger", breed: "Ayrshire", birth_date: "2021-04-10", gender: "Female", weight_kg: 530, on_farm: true },
        { tag_id: "COW-009", name: "Shadow", breed: "Angus", birth_date: "2022-12-01", gender: "Female", weight_kg: 580, on_farm: true },
        { tag_id: "COW-010", name: "Penny", breed: "Braunvieh", birth_date: "2020-10-25", gender: "Female", weight_kg: 620, on_farm: true }
    ],
    medical: [
        { id: 1, tag_id: "COW-001", treatment_date: "2026-03-10", medication_name: "Penicillin", dosage: "20ml", reason: "Mastitis", withdrawal_end_date: "2026-03-17" },
        { id: 2, tag_id: "COW-003", treatment_date: "2026-03-08", medication_name: "Dewormer", dosage: "15ml", reason: "Routine", withdrawal_end_date: "2026-03-11" },
        { id: 3, tag_id: "COW-005", treatment_date: "2026-03-12", medication_name: "Amoxicillin", dosage: "10ml", reason: "Respiratory Infection", withdrawal_end_date: "2026-03-22" },
        { id: 4, tag_id: "COW-007", treatment_date: "2026-02-28", medication_name: "Tincture", dosage: "5ml", reason: "Foot Rot", withdrawal_end_date: "2026-03-05" },
        { id: 5, tag_id: "COW-009", treatment_date: "2026-03-11", medication_name: "Anti-inflammatory", dosage: "25ml", reason: "Injury", withdrawal_end_date: "2026-03-14" }
    ],
    breeding: [
        { id: 1, tag_id: "COW-002", insemination_date: "2025-07-15", bull_id: "BULL-99", success: true },
        { id: 2, tag_id: "COW-004", insemination_date: "2025-08-20", bull_id: "BULL-101", success: true },
        { id: 3, tag_id: "COW-006", insemination_date: "2025-06-05", bull_id: "BULL-99", success: true },
        { id: 4, tag_id: "COW-008", insemination_date: "2025-11-10", bull_id: "BULL-105", success: true },
        { id: 5, tag_id: "COW-010", insemination_date: "2025-09-01", bull_id: "BULL-102", success: true }
    ]
};
