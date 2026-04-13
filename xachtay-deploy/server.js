const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// ── DATABASE SETUP ──
// Render free tier has ephemeral filesystem, use /tmp for persistence
// For production persistence, upgrade to paid or use external DB
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data.db');

// Ensure directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(DB_PATH);

// Create table if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    addr TEXT DEFAULT '',
    product TEXT NOT NULL,
    source TEXT DEFAULT 'Khac',
    cost INTEGER DEFAULT 0,
    sell INTEGER DEFAULT 0,
    qty INTEGER DEFAULT 1,
    totalProfit INTEGER DEFAULT 0,
    totalRevenue INTEGER DEFAULT 0,
    date TEXT NOT NULL,
    status TEXT DEFAULT 'paid',
    created_at TEXT DEFAULT (datetime('now'))
  )
`);

// Seed data if empty
const count = db.prepare('SELECT COUNT(*) as c FROM orders').get();
if (count.c === 0) {
  const SEED = [
    {id:1,name:"Thu Ngân",addr:"",product:"CUSHION CLIO",source:"Khác",cost:194440,sell:245000,qty:1,totalProfit:50560,totalRevenue:245000,date:"2026-04-01",status:"paid"},
    {id:2,name:"Chị Nhàn",addr:"",product:"TRANSINO",source:"Khác",cost:1269680,sell:1350000,qty:1,totalProfit:80320,totalRevenue:1350000,date:"2026-04-03",status:"paid"},
    {id:3,name:"Chị Nhàn",addr:"",product:"Ủ TÓC ÚC",source:"Úc",cost:220063,sell:320000,qty:1,totalProfit:99937,totalRevenue:320000,date:"2026-04-03",status:"paid"},
    {id:4,name:"Trinh Linh An",addr:"",product:"ANH THẢO HÀN",source:"Hàn Quốc",cost:424270,sell:560000,qty:1,totalProfit:135730,totalRevenue:560000,date:"2026-04-04",status:"paid"},
    {id:5,name:"Bé Nhi",addr:"",product:"AÓ CN",source:"Khác",cost:404320,sell:480000,qty:1,totalProfit:75680,totalRevenue:480000,date:"2026-04-04",status:"paid"},
    {id:6,name:"Bé Thảo",addr:"",product:"ÁO CN",source:"Khác",cost:404320,sell:480000,qty:3,totalProfit:227040,totalRevenue:1440000,date:"2026-04-04",status:"paid"},
    {id:7,name:"Chị Đào",addr:"",product:"ÁO CN",source:"Khác",cost:404320,sell:480000,qty:1,totalProfit:75680,totalRevenue:480000,date:"2026-04-04",status:"paid"},
    {id:8,name:"Dung Huế",addr:"",product:"HỒNG SÂM",source:"Khác",cost:773000,sell:930000,qty:1,totalProfit:157000,totalRevenue:930000,date:"2026-04-05",status:"paid"},
    {id:9,name:"A Lũng",addr:"",product:"AÓ CN",source:"Khác",cost:404320,sell:430000,qty:5,totalProfit:128400,totalRevenue:2150000,date:"2026-04-04",status:"paid"},
    {id:10,name:"Tường Vân",addr:"",product:"BỔ BÚ ÚC",source:"Úc",cost:930013,sell:990000,qty:1,totalProfit:59987,totalRevenue:990000,date:"2026-04-03",status:"paid"},
    {id:11,name:"Chị Nhung Hương",addr:"",product:"ANH THẢO HÀN",source:"Hàn Quốc",cost:424270,sell:510000,qty:2,totalProfit:171460,totalRevenue:1020000,date:"2026-04-05",status:"paid"},
    {id:12,name:"Hương Trọ",addr:"",product:"CANXI BIO",source:"Khác",cost:598208,sell:650000,qty:1,totalProfit:51792,totalRevenue:650000,date:"2026-03-12",status:"paid"},
    {id:13,name:"Hương Trọ",addr:"",product:"KCN DALBA",source:"Hàn Quốc",cost:315957,sell:380000,qty:1,totalProfit:64043,totalRevenue:380000,date:"2026-03-12",status:"paid"},
    {id:14,name:"Anh Phương",addr:"",product:"HOA ANH THẢO ÚC",source:"Úc",cost:607808,sell:670000,qty:1,totalProfit:62192,totalRevenue:670000,date:"2026-03-12",status:"paid"},
    {id:15,name:"Anh Lũng",addr:"",product:"XƯƠNG KHỚP ÚC",source:"Úc",cost:650000,sell:670000,qty:2,totalProfit:40000,totalRevenue:1340000,date:"2026-03-12",status:"paid"},
    {id:16,name:"Xíu",addr:"",product:"KEM DƯỠNG MEDICUBE",source:"Hàn Quốc",cost:460197,sell:535000,qty:1,totalProfit:74803,totalRevenue:535000,date:"2026-03-12",status:"paid"},
    {id:17,name:"Chi",addr:"",product:"KDR COLGATE E BÉ",source:"Mỹ / Anh",cost:120487,sell:185000,qty:1,totalProfit:64513,totalRevenue:185000,date:"2026-03-12",status:"paid"},
    {id:18,name:"Chị Nhàn",addr:"",product:"TORRIDEN",source:"Hàn Quốc",cost:516660,sell:595000,qty:1,totalProfit:78340,totalRevenue:595000,date:"2026-03-12",status:"paid"},
    {id:19,name:"Kim",addr:"",product:"TINH DẦU",source:"Khác",cost:224632,sell:275000,qty:1,totalProfit:50368,totalRevenue:275000,date:"2026-03-12",status:"paid"},
    {id:20,name:"Chị Đào",addr:"",product:"AN CUNG GỖ",source:"Khác",cost:1096500,sell:1250000,qty:1,totalProfit:153500,totalRevenue:1250000,date:"2026-03-12",status:"paid"},
    {id:21,name:"Phí Nhung",addr:"",product:"COLLAGEN",source:"Khác",cost:872232,sell:895000,qty:2,totalProfit:45536,totalRevenue:1790000,date:"2026-03-12",status:"paid"},
    {id:22,name:"Yên Cô Châu",addr:"",product:"HỒNG SÂM",source:"Khác",cost:523980,sell:665000,qty:2,totalProfit:282040,totalRevenue:1330000,date:"2026-03-12",status:"paid"},
    {id:23,name:"C Vân",addr:"",product:"SON HERAS",source:"Hàn Quốc",cost:428370,sell:495000,qty:1,totalProfit:66630,totalRevenue:495000,date:"2026-03-12",status:"paid"},
    {id:24,name:"Hương Trọ",addr:"",product:"BỔ BẦU MỸ",source:"Mỹ / Anh",cost:680000,sell:740000,qty:2,totalProfit:120000,totalRevenue:1480000,date:"2026-03-12",status:"paid"},
    {id:25,name:"Bé Nhi Qtri",addr:"",product:"SON 3CE",source:"Hàn Quốc",cost:262518,sell:330000,qty:1,totalProfit:67482,totalRevenue:330000,date:"2026-03-12",status:"paid"}
  ];
  const ins = db.prepare(`INSERT OR IGNORE INTO orders (id,name,addr,product,source,cost,sell,qty,totalProfit,totalRevenue,date,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
  const insertMany = db.transaction((rows) => { for (const r of rows) ins.run(r.id,r.name,r.addr,r.product,r.source,r.cost,r.sell,r.qty,r.totalProfit,r.totalRevenue,r.date,r.status); });
  insertMany(SEED);
  console.log('✓ Seeded', SEED.length, 'orders');
}

// ── MIDDLEWARE ──
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── API ROUTES ──

// GET all orders
app.get('/api/orders', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY date DESC, id DESC').all();
    res.json({ ok: true, orders });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// POST create order
app.post('/api/orders', (req, res) => {
  try {
    const { name, addr='', product, source='Khác', cost=0, sell=0, qty=1, totalProfit, totalRevenue, date, status='paid' } = req.body;
    if (!name || !product) return res.status(400).json({ ok: false, error: 'Thiếu tên khách hoặc sản phẩm' });
    const tp = totalProfit !== undefined ? totalProfit : (sell - cost) * qty;
    const tr = totalRevenue !== undefined ? totalRevenue : sell * qty;
    const id = Date.now();
    db.prepare(`INSERT INTO orders (id,name,addr,product,source,cost,sell,qty,totalProfit,totalRevenue,date,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
      .run(id, name, addr, product, source, cost, sell, qty, tp, tr, date || new Date().toISOString().split('T')[0], status);
    res.json({ ok: true, order: db.prepare('SELECT * FROM orders WHERE id=?').get(id) });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// PUT update order
app.put('/api/orders/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, addr='', product, source='Khác', cost=0, sell=0, qty=1, totalProfit, totalRevenue, date, status='paid' } = req.body;
    const tp = totalProfit !== undefined ? totalProfit : (sell - cost) * qty;
    const tr = totalRevenue !== undefined ? totalRevenue : sell * qty;
    db.prepare(`UPDATE orders SET name=?,addr=?,product=?,source=?,cost=?,sell=?,qty=?,totalProfit=?,totalRevenue=?,date=?,status=? WHERE id=?`)
      .run(name, addr, product, source, cost, sell, qty, tp, tr, date, status, id);
    res.json({ ok: true, order: db.prepare('SELECT * FROM orders WHERE id=?').get(id) });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// PATCH update status only (mark paid)
app.patch('/api/orders/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    db.prepare('UPDATE orders SET status=? WHERE id=?').run(status, id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// DELETE order
app.delete('/api/orders/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM orders WHERE id=?').run(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString(), orders: db.prepare('SELECT COUNT(*) as c FROM orders').get().c }));

// Fallback — serve frontend
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`✓ Xach Tay Pro chay tai http://localhost:${PORT}`));
