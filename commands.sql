-- docker compose up -d
-- docker exec -it <container name> pg_isready
-- docker exec -it <container name> psql -U <user name> -d <db name>

CREATE TABLE IF NOT EXISTS blogs (
id SERIAL PRIMARY KEY,
author TEXT,
url TEXT NOT NULL,
title TEXT NOT NULL,
likes INTEGER DEFAULT 0
);

-- and then check schema
-- \d blogs

-- add blogs
INSERT INTO blogs
(author, url, title)
VALUES
('The Nameless', 'http://local_host:53', 'Please Resolve My Name'),
('A Wandering Soul', 'http://local_host:67', 'Give Me My Address');

-- check
SELECT * FROM blogs;