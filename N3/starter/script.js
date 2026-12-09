// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Bản lưu báo cáo chung (Nam ghi trước khi giao việc) và báo cáo chạy lại sau khi agent làm, để chạy thử: node script.js
// Bản chạy lại được chép từ máy Windows nên mỗi dòng kết thúc bằng \r\n.
const savedSample = 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\n';
const currentSample = 'Báo cáo tuần đến 11/12/2026\r\nTổng số việc: 7\r\nĐã xong: 1\r\nQuá hạn: 4\r\nViệc trễ theo người:\r\n- Nam: 2\r\n- An: 1\r\n- Chưa giao: 1\r\nSắp đến hạn (thứ Bảy – thứ Hai):\r\n- Chuẩn bị demo · Bình · 14/12\r\n';
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N3. Hàm so với bản lưu =====
// compareReport(saved, current)
//   Đầu vào: saved - nội dung bản lưu; current - báo cáo vừa chạy (chuỗi nhiều dòng).
//   Đầu ra:  { same, firstDiff, missing, extra } theo quy tắc trong đề.
function compareReport(saved, current) {
  const normalize = text => {
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
    while (lines.length > 0 && lines[lines.length - 1] === '') {
      lines.pop();
    }
    return lines;
  };

  const savedLines = normalize(saved);
  const currentLines = normalize(current);
  const same = savedLines.length === currentLines.length
    && savedLines.every((line, index) => line === currentLines[index]);

  let firstDiff = null;
  for (let index = 0; index < Math.max(savedLines.length, currentLines.length); index++) {
    if (savedLines[index] !== currentLines[index]) {
      firstDiff = index + 1;
      break;
    }
  }

  const currentCounts = new Map();
  for (const line of currentLines) {
    currentCounts.set(line, (currentCounts.get(line) || 0) + 1);
  }
  const missing = [];
  for (const line of savedLines) {
    const count = currentCounts.get(line) || 0;
    if (count === 0) {
      missing.push(line);
    } else {
      currentCounts.set(line, count - 1);
    }
  }

  const savedCounts = new Map();
  for (const line of savedLines) {
    savedCounts.set(line, (savedCounts.get(line) || 0) + 1);
  }
  const extra = [];
  for (const line of currentLines) {
    const count = savedCounts.get(line) || 0;
    if (count === 0) {
      extra.push(line);
    } else {
      savedCounts.set(line, count - 1);
    }
  }

  return { same, firstDiff, missing, extra };
}

module.exports = { savedSample, currentSample, compareReport };

if (require.main === module) {
  console.log(compareReport(savedSample, currentSample));
}
