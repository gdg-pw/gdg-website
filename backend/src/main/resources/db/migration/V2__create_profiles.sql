CREATE TYPE sections AS ENUM('development', 'management', 'marketing');
CREATE TABLE profiles (
	id UUID PRIMARY KEY,
	name VARCHAR(255) NOT NULL,
	section sections NOT NULL,
	status VARCHAR(255),
	biography TEXT,
	join_date DATE NOT NULL
);
