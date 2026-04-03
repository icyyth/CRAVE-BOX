// Products data with images
const PRODUCTS = [
  {
    id:1,
    name:'Mystery Morning Box',
    shop:'Maison de Pain – Q.10',
    emoji:'🥐',
    image:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=200&fit=crop',
    bg:'#FEF3D4',
    items:['Croissant','Pain au Chocolat','???'],
    price:35000,
    original:95000,
    count:8,
    tag:'macro'
  },
  {
    id:2,
    name:'Sweet Surprise Box',
    shop:'Le Petit Four – Thủ Đức',
    emoji:'🧁',
    image:'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=300&h=200&fit=crop',
    bg:'#FDE8EC',
    items:['Cupcake','Macaron','???'],
    price:38000,
    original:110000,
    count:5,
    tag:'sweet'
  },
  {
    id:3,
    name:'Café & Cake Combo',
    shop:'Sweet Studio – Q.3',
    emoji:'☕',
    image:'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=200&fit=crop',
    bg:'#E8F5EC',
    items:['Bánh kem slice','Americano','???'],
    price:45000,
    original:120000,
    count:3,
    tag:'drink'
  },
  {
    id:4,
    name:'Bánh Mì Artisan Box',
    shop:'Croissant Corner – Bình Thạnh',
    emoji:'🥖',
    image:'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=300&h=200&fit=crop',
    bg:'#FFF3D0',
    items:['Sourdough','Focaccia','???'],
    price:30000,
    original:80000,
    count:12,
    tag:'macro'
  },
  {
    id:5,
    name:'Patisserie Dream Box',
    shop:'Bánh Ngọt Sài Gòn – Q.1',
    emoji:'🎂',
    image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
    bg:'#EEE8FF',
    items:['Éclair','Tarte Citron','???'],
    price:42000,
    original:130000,
    count:6,
    tag:'sweet'
  },
  {
    id:6,
    name:'Matcha Lover Box',
    shop:'Le Petit Four – Thủ Đức',
    emoji:'🍵',
    image:'https://images.unsplash.com/photo-1606813903906-12af139e0cfe?w=300&h=200&fit=crop',
    bg:'#D4EDDE',
    items:['Bánh matcha','Roll cake','???'],
    price:36000,
    original:100000,
    count:9,
    tag:'sweet'
  },
  {
    id:7,
    name:'Savory Sandwich Box',
    shop:'Maison de Pain – Q.10',
    emoji:'🥪',
    image:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=200&fit=crop',
    bg:'#FEE9D4',
    items:['Bánh mì thịt','Quiche','???'],
    price:32000,
    original:85000,
    count:4,
    tag:'macro'
  },
  {
    id:8,
    name:'Tiramisu Surprise',
    shop:'Sweet Studio – Q.3',
    emoji:'🍰',
    image:'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop',
    bg:'#F3E8FF',
    items:['Tiramisu cup','Cookie','???'],
    price:40000,
    original:115000,
    count:2,
    tag:'drink'
  }
];

// Orders data
const ORDERS_DATA = [
  {
    id:'CB-2403-0042',
    date:'Hôm nay, 16:45',
    status:'ready',
    statusLabel:'Sẵn sàng lấy',
    pickup:'Le Petit Four – Thủ Đức · 18:00–18:30',
    items:[
      {name:'Sweet Surprise Box ×1',price:38000},
      {name:'Matcha Lover Box ×2',price:72000}
    ],
    total:110000
  },
  {
    id:'CB-2403-0031',
    date:'Hôm qua, 19:10',
    status:'done',
    statusLabel:'Đã lấy',
    pickup:'Maison de Pain – Q.10 · 19:30–20:00',
    items:[
      {name:'Mystery Morning Box ×2',price:70000}
    ],
    total:70000
  },
  {
    id:'CB-2402-0088',
    date:'01/04/2026, 17:55',
    status:'done',
    statusLabel:'Đã lấy',
    pickup:'Bánh Ngọt Sài Gòn – Q.1 · 18:30–19:00',
    items:[
      {name:'Patisserie Dream Box ×1',price:42000},
      {name:'Café & Cake Combo ×1',price:45000}
    ],
    total:87000
  }
];