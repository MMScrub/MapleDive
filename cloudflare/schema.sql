CREATE TABLE IF NOT EXISTS votes(
  day TEXT NOT NULL, mode TEXT NOT NULL, question TEXT NOT NULL,
  ticket TEXT NOT NULL, answer TEXT NOT NULL,
  PRIMARY KEY(day,mode,question,ticket)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS counts(
  day TEXT NOT NULL, mode TEXT NOT NULL, question TEXT NOT NULL,
  answer TEXT NOT NULL, n INTEGER NOT NULL,
  PRIMARY KEY(day,mode,question,answer)
) WITHOUT ROWID;
CREATE TRIGGER IF NOT EXISTS count_vote AFTER INSERT ON votes BEGIN
  INSERT INTO counts(day,mode,question,answer,n)
  VALUES(NEW.day,NEW.mode,NEW.question,NEW.answer,1)
  ON CONFLICT(day,mode,question,answer) DO UPDATE SET n=n+1;
END;
-- Run once on an existing D1 database before deploying the results chart.
CREATE TABLE IF NOT EXISTS finishes(
  day TEXT NOT NULL, ticket TEXT NOT NULL, score INTEGER NOT NULL,
  PRIMARY KEY(day,ticket)
) WITHOUT ROWID;
