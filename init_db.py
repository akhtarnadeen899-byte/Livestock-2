import sqlite3
import os
from datetime import datetime, timedelta

DB_NAME = "farm.db"
SCHEMA_FILE = "schema.sql"

def init_db():
    """Initializes the SQLite database using the schema file."""
    if not os.path.exists(SCHEMA_FILE):
        print(f"Error: {SCHEMA_FILE} not found.")
        return

    try:
        conn = sqlite3.connect(DB_NAME)
        with open(SCHEMA_FILE, 'r') as f:
            schema_script = f.read()
        
        conn.executescript(schema_script)
        conn.commit()
        print(f"Successfully initialized '{DB_NAME}' with schema from '{SCHEMA_FILE}'.")
        
        # Insert a sample cow for testing
        tag_id = "COW-001"
        conn.execute("INSERT OR IGNORE INTO Cows (tag_id, name, breed, birth_date, gender) VALUES (?, ?, ?, ?, ?)",
                     (tag_id, "Bessie", "Holstein", "2023-01-15", "Female"))
        
        # Insert a sample medical record with a withdrawal period
        treatment_date = "2026-03-12"
        withdrawal_days = 7
        withdrawal_end = (datetime.strptime(treatment_date, "%Y-%m-%d") + timedelta(days=withdrawal_days)).strftime("%Y-%m-%d")
        
        conn.execute("""
            INSERT INTO MedicalHistory 
            (tag_id, treatment_date, medication_name, reason, withdrawal_period_days, withdrawal_end_date) 
            VALUES (?, ?, ?, ?, ?, ?)
        """, (tag_id, treatment_date, "Penicillin", "Infection", withdrawal_days, withdrawal_end))
        
        # Insert a sample breeding record
        # For demonstration, setting insemination date so the cow will be 'Dry' soon
        # Current local time is 2026-03-12. If we set insemination 230 days ago, she is Dry.
        insemination_date = (datetime.strptime("2026-03-12", "%Y-%m-%d") - timedelta(days=230)).strftime("%Y-%m-%d")
        conn.execute("""
            INSERT INTO BreedingRecords (tag_id, insemination_date, bull_id) 
            VALUES (?, ?, ?)
        """, (tag_id, insemination_date, "BULL-99"))

        conn.commit()
        print(f"Inserted sample data and breeding record for testing (Tag ID: {tag_id}).")
        
        # Display the Breeding Overview
        print("\n--- Breeding Overview ---")
        cursor = conn.execute("SELECT * FROM BreedingOverview")
        for row in cursor.fetchall():
            print(f"Tag: {row[0]}, Name: {row[1]}, Insemination: {row[2]}, Calving: {row[3]}, Dry Date: {row[4]}, Status: {row[5]}")
        
        conn.close()
    except sqlite3.Error as e:
        print(f"SQLite error: {e}")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    init_db()
