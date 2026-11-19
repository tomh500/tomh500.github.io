CREATE TABLE home_countdown (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  deadline INTEGER NOT NULL,
  expired_message TEXT NOT NULL DEFAULT '',
  testament TEXT NOT NULL DEFAULT '',
  version INTEGER NOT NULL DEFAULT 1
);

-- 2027-02-04 06:00 Beijing time (UTC+08:00).
INSERT INTO home_countdown (id, deadline) VALUES (1, 1801692000000);
