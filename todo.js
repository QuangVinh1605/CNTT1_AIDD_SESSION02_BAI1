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
    fail('Thiếu lệnh. Dùng: add "<tên việc>", list, done <số>, hoặc rename <số> "<tên mới>".');
  }

  if (cmd === 'add') {
    const title = typeof args[1] === 'string' ? args[1].trim() : '';
    if (!title) {
      fail('Tên việc không được rỗng.');
    }
    const data = loadData();
    const id = data.nextId;
    data.nextId += 1;
    data.items.push({ id, title, done: false });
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
      console.log(`#${item.id} [${mark}] ${item.title}`);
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

  fail(`Lệnh không hợp lệ: ${cmd}`);
}

main();
