const express = require('express');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── JSON FILE DATABASE ──
const DB_FILE = path.join(__dirname, 'data.json');

function readDB() {
  try {
    if (fs.existsSync(DB_FILE)) return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch(e) { console.error('read err:', e.message); }
  return { orders: [] };
}
function writeDB(data) {
  try { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8'); }
  catch(e) { console.error('write err:', e.message); }
}

if (!fs.existsSync(DB_FILE)) {
  writeDB({ orders: [
    {id:1001,name:"Thu Ngân",addr:"",product:"CUSHION CLIO",source:"Khác",cost:194440,sell:245000,qty:1,totalProfit:50560,totalRevenue:245000,date:"2026-04-01",status:"paid"},
    {id:1002,name:"Chị Nhàn",addr:"",product:"TRANSINO",source:"Khác",cost:1269680,sell:1350000,qty:1,totalProfit:80320,totalRevenue:1350000,date:"2026-04-03",status:"paid"},
    {id:1003,name:"Chị Nhàn",addr:"",product:"Ủ TÓC ÚC",source:"Úc",cost:220063,sell:320000,qty:1,totalProfit:99937,totalRevenue:320000,date:"2026-04-03",status:"paid"},
    {id:1004,name:"Trinh Linh An",addr:"",product:"ANH THẢO HÀN",source:"Hàn Quốc",cost:424270,sell:560000,qty:1,totalProfit:135730,totalRevenue:560000,date:"2026-04-04",status:"paid"},
    {id:1005,name:"Bé Nhi",addr:"",product:"AÓ CN",source:"Khác",cost:404320,sell:480000,qty:1,totalProfit:75680,totalRevenue:480000,date:"2026-04-04",status:"paid"},
    {id:1006,name:"Bé Thảo",addr:"",product:"ÁO CN x3",source:"Khác",cost:404320,sell:480000,qty:3,totalProfit:227040,totalRevenue:1440000,date:"2026-04-04",status:"paid"},
    {id:1007,name:"Dung Huế",addr:"",product:"HỒNG SÂM",source:"Khác",cost:773000,sell:930000,qty:1,totalProfit:157000,totalRevenue:930000,date:"2026-04-05",status:"paid"},
    {id:1008,name:"A Lũng",addr:"",product:"AÓ CN x5",source:"Khác",cost:404320,sell:430000,qty:5,totalProfit:128400,totalRevenue:2150000,date:"2026-04-04",status:"paid"},
    {id:1009,name:"Tường Vân",addr:"",product:"BỔ BÚ ÚC",source:"Úc",cost:930013,sell:990000,qty:1,totalProfit:59987,totalRevenue:990000,date:"2026-04-03",status:"paid"},
    {id:1010,name:"Chị Nhung Hương",addr:"",product:"ANH THẢO HÀN x2",source:"Hàn Quốc",cost:424270,sell:510000,qty:2,totalProfit:171460,totalRevenue:1020000,date:"2026-04-05",status:"paid"},
    {id:1011,name:"Hương Trọ",addr:"",product:"CANXI BIO",source:"Khác",cost:598208,sell:650000,qty:1,totalProfit:51792,totalRevenue:650000,date:"2026-03-12",status:"paid"},
    {id:1012,name:"Hương Trọ",addr:"",product:"KCN DALBA",source:"Hàn Quốc",cost:315957,sell:380000,qty:1,totalProfit:64043,totalRevenue:380000,date:"2026-03-12",status:"paid"},
    {id:1013,name:"Anh Phương",addr:"",product:"HOA ANH THẢO ÚC",source:"Úc",cost:607808,sell:670000,qty:1,totalProfit:62192,totalRevenue:670000,date:"2026-03-12",status:"paid"},
    {id:1014,name:"Anh Lũng",addr:"",product:"XƯƠNG KHỚP ÚC x2",source:"Úc",cost:650000,sell:670000,qty:2,totalProfit:40000,totalRevenue:1340000,date:"2026-03-12",status:"paid"},
    {id:1015,name:"Xíu",addr:"",product:"KEM DƯỠNG MEDICUBE",source:"Hàn Quốc",cost:460197,sell:535000,qty:1,totalProfit:74803,totalRevenue:535000,date:"2026-03-12",status:"paid"},
    {id:1016,name:"Chị Nhàn",addr:"",product:"TORRIDEN",source:"Hàn Quốc",cost:516660,sell:595000,qty:1,totalProfit:78340,totalRevenue:595000,date:"2026-03-12",status:"paid"},
    {id:1017,name:"Kim",addr:"",product:"BỔ BÚ ANH + TINH DẦU",source:"Khác",cost:455000,sell:520000,qty:1,totalProfit:65000,totalRevenue:520000,date:"2026-03-12",status:"paid"},
    {id:1018,name:"Chị Đào",addr:"",product:"AN CUNG GỖ",source:"Khác",cost:1096500,sell:1250000,qty:1,totalProfit:153500,totalRevenue:1250000,date:"2026-03-12",status:"paid"},
    {id:1019,name:"Phí Nhung",addr:"",product:"COLLAGEN x2",source:"Khác",cost:872232,sell:895000,qty:2,totalProfit:45536,totalRevenue:1790000,date:"2026-03-12",status:"paid"},
    {id:1020,name:"Yên Cô Châu",addr:"",product:"HỒNG SÂM x2",source:"Khác",cost:523980,sell:665000,qty:2,totalProfit:282040,totalRevenue:1330000,date:"2026-03-12",status:"paid"},
    {id:1021,name:"C Vân",addr:"",product:"SON HERAS",source:"Hàn Quốc",cost:428370,sell:495000,qty:1,totalProfit:66630,totalRevenue:495000,date:"2026-03-12",status:"paid"},
    {id:1022,name:"Hương Trọ",addr:"",product:"BỔ BẦU MỸ x2",source:"Mỹ / Anh",cost:680000,sell:740000,qty:2,totalProfit:120000,totalRevenue:1480000,date:"2026-03-12",status:"paid"},
    {id:1023,name:"Bé Nhi Qtri",addr:"",product:"SON 3CE",source:"Hàn Quốc",cost:262518,sell:330000,qty:1,totalProfit:67482,totalRevenue:330000,date:"2026-03-12",status:"paid"},
    {id:1024,name:"C Hà Lbao",addr:"",product:"SỮA ÈNFA MỸ",source:"Mỹ / Anh",cost:980000,sell:1125000,qty:1,totalProfit:145000,totalRevenue:1125000,date:"2026-03-12",status:"paid"},
    {id:1025,name:"Mẹ Lộc",addr:"",product:"CANXI + SẮT MỸ",source:"Mỹ / Anh",cost:500000,sell:550000,qty:1,totalProfit:50000,totalRevenue:550000,date:"2026-03-12",status:"paid"}
  ]});
  console.log('Seeded 25 orders');
}

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// GET all
app.get('/api/orders', (req, res) => {
  try {
    const db = readDB();
    res.json({ ok: true, orders: db.orders.sort((a,b) => b.date.localeCompare(a.date) || b.id - a.id) });
  } catch(e) { res.status(500).json({ ok:false, error:e.message }); }
});

// POST create
app.post('/api/orders', (req, res) => {
  try {
    const { name, addr='', product, source='Khác', cost=0, sell=0, qty=1, totalProfit, totalRevenue, date, status='paid' } = req.body;
    if (!name || !product) return res.status(400).json({ ok:false, error:'Thiếu tên khách hoặc sản phẩm' });
    const db = readDB();
    const o = { id:Date.now(), name, addr, product, source, cost:+cost, sell:+sell, qty:+qty,
      totalProfit:  totalProfit  !== undefined ? +totalProfit  : (sell-cost)*qty,
      totalRevenue: totalRevenue !== undefined ? +totalRevenue : sell*qty,
      date: date || new Date().toISOString().split('T')[0], status };
    db.orders.push(o);
    writeDB(db);
    res.json({ ok:true, order:o });
  } catch(e) { res.status(500).json({ ok:false, error:e.message }); }
});

// PUT update
app.put('/api/orders/:id', (req, res) => {
  try {
    const id = +req.params.id;
    const db = readDB();
    const i  = db.orders.findIndex(o => o.id === id);
    if (i < 0) return res.status(404).json({ ok:false, error:'Không tìm thấy' });
    const { name, addr='', product, source='Khác', cost=0, sell=0, qty=1, totalProfit, totalRevenue, date, status='paid' } = req.body;
    db.orders[i] = { ...db.orders[i], name, addr, product, source, cost:+cost, sell:+sell, qty:+qty,
      totalProfit:  totalProfit  !== undefined ? +totalProfit  : (sell-cost)*qty,
      totalRevenue: totalRevenue !== undefined ? +totalRevenue : sell*qty, date, status };
    writeDB(db);
    res.json({ ok:true, order:db.orders[i] });
  } catch(e) { res.status(500).json({ ok:false, error:e.message }); }
});

// PATCH status
app.patch('/api/orders/:id/status', (req, res) => {
  try {
    const id = +req.params.id;
    const db = readDB();
    const i  = db.orders.findIndex(o => o.id === id);
    if (i < 0) return res.status(404).json({ ok:false, error:'Không tìm thấy' });
    db.orders[i].status = req.body.status;
    writeDB(db);
    res.json({ ok:true });
  } catch(e) { res.status(500).json({ ok:false, error:e.message }); }
});

// DELETE
app.delete('/api/orders/:id', (req, res) => {
  try {
    const id = +req.params.id;
    const db = readDB();
    const before = db.orders.length;
    db.orders = db.orders.filter(o => o.id !== id);
    if (db.orders.length === before) return res.status(404).json({ ok:false, error:'Không tìm thấy' });
    writeDB(db);
    res.json({ ok:true });
  } catch(e) { res.status(500).json({ ok:false, error:e.message }); }
});

// Health
app.get('/api/health', (req, res) => {
  const db = readDB();
  res.json({ ok:true, time: new Date().toISOString(), orders: db.orders.length });
});

// SPA fallback
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`✓ Xach Tay Pro → http://localhost:${PORT}`));
