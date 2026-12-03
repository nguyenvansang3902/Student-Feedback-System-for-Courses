-- Giữ nguyên khóa ngoại, ngày học và trạng thái khóa của các kỳ đã sử dụng.
START TRANSACTION;
UPDATE Semester SET code = 'LT-2026-I-01', name = 'Học kỳ 1 · 2026–2027 (lưu trữ 1)' WHERE id = '3840a281-8667-4539-a8bc-3a56db9be023' AND code = 'W7-HK-MO';
UPDATE Semester SET code = 'LT-2026-I-02', name = 'Học kỳ 1 · 2026–2027 (lưu trữ 2)' WHERE id = 'e6d02f1a-1181-4371-ae75-722137d3c44c' AND code = 'W7-HK-KHOA';
UPDATE Semester SET code = 'LT-2026-I-03', name = 'Học kỳ 1 · 2026–2027 (lưu trữ 3)' WHERE id = 'b7eb7841-ecd6-4581-a0ac-032872dbee45' AND code = 'W9-HK-HIEN-TAI';
UPDATE Semester SET code = 'LT-2025-II-01', name = 'Học kỳ 2 · 2025–2026 (lưu trữ)' WHERE id = '622d8729-4c04-496b-a5c3-d034559bc613' AND code = 'W9-HK-TRUOC';
UPDATE Semester SET code = 'HKI-2026', name = 'Học kỳ 1 (HKI) · 2026–2027' WHERE id = '8c280034-93c2-4d63-a8ff-5951915769fa' AND code = 'DEMO-HK1-2026';

-- Lịch ban đầu có thể được Phòng Đào tạo chỉnh trong danh mục học kỳ.
INSERT INTO Semester (id, code, name, startsOn, endsOn)
WITH RECURSIVE years(y) AS (
  SELECT 2026 UNION ALL SELECT y + 1 FROM years WHERE y < 2035
), terms(n, roman) AS (
  SELECT 1, 'I' UNION ALL SELECT 2, 'II' UNION ALL SELECT 3, 'III'
)
SELECT IF(y=2026 AND n=1, '8c280034-93c2-4d63-a8ff-5951915769fa', UUID()),
       CONCAT('HK', roman, '-', y),
       CONCAT('Học kỳ ', n, ' (HK', roman, ') · ', y, '–', y+1),
       CASE n WHEN 1 THEN CONCAT(y,'-09-01') WHEN 2 THEN CONCAT(y+1,'-02-01') ELSE CONCAT(y+1,'-07-01') END,
       CASE n WHEN 1 THEN CONCAT(y+1,'-01-31') WHEN 2 THEN CONCAT(y+1,'-06-30') ELSE CONCAT(y+1,'-08-31') END
FROM years CROSS JOIN terms
WHERE NOT EXISTS (SELECT 1 FROM Semester s WHERE s.code = CONCAT('HK', roman, '-', y));
COMMIT;
