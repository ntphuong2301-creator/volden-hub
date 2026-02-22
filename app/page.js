"use client";
import { useState, useRef } from "react";

const PRODUCT_TYPES = [
  { id: "carseat", name: "Ghế ô tô trẻ em", en: "Car Seat", icon: "🚗" },
  { id: "stroller", name: "Xe đẩy", en: "Stroller", icon: "👶" },
  { id: "highchair", name: "Ghế ăn dặm", en: "High Chair", icon: "🪑" },
];

const STEPS = [
  { id: 2, title: "Moodboard", icon: "💡", desc: "Tạo bảng cảm hứng" },
  { id: 3, title: "Bảng màu", icon: "🎨", desc: "Chốt concept & màu sắc" },
  { id: 4, title: "Add-on", icon: "🔧", desc: "Chọn phụ kiện bổ sung" },
  { id: 5, title: "Vật liệu", icon: "🧵", desc: "Chọn chất liệu" },
  { id: 6, title: "Render", icon: "✨", desc: "AI render texture" },
  { id: 7, title: "Figma", icon: "✏️", desc: "Thiết kế chi tiết" },
  { id: 8, title: "Tài liệu", icon: "📋", desc: "Xuất PDF nhà máy" },
];

const MOOD_PRESETS = [
  { id: "minimal_luxury", name: "Tối giản Sang trọng", en: "Minimal Luxury", keywords: "dark, gold accent, premium, European feel", colors: ["#1A1A2E", "#16213E", "#C0A062", "#F5F0E8", "#0F3460"] },
  { id: "modern_active", name: "Hiện đại Năng động", en: "Modern Active", keywords: "energetic, young, sporty, clean lines", colors: ["#2D3436", "#636E72", "#00B894", "#FDCB6E", "#F8F9FA"] },
  { id: "soft_pastel", name: "Pastel Dịu dàng", en: "Soft Pastel", keywords: "gentle, warm, soft tones, nurturing", colors: ["#DFE6E9", "#B2BEC3", "#FFEAA7", "#FAB1A0", "#81ECEC"] },
  { id: "scandinavian", name: "Bắc Âu Tối giản", en: "Scandinavian", keywords: "white, wood, natural, minimal", colors: ["#FAFAFA", "#E8DDD0", "#B8B0A2", "#6B705C", "#3A3A3A"] },
  { id: "neo_classic", name: "Tân Cổ điển", en: "Neo Classic", keywords: "timeless, burgundy, navy, rich", colors: ["#2C1810", "#8B0000", "#1B3A5C", "#C0A062", "#F5F0E8"] },
  { id: "tropical_fresh", name: "Nhiệt đới Tươi mát", en: "Tropical Fresh", keywords: "green, bright, SEA-inspired", colors: ["#00B894", "#00CEC9", "#FFEAA7", "#FAB1A0", "#FFFFFF"] },
  { id: "urban_tech", name: "Đô thị Công nghệ", en: "Urban Tech", keywords: "grey, blue accent, futuristic", colors: ["#2D3436", "#636E72", "#0984E3", "#74B9FF", "#DFE6E9"] },
  { id: "earth_organic", name: "Hữu cơ Tự nhiên", en: "Earth Organic", keywords: "brown, beige, earth tones", colors: ["#5D4037", "#8D6E63", "#D7CCC8", "#A1887F", "#EFEBE9"] },
];

const DEFAULT_ADDONS = [
  { id: "AO001", name: "Tấm che nắng mở rộng", en: "Extended Sun Canopy", cn: "加长遮阳篷", desc: "Clip-on, vải chống UV", cost: "$" },
  { id: "AO002", name: "Tấm chống đá ghế", en: "Kick Mat", cn: "防踢垫", desc: "Bảo vệ lưng ghế trước", cost: "$" },
  { id: "AO003", name: "Khay đựng bình", en: "Cup/Bottle Holder", cn: "杯架", desc: "Gắn bên hông ghế", cost: "$" },
  { id: "AO004", name: "Túi đựng đồ bên hông", en: "Side Storage", cn: "侧面储物袋", desc: "May thêm vào vỏ bọc", cost: "$" },
  { id: "AO005", name: "Gương quan sát trẻ", en: "Baby Mirror", cn: "婴儿观察镜", desc: "Gắn tựa đầu ghế trước", cost: "$$" },
  { id: "AO006", name: "Miếng lót thoáng mát", en: "Cooling Pad", cn: "凉感坐垫", desc: "Cho khí hậu nóng ĐNA", cost: "$$" },
  { id: "AO007", name: "Quạt mini kẹp ghế", en: "Clip-on Fan", cn: "夹式迷你风扇", desc: "Quạt USB gắn khung ghế", cost: "$$" },
  { id: "AO008", name: "Đệm lót sơ sinh", en: "Newborn Insert", cn: "新生儿内垫", desc: "Cho bé 0-6 tháng", cost: "$" },
  { id: "AO009", name: "Hướng dẫn ISOFIX", en: "ISOFIX Guide", cn: "ISOFIX视觉指南", desc: "Label in hướng dẫn lắp đặt", cost: "$" },
  { id: "AO010", name: "Túi xách di chuyển", en: "Travel Bag", cn: "旅行收纳袋", desc: "Túi đựng ghế, có logo Volden", cost: "$" },
];

const DEFAULT_MATERIALS = [
  { id: "VL001", name: "Da PU mờ", en: "Matte PU Leather", cn: "哑光PU皮革", cat: "Da", colors: ["#1A1A2E","#8B4513","#F5F0E8","#2C3E50","#C0A062"], surface: "Mờ / Matte", cost: "$$" },
  { id: "VL002", name: "Da PU bóng", en: "Glossy PU Leather", cn: "亮面PU皮革", cat: "Da", colors: ["#000000","#1A1A2E","#8B0000"], surface: "Bóng / Glossy", cost: "$$$" },
  { id: "VL003", name: "Vải Mesh thoáng", en: "Breathable Mesh", cn: "透气网布", cat: "Vải", colors: ["#333333","#666666","#DDDDDD","#1A1A2E"], surface: "Lỗ thoáng", cost: "$" },
  { id: "VL004", name: "Vải Cotton pha", en: "Cotton Blend", cn: "混纺棉布", cat: "Vải", colors: ["#F5F0E8","#DDDDDD","#B8B0A2","#2C3E50"], surface: "Mềm / Soft", cost: "$" },
  { id: "VL005", name: "Vải Bamboo", en: "Bamboo Fiber", cn: "竹纤维面料", cat: "Vải", colors: ["#F5F0E8","#E8DDD0","#D4C5B0"], surface: "Mềm mịn", cost: "$$$" },
  { id: "VL006", name: "Nhựa PP mờ", en: "Matte PP Plastic", cn: "哑光PP塑料", cat: "Nhựa", colors: ["#1A1A2E","#2C3E50","#333333","#F5F0E8"], surface: "Mờ / Matte", cost: "$" },
  { id: "VL007", name: "Kim loại mạ đồng", en: "Brass Plated", cn: "镀铜金属", cat: "Kim loại", colors: ["#C0A062","#B8860B","#CD853F"], surface: "Bóng sáng", cost: "$$$" },
];

const PARTS = [
  { id: "seat", name: "Đệm ngồi", en: "Seat Cushion" },
  { id: "back", name: "Tựa lưng", en: "Backrest" },
  { id: "headrest", name: "Tựa đầu", en: "Headrest" },
  { id: "harness", name: "Dây đai", en: "Harness Pads" },
  { id: "side", name: "Thành bên", en: "Side Wings" },
  { id: "trim", name: "Viền trang trí", en: "Trim / Accent" },
];

// ==================== STEP COMPONENTS ====================

function StepMoodboard({ project, update, next }) {
  const [selected, setSelected] = useState(project.moodPresets || []);
  const [imgs, setImgs] = useState(project.customImages || []);
  const [notes, setNotes] = useState(project.moodNotes || "");
  const toggle = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const addImg = () => { const u = prompt("Dán link ảnh hoặc mô tả cảm hứng:"); if (u) setImgs([...imgs, u]); };
  const done = () => { update({ moodPresets: selected, customImages: imgs, moodNotes: notes, step2: true }); next(); };
  return (
    <div className="sc">
      <div className="tip">💡 Kết hợp preset có sẵn + ảnh của bạn để tạo moodboard hoàn chỉnh.</div>
      <div className="sl">Chọn phong cách (chọn nhiều)</div>
      {MOOD_PRESETS.map(m => (
        <div key={m.id} onClick={() => toggle(m.id)} className={`card ${selected.includes(m.id) ? 'card-on' : ''}`}>
          <div className="card-row">
            <div><div className="card-title">{m.name}</div><div className="card-sub">{m.en}</div></div>
            {selected.includes(m.id) && <span className="check">✓</span>}
          </div>
          <div className="colors">{m.colors.map((c,i) => <div key={i} className="swatch" style={{background:c}} />)}</div>
          <div className="card-meta">{m.keywords}</div>
        </div>
      ))}
      <div className="box" style={{marginTop:16}}>
        <div className="sl">Ảnh tham khảo của bạn</div>
        {imgs.map((img,i) => <div key={i} className="fi">🖼️ {img}</div>)}
        <button className="ab" onClick={addImg}>+ Thêm link ảnh / mô tả</button>
      </div>
      <div className="box" style={{marginTop:12}}>
        <div className="sl">Ghi chú thêm</div>
        <textarea className="ta" rows={3} placeholder="VD: Tôi muốn cảm giác sang nhưng không quá tối..." value={notes} onChange={e => setNotes(e.target.value)} />
      </div>
      <button className="pb" disabled={selected.length === 0 && imgs.length === 0} onClick={done}>
        ✅ Hoàn tất Moodboard → Chốt Bảng màu
      </button>
    </div>
  );
}

function StepPalette({ project, update, next }) {
  const presets = (project.moodPresets || []).map(id => MOOD_PRESETS.find(m => m.id === id)).filter(Boolean);
  const palettes = presets.length > 0 ? presets : MOOD_PRESETS.slice(0, 3);
  const [sel, setSel] = useState(project.selectedPalette || null);
  const [custom, setCustom] = useState(project.customColors || "");
  const done = () => { update({ selectedPalette: sel, customColors: custom, step3: true }); next(); };
  return (
    <div className="sc">
      <p className="desc">Dựa trên moodboard, chọn 1 bảng màu chính.</p>
      {palettes.map(p => (
        <div key={p.id} onClick={() => setSel(p.id)} className={`card ${sel === p.id ? 'card-on' : ''}`}>
          <div className="card-row">
            <div className="card-title">{p.name}</div>
            {sel === p.id && <span className="check">✓</span>}
          </div>
          <div className="colors-lg">{p.colors.map((c,i) => (
            <div key={i} className="swatch-lg-wrap"><div className="swatch-lg" style={{background:c}} /><span className="swatch-hex">{c}</span></div>
          ))}</div>
        </div>
      ))}
      <div className="box" style={{marginTop:12}}>
        <div className="sl">Tùy chỉnh mã màu</div>
        <input className="inp" placeholder="VD: Đổi #0F3460 thành #2C3E50..." value={custom} onChange={e => setCustom(e.target.value)} />
      </div>
      <button className="pb" disabled={!sel} onClick={done}>✅ Chốt Bảng màu → Chọn Add-on</button>
    </div>
  );
}

function StepAddons({ project, update, next }) {
  const [sel, setSel] = useState(project.selectedAddons || []);
  const [custom, setCustom] = useState("");
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const done = () => { update({ selectedAddons: sel, step4: true }); next(); };
  return (
    <div className="sc">
      <div className="tip">✅ Tất cả add-on <strong style={{color:"#00B894"}}>KHÔNG cần khuôn mới</strong>. Dữ liệu sync từ Google Sheet.</div>
      {DEFAULT_ADDONS.map(a => (
        <div key={a.id} onClick={() => toggle(a.id)} className={`li ${sel.includes(a.id) ? 'li-on' : ''}`}>
          <div className={`cb ${sel.includes(a.id) ? 'cb-on' : ''}`}>{sel.includes(a.id) ? '✓' : ''}</div>
          <div className="li-content">
            <div className="li-title">{a.name}</div>
            <div className="li-sub">{a.en} · {a.cn}</div>
            <div className="li-desc">{a.desc}</div>
          </div>
          <div className="li-cost">{a.cost}</div>
        </div>
      ))}
      <div className="box" style={{marginTop:12}}>
        <div className="sl">Thêm add-on khác</div>
        <input className="inp" placeholder="Mô tả add-on bạn muốn..." value={custom} onChange={e => setCustom(e.target.value)} />
      </div>
      <button className="pb" disabled={sel.length === 0} onClick={done}>✅ Chốt {sel.length} add-on → Chọn Vật liệu</button>
    </div>
  );
}

function StepMaterials({ project, update, next }) {
  const [mats, setMats] = useState(project.materialSelections || {});
  const [cols, setCols] = useState(project.colorSelections || {});
  const selMat = (p, m) => setMats(s => ({ ...s, [p]: m }));
  const selCol = (p, c) => setCols(s => ({ ...s, [p]: c }));
  const allDone = PARTS.every(p => mats[p.id] && cols[p.id]);
  const done = () => { update({ materialSelections: mats, colorSelections: cols, step5: true }); next(); };
  return (
    <div className="sc">
      <div className="tip">🧵 Chọn vật liệu VÀ màu cho từng bộ phận. Dữ liệu từ Google Sheet nhà máy.</div>
      {PARTS.map(part => (
        <div key={part.id} className="box" style={{marginBottom:14}}>
          <div className="part-title">{part.name} <span className="part-en">/ {part.en}</span></div>
          {DEFAULT_MATERIALS.map(m => {
            const on = mats[part.id] === m.id;
            return (
              <div key={m.id}>
                <div onClick={() => selMat(part.id, m.id)} className={`li ${on ? 'li-on' : ''}`} style={{marginBottom: on ? 0 : 4}}>
                  <div className="li-content">
                    <div className="li-title" style={{fontSize:12}}>{m.name} <span style={{color:"#777"}}>· {m.en}</span></div>
                    <div className="li-sub">{m.surface} · {m.cat}</div>
                  </div>
                  <div className="li-cost">{m.cost}</div>
                </div>
                {on && (
                  <div className="color-picker">
                    <span className="color-label">Chọn màu:</span>
                    <div className="color-row">
                      {m.colors.map((c,i) => (
                        <div key={i} onClick={() => selCol(part.id, c)} className={`color-opt ${cols[part.id] === c ? 'color-opt-on' : ''}`} style={{background:c}} title={c} />
                      ))}
                    </div>
                    {cols[part.id] && <span className="color-chosen">{cols[part.id]}</span>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <button className="pb" disabled={!allDone} onClick={done}>✅ Chốt vật liệu → AI Render Texture</button>
    </div>
  );
}

function StepRender({ project, update, next }) {
  const palette = MOOD_PRESETS.find(m => m.id === project.selectedPalette);
  const [copied, setCopied] = useState(-1);

  const prompts = PARTS.map(part => {
    const matId = (project.materialSelections || {})[part.id];
    const color = (project.colorSelections || {})[part.id];
    const mat = DEFAULT_MATERIALS.find(m => m.id === matId);
    if (!mat || !color) return null;
    return {
      part: part.name, partEn: part.en,
      prompt: `Close-up product photo of a baby car seat ${part.en.toLowerCase()}.\nMaterial: ${mat.en} (${mat.surface}).\nColor: exact ${color} — do NOT shift this color.\nSurface texture: realistic ${mat.en.toLowerCase()} texture with natural grain/weave visible.\nLighting: neutral studio lighting, no warm or cool color cast.\nBackground: pure white #FFFFFF.\nCamera: straight-on angle, material fills 80% of frame.\nPurpose: manufacturing reference — color accuracy is CRITICAL.\nDo NOT add any text, watermark, or logos.`
    };
  }).filter(Boolean);

  const fullPrompt = `Full product photo of Volden ${project.name || "car seat"}, baby car seat.\nDesign: ${palette ? palette.en + " style" : "premium minimalist"}.\nMaterials: ${Object.entries(project.materialSelections || {}).map(([k,v]) => { const m = DEFAULT_MATERIALS.find(x=>x.id===v); return m ? m.en : ""; }).filter(Boolean).join(", ")}.\nColor palette: ${Object.values(project.colorSelections || {}).join(", ")}.\nStudio lighting, white background, 3/4 angle view.\nPhotorealistic, manufacturing reference quality.\nNo text, no watermark.`;

  const copy = (text, idx) => { navigator.clipboard.writeText(text).then(() => { setCopied(idx); setTimeout(() => setCopied(-1), 2000); }).catch(() => {}); };
  const done = () => { update({ step6: true }); next(); };

  return (
    <div className="sc">
      <div className="tip">📱 Copy prompt → Mở ChatGPT → Dán → Nhận ảnh → Lưu → Kéo vào Figma ở Bước 7</div>
      {prompts.map((p, i) => (
        <div key={i} className="box" style={{marginBottom:10}}>
          <div className="card-row" style={{marginBottom:6}}>
            <div className="part-title" style={{margin:0}}>{p.part} <span className="part-en">/ {p.partEn}</span></div>
            <button className="copy-btn" onClick={() => copy(p.prompt, i)}>{copied === i ? "✅ Đã copy!" : "📋 Copy"}</button>
          </div>
          <pre className="code">{p.prompt}</pre>
        </div>
      ))}
      <div className="box gold-box" style={{marginTop:16}}>
        <div style={{color:"#C0A062", fontSize:13, fontWeight:600, marginBottom:6}}>🎯 Prompt tổng thể sản phẩm</div>
        <pre className="code">{fullPrompt}</pre>
        <button className="copy-btn" style={{width:"100%",marginTop:8,textAlign:"center"}} onClick={() => copy(fullPrompt, 99)}>{copied === 99 ? "✅ Đã copy!" : "📋 Copy prompt tổng thể"}</button>
      </div>
      <button className="pb" onClick={done}>✅ Đã render xong → Chuyển sang Figma</button>
    </div>
  );
}

function StepFigma({ project, update, next }) {
  const [link, setLink] = useState(project.figmaLink || "");
  const [open, setOpen] = useState(0);
  const steps = [
    { t: "Tạo file Figma", items: [`Mở Figma → "New design file"`, `Đặt tên: "Volden - ${project.name}"`, "Tạo 4 Pages: 01_Bản vẽ gốc, 02_Moodboard, 03_Thiết kế chính, 04_Tài liệu"] },
    { t: "Import bản vẽ gốc", items: ["Vào Page 01 → Kéo thả file bản vẽ nhà máy", "Ctrl/Cmd + 0 để fit toàn bộ"] },
    { t: "Import ảnh AI render", items: ["Vào Page 03 → Kéo thả ảnh texture từ ChatGPT", "Sắp xếp cạnh bản vẽ để đối chiếu"] },
    { t: "Tô màu & đặt texture", items: ["Dùng Rectangle (R) vẽ đè lên vùng cần đổi màu", "Tô màu hoặc đặt ảnh texture vào", "Dùng Text (T) ghi chú: tên VL + mã màu cạnh mỗi vùng"] },
    { t: "Đặt label add-on", items: ["Dùng Text (T) tạo label cho mỗi add-on đã chọn", "Dùng Line (L) vẽ mũi tên chỉ vào vị trí lắp"] },
    { t: "Share để review", items: ["Bấm Share (góc phải trên)", "Chọn 'Anyone with link' → 'can view'", "Copy link → Dán vào ô bên dưới"] },
  ];
  const done = () => { update({ figmaLink: link, step7: true }); next(); };
  return (
    <div className="sc">
      <div className="tip warn">🖥️ <strong>Bước này cần máy tính.</strong> Figma không hỗ trợ chỉnh sửa trên mobile.</div>
      {steps.map((s, i) => (
        <div key={i} onClick={() => setOpen(open === i ? -1 : i)} className={`box clickable ${open === i ? 'box-active' : ''}`} style={{marginBottom:6}}>
          <div className="step-header">
            <div className={`step-num ${i < open ? 'step-done' : open === i ? 'step-current' : ''}`}>{i < open ? "✓" : i+1}</div>
            <div className="step-label">{s.t}</div>
          </div>
          {open === i && (
            <div className="step-body">
              {s.items.map((item, j) => <p key={j} className="step-item">{j+1}. {item}</p>)}
              {i < steps.length - 1 && <button className="ab" onClick={e => {e.stopPropagation(); setOpen(i+1);}}>Xong → Tiếp</button>}
            </div>
          )}
        </div>
      ))}
      <div className="box" style={{marginTop:10}}>
        <div className="sl">🔗 Link Figma</div>
        <input className="inp" placeholder="Dán link Figma ở đây..." value={link} onChange={e => setLink(e.target.value)} />
      </div>
      <button className="pb" disabled={!link} onClick={done}>✅ Thiết kế xong → Xuất Tài liệu</button>
    </div>
  );
}

function StepExport({ project }) {
  const [copied, setCopied] = useState(false);
  const palette = MOOD_PRESETS.find(m => m.id === project.selectedPalette);
  const addons = (project.selectedAddons || []).map(id => DEFAULT_ADDONS.find(a => a.id === id)).filter(Boolean);
  const matLines = PARTS.map(p => {
    const matId = (project.materialSelections || {})[p.id];
    const color = (project.colorSelections || {})[p.id];
    const mat = DEFAULT_MATERIALS.find(m => m.id === matId);
    return mat ? `- ${p.name} (${p.en}): ${mat.name} (${mat.en} / ${mat.cn}), màu ${color}, bề mặt ${mat.surface}` : null;
  }).filter(Boolean);

  const summary = `VOLDEN PRODUCT SPECIFICATION — TÀI LIỆU KỸ THUẬT
===================================================
Sản phẩm: ${project.name}
Loại: ${PRODUCT_TYPES.find(p => p.id === project.type)?.name || ""}
Concept: ${palette ? `${palette.name} (${palette.en})` : "Custom"}
Bảng màu: ${palette ? palette.colors.join(", ") : "Custom"}
${project.customColors ? `Tùy chỉnh: ${project.customColors}` : ""}

VẬT LIỆU / MATERIALS:
${matLines.join("\n")}

ADD-ON (${addons.length} items):
${addons.map(a => `- ${a.name} (${a.en} / ${a.cn}) — ${a.desc} — ${a.cost}`).join("\n")}

Figma: ${project.figmaLink || "N/A"}

QUY TẮC SẢN XUẤT / PRODUCTION RULES:
- KHÔNG làm khuôn mới. Dùng khuôn có sẵn của nhà máy.
- Tùy biến: màu sắc, vật liệu bề mặt, và add-on theo spec trên.

---
Hãy tạo tài liệu kỹ thuật song ngữ Anh-Trung đầy đủ cho nhà máy OEM. Bao gồm: trang bìa Volden, tổng quan sản phẩm, bảng màu (Pantone/HEX), bảng vật liệu chi tiết cho từng bộ phận, danh sách add-on với vị trí lắp, ghi chú sản xuất, và checklist QC. Xuất Word + PDF.`;

  const copy = () => { navigator.clipboard.writeText(summary).then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000); }).catch(() => {}); };

  return (
    <div className="sc">
      <div className="tip" style={{background:"rgba(0,184,148,0.06)", borderColor:"rgba(0,184,148,0.2)"}}>
        🎉 <strong>Gần xong!</strong> Copy bản tổng hợp → Gửi Claude → Nhận PDF song ngữ Anh-Trung.
      </div>
      <div className="box">
        <div className="card-row" style={{marginBottom:8}}>
          <div style={{color:"#F5F0E8", fontSize:14, fontWeight:600}}>📊 Bản tổng hợp</div>
          <button className="copy-btn" onClick={copy}>{copied ? "✅ Đã copy!" : "📋 Copy tất cả"}</button>
        </div>
        <pre className="code" style={{maxHeight:350, overflowY:"auto"}}>{summary}</pre>
      </div>
      <div className="box" style={{marginTop:14}}>
        <div style={{color:"#F5F0E8", fontSize:13, fontWeight:600, marginBottom:8}}>Bước cuối cùng:</div>
        <div className="fi">1️⃣ Bấm "Copy tất cả" ở trên</div>
        <div className="fi">2️⃣ Mở Claude → Dán vào chat</div>
        <div className="fi">3️⃣ Claude tạo tài liệu Word/PDF song ngữ</div>
        <div className="fi">4️⃣ Review → Email cho nhà máy</div>
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
export default function VoldenHub() {
  const [project, setProject] = useState(null);
  const [step, setStep] = useState(2);
  const [prodType, setProdType] = useState(null);
  const [prodName, setProdName] = useState("");
  const ref = useRef(null);

  const update = (d) => setProject(p => ({ ...p, ...d }));
  const go = (s) => { setStep(s); if (ref.current) ref.current.scrollTop = 0; };

  if (!project) {
    return (
      <div className="app">
        <style>{CSS}</style>
        <div className="welcome">
          <div className="brand">VOLDEN GERMANY</div>
          <h1 className="wtitle">Product Development Hub</h1>
          <div className="wdiv" />
          <p className="wdesc">Hệ thống phát triển sản phẩm — từ ý tưởng đến tài liệu sản xuất.<br/>Dùng được trên 📱 điện thoại và 🖥️ máy tính.</p>
          <div className="box">
            <div className="sl">Loại sản phẩm</div>
            <div className="tgrid">
              {PRODUCT_TYPES.map(p => (
                <div key={p.id} onClick={() => setProdType(p.id)} className={`tcard ${prodType === p.id ? 'tcard-on' : ''}`}>
                  <div style={{fontSize:28}}>{p.icon}</div>
                  <div className="tcard-name">{p.name}</div>
                  <div className="tcard-en">{p.en}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="box" style={{marginTop:12}}>
            <div className="sl">Tên sản phẩm</div>
            <input className="inp big" placeholder="VD: Volden X100 Pro..." value={prodName} onChange={e => setProdName(e.target.value)} />
          </div>
          <button className="pb big" disabled={!prodType || !prodName} onClick={() => { setProject({ type: prodType, name: prodName, created: new Date().toISOString() }); setStep(2); }}>
            Bắt đầu phát triển sản phẩm →
          </button>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch(step) {
      case 2: return <StepMoodboard project={project} update={update} next={() => go(3)} />;
      case 3: return <StepPalette project={project} update={update} next={() => go(4)} />;
      case 4: return <StepAddons project={project} update={update} next={() => go(5)} />;
      case 5: return <StepMaterials project={project} update={update} next={() => go(6)} />;
      case 6: return <StepRender project={project} update={update} next={() => go(7)} />;
      case 7: return <StepFigma project={project} update={update} next={() => go(8)} />;
      case 8: return <StepExport project={project} />;
      default: return null;
    }
  };

  const currentStep = STEPS.find(s => s.id === step);

  return (
    <div className="app">
      <style>{CSS}</style>
      <div className="hdr">
        <div><div className="hdr-brand">Volden</div><div className="hdr-name">{project.name}</div></div>
        <div className="hdr-type">{PRODUCT_TYPES.find(p => p.id === project.type)?.icon} {PRODUCT_TYPES.find(p => p.id === project.type)?.name}</div>
      </div>
      <div className="prog">
        {STEPS.map(s => {
          const active = step === s.id;
          const done = project[`step${s.id}`];
          return (
            <div key={s.id} onClick={() => go(s.id)} className={`prog-item ${active ? 'prog-active' : ''}`}>
              <div className={`prog-dot ${done ? 'prog-done' : active ? 'prog-current' : ''}`}>{done ? "✓" : s.icon}</div>
              <span className={`prog-label ${active ? 'prog-label-active' : done ? 'prog-label-done' : ''}`}>{s.title}</span>
            </div>
          );
        })}
      </div>
      <div ref={ref} className="main">
        <div style={{marginBottom:20}}>
          <div className="step-counter">Bước {step - 1} / 7</div>
          <h2 className="step-title">{currentStep?.desc}</h2>
        </div>
        {renderStep()}
      </div>
    </div>
  );
}

// ==================== CSS ====================
const CSS = `
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
.app { min-height:100vh; min-height:100dvh; background:#0D0D14; color:#F5F0E8; font-family:'DM Sans',-apple-system,sans-serif; display:flex; flex-direction:column; }
.welcome { max-width:520px; width:100%; margin:0 auto; padding:48px 20px; }
.brand { font-size:10px; letter-spacing:6px; color:#C0A062; text-transform:uppercase; text-align:center; }
.wtitle { font-size:26px; font-weight:300; color:#F5F0E8; margin:8px 0 0; text-align:center; font-family:'Playfair Display',Georgia,serif; }
.wdiv { width:50px; height:1px; background:#C0A062; margin:16px auto; }
.wdesc { color:#888; font-size:13px; line-height:1.7; text-align:center; }
.hdr { display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-bottom:1px solid rgba(255,255,255,0.04); flex-shrink:0; }
.hdr-brand { font-size:9px; letter-spacing:4px; color:#C0A062; text-transform:uppercase; }
.hdr-name { font-size:15px; color:#F5F0E8; font-family:'Playfair Display',Georgia,serif; }
.hdr-type { font-size:11px; color:#888; }
.prog { display:flex; gap:2px; padding:8px 12px; overflow-x:auto; border-bottom:1px solid rgba(255,255,255,0.04); flex-shrink:0; -webkit-overflow-scrolling:touch; scrollbar-width:none; }
.prog::-webkit-scrollbar { display:none; }
.prog-item { display:flex; align-items:center; gap:5px; padding:7px 9px; border-radius:8px; cursor:pointer; flex-shrink:0; border:1px solid transparent; transition:all .15s; }
.prog-active { background:rgba(192,160,98,0.1); border-color:rgba(192,160,98,0.2); }
.prog-dot { width:20px; height:20px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:9px; font-weight:600; background:rgba(255,255,255,0.05); color:#555; flex-shrink:0; }
.prog-done { background:#00B894; color:#1A1A2E; }
.prog-current { background:#C0A062; color:#1A1A2E; }
.prog-label { font-size:10px; color:#555; white-space:nowrap; }
.prog-label-active { color:#F5F0E8; font-weight:600; }
.prog-label-done { color:#00B894; }
.main { flex:1; overflow-y:auto; padding:20px 16px 80px; max-width:640px; margin:0 auto; width:100%; }
.step-counter { font-size:10px; color:#C0A062; letter-spacing:3px; text-transform:uppercase; }
.step-title { margin:4px 0 0; font-size:20px; font-weight:400; color:#F5F0E8; font-family:'Playfair Display',Georgia,serif; }
.sc { display:flex; flex-direction:column; gap:10px; }
.box { background:rgba(255,255,255,0.02); border-radius:12px; padding:14px; border:1px solid rgba(255,255,255,0.06); }
.box-active { border-color:rgba(192,160,98,0.25); }
.clickable { cursor:pointer; transition:border-color .15s; }
.tip { background:rgba(192,160,98,0.06); border-radius:10px; padding:12px; border:1px solid rgba(192,160,98,0.15); font-size:12px; color:#CCC; line-height:1.6; }
.warn { background:rgba(225,112,85,0.08); border-color:rgba(225,112,85,0.2); }
.sl { font-size:11px; color:#AAA; font-weight:500; margin-bottom:8px; letter-spacing:.3px; }
.desc { color:#999; font-size:12px; line-height:1.7; margin:0 0 10px; }
.card { padding:12px; border-radius:10px; border:1.5px solid rgba(255,255,255,0.06); cursor:pointer; transition:all .15s; margin-bottom:6px; }
.card-on { border-color:#C0A062; background:rgba(192,160,98,0.06); }
.card-row { display:flex; justify-content:space-between; align-items:center; }
.card-title { color:#F5F0E8; font-size:13px; font-weight:500; }
.card-sub { color:#777; font-size:10px; font-style:italic; }
.card-meta { color:#888; font-size:10px; }
.check { color:#C0A062; font-size:16px; }
.colors { display:flex; gap:4px; margin:8px 0; }
.swatch { width:26px; height:26px; border-radius:5px; border:1px solid rgba(255,255,255,0.1); }
.colors-lg { display:flex; gap:6px; margin:10px 0; flex-wrap:wrap; }
.swatch-lg-wrap { display:flex; flex-direction:column; align-items:center; gap:2px; }
.swatch-lg { width:38px; height:38px; border-radius:7px; border:1px solid rgba(255,255,255,0.1); }
.swatch-hex { font-size:7px; color:#888; font-family:monospace; }
.li { display:flex; align-items:center; padding:10px 12px; border-radius:8px; border:1.5px solid rgba(255,255,255,0.06); cursor:pointer; transition:all .15s; margin-bottom:4px; gap:10px; }
.li-on { border-color:#C0A062; background:rgba(192,160,98,0.04); }
.cb { width:18px; height:18px; border-radius:5px; border:2px solid rgba(255,255,255,0.12); display:flex; align-items:center; justify-content:center; font-size:10px; color:transparent; flex-shrink:0; }
.cb-on { border-color:#C0A062; background:#C0A062; color:#1A1A2E; }
.li-content { flex:1; min-width:0; }
.li-title { color:#F5F0E8; font-size:13px; font-weight:500; }
.li-sub { color:#888; font-size:10px; }
.li-desc { color:#777; font-size:10px; margin-top:2px; }
.li-cost { color:#C0A062; font-family:monospace; font-size:11px; flex-shrink:0; }
.part-title { color:#F5F0E8; font-size:14px; font-weight:600; margin-bottom:10px; }
.part-en { color:#777; font-size:11px; font-weight:400; }
.color-picker { padding:8px 12px; display:flex; flex-wrap:wrap; gap:6px; align-items:center; background:rgba(255,255,255,0.02); border-radius:0 0 8px 8px; border:1px solid rgba(192,160,98,0.12); border-top:none; margin-bottom:4px; }
.color-label { font-size:10px; color:#888; width:100%; margin-bottom:2px; }
.color-row { display:flex; gap:6px; flex-wrap:wrap; }
.color-opt { width:30px; height:30px; border-radius:6px; border:2px solid rgba(255,255,255,0.1); cursor:pointer; transition:border .15s; }
.color-opt-on { border:3px solid #C0A062; }
.color-chosen { font-size:9px; color:#C0A062; font-family:monospace; margin-left:auto; }
.inp { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px 14px; color:#F5F0E8; font-size:13px; width:100%; outline:none; font-family:inherit; }
.inp.big { font-size:15px; padding:14px 16px; }
.ta { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:10px 14px; color:#F5F0E8; font-size:13px; width:100%; outline:none; resize:vertical; font-family:inherit; line-height:1.6; }
.ab { background:rgba(255,255,255,0.03); border:1px dashed rgba(255,255,255,0.1); border-radius:8px; padding:8px 14px; color:#AAA; font-size:11px; cursor:pointer; width:100%; margin-top:6px; }
.copy-btn { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:6px; padding:6px 12px; color:#CCC; font-size:11px; cursor:pointer; flex-shrink:0; }
.pb { background:linear-gradient(135deg, #C0A062, #A8893F); border:none; border-radius:10px; padding:14px 24px; color:#1A1A2E; font-size:13px; font-weight:600; cursor:pointer; letter-spacing:.3px; width:100%; margin-top:10px; transition:opacity .15s; }
.pb:disabled { opacity:.35; cursor:default; }
.pb.big { font-size:15px; padding:16px; margin-top:16px; }
.fi { padding:8px 12px; background:rgba(255,255,255,0.02); border-radius:6px; font-size:12px; color:#CCC; margin-bottom:4px; }
.code { background:rgba(0,0,0,0.3); border-radius:8px; padding:10px; font-size:10px; color:#BBB; line-height:1.6; font-family:monospace; white-space:pre-wrap; word-break:break-word; margin:0; overflow-x:auto; }
.gold-box { background:rgba(192,160,98,0.06); border-color:rgba(192,160,98,0.15); }
.step-header { display:flex; align-items:center; gap:10px; }
.step-num { width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.06); display:flex; align-items:center; justify-content:center; font-size:11px; color:#555; font-weight:600; flex-shrink:0; }
.step-done { background:#00B894; color:#1A1A2E; }
.step-current { background:#C0A062; color:#1A1A2E; }
.step-label { color:#F5F0E8; font-size:13px; font-weight:500; }
.step-body { padding-left:34px; margin-top:8px; }
.step-item { margin:4px 0; color:#BBB; font-size:12px; line-height:1.6; }
.tgrid { display:flex; gap:8px; }
.tcard { flex:1; padding:14px 8px; border-radius:10px; border:1.5px solid rgba(255,255,255,0.06); cursor:pointer; text-align:center; transition:all .15s; }
.tcard-on { border-color:#C0A062; background:rgba(192,160,98,0.08); }
.tcard-name { color:#F5F0E8; font-size:12px; font-weight:500; margin-top:4px; }
.tcard-en { color:#666; font-size:9px; }
@media (max-width:400px) {
  .wtitle { font-size:22px; }
  .tgrid { flex-direction:column; }
  .colors-lg { gap:4px; }
  .swatch-lg { width:32px; height:32px; }
}
`;
