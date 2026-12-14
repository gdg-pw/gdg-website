CREATE TABLE user_badges (
	profile_id UUID REFERENCES profiles (id),
	badge_id INT REFERENCES badges (id),
	cur_steps INT,
	created_at DATE NOT NULL,
	updated_at DATE NOT NULL
)
