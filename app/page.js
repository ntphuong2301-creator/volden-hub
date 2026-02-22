"use client";
import { useState, useRef, useCallback } from "react";

// ====================== DATA CONSTANTS ======================
const PRODUCT_TYPES = [
  { id: "carseat", name: "Ghế ô tô trẻ em", en: "Car Seat", icon: "🚗" },
  { id: "stroller", name: "Xe đẩy", en: "Stroller", icon: "👶" },
  { id: "highchair", name: "Ghế ăn dặm", en: "High Chair", icon: "🪑" },
];

const STEPS = [
  { id: 0, key: "welcome", title: "Dự án", icon: "🏠" },
  { id: 1, key: "base", title: "Kho ảnh", icon: "📦" },
  { id: 2, key: "mood", title: "Mood", icon: "💡" },
  { id: 3, key: "palette", title: "Màu", icon: "🎨" },
  { id: 4, key: "addon", title: "Add-on", icon: "🔧" },
  { id: 5, key: "material", title: "Vật liệu", icon: "🧵" },
  { id: 6, key: "config", title: "Config", icon: "✨" },
  { id: 7, key: "render", title: "Render", icon: "🤖" },
  { id: 8, key: "figma", title: "Figma", icon: "✏️" },
  { id: 9, key: "export", title: "Xuất", icon: "📋" },
];

const MOOD_PRESETS = [
  { id:"minimal_luxury", name:"Tối giản Sang trọng", en:"Minimal Luxury", kw:"dark, gold, premium", colors:["#1A1A2E","#16213E","#C0A062","#F5F0E8","#0F3460"] },
  { id:"modern_active", name:"Hiện đại Năng động", en:"Modern Active", kw:"sporty, clean", colors:["#2D3436","#636E72","#00B894","#FDCB6E","#F8F9FA"] },
  { id:"soft_pastel", name:"Pastel Dịu dàng", en:"Soft Pastel", kw:"gentle, warm", colors:["#DFE6E9","#B2BEC3","#FFEAA7","#FAB1A0","#81ECEC"] },
  { id:"scandinavian", name:"Bắc Âu", en:"Scandinavian", kw:"white, wood", colors:["#FAFAFA","#E8DDD0","#B8B0A2","#6B705C","#3A3A3A"] },
  { id:"neo_classic", name:"Tân Cổ điển", en:"Neo Classic", kw:"burgundy, rich", colors:["#2C1810","#8B0000","#1B3A5C","#C0A062","#F5F0E8"] },
  { id:"tropical_fresh", name:"Nhiệt đới", en:"Tropical Fresh", kw:"green, bright", colors:["#00B894","#00CEC9","#FFEAA7","#FAB1A0","#FFFFFF"] },
  { id:"urban_tech", name:"Đô thị Công nghệ", en:"Urban Tech", kw:"grey, blue", colors:["#2D3436","#636E72","#0984E3","#74B9FF","#DFE6E9"] },
  { id:"earth_organic", name:"Hữu cơ Tự nhiên", en:"Earth Organic", kw:"brown, earthy", colors:["#5D4037","#8D6E63","#D7CCC8","#A1887F","#EFEBE9"] },
];

const COLOR_GROUPS = [
  { id:"dark", name:"🖤 Tối", colors:[
    {hex:"#0A0A0A",name:"Jet Black",vn:"Đen tuyền"},{hex:"#1A1A2E",name:"Midnight Blue",vn:"Xanh đêm"},
    {hex:"#16213E",name:"Deep Navy",vn:"Navy đậm"},{hex:"#2C3E50",name:"Dark Slate",vn:"Xám đá"},
    {hex:"#1B1B2F",name:"Space Black",vn:"Đen vũ trụ"},{hex:"#0F3460",name:"Royal Blue",vn:"Xanh hoàng gia"},
    {hex:"#2C1810",name:"Dark Walnut",vn:"Óc chó đen"},{hex:"#1A3C40",name:"Deep Teal",vn:"Teal đậm"},
    {hex:"#2D132C",name:"Dark Plum",vn:"Mận đậm"},{hex:"#1C1C1C",name:"Onyx",vn:"Mã não"},
  ]},
  { id:"brown", name:"🤎 Nâu ấm", colors:[
    {hex:"#5D4037",name:"Espresso",vn:"Cà phê"},{hex:"#8D6E63",name:"Mocha",vn:"Mocha"},
    {hex:"#8B4513",name:"Saddle Brown",vn:"Nâu yên ngựa"},{hex:"#A0522D",name:"Sienna",vn:"Nâu đất"},
    {hex:"#6F4E37",name:"Coffee",vn:"Coffee"},{hex:"#C19A6B",name:"Camel",vn:"Lạc đà"},
    {hex:"#D2691E",name:"Chocolate",vn:"Sôcôla"},{hex:"#BC8F8F",name:"Rosewood",vn:"Hồng gỗ"},
    {hex:"#8B7355",name:"Cognac",vn:"Cognac"},
  ]},
  { id:"grey", name:"🩶 Xám", colors:[
    {hex:"#333333",name:"Charcoal",vn:"Than chì"},{hex:"#555555",name:"Graphite",vn:"Graphite"},
    {hex:"#636E72",name:"Storm Grey",vn:"Xám bão"},{hex:"#808080",name:"Pewter",vn:"Thiếc"},
    {hex:"#95A5A6",name:"Concrete",vn:"Bê tông"},{hex:"#B2BEC3",name:"Silver",vn:"Bạc"},
    {hex:"#BDC3C7",name:"Cloud",vn:"Mây"},{hex:"#D5D8DC",name:"Dove",vn:"Bồ câu"},
    {hex:"#778899",name:"Slate",vn:"Đá phiến"},
  ]},
  { id:"white", name:"⬜ Trắng & Kem", colors:[
    {hex:"#FFFFFF",name:"Pure White",vn:"Trắng tinh"},{hex:"#FAFAFA",name:"Snow",vn:"Tuyết"},
    {hex:"#F5F0E8",name:"Cream",vn:"Kem"},{hex:"#F8F1E4",name:"Ivory",vn:"Ngà"},
    {hex:"#E8DDD0",name:"Warm Sand",vn:"Cát ấm"},{hex:"#D7CCC8",name:"Latte",vn:"Latte"},
    {hex:"#EFEBE9",name:"Eggshell",vn:"Vỏ trứng"},{hex:"#FFF8E7",name:"Vanilla",vn:"Vani"},
  ]},
  { id:"pastel", name:"🩵 Pastel", colors:[
    {hex:"#FAD4D8",name:"Blush Pink",vn:"Hồng phấn"},{hex:"#AEC6CF",name:"Baby Blue",vn:"Xanh baby"},
    {hex:"#B2D8B2",name:"Sage Green",vn:"Xanh xô thơm"},{hex:"#E6E6FA",name:"Lavender",vn:"Oải hương"},
    {hex:"#FFEAA7",name:"Butter",vn:"Bơ"},{hex:"#FAB1A0",name:"Peach",vn:"Đào"},
    {hex:"#81ECEC",name:"Aqua",vn:"Xanh ngọc"},{hex:"#DFE6E9",name:"Ice",vn:"Băng"},
    {hex:"#FDCB6E",name:"Marigold",vn:"Vạn thọ"},{hex:"#C8E6C9",name:"Mint Cream",vn:"Bạc hà"},
  ]},
  { id:"vibrant", name:"🟢 Tươi sáng", colors:[
    {hex:"#00B894",name:"Emerald",vn:"Ngọc lục"},{hex:"#00CEC9",name:"Turquoise",vn:"Ngọc lam"},
    {hex:"#0984E3",name:"Ocean Blue",vn:"Xanh biển"},{hex:"#6C5CE7",name:"Purple Heart",vn:"Tím"},
    {hex:"#E17055",name:"Terracotta",vn:"Đất nung"},{hex:"#D63031",name:"Cherry Red",vn:"Đỏ cherry"},
    {hex:"#8B0000",name:"Burgundy",vn:"Rượu vang"},{hex:"#E84393",name:"Hot Pink",vn:"Hồng nóng"},
    {hex:"#2ECC71",name:"Leaf Green",vn:"Xanh lá"},{hex:"#F39C12",name:"Amber",vn:"Hổ phách"},
  ]},
  { id:"accent", name:"✨ Accent", colors:[
    {hex:"#C0A062",name:"Gold",vn:"Vàng gold"},{hex:"#B76E79",name:"Rose Gold",vn:"Vàng hồng"},
    {hex:"#B8860B",name:"Dark Gold",vn:"Vàng đậm"},{hex:"#CD853F",name:"Copper",vn:"Đồng"},
    {hex:"#C0C0C0",name:"Silver Chrome",vn:"Bạc chrome"},{hex:"#AAA9AD",name:"Brushed Steel",vn:"Thép xước"},
  ]},
];

const ADDON_GROUPS = [
  { id:"smart", name:"An toàn Thông minh", icon:"🛡️", items:[
    {id:"AO101",name:"SensorSafe Clip (Bluetooth)",en:"Smart Safety Clip",cn:"智能安全夹",desc:"Kết nối app, cảnh báo bé tự mở khóa, nhiệt độ, bé bị bỏ quên",attach:"Gắn dây đai",cost:"$$"},
    {id:"AO102",name:"Cảm biến nhiệt độ đệm",en:"Seat Temp Sensor",cn:"座椅温度传感器",desc:"Hiển thị nhiệt độ trên app, quan trọng cho ĐNA",attach:"Gắn rời đệm",cost:"$$"},
    {id:"AO103",name:"Đèn LED cảnh báo cửa",en:"Door Alert LED",cn:"开门警示LED灯",desc:"Sáng khi mở cửa xe ban đêm",attach:"Clip-on",cost:"$"},
    {id:"AO104",name:"Gương + Camera quan sát",en:"Baby Mirror + Camera",cn:"婴儿观察镜+摄像头",desc:"Gắn tựa đầu ghế trước, bản cao cấp có camera",attach:"Strap",cost:"$$$"},
    {id:"AO105",name:"Nhãn QR hướng dẫn ISOFIX",en:"ISOFIX QR Guide",cn:"ISOFIX二维码指南",desc:"Quét QR = video hướng dẫn lắp đặt",attach:"Label in",cost:"$"},
  ]},
  { id:"climate", name:"Thoáng mát & Khí hậu", icon:"❄️", items:[
    {id:"AO201",name:"Quạt mini USB kẹp ghế",en:"Clip-on USB Fan",cn:"夹式USB风扇",desc:"Quạt 360° gắn khung, sạc USB, 3 tốc độ",attach:"Clip-on",cost:"$$"},
    {id:"AO202",name:"Miếng lót gel thoáng mát",en:"Cooling Gel Pad",cn:"凉感凝胶坐垫",desc:"Giữ nhiệt thấp hơn 3-5°C",attach:"Đặt lên",cost:"$$"},
    {id:"AO203",name:"Lớp lót 3D Mesh thoáng khí",en:"3D Mesh Liner",cn:"3D网布内衬",desc:"Thay lót gốc, thoáng hơn",attach:"Đặt lên",cost:"$"},
    {id:"AO204",name:"Tấm che nắng UPF50+",en:"Extended Sun Canopy",cn:"加长遮阳篷",desc:"Che nắng mở rộng, gấp được",attach:"Clip-on",cost:"$"},
    {id:"AO205",name:"Tấm chắn nắng cửa sổ",en:"Window Sun Shade",cn:"车窗遮阳帘",desc:"Gắn cửa sổ cạnh ghế, chặn UV",attach:"Hút/kẹp",cost:"$"},
  ]},
  { id:"comfort", name:"Tiện ích cho Bé", icon:"👶", items:[
    {id:"AO301",name:"Đệm lót sơ sinh",en:"Newborn Insert",cn:"新生儿内垫",desc:"Đệm ôm sát cho bé 0-6 tháng",attach:"Đặt lên",cost:"$"},
    {id:"AO302",name:"Gối chống nghiêng đầu",en:"Head Support Pillow",cn:"防偏头枕",desc:"Gối chữ U giữ đầu bé khi ngủ",attach:"Đặt lên",cost:"$"},
    {id:"AO303",name:"Bọc dây đai mềm",en:"Harness Pads",cn:"安全带护垫",desc:"Vải mềm chống cọ xát cổ bé",attach:"Quấn quanh",cost:"$"},
    {id:"AO304",name:"Bọc khóa chống nóng",en:"Buckle Heat Cover",cn:"锁扣防烫套",desc:"Silicone bọc khóa kim loại",attach:"Bọc lên",cost:"$"},
    {id:"AO305",name:"Đệm chống rung",en:"Anti-vibration Pad",cn:"减震垫",desc:"Lót dưới đáy ghế, giảm rung",attach:"Đặt dưới",cost:"$"},
  ]},
  { id:"parent", name:"Tiện ích Phụ huynh", icon:"👨‍👩‍👧", items:[
    {id:"AO401",name:"Khay đựng bình",en:"Cup/Bottle Holder",cn:"杯架",desc:"Gắn bên hông, đựng bình sữa/nước",attach:"Clip-on",cost:"$"},
    {id:"AO402",name:"Túi đựng đồ bên hông",en:"Side Storage Bag",cn:"侧面储物袋",desc:"Túi vải may thêm, đựng tã/khăn",attach:"May liền",cost:"$"},
    {id:"AO403",name:"Tấm chống đá ghế",en:"Kick Mat",cn:"防踢垫",desc:"Bảo vệ lưng ghế trước khỏi giày bé",attach:"Strap",cost:"$"},
    {id:"AO404",name:"Khung giữ Tablet",en:"Tablet Holder",cn:"平板支架",desc:"Gắn tựa đầu ghế trước, xem video",attach:"Strap",cost:"$$"},
    {id:"AO405",name:"Bàn ăn nhỏ (Snack Tray)",en:"Snack Tray",cn:"零食托盘",desc:"Khay gắn dây đai để bé ăn snack",attach:"Clip-on",cost:"$"},
  ]},
  { id:"travel", name:"Di chuyển & Bảo quản", icon:"✈️", items:[
    {id:"AO501",name:"Túi xách di chuyển",en:"Travel Bag",cn:"旅行收纳袋",desc:"Túi đựng ghế khi đi máy bay",attach:"Phụ kiện rời",cost:"$"},
    {id:"AO502",name:"Áo mưa ghế",en:"Rain Cover",cn:"防雨罩",desc:"Bọc chống nước khi mang ngoài trời",attach:"Phủ lên",cost:"$"},
    {id:"AO503",name:"Tấm lót bảo vệ ghế xe",en:"Car Seat Protector",cn:"汽车座椅保护垫",desc:"Lót dưới ghế, bảo vệ nệm xe ô tô",attach:"Đặt dưới",cost:"$"},
  ]},
  { id:"aesthetic", name:"Thẩm mỹ & Cá nhân hóa", icon:"🎨", items:[
    {id:"AO601",name:"Thêu tên bé",en:"Personalized Embroidery",cn:"个性化刺绣",desc:"Thêu tên bé lên tựa đầu hoặc dây đai",attach:"Thêu lên vải",cost:"$$"},
    {id:"AO602",name:"Charm trang trí Volden",en:"Decorative Charm",cn:"装饰挂件",desc:"Phụ kiện gắn khóa/dây đai, phong cách premium",attach:"Clip-on",cost:"$"},
    {id:"AO603",name:"Bộ vỏ bọc mùa/phong cách",en:"Seasonal Cover Set",cn:"季节性替换套",desc:"Vỏ bọc thay đổi theo mùa",attach:"Thay vỏ",cost:"$$"},
    {id:"AO604",name:"Decal phản quang Volden",en:"Reflective Decal",cn:"反光贴纸",desc:"Sticker phản quang logo, an toàn đêm",attach:"Dán lên",cost:"$"},
  ]},
];

const MATERIALS = [
  {id:"VL001",name:"Da PU mờ",en:"Matte PU Leather",cn:"哑光PU皮革",surface:"Mờ/Matte",cost:"$$",texture:"leather"},
  {id:"VL002",name:"Da PU bóng",en:"Glossy PU Leather",cn:"亮面PU皮革",surface:"Bóng/Glossy",cost:"$$$",texture:"leather-gloss"},
  {id:"VL003",name:"Vải Mesh thoáng",en:"Breathable Mesh",cn:"透气网布",surface:"Lỗ thoáng",cost:"$",texture:"mesh"},
  {id:"VL004",name:"Vải Cotton pha",en:"Cotton Blend",cn:"混纺棉布",surface:"Mềm/Soft",cost:"$",texture:"cotton"},
  {id:"VL005",name:"Vải Bamboo",en:"Bamboo Fiber",cn:"竹纤维面料",surface:"Mềm mịn",cost:"$$$",texture:"bamboo"},
  {id:"VL006",name:"Nhựa PP mờ",en:"Matte PP Plastic",cn:"哑光PP塑料",surface:"Mờ/Matte",cost:"$",texture:"plastic"},
  {id:"VL007",name:"Kim loại mạ đồng",en:"Brass Plated",cn:"镀铜金属",surface:"Bóng sáng",cost:"$$$",texture:"metal"},
  {id:"VL008",name:"Vải Suede giả",en:"Faux Suede",cn:"仿麂皮",surface:"Mịn/Soft",cost:"$$",texture:"suede"},
  {id:"VL009",name:"Vải Nylon chống nước",en:"Waterproof Nylon",cn:"防水尼龙",surface:"Trơn/Smooth",cost:"$",texture:"nylon"},
];

const PARTS = [
  {id:"seat",name:"Đệm ngồi",en:"Seat Cushion"},
  {id:"back",name:"Tựa lưng",en:"Backrest"},
  {id:"headrest",name:"Tựa đầu",en:"Headrest"},
  {id:"harness",name:"Dây đai",en:"Harness Pads"},
  {id:"side",name:"Thành bên",en:"Side Wings"},
  {id:"trim",name:"Viền trang trí",en:"Trim / Accent"},
];

// ====================== STEP COMPONENTS ======================

function StepWelcome({ project, update, goTo }) {
  const [name, setName] = useState(project.name || "");
  const [type, setType] = useState(project.type || "carseat");
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(project.apiKey || "");
  const done = () => { if (name) { update({ name, type, apiKey, step0: true }); goTo(1); } };
  return (
    <div className="sc">
      <div className="welcome-hero">
        <div className="hero-badge">v2.0</div>
        <div className="hero-title">VOLDEN</div>
        <div className="hero-sub">Product Development Hub</div>
      </div>
      <div className="sl">Loại sản phẩm</div>
      <div className="type-grid">
        {PRODUCT_TYPES.map(t => (
          <div key={t.id} onClick={() => setType(t.id)} className={`type-card ${type === t.id ? 'type-on' : ''}`}>
            <span className="type-icon">{t.icon}</span>
            <span className="type-name">{t.name}</span>
          </div>
        ))}
      </div>
      <div className="sl" style={{marginTop:14}}>Tên sản phẩm / biến thể</div>
      <input className="inp" placeholder="VD: X100 Midnight Gold" value={name} onChange={e => setName(e.target.value)} />
      <div className="settings-toggle" onClick={() => setShowSettings(!showSettings)}>
        <span>⚙️ Cài đặt API</span><span>{showSettings ? '▼' : '▶'}</span>
      </div>
      {showSettings && (
        <div className="box" style={{marginTop:6}}>
          <div className="sl">OpenAI API Key</div>
          <input className="inp" type="password" placeholder="sk-..." value={apiKey} onChange={e => setApiKey(e.target.value)} />
          <div style={{fontSize:9,color:'#666',marginTop:2}}>Cần cho AI phân tích vùng sản phẩm. Key chỉ lưu trong phiên, không gửi đi đâu.</div>
        </div>
      )}
      <button className="pb" disabled={!name} onClick={done}>🚀 Bắt đầu dự án</button>
    </div>
  );
}

function StepBase({ project, update, goTo }) {
  const [models, setModels] = useState(project.baseModels || []);
  const [newName, setNewName] = useState("");
  const [imgs, setImgs] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [selId, setSelId] = useState(project.selectedBase || null);
  const fileRef = useRef(null);
  const processFiles = (files) => { Array.from(files).forEach(f => { if(f.type.startsWith('image/')){const r=new FileReader();r.onload=e=>setImgs(p=>[...p,{data:e.target.result,name:f.name}]);r.readAsDataURL(f);} }); };
  const addModel = () => { if(!newName||imgs.length===0) return; const m={id:Date.now()+"",name:newName,images:imgs}; const u=[...models,m]; setModels(u); setNewName(""); setImgs([]); update({baseModels:u}); };
  const removeImg = (i) => setImgs(p => p.filter((_,j) => j!==i));
  const done = () => { if(selId){ update({selectedBase:selId,step1:true}); goTo(2); } };
  return (
    <div className="sc">
      <div className="tip-box">📦 Upload ảnh nhà máy 1 lần, dùng mãi cho mọi biến thể.</div>
      {models.map(m => (
        <div key={m.id} onClick={()=>setSelId(m.id)} className={`card ${selId===m.id?'card-on':''}`}>
          <div className="card-row"><div className="card-title">{m.name}</div>{selId===m.id&&<span className="check">✓</span>}</div>
          <div className="img-grid">{m.images.slice(0,4).map((img,i)=><div key={i} className="img-thumb-wrap"><img src={img.data} className="img-thumb" alt="" /></div>)}</div>
          <div className="card-meta">{m.images.length} ảnh</div>
        </div>
      ))}
      <div className="box">
        <div className="sl">+ Thêm Model mới</div>
        <input className="inp" placeholder="Tên model (VD: X100 Pro)" value={newName} onChange={e=>setNewName(e.target.value)} />
        <div className={`drop-zone ${dragging?'dz-active':''}`}
          onDrop={e=>{e.preventDefault();setDragging(false);processFiles(e.dataTransfer.files);}}
          onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)}
          onPaste={e=>{const it=e.clipboardData?.items;if(it)for(let i=0;i<it.length;i++)if(it[i].type.startsWith('image/')){e.preventDefault();processFiles([it[i].getAsFile()]);return;}}}
          onClick={()=>fileRef.current?.click()} tabIndex={0}>
          <input ref={fileRef} type="file" accept="image/*" multiple style={{display:'none'}} onChange={e=>{processFiles(e.target.files);e.target.value='';}} />
          <div className="dz-icon">{dragging?'📥':'📸'}</div>
          <div className="dz-text">{dragging?'Thả ảnh...':'Kéo thả, bấm chọn, hoặc Ctrl+V'}</div>
          <div className="dz-hint">Ảnh 3/4 phía trước (nền trắng) là quan trọng nhất</div>
        </div>
        {imgs.length>0&&<div className="img-grid" style={{marginTop:8}}>
          {imgs.map((img,i)=><div key={i} className="img-thumb-wrap"><img src={img.data} className="img-thumb" alt="" /><button className="img-rm" onClick={e=>{e.stopPropagation();removeImg(i);}}>✕</button></div>)}
        </div>}
        {newName && imgs.length>0 && <button className="ab" onClick={addModel} style={{marginTop:8}}>✅ Lưu model &quot;{newName}&quot;</button>}
      </div>
      <button className="pb" disabled={!selId} onClick={done}>📦 Chọn base → Moodboard</button>
      {selId && project.apiKey && (
        <div className="box" style={{marginTop:10}}>
          <div className="sl">🤖 AI phân tích vùng</div>
          <div style={{fontSize:10,color:'#888',marginBottom:6}}>AI sẽ tự nhận diện các bộ phận (đệm, tựa lưng, tựa đầu...) trên ảnh.</div>
          <button className="ab" onClick={async()=>{
            const model = models.find(m=>m.id===selId);
            if(!model?.images?.[0]) return;
            try{
              const resp = await fetch('https://api.openai.com/v1/chat/completions',{
                method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+project.apiKey},
                body:JSON.stringify({model:'gpt-4o',messages:[{role:'user',content:[
                  {type:'image_url',image_url:{url:model.images[0].data}},
                  {type:'text',text:'Analyze this baby car seat image. Identify the main visual regions/parts that can be customized (seat cushion, backrest, headrest, harness pads, side wings, trim/accent). For each region, estimate its approximate position as percentage from top-left (x%, y%, width%, height%). Return JSON array: [{id, name_en, name_vn, x, y, w, h}]. Only return the JSON, no other text.'}
                ]}],max_tokens:800})
              });
              const data = await resp.json();
              const text = data.choices?.[0]?.message?.content||'';
              const jsonMatch = text.match(/\[[\s\S]*\]/);
              if(jsonMatch){
                const zones = JSON.parse(jsonMatch[0]);
                update({aiZones:zones});
                alert('✅ AI đã nhận diện '+zones.length+' vùng! Dữ liệu sẽ dùng trong Configurator.');
              } else { alert('AI trả về dữ liệu không hợp lệ. Thử lại.'); }
            }catch(e){ alert('Lỗi: '+e.message); }
          }}>🔍 Phân tích ảnh bằng AI</button>
          {project.aiZones && <div style={{marginTop:6,fontSize:10,color:'#00B894'}}>✅ Đã nhận diện {project.aiZones.length} vùng: {project.aiZones.map(z=>z.name_vn||z.name_en).join(', ')}</div>}
        </div>
      )}
    </div>
  );
}

function StepMoodboard({ project, update, goTo }) {
  const [selected, setSelected] = useState(project.moodPresets || []);
  const [imgs, setImgs] = useState(project.moodImages || []);
  const [notes, setNotes] = useState(project.moodNotes || "");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);
  const toggle = id => setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s,id]);
  const processFiles = (files) => { Array.from(files).forEach(f => { if(f.type.startsWith('image/')){const r=new FileReader();r.onload=e=>setImgs(p=>[...p,{data:e.target.result,name:f.name}]);r.readAsDataURL(f);} }); };
  const done = () => { update({moodPresets:selected,moodImages:imgs,moodNotes:notes,step2:true}); goTo(3); };
  return (
    <div className="sc">
      <div className="tip-box">💡 Chọn preset + upload ảnh cảm hứng. Mọi thứ kết hợp thành moodboard.</div>
      <div className="sl">Chọn phong cách (nhiều lựa chọn)</div>
      {MOOD_PRESETS.map(m=>(
        <div key={m.id} onClick={()=>toggle(m.id)} className={`card ${selected.includes(m.id)?'card-on':''}`}>
          <div className="card-row"><div><div className="card-title">{m.name}</div><div className="card-sub">{m.en}</div></div>{selected.includes(m.id)&&<span className="check">✓</span>}</div>
          <div className="colors">{m.colors.map((c,i)=><div key={i} className="swatch" style={{background:c}} />)}</div>
          <div className="card-meta">{m.kw}</div>
        </div>
      ))}
      <div className="box" style={{marginTop:14}}>
        <div className="sl">Ảnh tham khảo</div>
        <div className={`drop-zone ${dragging?'dz-active':''}`}
          onDrop={e=>{e.preventDefault();setDragging(false);processFiles(e.dataTransfer.files);}}
          onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)}
          onPaste={e=>{const it=e.clipboardData?.items;if(it)for(let i=0;i<it.length;i++)if(it[i].type.startsWith('image/')){e.preventDefault();processFiles([it[i].getAsFile()]);return;}}}
          onClick={()=>fileRef.current?.click()} tabIndex={0}>
          <input ref={fileRef} type="file" accept="image/*" multiple style={{display:'none'}} onChange={e=>{processFiles(e.target.files);e.target.value='';}} />
          <div className="dz-icon">{dragging?'📥':'🖼️'}</div>
          <div className="dz-text">{dragging?'Thả ảnh...':'Kéo thả, bấm chọn, hoặc Ctrl+V'}</div>
        </div>
        {imgs.length>0&&<div className="img-grid">{imgs.map((img,i)=><div key={i} className="img-thumb-wrap"><img src={img.data} className="img-thumb" alt="" /><button className="img-rm" onClick={()=>setImgs(p=>p.filter((_,j)=>j!==i))}>✕</button></div>)}</div>}
      </div>
      <div className="box" style={{marginTop:10}}><div className="sl">Ghi chú</div><textarea className="ta" rows={2} placeholder="VD: Muốn cảm giác sang, ấm..." value={notes} onChange={e=>setNotes(e.target.value)} /></div>
      <button className="pb" disabled={selected.length===0&&imgs.length===0} onClick={done}>💡 Xong Moodboard → Bảng màu</button>
    </div>
  );
}

function StepPalette({ project, update, goTo }) {
  const presets = (project.moodPresets||[]).map(id=>MOOD_PRESETS.find(m=>m.id===id)).filter(Boolean);
  const palettes = presets.length>0 ? presets : MOOD_PRESETS.slice(0,3);
  const [sel, setSel] = useState(project.selectedPalette || null);
  const [extraColors, setExtraColors] = useState(project.extraColors || []);
  const [openGroup, setOpenGroup] = useState(null);
  const [custom, setCustom] = useState(project.customHex || "");
  const toggleExtra = (hex) => setExtraColors(p => p.includes(hex) ? p.filter(x=>x!==hex) : [...p,hex]);
  const done = () => { update({selectedPalette:sel,extraColors,customHex:custom,step3:true}); goTo(4); };
  return (
    <div className="sc">
      <div className="sl">Chọn concept chính</div>
      {palettes.map(p=>(
        <div key={p.id} onClick={()=>setSel(p.id)} className={`card ${sel===p.id?'card-on':''}`}>
          <div className="card-row"><div className="card-title">{p.name}</div>{sel===p.id&&<span className="check">✓</span>}</div>
          <div className="colors-lg">{p.colors.map((c,i)=><div key={i} className="swatch-lg-w"><div className="swatch-lg" style={{background:c}} /><span className="swatch-hex">{c}</span></div>)}</div>
        </div>
      ))}
      <div className="box" style={{marginTop:14}}>
        <div className="sl">Bảng màu ngành (70+ màu) — bấm nhóm để mở</div>
        {COLOR_GROUPS.map(g=>(
          <div key={g.id}>
            <div className="acc-head" onClick={()=>setOpenGroup(openGroup===g.id?null:g.id)}>
              <span>{g.name} ({g.colors.length})</span><span>{openGroup===g.id?'▼':'▶'}</span>
            </div>
            {openGroup===g.id&&<div className="acc-body"><div className="color-pick">{g.colors.map(c=>(
              <div key={c.hex} onClick={()=>toggleExtra(c.hex)} className={`cp-item ${extraColors.includes(c.hex)?'cp-on':''}`} title={`${c.name} / ${c.vn}`}>
                <div className="cp-dot" style={{background:c.hex}} /><div className="cp-name">{c.vn}</div>
              </div>
            ))}</div></div>}
          </div>
        ))}
        {extraColors.length>0&&<div style={{marginTop:8}}><div className="sl">Đã chọn thêm ({extraColors.length})</div><div className="colors">{extraColors.map(c=><div key={c} className="swatch" style={{background:c}} title={c} onClick={()=>toggleExtra(c)} />)}</div></div>}
      </div>
      <div className="box" style={{marginTop:10}}>
        <div className="sl">Tùy chỉnh HEX</div>
        <input className="inp" placeholder="VD: Đổi accent thành #D4AF37" value={custom} onChange={e=>setCustom(e.target.value)} />
      </div>
      <button className="pb" disabled={!sel} onClick={done}>🎨 Chốt bảng màu → Add-on</button>
    </div>
  );
}

function StepAddon({ project, update, goTo }) {
  const [selected, setSelected] = useState(project.selectedAddons || []);
  const [openGroup, setOpenGroup] = useState(null);
  const [customs, setCustoms] = useState(project.customAddons || []);
  const [showAdd, setShowAdd] = useState(false);
  const [ca, setCa] = useState({name:"",en:"",cn:"",desc:"",attach:"",cost:"$"});
  const toggle = (id) => setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s,id]);
  const addCustom = () => { if(ca.name){ setCustoms(p=>[...p,{...ca,id:"CU"+Date.now()}]); setCa({name:"",en:"",cn:"",desc:"",attach:"",cost:"$"}); setShowAdd(false); } };
  const removeCustom = (id) => { setCustoms(p=>p.filter(c=>c.id!==id)); setSelected(s=>s.filter(x=>x!==id)); };
  const done = () => { update({selectedAddons:selected,customAddons:customs,step4:true}); goTo(5); };
  const totalSelected = selected.length;
  return (
    <div className="sc">
      <div className="tip-box">🔧 27 add-on + tự thêm. Tất cả KHÔNG cần khuôn mới. Đã chọn: <b>{totalSelected}</b></div>
      {ADDON_GROUPS.map(g => {
        const groupSel = g.items.filter(i => selected.includes(i.id)).length;
        return (
          <div key={g.id} className="acc-group">
            <div className="acc-head" onClick={()=>setOpenGroup(openGroup===g.id?null:g.id)}>
              <span>{g.icon} {g.name} ({g.items.length})</span>
              <span className="acc-right">{groupSel>0&&<span className="acc-badge">{groupSel}</span>}{openGroup===g.id?'▼':'▶'}</span>
            </div>
            {openGroup===g.id&&<div className="acc-body">
              {g.items.map(item=>(
                <div key={item.id} className={`addon-item ${selected.includes(item.id)?'addon-on':''}`} onClick={()=>toggle(item.id)}>
                  <div className="addon-check">{selected.includes(item.id)?'✓':''}</div>
                  <div className="addon-info">
                    <div className="addon-name">{item.name}</div>
                    <div className="addon-sub">{item.en} · {item.cn}</div>
                    <div className="addon-desc">{item.desc}</div>
                    <div className="addon-tags"><span className="addon-tag">{item.attach}</span><span className="addon-cost">{item.cost}</span></div>
                  </div>
                </div>
              ))}
            </div>}
          </div>
        );
      })}
      {customs.length>0&&<div className="box" style={{marginTop:10}}>
        <div className="sl">Add-on tùy chỉnh</div>
        {customs.map(c=>(
          <div key={c.id} className={`addon-item ${selected.includes(c.id)?'addon-on':''}`}>
            <div className="addon-check" onClick={()=>toggle(c.id)}>{selected.includes(c.id)?'✓':''}</div>
            <div className="addon-info" onClick={()=>toggle(c.id)}><div className="addon-name">{c.name}</div><div className="addon-sub">{c.en}</div></div>
            <button className="x-btn" onClick={()=>removeCustom(c.id)}>✕</button>
          </div>
        ))}
      </div>}
      {!showAdd?<button className="ab" onClick={()=>setShowAdd(true)} style={{marginTop:10}}>+ Thêm add-on tùy chỉnh</button>:
        <div className="box" style={{marginTop:10}}>
          <div className="sl">Add-on mới</div>
          <input className="inp" placeholder="Tên (VD: Đèn LED đọc sách)" value={ca.name} onChange={e=>setCa({...ca,name:e.target.value})} />
          <input className="inp" placeholder="Tên EN" value={ca.en} onChange={e=>setCa({...ca,en:e.target.value})} />
          <input className="inp" placeholder="Tên CN (nếu có)" value={ca.cn} onChange={e=>setCa({...ca,cn:e.target.value})} />
          <input className="inp" placeholder="Mô tả" value={ca.desc} onChange={e=>setCa({...ca,desc:e.target.value})} />
          <input className="inp" placeholder="Cách gắn (VD: Clip-on)" value={ca.attach} onChange={e=>setCa({...ca,attach:e.target.value})} />
          <div className="row-btns"><button className="ab" onClick={addCustom}>✅ Thêm</button><button className="ab" onClick={()=>setShowAdd(false)}>Hủy</button></div>
        </div>
      }
      <button className="pb" onClick={done}>🔧 Xong Add-on → Vật liệu</button>
    </div>
  );
}

function StepMaterial({ project, update, goTo }) {
  const [matMap, setMatMap] = useState(project.materialMap || {});
  const [openPart, setOpenPart] = useState(null);
  const [openColorGroup, setOpenColorGroup] = useState(null);
  const paletteColors = [];
  const selPal = MOOD_PRESETS.find(m=>m.id===project.selectedPalette);
  if(selPal) paletteColors.push(...selPal.colors);
  if(project.extraColors) paletteColors.push(...project.extraColors);
  const setMat = (partId, matId) => setMatMap(p=>({...p,[partId]:{...p[partId],matId}}));
  const setColor = (partId, color) => setMatMap(p=>({...p,[partId]:{...p[partId],color}}));
  const done = () => { update({materialMap:matMap,step5:true}); goTo(6); };
  return (
    <div className="sc">
      <div className="tip-box">🧵 Chọn vật liệu + màu cho từng bộ phận. Bấm bộ phận để mở.</div>
      {PARTS.map(p => {
        const m = matMap[p.id] || {};
        const matObj = MATERIALS.find(x=>x.id===m.matId);
        const isOpen = openPart === p.id;
        return (
          <div key={p.id} className="acc-group">
            <div className="acc-head" onClick={()=>setOpenPart(isOpen?null:p.id)}>
              <span>{p.name} / {p.en}</span>
              <span className="acc-right">
                {m.matId && m.color && <><div className="mini-swatch" style={{background:m.color}} /><span className="acc-done">✓</span></>}
                {isOpen?'▼':'▶'}
              </span>
            </div>
            {isOpen&&<div className="acc-body">
              <div className="sl" style={{fontSize:11}}>Vật liệu</div>
              <div className="mat-grid">{MATERIALS.map(mat=>(
                <div key={mat.id} onClick={()=>setMat(p.id,mat.id)} className={`mat-card ${m.matId===mat.id?'mat-on':''}`}>
                  <div className="mat-name">{mat.name}</div><div className="mat-sub">{mat.en}</div><div className="mat-cost">{mat.cost}</div>
                </div>
              ))}</div>
              <div className="sl" style={{fontSize:11,marginTop:10}}>Màu sắc</div>
              {paletteColors.length>0&&<div style={{marginBottom:6}}><div style={{fontSize:10,color:'#888',marginBottom:4}}>Từ concept</div><div className="colors">{paletteColors.map((c,i)=><div key={i} className={`swatch ${m.color===c?'swatch-on':''}`} style={{background:c}} onClick={()=>setColor(p.id,c)} />)}</div></div>}
              {COLOR_GROUPS.map(g=>(
                <div key={g.id}>
                  <div className="mini-acc" onClick={()=>setOpenColorGroup(openColorGroup===g.id+p.id?null:g.id+p.id)}><span style={{fontSize:10}}>{g.name}</span><span style={{fontSize:9}}>{openColorGroup===g.id+p.id?'▼':'▶'}</span></div>
                  {openColorGroup===g.id+p.id&&<div className="colors" style={{marginBottom:6}}>{g.colors.map(c=><div key={c.hex} className={`swatch ${m.color===c.hex?'swatch-on':''}`} style={{background:c.hex}} title={c.vn} onClick={()=>setColor(p.id,c.hex)} />)}</div>}
                </div>
              ))}
            </div>}
          </div>
        );
      })}
      <button className="pb" onClick={done}>🧵 Xong vật liệu → Configurator</button>
    </div>
  );
}

function StepConfig({ project, update, goTo }) {
  const [variants, setVariants] = useState(project.variants || [{ id: "A", name: "Phiên bản A", matMap: project.materialMap || {} }]);
  const [activeVar, setActiveVar] = useState(0);
  const [activePart, setActivePart] = useState(null);
  const baseModel = (project.baseModels || []).find(m => m.id === project.selectedBase);
  const baseImg = baseModel?.images?.[0]?.data;

  const updateVarMat = (partId, key, val) => {
    setVariants(p => p.map((v, i) => i === activeVar ? { ...v, matMap: { ...v.matMap, [partId]: { ...v.matMap[partId], [key]: val } } } : v));
  };

  const addVariant = () => {
    const newId = String.fromCharCode(65 + variants.length);
    setVariants(p => [...p, { id: newId, name: `Phiên bản ${newId}`, matMap: { ...variants[activeVar].matMap } }]);
    setActiveVar(variants.length);
  };

  const currentMat = variants[activeVar]?.matMap || {};
  const paletteColors = [];
  const selPal = MOOD_PRESETS.find(m=>m.id===project.selectedPalette);
  if(selPal) paletteColors.push(...selPal.colors);
  if(project.extraColors) paletteColors.push(...project.extraColors);

  const done = () => { update({ variants, configDone: true, step6: true, materialMap: variants[activeVar].matMap }); goTo(7); };

  return (
    <div className="sc">
      <div className="tip-box">✨ Bấm vùng trên ảnh → chọn vải/màu → xem trực quan. Tạo nhiều phiên bản để so sánh.</div>
      <div className="var-tabs">
        {variants.map((v, i) => (
          <div key={v.id} onClick={() => setActiveVar(i)} className={`var-tab ${i === activeVar ? 'var-tab-on' : ''}`}>{v.name}</div>
        ))}
        {variants.length < 5 && <div className="var-tab var-tab-add" onClick={addVariant}>+</div>}
      </div>
      <div className="config-area">
        {baseImg ? (
          <div className="config-img-wrap">
            <img src={baseImg} className="config-img" alt="Base" />
            {/* AI Zone labels */}
            {project.aiZones && project.aiZones.map((z,i) => {
              const m = currentMat[z.id] || currentMat[PARTS[i]?.id] || {};
              return (
                <div key={i} className="config-zone-label" style={{
                  left: z.x+'%', top: z.y+'%', width: z.w+'%', height: z.h+'%',
                  background: m.color ? m.color+'60' : 'rgba(0,0,0,0.3)',
                }} onClick={() => setActivePart(PARTS[i]?.id || z.id)}>
                  {z.name_vn || z.name_en}
                </div>
              );
            })}
            {/* Fallback: show color zones if no AI zones */}
            {!project.aiZones && (
              <div className="config-overlay">
                {PARTS.map(p => {
                  const m = currentMat[p.id] || {};
                  return m.color ? (
                    <div key={p.id} className="config-zone" style={{ background: m.color + '80' }} onClick={() => setActivePart(activePart === p.id ? null : p.id)}>
                      <span className="config-label">{p.name}</span>
                    </div>
                  ) : null;
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="config-placeholder">
            <div style={{fontSize:48,marginBottom:8}}>🪑</div>
            <div>Upload ảnh ở Bước 1 để xem configurator trực quan</div>
          </div>
        )}
        <div className="config-parts">
          <div className="sl">Bộ phận — bấm để chỉnh</div>
          {PARTS.map(p => {
            const m = currentMat[p.id] || {};
            const matObj = MATERIALS.find(x => x.id === m.matId);
            const isOpen = activePart === p.id;
            return (
              <div key={p.id} className="config-part-wrap">
                <div className={`config-part-head ${isOpen ? 'cph-on' : ''}`} onClick={() => setActivePart(isOpen ? null : p.id)}>
                  <div className="cph-left">{m.color && <div className="mini-swatch" style={{ background: m.color }} />}<span>{p.name}</span></div>
                  <div className="cph-right">{matObj ? <span className="cph-mat">{matObj.name} <span style={{fontSize:8,color:'#C0A062'}}>{matObj.texture}</span></span> : <span className="cph-empty">Chưa chọn</span>}{isOpen ? '▼' : '▶'}</div>
                </div>
                {isOpen && (
                  <div className="config-part-body">
                    <div className="sl" style={{ fontSize: 10 }}>Vật liệu</div>
                    <div className="mat-grid-sm">{MATERIALS.map(mat => (
                      <div key={mat.id} onClick={() => updateVarMat(p.id, 'matId', mat.id)} className={`mat-chip ${m.matId === mat.id ? 'mat-chip-on' : ''}`}>{mat.name}</div>
                    ))}</div>
                    <div className="sl" style={{ fontSize: 10, marginTop: 8 }}>Màu</div>
                    {paletteColors.length > 0 && <div className="colors" style={{ marginBottom: 4 }}>{paletteColors.map((c, i) => <div key={i} className={`swatch ${m.color === c ? 'swatch-on' : ''}`} style={{ background: c }} onClick={() => updateVarMat(p.id, 'color', c)} />)}</div>}
                    <div className="colors">{COLOR_GROUPS.flatMap(g => g.colors).slice(0, 20).map(c => <div key={c.hex} className={`swatch ${m.color === c.hex ? 'swatch-on' : ''}`} style={{ background: c.hex }} onClick={() => updateVarMat(p.id, 'color', c.hex)} title={c.vn} />)}</div>
                    {m.matId && m.color && <button className="ab" style={{ marginTop: 6 }} onClick={() => updateVarMat(p.id, 'color', null)}>🔄 Reset vùng này</button>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button className="pb" onClick={done}>✨ Chốt thiết kế → AI Render</button>
    </div>
  );
}

function StepRender({ project, update, goTo }) {
  const [copied, setCopied] = useState(null);
  const matMap = project.materialMap || {};
  const selPal = MOOD_PRESETS.find(m=>m.id===project.selectedPalette);

  const genPrompt = (part) => {
    const m = matMap[part.id] || {};
    const mat = MATERIALS.find(x=>x.id===m.matId);
    if(!mat||!m.color) return null;
    return `Close-up product photo of a baby car seat ${part.en}.\nMaterial: ${mat.en} (${mat.surface}).\nColor: exact ${m.color} — do NOT shift this color.\nSurface: realistic ${mat.en} texture with natural grain/weave visible.\nLighting: neutral studio, no warm/cool cast.\nBackground: pure white #FFFFFF.\nCamera: straight-on, material fills 80% of frame.\nPurpose: manufacturing reference — color accuracy CRITICAL.\nNo text, no watermark, no logos.`;
  };

  const genFullPrompt = () => {
    const lines = PARTS.map(p=>{const m=matMap[p.id]||{};const mat=MATERIALS.find(x=>x.id===m.matId);return mat&&m.color?`- ${p.en}: ${mat.en} in ${m.color}`:null;}).filter(Boolean);
    return `Full product photo of Volden ${project.name||'Product'}, baby car seat.\nDesign: ${selPal?.en||'Custom'} concept.\nMaterials:\n${lines.join('\n')}\nStudio lighting, white background, 3/4 angle.\nPhotorealistic, manufacturing reference quality.\nRealistic material textures on every surface.\nNo text, no watermark, no logos.`;
  };

  const copy = (text, id) => { navigator.clipboard.writeText(text); setCopied(id); setTimeout(()=>setCopied(null),2000); };
  const done = () => { update({step7:true}); goTo(8); };

  return (
    <div className="sc">
      <div className="tip-box">🤖 Copy prompt → Mở ChatGPT → Dán → Nhận ảnh realistic</div>
      <div className="sl">Prompt tổng thể</div>
      <div className="prompt-box">
        <pre className="prompt-text">{genFullPrompt()}</pre>
        <button className="copy-btn" onClick={()=>copy(genFullPrompt(),'full')}>{copied==='full'?'✅ Đã copy':'📋 Copy'}</button>
      </div>
      <div className="sl" style={{marginTop:14}}>Prompt từng bộ phận</div>
      {PARTS.map(p=>{
        const prompt = genPrompt(p);
        if(!prompt) return <div key={p.id} className="prompt-empty">{p.name}: chưa chọn vật liệu/màu</div>;
        return (
          <div key={p.id} className="prompt-box">
            <div className="prompt-label">{p.name} / {p.en}</div>
            <pre className="prompt-text">{prompt}</pre>
            <button className="copy-btn" onClick={()=>copy(prompt,p.id)}>{copied===p.id?'✅ Đã copy':'📋 Copy'}</button>
          </div>
        );
      })}
      <button className="pb" onClick={done}>🤖 Xong Render → Figma</button>
    </div>
  );
}

function StepFigma({ project, update, goTo }) {
  const [link, setLink] = useState(project.figmaLink || "");
  const done = () => { update({figmaLink:link,step8:true}); goTo(9); };
  const steps = [
    "Mở Figma Desktop → Plugins → Development → Volden Product Hub",
    "Tab Setup: Nhập tên sản phẩm → Tạo 4 Pages tự động",
    "Tab Màu: Chọn concept → Tạo Color Styles",
    "Kéo ảnh nhà máy vào Page 1 (Bản vẽ gốc)",
    "Kéo ảnh AI Render vào Page 3 (Thiết kế chính)",
    "Dùng Plugin tạo Label Add-on + Chú thích vật liệu → Kéo đúng vị trí",
  ];
  return (
    <div className="sc">
      <div className="tip-box" style={{background:'rgba(225,112,85,0.06)',borderColor:'rgba(225,112,85,0.15)'}}>🖥️ Bước này cần Figma Desktop. 9/10 bước khác đều chạy trên mobile.</div>
      <div className="sl">Quy trình trong Figma</div>
      {steps.map((s,i)=><div key={i} className="figma-step"><span className="figma-num">{i+1}</span><span>{s}</span></div>)}
      <div className="box" style={{marginTop:14}}>
        <div className="sl">Link Figma file (nếu có)</div>
        <input className="inp" placeholder="https://figma.com/file/..." value={link} onChange={e=>setLink(e.target.value)} />
      </div>
      <button className="pb" onClick={done}>✏️ Xong Figma → Xuất tài liệu</button>
    </div>
  );
}

function StepExport({ project }) {
  const [copied, setCopied] = useState(false);
  const matMap = project.materialMap || {};
  const selPal = MOOD_PRESETS.find(m=>m.id===project.selectedPalette);
  const allAddons = [...ADDON_GROUPS.flatMap(g=>g.items),...(project.customAddons||[])];
  const selectedAddons = allAddons.filter(a=>(project.selectedAddons||[]).includes(a.id));

  const matLines = PARTS.map(p=>{const m=matMap[p.id]||{};const mat=MATERIALS.find(x=>x.id===m.matId);return mat&&m.color?`- ${p.name} (${p.en}): ${mat.name} (${mat.en} / ${mat.cn}), màu ${m.color}, bề mặt ${mat.surface}`:null;}).filter(Boolean);

  const exportText = `VOLDEN PRODUCT SPECIFICATION
═══════════════════════════════
Sản phẩm: ${project.name||'N/A'}
Loại: ${PRODUCT_TYPES.find(t=>t.id===project.type)?.name||'N/A'}
Concept: ${selPal?.name||'Custom'} (${selPal?.en||''})
Bảng màu: ${selPal?.colors?.join(', ')||'N/A'}
${project.extraColors?.length?'Màu bổ sung: '+project.extraColors.join(', '):''}
Figma: ${project.figmaLink||'N/A'}

VẬT LIỆU CHI TIẾT:
${matLines.join('\n')}

ADD-ON (${selectedAddons.length}):
${selectedAddons.map(a=>`- ${a.name} (${a.en} / ${a.cn||''}) — ${a.attach} — ${a.cost}`).join('\n')}

QUY TẮC SẢN XUẤT:
⚠️ KHÔNG làm khuôn mới. Dùng khuôn có sẵn.
Tùy biến: màu sắc, vật liệu bề mặt, và add-on theo spec trên.

───────────────────────────────
Hãy tạo tài liệu kỹ thuật SONG NGỮ ANH-TRUNG cho nhà máy OEM.
Bao gồm: trang bìa Volden, tổng quan, bảng màu (HEX + Pantone), bảng vật liệu, danh sách add-on kèm mô tả + vị trí gắn, ghi chú sản xuất, checklist QC.
Xuất Word + PDF.`;

  const copy = () => { navigator.clipboard.writeText(exportText); setCopied(true); setTimeout(()=>setCopied(false),3000); };

  return (
    <div className="sc">
      <div className="tip-box" style={{background:'rgba(0,184,148,0.06)',borderColor:'rgba(0,184,148,0.15)'}}>📋 Copy bản tổng hợp → Dán vào Claude → Nhận PDF song ngữ Anh-Trung</div>
      <div className="export-box">
        <pre className="export-text">{exportText}</pre>
      </div>
      <button className="pb" onClick={copy} style={{background:copied?'#00B894':'linear-gradient(135deg,#C0A062,#A8893F)'}}>{copied?'✅ Đã copy! Dán vào Claude':'📋 Copy toàn bộ'}</button>
    </div>
  );
}

// ====================== MAIN APP ======================

export default function VoldenHub() {
  const [step, setStep] = useState(0);
  const [project, setProject] = useState({});

  const update = (data) => setProject(p => ({ ...p, ...data }));
  const goTo = (s) => setStep(s);

  const renderStep = () => {
    switch (step) {
      case 0: return <StepWelcome project={project} update={update} goTo={goTo} />;
      case 1: return <StepBase project={project} update={update} goTo={goTo} />;
      case 2: return <StepMoodboard project={project} update={update} goTo={goTo} />;
      case 3: return <StepPalette project={project} update={update} goTo={goTo} />;
      case 4: return <StepAddon project={project} update={update} goTo={goTo} />;
      case 5: return <StepMaterial project={project} update={update} goTo={goTo} />;
      case 6: return <StepConfig project={project} update={update} goTo={goTo} />;
      case 7: return <StepRender project={project} update={update} goTo={goTo} />;
      case 8: return <StepFigma project={project} update={update} goTo={goTo} />;
      case 9: return <StepExport project={project} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'DM Sans',system-ui,sans-serif; background:#0A0A10; color:#E8E0D4; -webkit-font-smoothing:antialiased; }
        .app { max-width:480px; margin:0 auto; min-height:100dvh; position:relative; }
        .nav { position:sticky; top:0; z-index:100; background:rgba(10,10,16,0.92); backdrop-filter:blur(12px); border-bottom:1px solid rgba(255,255,255,0.04); }
        .nav-top { display:flex; justify-content:space-between; align-items:center; padding:10px 16px 6px; }
        .nav-brand { font-family:'Cormorant Garamond',serif; font-size:16px; color:#C0A062; letter-spacing:3px; font-weight:500; }
        .nav-step { font-size:10px; color:#666; }
        .progress { display:flex; gap:1px; padding:0 16px 8px; overflow-x:auto; -webkit-overflow-scrolling:touch; }
        .progress::-webkit-scrollbar { display:none; }
        .p-dot { flex-shrink:0; display:flex; flex-direction:column; align-items:center; gap:2px; padding:4px 6px; border-radius:6px; cursor:pointer; transition:all .15s; min-width:40px; }
        .p-dot:hover { background:rgba(255,255,255,0.03); }
        .p-dot-on { background:rgba(192,160,98,0.1); }
        .p-icon { font-size:14px; }
        .p-label { font-size:7px; color:#666; white-space:nowrap; }
        .p-dot-on .p-label { color:#C0A062; }
        .p-done .p-icon { opacity:0.5; }
        .p-done .p-label { color:#555; }
        .content { padding:16px; padding-bottom:100px; }
        .sc { animation:fadeIn .25s ease; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        /* Welcome */
        .welcome-hero { text-align:center; padding:30px 0 20px; }
        .hero-badge { display:inline-block; background:rgba(192,160,98,0.12); color:#C0A062; padding:3px 10px; border-radius:20px; font-size:10px; margin-bottom:8px; letter-spacing:1px; }
        .hero-title { font-family:'Cormorant Garamond',serif; font-size:38px; color:#C0A062; letter-spacing:8px; font-weight:300; }
        .hero-sub { font-size:11px; color:#888; letter-spacing:2px; margin-top:2px; }
        .type-grid { display:flex; gap:8px; }
        .type-card { flex:1; padding:14px 8px; border-radius:10px; border:1px solid rgba(255,255,255,0.06); text-align:center; cursor:pointer; transition:all .15s; }
        .type-card:hover { border-color:rgba(192,160,98,0.2); }
        .type-on { border-color:#C0A062; background:rgba(192,160,98,0.06); }
        .type-icon { display:block; font-size:22px; margin-bottom:4px; }
        .type-name { font-size:10px; color:#aaa; }
        .type-on .type-name { color:#C0A062; }

        /* Shared */
        .sl { font-size:12px; font-weight:600; color:#C0A062; margin-bottom:6px; letter-spacing:0.5px; }
        .inp { width:100%; padding:10px 12px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:8px; color:#E8E0D4; font-size:13px; outline:none; font-family:inherit; margin-bottom:6px; }
        .inp:focus { border-color:rgba(192,160,98,0.4); }
        .ta { width:100%; padding:10px 12px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:8px; color:#E8E0D4; font-size:12px; outline:none; resize:vertical; font-family:inherit; }
        .ta:focus { border-color:rgba(192,160,98,0.4); }
        .pb { width:100%; padding:14px; border:none; border-radius:10px; background:linear-gradient(135deg,#C0A062,#A8893F); color:#0A0A10; font-size:13px; font-weight:700; cursor:pointer; margin-top:16px; font-family:inherit; letter-spacing:0.5px; }
        .pb:disabled { opacity:0.3; cursor:default; }
        .ab { padding:8px 14px; border:1px solid rgba(192,160,98,0.25); background:transparent; border-radius:8px; color:#C0A062; font-size:11px; cursor:pointer; font-family:inherit; }
        .row-btns { display:flex; gap:8px; margin-top:8px; }
        .box { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:12px; }
        .tip-box { background:rgba(192,160,98,0.05); border:1px solid rgba(192,160,98,0.12); border-radius:8px; padding:10px 12px; font-size:11px; color:#bbb; line-height:1.5; margin-bottom:12px; }
        .card { border:1px solid rgba(255,255,255,0.06); border-radius:10px; padding:12px; margin-bottom:8px; cursor:pointer; transition:all .15s; }
        .card:hover { border-color:rgba(255,255,255,0.12); }
        .card-on { border-color:rgba(192,160,98,0.5); background:rgba(192,160,98,0.04); }
        .card-row { display:flex; justify-content:space-between; align-items:center; }
        .card-title { font-size:13px; font-weight:600; }
        .card-sub { font-size:10px; color:#888; margin-top:1px; }
        .card-meta { font-size:9px; color:#666; margin-top:6px; }
        .check { color:#C0A062; font-weight:700; font-size:16px; }
        .x-btn { background:none; border:none; color:#666; font-size:14px; cursor:pointer; padding:4px; }
        .colors { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
        .swatch { width:24px; height:24px; border-radius:6px; border:2px solid transparent; cursor:pointer; transition:all .1s; }
        .swatch:hover { transform:scale(1.15); }
        .swatch-on { border-color:#C0A062; box-shadow:0 0 0 1px #C0A062; }
        .colors-lg { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
        .swatch-lg-w { display:flex; flex-direction:column; align-items:center; gap:2px; }
        .swatch-lg { width:42px; height:42px; border-radius:8px; }
        .swatch-hex { font-size:8px; color:#888; font-family:monospace; }
        .mini-swatch { width:14px; height:14px; border-radius:4px; flex-shrink:0; }

        /* Drop zone */
        .drop-zone { border:2px dashed rgba(255,255,255,0.1); border-radius:10px; padding:20px 14px; text-align:center; cursor:pointer; transition:all .15s; outline:none; }
        .drop-zone:hover,.drop-zone:focus { border-color:rgba(192,160,98,0.3); }
        .dz-active { border-color:#C0A062; background:rgba(192,160,98,0.06); }
        .dz-icon { font-size:28px; margin-bottom:4px; }
        .dz-text { color:#999; font-size:11px; }
        .dz-hint { color:#555; font-size:9px; margin-top:3px; }
        .img-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(80px,1fr)); gap:6px; margin-top:6px; }
        .img-thumb-wrap { position:relative; border-radius:6px; overflow:hidden; border:1px solid rgba(255,255,255,0.06); }
        .img-thumb { width:100%; height:70px; object-fit:cover; display:block; }
        .img-rm { position:absolute; top:3px; right:3px; width:18px; height:18px; border-radius:50%; background:rgba(0,0,0,0.7); border:none; color:#fff; font-size:9px; cursor:pointer; display:flex; align-items:center; justify-content:center; }

        /* Accordion */
        .acc-group { margin-bottom:4px; }
        .acc-head { display:flex; justify-content:space-between; align-items:center; padding:10px 12px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:8px; cursor:pointer; font-size:12px; transition:all .1s; }
        .acc-head:hover { background:rgba(255,255,255,0.05); }
        .acc-right { display:flex; align-items:center; gap:6px; font-size:11px; color:#888; }
        .acc-badge { background:#C0A062; color:#0A0A10; font-size:9px; font-weight:700; padding:1px 6px; border-radius:10px; }
        .acc-done { color:#00B894; font-size:11px; }
        .acc-body { padding:8px 4px; animation:fadeIn .15s ease; }
        .mini-acc { display:flex; justify-content:space-between; padding:4px 8px; cursor:pointer; font-size:10px; color:#888; border-radius:4px; }
        .mini-acc:hover { background:rgba(255,255,255,0.03); }

        /* Addon */
        .addon-item { display:flex; gap:10px; padding:8px; border-radius:8px; cursor:pointer; transition:all .1s; border:1px solid transparent; margin-bottom:4px; }
        .addon-item:hover { background:rgba(255,255,255,0.02); }
        .addon-on { border-color:rgba(192,160,98,0.3); background:rgba(192,160,98,0.03); }
        .addon-check { width:20px; height:20px; border-radius:5px; border:2px solid rgba(255,255,255,0.15); display:flex; align-items:center; justify-content:center; font-size:10px; color:#C0A062; flex-shrink:0; margin-top:2px; }
        .addon-on .addon-check { background:#C0A062; border-color:#C0A062; color:#0A0A10; }
        .addon-info { flex:1; min-width:0; }
        .addon-name { font-size:12px; font-weight:500; }
        .addon-sub { font-size:9px; color:#888; margin-top:1px; }
        .addon-desc { font-size:10px; color:#777; margin-top:3px; line-height:1.4; }
        .addon-tags { display:flex; gap:6px; margin-top:4px; align-items:center; }
        .addon-tag { font-size:8px; background:rgba(255,255,255,0.05); padding:2px 6px; border-radius:4px; color:#aaa; }
        .addon-cost { font-size:10px; color:#C0A062; font-family:monospace; }

        /* Color picker */
        .color-pick { display:flex; flex-wrap:wrap; gap:4px; }
        .cp-item { display:flex; flex-direction:column; align-items:center; gap:2px; padding:4px; border-radius:6px; cursor:pointer; border:1px solid transparent; width:52px; }
        .cp-item:hover { background:rgba(255,255,255,0.03); }
        .cp-on { border-color:rgba(192,160,98,0.4); background:rgba(192,160,98,0.05); }
        .cp-dot { width:24px; height:24px; border-radius:6px; }
        .cp-name { font-size:7px; color:#888; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; }

        /* Material */
        .mat-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:4px; }
        .mat-card { padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.06); cursor:pointer; transition:all .1s; }
        .mat-card:hover { border-color:rgba(255,255,255,0.15); }
        .mat-on { border-color:#C0A062; background:rgba(192,160,98,0.05); }
        .mat-name { font-size:11px; font-weight:500; }
        .mat-sub { font-size:8px; color:#888; }
        .mat-cost { font-size:9px; color:#C0A062; margin-top:2px; }
        .mat-grid-sm { display:flex; flex-wrap:wrap; gap:4px; }
        .mat-chip { padding:5px 10px; border-radius:6px; border:1px solid rgba(255,255,255,0.08); font-size:10px; cursor:pointer; }
        .mat-chip:hover { border-color:rgba(255,255,255,0.2); }
        .mat-chip-on { border-color:#C0A062; background:rgba(192,160,98,0.08); color:#C0A062; }

        /* Configurator */
        .var-tabs { display:flex; gap:4px; margin-bottom:10px; }
        .var-tab { padding:6px 14px; border-radius:6px; font-size:11px; cursor:pointer; border:1px solid rgba(255,255,255,0.08); color:#888; }
        .var-tab-on { border-color:#C0A062; background:rgba(192,160,98,0.08); color:#C0A062; font-weight:600; }
        .var-tab-add { color:#555; }
        .config-area { }
        .config-img-wrap { position:relative; border-radius:10px; overflow:hidden; margin-bottom:12px; border:1px solid rgba(255,255,255,0.06); }
        .config-img { width:100%; display:block; }
        .config-overlay { position:absolute; inset:0; display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:4px; padding:10px; }
        .config-zone { padding:6px 10px; border-radius:6px; font-size:9px; cursor:pointer; backdrop-filter:blur(2px); border:1px solid rgba(255,255,255,0.2); }
        .config-label { color:#fff; font-weight:600; text-shadow:0 1px 3px rgba(0,0,0,0.5); }
        .config-placeholder { text-align:center; padding:40px 20px; background:rgba(255,255,255,0.02); border-radius:10px; border:1px dashed rgba(255,255,255,0.08); margin-bottom:12px; color:#666; font-size:12px; }
        .config-parts { }
        .config-part-wrap { margin-bottom:4px; }
        .config-part-head { display:flex; justify-content:space-between; align-items:center; padding:8px 10px; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:6px; cursor:pointer; font-size:12px; }
        .cph-on { border-color:rgba(192,160,98,0.3); }
        .cph-left { display:flex; align-items:center; gap:6px; }
        .cph-right { display:flex; align-items:center; gap:6px; color:#888; font-size:10px; }
        .cph-mat { font-size:9px; color:#aaa; }
        .cph-empty { font-size:9px; color:#555; }
        .config-part-body { padding:8px 6px; animation:fadeIn .15s ease; }

        /* Prompt */
        .prompt-box { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:8px; padding:10px; margin-bottom:8px; }
        .prompt-label { font-size:11px; font-weight:600; color:#C0A062; margin-bottom:4px; }
        .prompt-text { font-size:10px; color:#bbb; line-height:1.5; white-space:pre-wrap; word-break:break-word; font-family:'DM Sans',sans-serif; margin:0; }
        .prompt-empty { font-size:10px; color:#555; padding:4px 0; }
        .copy-btn { margin-top:6px; padding:6px 14px; background:rgba(192,160,98,0.1); border:1px solid rgba(192,160,98,0.25); border-radius:6px; color:#C0A062; font-size:10px; cursor:pointer; font-family:inherit; }

        /* Figma */
        .figma-step { display:flex; gap:10px; padding:8px 0; font-size:12px; border-bottom:1px solid rgba(255,255,255,0.03); }
        .figma-num { width:22px; height:22px; border-radius:50%; background:rgba(192,160,98,0.12); color:#C0A062; font-size:11px; font-weight:600; display:flex; align-items:center; justify-content:center; flex-shrink:0; }

        /* Export */
        .export-box { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:8px; padding:12px; max-height:400px; overflow-y:auto; }
        .export-text { font-size:10px; color:#bbb; line-height:1.6; white-space:pre-wrap; word-break:break-word; font-family:'DM Sans',sans-serif; margin:0; }

        @media(max-width:400px) { .hero-title{font-size:30px;} .type-grid{gap:4px;} .mat-grid{grid-template-columns:1fr;} }
        .settings-toggle{display:flex;justify-content:space-between;padding:8px 12px;border-radius:6px;border:1px solid rgba(255,255,255,.06);cursor:pointer;font-size:11px;color:#888;margin-top:10px}
        .settings-toggle:hover{background:rgba(255,255,255,.02)}
        .config-zone-label{position:absolute;padding:4px 8px;border-radius:4px;font-size:8px;font-weight:600;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);cursor:pointer;border:1.5px solid rgba(255,255,255,.3);transition:all .15s}
        .config-zone-label:hover{border-color:#C0A062;transform:scale(1.05)}
        .texture-overlay{position:absolute;border-radius:4px;pointer-events:none;mix-blend-mode:multiply;opacity:.6}
      `}</style>
      <div className="app">
        {step > 0 && (
          <nav className="nav">
            <div className="nav-top">
              <div className="nav-brand">VOLDEN</div>
              <div className="nav-step">{project.name || 'Dự án mới'}</div>
            </div>
            <div className="progress">
              {STEPS.map(s => (
                <div key={s.id} onClick={() => goTo(s.id)} className={`p-dot ${step === s.id ? 'p-dot-on' : ''} ${project['step' + s.id] ? 'p-done' : ''}`}>
                  <span className="p-icon">{s.icon}</span>
                  <span className="p-label">{s.title}</span>
                </div>
              ))}
            </div>
          </nav>
        )}
        <div className="content">{renderStep()}</div>
      </div>
    </>
  );
}
