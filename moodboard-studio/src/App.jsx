import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════════════════════ */
const CATEGORIES = [
  "Overall Space","Furniture & Seating","Materials & Textures",
  "Lighting","Color Direction","Ceiling Design",
  "Flooring","Wall Treatment","Exterior / Facade",
];

const PROJECT_TYPES = [
  "Residential","Commercial / Office","Hospitality / Hotel",
  "Retail / Showroom","Gym / Wellness / Pilates","Facade / Exterior",
];

const UNSPLASH_MAP = {
  "Overall Space":["luxury+interior+design","modern+living+room","contemporary+interior+space"],
  "Furniture & Seating":["luxury+designer+furniture","modern+sofa+lounge","contemporary+armchair"],
  "Materials & Textures":["marble+stone+texture+interior","wood+grain+material","concrete+texture+design"],
  "Lighting":["architectural+pendant+lighting","luxury+chandelier+interior","ambient+lighting+design"],
  "Color Direction":["warm+neutral+interior+palette","earth+tones+interior","monochrome+interior+design"],
  "Ceiling Design":["architectural+ceiling+design","coffered+ceiling+interior","decorative+ceiling+detail"],
  "Flooring":["herringbone+hardwood+floor","marble+floor+interior","large+format+tile+floor"],
  "Wall Treatment":["fluted+wood+panel+wall","textured+plaster+wall","stone+cladding+interior"],
  "Exterior / Facade":["modern+villa+exterior","architectural+facade+design","luxury+building+exterior"],
};

let _id = Date.now();
const uid = () => (++_id).toString(36);

/* ═══════════════════════════════════════════════════════════
   STORAGE — uses localStorage in real browser
═══════════════════════════════════════════════════════════ */
function saveProjects(projects) {
  try { localStorage.setItem("mb_projects", JSON.stringify(projects)); } catch(e){}
}
function loadProjects() {
  try { const d = localStorage.getItem("mb_projects"); return d ? JSON.parse(d) : []; } catch(e){ return []; }
}
function saveFeedback(projectId, feedback) {
  try { localStorage.setItem(`mb_fb_${projectId}`, JSON.stringify(feedback)); } catch(e){}
}
function loadFeedback(projectId) {
  try { const d = localStorage.getItem(`mb_fb_${projectId}`); return d ? JSON.parse(d) : {}; } catch(e){ return {}; }
}

/* ═══════════════════════════════════════════════════════════
   UI PRIMITIVES
═══════════════════════════════════════════════════════════ */
const GoldLine = () => (
  <div style={{width:"40px",height:"2px",background:"linear-gradient(90deg,#c8a96e,#e8c98e)",borderRadius:"1px"}}/>
);

function Btn({children, onClick, variant="primary", disabled, small, style:sx={}}) {
  const base = {
    border:"none", borderRadius:"8px", cursor: disabled?"default":"pointer",
    fontFamily:"'DM Sans',sans-serif", fontWeight:"600",
    transition:"all 0.2s", display:"inline-flex", alignItems:"center",
    justifyContent:"center", gap:"6px",
    padding: small ? "8px 14px" : "13px 22px",
    fontSize: small ? "12px" : "14px",
    opacity: disabled ? 0.4 : 1,
    ...sx,
  };
  const variants = {
    primary: { background:"#1a1a1a", color:"#fff" },
    gold:    { background:"linear-gradient(135deg,#c8a96e,#a07840)", color:"#0a0a0a" },
    ghost:   { background:"transparent", border:"1px solid #e0dbd2", color:"#888" },
    danger:  { background:"#fee2e2", color:"#dc2626" },
  };
  return <button onClick={disabled?undefined:onClick} style={{...base,...variants[variant]}}>{children}</button>;
}

function Tag({children, color="#c8a96e"}) {
  return (
    <span style={{fontSize:"9px",letterSpacing:"2.5px",textTransform:"uppercase",color,fontFamily:"'DM Sans',sans-serif",fontWeight:"500"}}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   LANDING
═══════════════════════════════════════════════════════════ */
function Landing({ onDesigner, onClient }) {
  const [code, setCode] = useState("");
  return (
    <div style={{minHeight:"100vh",background:"#0f0f0d",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',sans-serif",padding:"40px 24px"}}>
      <div style={{maxWidth:"460px",width:"100%",textAlign:"center"}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:"24px"}}>
          <div style={{width:"52px",height:"52px",border:"1px solid #c8a96e44",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",color:"#c8a96e",fontSize:"22px",background:"#1a1a16"}}>◈</div>
        </div>
        <Tag color="#c8a96e">Design Reference System</Tag>
        <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(44px,10vw,68px)",fontWeight:"300",color:"#f5f0e8",lineHeight:1.0,letterSpacing:"-1px",margin:"10px 0 6px"}}>
          Mood Board<br/><em style={{color:"#c8a96e"}}>Studio</em>
        </h1>
        <p style={{color:"#555",fontSize:"14px",lineHeight:1.7,marginBottom:"40px"}}>
          Build reference boards · Share with clients<br/>Collect feedback · Brief your 3D team
        </p>

        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          <Btn variant="gold" onClick={onDesigner} style={{width:"100%",padding:"16px",fontSize:"15px"}}>
            ✦ Designer — Build a Board
          </Btn>
          <div style={{background:"#161612",border:"1px solid #2a2a24",borderRadius:"10px",padding:"18px 20px"}}>
            <p style={{color:"#555",fontSize:"11px",marginBottom:"10px",letterSpacing:"1.5px",textTransform:"uppercase"}}>Client? Enter your board code</p>
            <div style={{display:"flex",gap:"8px"}}>
              <input
                value={code}
                onChange={e=>setCode(e.target.value.toUpperCase())}
                onKeyDown={e=>e.key==="Enter"&&code.trim()&&onClient(code.trim())}
                placeholder="e.g.  VILLA-042"
                style={{flex:1,background:"#0f0f0d",border:"1px solid #2a2a24",borderRadius:"8px",padding:"11px 14px",color:"#e8e4dc",fontSize:"15px",fontFamily:"monospace",outline:"none",letterSpacing:"3px",textTransform:"uppercase"}}
              />
              <Btn variant="ghost" onClick={()=>code.trim()&&onClient(code.trim())} style={{borderColor:"#c8a96e44",color:"#c8a96e",whiteSpace:"nowrap"}}>
                Open →
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECT LIST
═══════════════════════════════════════════════════════════ */
function ProjectList({ projects, onOpen, onNew, onBack }) {
  return (
    <div style={{minHeight:"100vh",background:"#f8f6f2",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #ede8e0",padding:"16px 28px",display:"flex",alignItems:"center",gap:"14px",position:"sticky",top:0,zIndex:10}}>
        <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",color:"#aaa",fontSize:"20px",lineHeight:1,padding:"0 4px"}}>←</button>
        <div style={{flex:1}}>
          <Tag>Designer Dashboard</Tag>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"24px",fontWeight:"400",color:"#1a1a1a",margin:"2px 0 0"}}>Your Projects</h2>
        </div>
        <Btn variant="gold" onClick={onNew} small>+ New Project</Btn>
      </div>
      <div style={{padding:"32px 28px"}}>
        {projects.length===0 ? (
          <div style={{textAlign:"center",padding:"80px 0"}}>
            <div style={{fontSize:"48px",marginBottom:"16px",opacity:0.15}}>◈</div>
            <p style={{color:"#bbb",marginBottom:"24px",fontSize:"15px"}}>No projects yet.</p>
            <Btn variant="gold" onClick={onNew}>Create First Board</Btn>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"16px"}}>
            {projects.map(p=>{
              const fbCount = Object.keys(loadFeedback(p.id)).filter(k=>loadFeedback(p.id)[k]?.reaction).length;
              return (
                <div key={p.id} onClick={()=>onOpen(p.id)}
                  style={{background:"#fff",border:"1px solid #ede8e0",borderRadius:"12px",padding:"22px",cursor:"pointer",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="#c8a96e";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.07)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="#ede8e0";e.currentTarget.style.boxShadow="none";}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
                    <Tag color="#c8a96e">{p.projectType}</Tag>
                    <span style={{fontSize:"10px",color:"#ccc"}}>{p.images?.length||0} images</span>
                  </div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"21px",fontWeight:"400",color:"#1a1a1a",margin:"0 0 3px"}}>{p.projectName}</h3>
                  <p style={{color:"#bbb",fontSize:"12px",margin:"0 0 16px"}}>{p.clientName}</p>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fdf8f0",border:"1px solid #ede8e0",borderRadius:"7px",padding:"8px 12px"}}>
                    <span style={{fontFamily:"monospace",fontSize:"12px",color:"#c8a96e",letterSpacing:"2px",fontWeight:"600"}}>{p.id}</span>
                    {fbCount>0&&<span style={{fontSize:"10px",color:"#16a34a",fontWeight:"600"}}>✓ {fbCount} reactions</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEW PROJECT
═══════════════════════════════════════════════════════════ */
function NewProject({ onCreate, onBack }) {
  const [f, setF] = useState({projectName:"",clientName:"",projectType:"",studioName:""});
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const ready = f.projectName.trim()&&f.clientName.trim()&&f.projectType;

  const handle = () => {
    if (!ready) return;
    const id = f.projectName.replace(/[^a-zA-Z0-9]/g,"").slice(0,6).toUpperCase()+"-"+Math.floor(Math.random()*900+100);
    onCreate({...f, id, images:[], createdAt:Date.now()});
  };

  return (
    <div style={{minHeight:"100vh",background:"#f8f6f2",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #ede8e0",padding:"16px 28px",display:"flex",alignItems:"center",gap:"14px"}}>
        <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",color:"#aaa",fontSize:"20px",lineHeight:1}}>←</button>
        <div><Tag>New Project</Tag><h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"24px",fontWeight:"400",color:"#1a1a1a",margin:"2px 0 0"}}>Create Mood Board</h2></div>
      </div>
      <div style={{maxWidth:"520px",margin:"48px auto",padding:"0 24px"}}>
        <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
          {[{k:"studioName",l:"Studio Name",ph:"e.g. Forma Studio"},{k:"projectName",l:"Project Name *",ph:"e.g. Khalid Residence – Master Suite"},{k:"clientName",l:"Client Name *",ph:"e.g. Mr. & Mrs. Al-Hassan"}].map(x=>(
            <div key={x.k}>
              <label style={{color:"#aaa",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",display:"block",marginBottom:"6px"}}>{x.l}</label>
              <input value={f[x.k]} onChange={e=>set(x.k,e.target.value)} placeholder={x.ph}
                style={{width:"100%",background:"#fff",border:"1px solid #e5e0d8",borderRadius:"8px",padding:"13px 16px",color:"#1a1a1a",fontSize:"14px",fontFamily:"'DM Sans',sans-serif",outline:"none",boxSizing:"border-box"}}
                onFocus={e=>e.target.style.borderColor="#c8a96e"}
                onBlur={e=>e.target.style.borderColor="#e5e0d8"}
              />
            </div>
          ))}
          <div>
            <label style={{color:"#aaa",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",display:"block",marginBottom:"8px"}}>Project Type *</label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
              {PROJECT_TYPES.map(pt=>(
                <button key={pt} onClick={()=>set("projectType",pt)} style={{
                  padding:"11px 14px",borderRadius:"8px",cursor:"pointer",textAlign:"left",
                  border:f.projectType===pt?"1.5px solid #c8a96e":"1px solid #e5e0d8",
                  background:f.projectType===pt?"#fdf8f0":"#fff",
                  color:f.projectType===pt?"#a07840":"#999",
                  fontSize:"12px",fontFamily:"'DM Sans',sans-serif",
                  transition:"all 0.15s",
                }}>{pt}</button>
              ))}
            </div>
          </div>
          <Btn variant="gold" onClick={handle} disabled={!ready} style={{width:"100%",padding:"15px",marginTop:"4px"}}>
            Create Board →
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BOARD EDITOR
═══════════════════════════════════════════════════════════ */
function BoardEditor({ project, onSave, onBack, onFeedback }) {
  const [images, setImages] = useState(project.images||[]);
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [tab, setTab] = useState("grid");
  const [urlInput, setUrlInput] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileRef = useRef();

  const catImgs = images.filter(i=>i.category===cat);

  const persist = useCallback((imgs)=>{
    onSave({...project, images:imgs});
  },[project,onSave]);

  const add = (newImgs) => setImages(prev=>{const n=[...prev,...newImgs];persist(n);return n;});
  const remove = (id) => setImages(prev=>{const n=prev.filter(i=>i.id!==id);persist(n);return n;});

  const handleFiles = (files) => {
    const ps = Array.from(files).filter(f=>f.type.startsWith("image/")).map(file=>new Promise(res=>{
      const r=new FileReader();
      r.onload=e=>res({id:uid(),url:e.target.result,category:cat,note:"",source:"upload"});
      r.readAsDataURL(file);
    }));
    Promise.all(ps).then(add);
  };

  const addUrls = () => {
    const urls=urlInput.split(/[\n,]+/).map(u=>u.trim()).filter(u=>u.startsWith("http"));
    if(!urls.length)return;
    add(urls.map(url=>({id:uid(),url,category:cat,note:"",source:"url"})));
    setUrlInput("");
  };

  const searchAI = async () => {
    const q=aiQuery.trim()||cat;
    setAiLoading(true);
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:800,
          tools:[{type:"web_search_20250305",name:"web_search"}],
          messages:[{role:"user",content:`Find 8 high quality interior design reference images for "${q}" for a ${project.projectType} project.
Search Dezeen, Architectural Digest, Houzz, Behance.
Return ONLY a JSON array, no other text:
[{"url":"https://direct.image.url/image.jpg","title":"short description"}]
Only direct image URLs ending .jpg .jpeg .png .webp`}]
        })
      });
      const data=await res.json();
      const text=data.content?.map(b=>b.text||"").join("")||"";
      const match=text.match(/\[[\s\S]*?\]/);
      if(match){
        const parsed=JSON.parse(match[0]);
        const imgs=parsed.filter(p=>p.url?.match(/\.(jpg|jpeg|png|webp)/i)).map(p=>({id:uid(),url:p.url,category:cat,note:p.title||"",source:"ai"}));
        if(imgs.length){add(imgs);setAiLoading(false);return;}
      }
    }catch(e){}
    const queries=UNSPLASH_MAP[cat]||["interior+design"];
    const qfb=(aiQuery||"").replace(/\s+/g,"+")||queries[0];
    add(Array.from({length:6},(_,i)=>({id:uid(),url:`https://source.unsplash.com/800x600/?${qfb}&sig=${Math.random().toString(36).slice(2)}`,category:cat,note:"",source:"unsplash"})));
    setAiLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",background:"#f8f6f2",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column"}}>
      {/* TOP */}
      <div style={{background:"#fff",borderBottom:"1px solid #ede8e0",padding:"12px 20px",display:"flex",alignItems:"center",gap:"12px",position:"sticky",top:0,zIndex:20}}>
        <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",color:"#aaa",fontSize:"20px",lineHeight:1}}>←</button>
        <div style={{flex:1,minWidth:0}}>
          <p style={{fontSize:"11px",color:"#ccc",margin:0}}>{project.clientName} · {project.projectType}</p>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"18px",fontWeight:"400",color:"#1a1a1a",margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{project.projectName}</h2>
        </div>
        <div style={{background:"#fdf8f0",border:"1px solid #e8d9bb",borderRadius:"8px",padding:"6px 14px",textAlign:"center",flexShrink:0}}>
          <p style={{fontSize:"8px",color:"#c8a96e",margin:"0 0 1px",letterSpacing:"1px",textTransform:"uppercase"}}>Client Code</p>
          <p style={{fontFamily:"monospace",fontSize:"15px",color:"#a07840",margin:0,letterSpacing:"2px",fontWeight:"700"}}>{project.id}</p>
        </div>
        <Btn variant="ghost" small onClick={onFeedback}>📋 Feedback</Btn>
      </div>

      <div style={{display:"flex",flex:1}}>
        {/* SIDEBAR */}
        <div style={{width:"210px",minWidth:"210px",background:"#fff",borderRight:"1px solid #ede8e0",padding:"18px 12px",display:"flex",flexDirection:"column",height:"calc(100vh - 61px)",position:"sticky",top:"61px",overflowY:"auto"}}>
          <p style={{fontSize:"9px",color:"#ccc",letterSpacing:"2px",textTransform:"uppercase",margin:"0 0 10px 4px"}}>Categories</p>
          {CATEGORIES.map(c=>{
            const n=images.filter(i=>i.category===c).length;
            return(
              <button key={c} onClick={()=>{setCat(c);setTab("grid");}} style={{
                background:cat===c?"#fdf8f0":"transparent",
                border:cat===c?"1px solid #e8d9bb":"1px solid transparent",
                borderRadius:"7px",padding:"9px 10px",cursor:"pointer",
                color:cat===c?"#a07840":"#aaa",fontSize:"12px",fontFamily:"'DM Sans',sans-serif",
                textAlign:"left",display:"flex",justifyContent:"space-between",
                transition:"all 0.15s",marginBottom:"2px",
              }}>
                <span>{c}</span>
                {n>0&&<span style={{color:cat===c?"#c8a96e":"#ddd",fontSize:"11px"}}>{n}</span>}
              </button>
            );
          })}
          <div style={{marginTop:"auto",paddingTop:"16px",borderTop:"1px solid #f0ece4"}}>
            <p style={{textAlign:"center",margin:"0 0 10px",color:"#bbb",fontSize:"12px"}}>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"26px",color:"#1a1a1a"}}>{images.length}</span> total
            </p>
            <Btn variant="gold" onClick={onFeedback} style={{width:"100%"}} small>View Feedback</Btn>
          </div>
        </div>

        {/* MAIN */}
        <div style={{flex:1,overflowY:"auto",padding:"22px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"18px",flexWrap:"wrap",gap:"10px"}}>
            <div><GoldLine/><h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"28px",fontWeight:"300",color:"#1a1a1a",margin:"6px 0 0"}}>{cat}</h3></div>
            <div style={{display:"flex",gap:"8px"}}>
              <Btn variant={tab==="grid"?"primary":"ghost"} small onClick={()=>setTab("grid")}>🖼 Board ({catImgs.length})</Btn>
              <Btn variant={tab==="add"?"primary":"ghost"} small onClick={()=>setTab("add")}>+ Add Images</Btn>
            </div>
          </div>

          {tab==="add"&&(
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"14px",marginBottom:"24px"}}>
              {/* Upload */}
              <div onDragOver={e=>{e.preventDefault();setDragActive(true);}} onDragLeave={()=>setDragActive(false)}
                onDrop={e=>{e.preventDefault();setDragActive(false);handleFiles(e.dataTransfer.files);}}
                onClick={()=>fileRef.current.click()}
                style={{background:dragActive?"#fdf8f0":"#fff",border:`2px dashed ${dragActive?"#c8a96e":"#e0dbd2"}`,borderRadius:"12px",padding:"28px 20px",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}}>
                <div style={{fontSize:"30px",marginBottom:"8px"}}>📁</div>
                <p style={{color:"#1a1a1a",fontSize:"14px",fontWeight:"500",margin:"0 0 4px"}}>Upload from Computer</p>
                <p style={{color:"#bbb",fontSize:"12px",margin:0}}>Drag & drop or click to browse</p>
                <input ref={fileRef} type="file" multiple accept="image/*" style={{display:"none"}} onChange={e=>handleFiles(e.target.files)}/>
              </div>
              {/* AI Search */}
              <div style={{background:"#fff",border:"1px solid #e0dbd2",borderRadius:"12px",padding:"22px"}}>
                <p style={{color:"#1a1a1a",fontSize:"14px",fontWeight:"500",margin:"0 0 4px",display:"flex",alignItems:"center",gap:"8px"}}><span>✦</span>AI Reference Search</p>
                <p style={{color:"#bbb",fontSize:"12px",margin:"0 0 12px",lineHeight:1.5}}>Describe what you need and AI will find real images</p>
                <input value={aiQuery} onChange={e=>setAiQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!aiLoading&&searchAI()}
                  placeholder="e.g. japandi living room warm lighting"
                  style={{width:"100%",background:"#f8f6f2",border:"1px solid #e0dbd2",borderRadius:"8px",padding:"10px 14px",color:"#1a1a1a",fontSize:"13px",fontFamily:"'DM Sans',sans-serif",outline:"none",boxSizing:"border-box",marginBottom:"10px"}}/>
                <Btn variant="gold" onClick={searchAI} disabled={aiLoading} style={{width:"100%"}}>
                  {aiLoading?"Searching for references…":"✦ Find References"}
                </Btn>
              </div>
              {/* Paste URLs */}
              <div style={{background:"#fff",border:"1px solid #e0dbd2",borderRadius:"12px",padding:"22px"}}>
                <p style={{color:"#1a1a1a",fontSize:"14px",fontWeight:"500",margin:"0 0 4px",display:"flex",alignItems:"center",gap:"8px"}}><span>📌</span>Paste Image URLs</p>
                <p style={{color:"#bbb",fontSize:"12px",margin:"0 0 12px",lineHeight:1.5}}>Copy image links from Pinterest, Houzz, Dezeen</p>
                <textarea value={urlInput} onChange={e=>setUrlInput(e.target.value)} placeholder={"https://i.pinimg.com/...\nhttps://..."} rows={3}
                  style={{width:"100%",background:"#f8f6f2",border:"1px solid #e0dbd2",borderRadius:"8px",padding:"10px 14px",color:"#1a1a1a",fontSize:"12px",resize:"vertical",fontFamily:"monospace",outline:"none",boxSizing:"border-box",marginBottom:"10px"}}/>
                <Btn variant="primary" onClick={addUrls} style={{width:"100%"}}>Add URLs</Btn>
              </div>
            </div>
          )}

          {tab==="grid"&&(
            catImgs.length===0?(
              <div style={{textAlign:"center",padding:"60px 0"}}>
                <div style={{fontSize:"40px",opacity:0.15,marginBottom:"12px"}}>◈</div>
                <p style={{color:"#ccc",fontSize:"14px",marginBottom:"20px"}}>No images yet for {cat}</p>
                <Btn variant="gold" onClick={()=>setTab("add")}>+ Add Images</Btn>
              </div>
            ):(
              <div style={{columns:"3 220px",columnGap:"12px"}}>
                {catImgs.map(img=>(
                  <EditorCard key={img.id} img={img} onRemove={()=>remove(img.id)}/>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function EditorCard({img, onRemove}) {
  const [hov,setHov]=useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{breakInside:"avoid",marginBottom:"12px",borderRadius:"10px",overflow:"hidden",position:"relative",background:"#e8e4dc",boxShadow:hov?"0 8px 24px rgba(0,0,0,0.1)":"0 2px 8px rgba(0,0,0,0.05)",transition:"box-shadow 0.2s"}}>
      <img src={img.url} alt="" style={{width:"100%",display:"block",objectFit:"cover"}} onError={e=>{e.target.src=`https://picsum.photos/800/600?random=${img.id}`;}}/>
      {hov&&<button onClick={onRemove} style={{position:"absolute",top:"8px",right:"8px",background:"rgba(0,0,0,0.6)",border:"none",borderRadius:"50%",width:"28px",height:"28px",color:"#fff",fontSize:"13px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>}
      {img.note&&<div style={{background:"rgba(0,0,0,0.5)",padding:"6px 10px"}}><p style={{color:"#e8e4dc",fontSize:"11px",fontStyle:"italic",margin:0}}>{img.note}</p></div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CLIENT VIEW
═══════════════════════════════════════════════════════════ */
function ClientView({ projectId, onBack }) {
  const [project] = useState(()=>loadProjects().find(p=>p.id===projectId)||null);
  const [feedback, setFeedback] = useState(()=>loadFeedback(projectId));
  const [idx, setIdx] = useState(0);
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const images = project?.images||[];
  const cur = images[idx];
  const curFb = cur ? feedback[cur.id] : null;
  const reviewed = Object.values(feedback).filter(f=>f?.reaction).length;

  const react = (reaction) => {
    if (!cur) return;
    const fb={reaction, comment:feedback[cur.id]?.comment||""};
    const next={...feedback,[cur.id]:fb};
    setFeedback(next);
    saveFeedback(projectId,next);
    setShowComment(false);
    if(idx<images.length-1) setTimeout(()=>setIdx(i=>i+1),180);
  };

  const saveComment = () => {
    if(!cur)return;
    const fb={reaction:feedback[cur.id]?.reaction||null,comment};
    const next={...feedback,[cur.id]:fb};
    setFeedback(next);
    saveFeedback(projectId,next);
    setShowComment(false);
  };

  const submit = () => { saveFeedback(projectId,feedback); setSubmitted(true); };

  if(!project) return (
    <div style={{minHeight:"100vh",background:"#0f0f0d",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"16px",fontFamily:"'DM Sans',sans-serif",padding:"40px"}}>
      <p style={{color:"#f87171",fontSize:"16px",textAlign:"center"}}>Board not found for code:<br/><strong style={{color:"#c8a96e",fontFamily:"monospace",letterSpacing:"2px"}}>{projectId}</strong></p>
      <p style={{color:"#555",fontSize:"13px",textAlign:"center"}}>Make sure you typed the code correctly, or ask your designer.</p>
      <Btn variant="ghost" onClick={onBack} style={{borderColor:"#333",color:"#666"}}>← Go Back</Btn>
    </div>
  );

  if(submitted) return (
    <div style={{minHeight:"100vh",background:"#0f0f0d",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"20px",fontFamily:"'DM Sans',sans-serif",padding:"40px",textAlign:"center"}}>
      <div style={{width:"64px",height:"64px",border:"1px solid #c8a96e55",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"28px",color:"#c8a96e"}}>✓</div>
      <div>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"40px",fontWeight:"300",color:"#f5f0e8",margin:"0 0 8px"}}>Thank you!</h2>
        <p style={{color:"#666",fontSize:"14px",lineHeight:1.8,maxWidth:"320px"}}>
          Your feedback on<br/><strong style={{color:"#c8a96e"}}>{project.projectName}</strong><br/>has been saved. Your designer will be in touch.
        </p>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"#0f0f0d",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column",maxWidth:"480px",margin:"0 auto",padding:"0 0 40px"}}>
      {/* Header */}
      <div style={{padding:"20px 20px 12px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <Tag color="#555">{project.studioName||"Design Reference"}</Tag>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"22px",fontWeight:"300",color:"#f5f0e8",margin:"4px 0 0",lineHeight:1.2}}>{project.projectName}</h1>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <p style={{fontSize:"10px",color:"#444",margin:"0 0 2px",letterSpacing:"1px",textTransform:"uppercase"}}>reviewed</p>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"24px",color:"#c8a96e",margin:0,lineHeight:1}}>
            {reviewed}<span style={{fontSize:"14px",color:"#444"}}>/{images.length}</span>
          </p>
        </div>
      </div>

      {/* Progress */}
      <div style={{padding:"0 20px 16px"}}>
        <div style={{height:"2px",background:"#1a1a1a",borderRadius:"1px"}}>
          <div style={{height:"100%",width:`${(reviewed/Math.max(images.length,1))*100}%`,background:"linear-gradient(90deg,#c8a96e,#e8c98e)",transition:"width 0.4s ease",borderRadius:"1px"}}/>
        </div>
      </div>

      {cur&&(
        <div style={{display:"flex",flexDirection:"column",padding:"0 16px",gap:"12px"}}>
          {/* Category + counter */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <Tag color="#444">{cur.category}</Tag>
            <span style={{fontSize:"12px",color:"#444"}}>{idx+1} / {images.length}</span>
          </div>

          {/* Image */}
          <div style={{
            borderRadius:"16px",overflow:"hidden",
            border:`2px solid ${curFb?.reaction==="like"?"#4ade8055":curFb?.reaction==="dislike"?"#f8717155":"#1a1a18"}`,
            transition:"border-color 0.3s",position:"relative",
            background:"#161612",
          }}>
            <img src={cur.url} alt="" style={{width:"100%",maxHeight:"58vh",objectFit:"cover",display:"block"}} onError={e=>{e.target.src=`https://picsum.photos/800/600?random=${cur.id}`;}}/>
            {curFb?.reaction&&(
              <div style={{position:"absolute",inset:0,background:curFb.reaction==="like"?"rgba(74,222,128,0.1)":"rgba(248,113,113,0.1)",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
                <span style={{fontSize:"56px",opacity:0.5}}>{curFb.reaction==="like"?"👍":"👎"}</span>
              </div>
            )}
          </div>

          {/* Existing comment */}
          {curFb?.comment&&!showComment&&(
            <div style={{background:"#161612",border:"1px solid #2a2a24",borderRadius:"8px",padding:"10px 14px"}}>
              <p style={{color:"#777",fontSize:"12px",fontStyle:"italic",margin:0}}>"{curFb.comment}"</p>
            </div>
          )}

          {/* Comment box */}
          {showComment&&(
            <div style={{background:"#161612",border:"1px solid #2a2a24",borderRadius:"10px",padding:"14px"}}>
              <textarea value={comment} onChange={e=>setComment(e.target.value)}
                placeholder="Add a note for your designer…" rows={2} autoFocus
                style={{width:"100%",background:"transparent",border:"none",outline:"none",color:"#e8e4dc",fontSize:"14px",fontFamily:"'DM Sans',sans-serif",resize:"none",lineHeight:1.6,boxSizing:"border-box"}}/>
              <div style={{display:"flex",gap:"8px",marginTop:"8px"}}>
                <Btn variant="gold" small onClick={saveComment}>Save Note</Btn>
                <Btn variant="ghost" small onClick={()=>{setShowComment(false);setComment("");}}>Cancel</Btn>
              </div>
            </div>
          )}

          {/* React buttons */}
          <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:"10px"}}>
            <button onClick={()=>react("dislike")} style={{
              background:curFb?.reaction==="dislike"?"#f8717122":"#161612",
              border:`1.5px solid ${curFb?.reaction==="dislike"?"#f87171":"#2a2a24"}`,
              borderRadius:"14px",padding:"16px 0",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",transition:"all 0.2s",
            }}>
              <span style={{fontSize:"30px"}}>👎</span>
              <span style={{fontSize:"10px",color:curFb?.reaction==="dislike"?"#f87171":"#444",letterSpacing:"1px",textTransform:"uppercase"}}>Not this</span>
            </button>
            <button onClick={()=>{setShowComment(s=>!s);setComment(curFb?.comment||"");}} style={{
              background:curFb?.comment?"#c8a96e22":"#161612",
              border:`1.5px solid ${curFb?.comment?"#c8a96e44":"#2a2a24"}`,
              borderRadius:"14px",padding:"16px 12px",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",transition:"all 0.2s",
            }}>
              <span style={{fontSize:"22px"}}>💬</span>
              <span style={{fontSize:"9px",color:curFb?.comment?"#c8a96e":"#444",letterSpacing:"1px",textTransform:"uppercase"}}>Note</span>
            </button>
            <button onClick={()=>react("like")} style={{
              background:curFb?.reaction==="like"?"#4ade8033":"#161612",
              border:`1.5px solid ${curFb?.reaction==="like"?"#4ade80":"#2a2a24"}`,
              borderRadius:"14px",padding:"16px 0",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",transition:"all 0.2s",
            }}>
              <span style={{fontSize:"30px"}}>👍</span>
              <span style={{fontSize:"10px",color:curFb?.reaction==="like"?"#4ade80":"#444",letterSpacing:"1px",textTransform:"uppercase"}}>Love it</span>
            </button>
          </div>

          {/* Nav */}
          <div style={{display:"flex",gap:"8px"}}>
            {idx>0&&<Btn variant="ghost" small onClick={()=>setIdx(i=>i-1)} style={{borderColor:"#2a2a24",color:"#555"}}>← Prev</Btn>}
            {idx<images.length-1
              ?<Btn variant="ghost" small onClick={()=>setIdx(i=>i+1)} style={{flex:1,borderColor:"#2a2a24",color:"#666"}}>Next → ({images.length-1-idx} left)</Btn>
              :<Btn variant="gold" small onClick={submit} style={{flex:1}}>✓ Submit My Feedback</Btn>
            }
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FEEDBACK SUMMARY
═══════════════════════════════════════════════════════════ */
function FeedbackSummary({ project, onBack }) {
  const [feedback, setFeedback] = useState({});
  const [aiInsight, setAiInsight] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const images = project.images||[];

  useEffect(()=>{
    const fb=loadFeedback(project.id);
    setFeedback(fb);
    if(Object.keys(fb).filter(k=>fb[k]?.reaction).length>0) generateInsight(fb);
  },[]);

  const generateInsight=async(fb)=>{
    setAiLoading(true);
    const liked=images.filter(i=>fb[i.id]?.reaction==="like").map(i=>`${i.category}${i.note?": "+i.note:""}`);
    const disliked=images.filter(i=>fb[i.id]?.reaction==="dislike").map(i=>i.category);
    const comments=images.filter(i=>fb[i.id]?.comment).map(i=>`"${fb[i.id].comment}" on ${i.category}`);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,messages:[{role:"user",content:
          `You are a senior design consultant briefing a 3D visualization team.
Project: ${project.projectName} | Client: ${project.clientName} | Type: ${project.projectType}
Liked: ${liked.join(", ")||"none"}
Disliked: ${disliked.join(", ")||"none"}
Client notes: ${comments.join(" | ")||"none"}
Write a clear 4-5 sentence design direction brief. Cover: style, materials, what to avoid, lighting mood. Be specific and actionable. Interior design terminology.`}]})});
      const data=await res.json();
      setAiInsight(data.content?.[0]?.text||"");
    }catch(e){}
    setAiLoading(false);
  };

  const liked=images.filter(i=>feedback[i.id]?.reaction==="like");
  const disliked=images.filter(i=>feedback[i.id]?.reaction==="dislike");
  const notes=images.filter(i=>feedback[i.id]?.comment);
  const reviewed=images.filter(i=>feedback[i.id]?.reaction);

  return (
    <div style={{minHeight:"100vh",background:"#f8f6f2",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #ede8e0",padding:"14px 24px",display:"flex",alignItems:"center",gap:"14px",position:"sticky",top:0,zIndex:10}}>
        <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",color:"#aaa",fontSize:"20px",lineHeight:1}}>←</button>
        <div style={{flex:1}}>
          <Tag color="#c8a96e">Client Feedback</Tag>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"22px",fontWeight:"400",color:"#1a1a1a",margin:"2px 0 0"}}>{project.projectName}</h2>
        </div>
        <Btn variant="ghost" small onClick={()=>window.print()}>🖨 Print</Btn>
      </div>

      <div style={{maxWidth:"940px",margin:"0 auto",padding:"32px 24px"}}>
        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px",marginBottom:"28px"}}>
          {[{l:"Total",v:images.length,c:"#1a1a1a"},{l:"Approved ✓",v:liked.length,c:"#16a34a"},{l:"Rejected ✗",v:disliked.length,c:"#dc2626"},{l:"With Notes",v:notes.length,c:"#c8a96e"}].map(s=>(
            <div key={s.l} style={{background:"#fff",border:"1px solid #ede8e0",borderRadius:"12px",padding:"18px 14px",textAlign:"center"}}>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"36px",fontWeight:"300",color:s.c}}>{s.v}</div>
              <div style={{fontSize:"10px",color:"#bbb",letterSpacing:"1.5px",textTransform:"uppercase",marginTop:"3px"}}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* AI Brief */}
        <div style={{background:"#fff",border:"1px solid #ede8e0",borderLeft:"3px solid #c8a96e",borderRadius:"12px",padding:"24px",marginBottom:"28px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"12px"}}>
            <span style={{color:"#c8a96e"}}>✦</span>
            <Tag color="#c8a96e">AI Design Brief for 3D Team</Tag>
          </div>
          {aiLoading?<p style={{color:"#bbb",fontSize:"14px",fontStyle:"italic"}}>Analyzing preferences…</p>
          :aiInsight?<p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"17px",lineHeight:1.8,color:"#3a3530",fontStyle:"italic",margin:0}}>{aiInsight}</p>
          :<p style={{color:"#bbb",fontSize:"14px"}}>Share code <strong style={{color:"#c8a96e",fontFamily:"monospace"}}>{project.id}</strong> with your client to collect feedback.</p>}
        </div>

        {/* Liked */}
        {liked.length>0&&(
          <div style={{marginBottom:"32px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
              <span style={{color:"#16a34a",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",fontWeight:"600"}}>✓ Approved ({liked.length})</span>
              <div style={{flex:1,height:"1px",background:"#ede8e0"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:"10px"}}>
              {liked.map(img=>(
                <div key={img.id} style={{borderRadius:"10px",overflow:"hidden",border:"1.5px solid #bbf7d0"}}>
                  <img src={img.url} alt="" style={{width:"100%",aspectRatio:"4/3",objectFit:"cover",display:"block"}} onError={e=>{e.target.src=`https://picsum.photos/800/600?random=${img.id}`;}}/>
                  <div style={{background:"#f0fdf4",padding:"7px 10px"}}>
                    <Tag color="#16a34a">{img.category}</Tag>
                    {feedback[img.id]?.comment&&<p style={{fontSize:"10px",color:"#888",margin:"3px 0 0",fontStyle:"italic"}}>"{feedback[img.id].comment}"</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Disliked */}
        {disliked.length>0&&(
          <div style={{marginBottom:"32px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
              <span style={{color:"#dc2626",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",fontWeight:"600"}}>✗ Avoid ({disliked.length})</span>
              <div style={{flex:1,height:"1px",background:"#ede8e0"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:"8px",opacity:0.55}}>
              {disliked.map(img=>(
                <div key={img.id} style={{borderRadius:"8px",overflow:"hidden",border:"1px solid #fecaca",filter:"grayscale(60%)"}}>
                  <img src={img.url} alt="" style={{width:"100%",aspectRatio:"4/3",objectFit:"cover",display:"block"}} onError={e=>{e.target.src=`https://picsum.photos/800/600?random=${img.id}`;}}/>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {notes.length>0&&(
          <div>
            <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
              <span style={{color:"#c8a96e",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",fontWeight:"600"}}>💬 Client Notes</span>
              <div style={{flex:1,height:"1px",background:"#ede8e0"}}/>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
              {notes.map(img=>(
                <div key={img.id} style={{background:"#fff",border:"1px solid #ede8e0",borderRadius:"10px",padding:"12px 16px",display:"flex",gap:"12px",alignItems:"flex-start"}}>
                  <img src={img.url} alt="" style={{width:"56px",height:"42px",objectFit:"cover",borderRadius:"6px",flexShrink:0}} onError={e=>{e.target.src=`https://picsum.photos/800/600?random=${img.id}`;}}/>
                  <div><Tag>{img.category}</Tag><p style={{color:"#666",fontSize:"13px",fontStyle:"italic",margin:"4px 0 0",lineHeight:1.5}}>"{feedback[img.id].comment}"</p></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {reviewed.length===0&&(
          <div style={{textAlign:"center",padding:"60px 0"}}>
            <div style={{fontSize:"40px",opacity:0.15,marginBottom:"12px"}}>◈</div>
            <p style={{color:"#bbb",marginBottom:"6px"}}>Client hasn't reviewed yet.</p>
            <p style={{color:"#c8a96e",fontFamily:"monospace",fontSize:"18px",letterSpacing:"3px",fontWeight:"600"}}>{project.id}</p>
            <p style={{color:"#ccc",fontSize:"12px",marginTop:"4px"}}>Send this code to your client</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [screen, setScreen] = useState(()=>{
    // Auto-detect if URL has a client code param
    const params = new URLSearchParams(window.location.search);
    const code = params.get("board");
    if(code) return "client:"+code;
    return "landing";
  });
  const [projects, setProjects] = useState(()=>loadProjects());
  const [activeId, setActiveId] = useState(null);

  const saveAll = (ps) => { setProjects(ps); saveProjects(ps); };
  const active = projects.find(p=>p.id===activeId);

  // Parse screen state
  const isClient = screen.startsWith("client:");
  const clientCode = isClient ? screen.split(":")[1] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        input::placeholder,textarea::placeholder{color:#aaa;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:#ddd;border-radius:2px;}
        @media print{.no-print{display:none!important;}}
      `}</style>

      {screen==="landing" && <Landing onDesigner={()=>setScreen("projects")} onClient={code=>{setScreen("client:"+code);}}/>}
      {screen==="projects" && <ProjectList projects={projects} onOpen={id=>{setActiveId(id);setScreen("editor");}} onNew={()=>setScreen("new")} onBack={()=>setScreen("landing")}/>}
      {screen==="new" && <NewProject onCreate={p=>{const ps=[...projects,p];saveAll(ps);setActiveId(p.id);setScreen("editor");}} onBack={()=>setScreen("projects")}/>}
      {screen==="editor" && active && <BoardEditor project={active} onSave={up=>saveAll(projects.map(p=>p.id===up.id?up:p))} onBack={()=>setScreen("projects")} onFeedback={()=>setScreen("feedback")}/>}
      {screen==="feedback" && active && <FeedbackSummary project={active} onBack={()=>setScreen("editor")}/>}
      {isClient && <ClientView projectId={clientCode} onBack={()=>setScreen("landing")}/>}
    </>
  );
}
