-- Run once on an existing D1 database before deploying the results chart.
CREATE TABLE IF NOT EXISTS finishes(
  day TEXT NOT NULL, ticket TEXT NOT NULL, score INTEGER NOT NULL,
  PRIMARY KEY(day,ticket)
) WITHOUT ROWID;
