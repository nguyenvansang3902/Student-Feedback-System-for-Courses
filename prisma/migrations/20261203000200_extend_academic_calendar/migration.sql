-- Bổ sung năm học 2025–2026 và các năm 2036–2037 đến 2049–2050.
INSERT INTO Semester (id, code, name, startsOn, endsOn)
WITH RECURSIVE years(y) AS (
  SELECT 2036 UNION ALL SELECT y + 1 FROM years WHERE y < 2049
), added_years(y) AS (
  SELECT 2025 UNION ALL SELECT y FROM years
), terms(n, roman) AS (
  SELECT 1, 'I' UNION ALL SELECT 2, 'II' UNION ALL SELECT 3, 'III'
)
SELECT UUID(), CONCAT('HK', roman, '-', y),
       CONCAT('Học kỳ ', n, ' (HK', roman, ') · ', y, '–', y+1),
       CASE n WHEN 1 THEN CONCAT(y,'-09-01') WHEN 2 THEN CONCAT(y+1,'-02-01') ELSE CONCAT(y+1,'-07-01') END,
       CASE n WHEN 1 THEN CONCAT(y+1,'-01-31') WHEN 2 THEN CONCAT(y+1,'-06-30') ELSE CONCAT(y+1,'-08-31') END
FROM added_years CROSS JOIN terms
WHERE NOT EXISTS (SELECT 1 FROM Semester s WHERE s.code = CONCAT('HK', roman, '-', y));
