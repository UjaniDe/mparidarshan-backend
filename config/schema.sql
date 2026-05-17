CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(10) UNIQUE NOT NULL,
  designation VARCHAR(100),
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inspections (
  id SERIAL PRIMARY KEY,
  inspector_id INTEGER REFERENCES users(id),
  district VARCHAR(100),
  circle VARCHAR(100),
  school VARCHAR(200),
  school_type VARCHAR(10),
  boys_present INTEGER,
  girls_present INTEGER,
  boys_absent INTEGER,
  girls_absent INTEGER,
  library_books VARCHAR(30),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert a test user
INSERT INTO users (name, phone, designation, email)
VALUES ('Ujani De', '9046409140', 'School Inspector', 'ujani@nic.in')
ON CONFLICT (phone) DO NOTHING;