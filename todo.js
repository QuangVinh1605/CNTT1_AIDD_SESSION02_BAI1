'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  if (!raw.trim()) {
    return { nextId: 1, items: [] };
  }
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function isValidDueDate(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parsePositiveId(idStr) {
  if (typeof idStr !== 'string' || !/^\d+$/.test(idStr)) {
    fail(`Số việc không hợp lệ: "${idStr || ''}".`);
  }
  const id = Number(idStr);
  if (id <= 0) {
    fail(`Số việc phải lớn hơn 0: "${idStr}".`);
  }
  return id;
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd) {
    fail('Thiếu lệnh. Dùng: add "<tên việc>" [--due YYYY-MM-DD], list, done <số>, rename <số> "<tên mới>", hoặc delete <số>.');
  }

  if (cmd === 'add') {
    const rest = args.slice(1);
    let due = null;
    const dueIndex = rest.indexOf('--due');
    if (dueIndex !== -1) {
      const dueArg = rest[dueIndex + 1];
      if (typeof dueArg !== 'string' || !dueArg) {
        fail('Thiếu ngày sau --due (đúng dạng YYYY-MM-DD).');
      }
      if (!isValidDueDate(dueArg)) {
        fail(`Ngày hạn không hợp lệ: "${dueArg}".`);
      }
      due = dueArg;
      rest.splice(dueIndex, 2);
    }
    if (rest.length > 1) {
      fail('Tham số add không hợp lệ. Dùng: add "<tên việc>" [--due YYYY-MM-DD].');
    }
    const title = typeof rest[0] === 'string' ? rest[0].trim() : '';
    if (!title) {
      fail('Tên việc không được rỗng.');
    }
    const data = loadData();
    const id = data.nextId;
    data.nextId += 1;
    const newItem = { id, title, done: false };
    if (due) {
      newItem.due = due;
    }
    data.items.push(newItem);
    saveData(data);
    console.log(`Đã thêm #${id}: ${title}`);
    return;
  }

  if (cmd === 'list') {
    const data = loadData();
    if (data.items.length === 0) {
      console.log('Chưa có việc nào.');
      return;
    }
    const sorted = [...data.items].sort((a, b) => a.id - b.id);
    for (const item of sorted) {
      const mark = item.done ? 'x' : ' ';
      const duePart = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${mark}] ${item.title}${duePart}`);
    }
    return;
  }

  if (cmd === 'done') {
    const id = parsePositiveId(args[1]);
    const data = loadData();
    const item = data.items.find((t) => t.id === id);
    if (!item) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    item.done = true;
    saveData(data);
    console.log(`Đã xong #${item.id}: ${item.title}`);
    return;
  }

  if (cmd === 'rename') {
    const id = parsePositiveId(args[1]);
    const newTitle = typeof args[2] === 'string' ? args[2].trim() : '';
    if (!newTitle) {
      fail('Tên việc mới không được rỗng.');
    }
    const data = loadData();
    const item = data.items.find((t) => t.id === id);
    if (!item) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    item.title = newTitle;
    saveData(data);
    console.log(`Đã đổi tên #${item.id}: ${item.title}`);
    return;
  }

  if (cmd === 'delete') {
    const id = parsePositiveId(args[1]);
    const data = loadData();
    const index = data.items.findIndex((t) => t.id === id);
    if (index === -1) {
      fail(`Không tìm thấy việc #${id}.`);
    }
    const [removed] = data.items.splice(index, 1);
    saveData(data);
    console.log(`Đã xóa #${removed.id}: ${removed.title}`);
    return;
  }

  fail(`Lệnh không hợp lệ: ${cmd}`);
}

main();
