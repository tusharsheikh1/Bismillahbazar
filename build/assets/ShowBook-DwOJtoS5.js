import{r as n,u as U,j as e,H as Y,L as r,a as O}from"./app-DNyZPXNf.js";import{F as Q}from"./Layout-CGz4K8ir.js";import{P as V}from"./ProductCard-DJHpn3na.js";function Z({product:s,relatedProducts:v}){const[x,w]=n.useState(1),[c,g]=n.useState(null),[p,C]=n.useState(!1),[m,k]=n.useState(!1),[N,W]=n.useState(!1),[f,S]=n.useState("desc"),l=n.useRef(null),[L,d]=n.useState(!1),[b,u]=n.useState(!1),[B,z]=n.useState(!1),[q,F]=n.useState(0),[D,_]=n.useState(0);n.useEffect(()=>{const i=l.current;if(!i)return;let t;const a=()=>{!L&&!b&&i.scrollWidth>i.clientWidth&&(i.scrollLeft+=.2,i.scrollLeft>=i.scrollWidth-i.clientWidth-1&&(i.scrollLeft=0)),t=requestAnimationFrame(a)};return t=requestAnimationFrame(a),()=>cancelAnimationFrame(t)},[L,b]);const I=i=>{u(!0),d(!0),z(!1),F(i.pageX-l.current.offsetLeft),_(l.current.scrollLeft)},E=()=>{u(!1),d(!1)},T=()=>{u(!1)},X=i=>{if(!b)return;i.preventDefault(),z(!0);const a=(i.pageX-l.current.offsetLeft-q)*1.5;l.current.scrollLeft=D-a},j=i=>{B&&i.preventDefault()},$=i=>{const{naturalWidth:t,naturalHeight:a}=i.target,M=t/a;C(M>=.95&&M<=1.05)},A=(i,t="success")=>{g({message:i,type:t,hiding:!1}),setTimeout(()=>{g(a=>a?{...a,hiding:!0}:null),setTimeout(()=>g(null),300)},3e3)},o=parseFloat(s.price);let h=o;s.discount_value>0&&(h=s.discount_type==="percent"?o-o*(parseFloat(s.discount_value)/100):o-parseFloat(s.discount_value));const y=s.discount_value>0?Math.round((o-h)/o*100):0,H=o-h,{post:P}=U({product_id:s.id,quantity:x}),R=i=>{i.preventDefault(),k(!0),P(route("cart.add"),{data:{product_id:s.id,quantity:x},preserveScroll:!1,onSuccess:()=>{O.visit(route("checkout.index"))},onError:()=>{k(!1),A("কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।","error")}})};return e.jsxs(Q,{children:[e.jsx(Y,{title:`${s.name} | বই`}),e.jsx("style",{children:`
                @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');

                *, *::before, *::after { box-sizing: border-box; }

                .sp { font-family: 'Hind Siliguri', sans-serif; background: #f4f6f8; min-height: 100vh; color: #1a1a2e; }
                .sp-container { max-width: 1280px; margin: 0 auto; padding: 0 20px; }

                /* ── Breadcrumb ── */
                .sp-bc { display:flex; align-items:center; flex-wrap:wrap; gap:5px; padding: 16px 0; margin-bottom:24px; }
                .sp-bc a { font-size:0.8rem; color:#6b7280; text-decoration:none; font-family:'Hind Siliguri',sans-serif; transition:color .15s; }
                .sp-bc a:hover { color: #166534; }
                .sp-bc-sep { color:#d1d5db; font-size:0.85rem; }
                .sp-bc-cur { font-size:0.8rem; color:#374151; font-weight:600; font-family:'Hind Siliguri',sans-serif; max-width:240px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

                /* ── Main layout ── */
                .sp-main { display:grid; grid-template-columns:1fr; gap:24px; margin-bottom:40px; }
                @media(min-width:768px){ .sp-main { grid-template-columns: 260px 1fr; gap:32px; align-items:start; } }
                @media(min-width:1100px){ .sp-main { grid-template-columns: 280px 1fr 270px; gap:36px; } }

                /* ── Cover column ── */
                .sp-cover-col { display:flex; flex-direction:column; align-items:center; gap:16px; }

                .sp-sticky { position:sticky; top:90px; width:100%; display:flex; flex-direction:column; align-items:center; gap:14px; }

                .sp-book-3d {
                    position:relative; width:100%; max-width:240px;
                    filter: drop-shadow(0 20px 36px rgba(0,0,0,0.2)) drop-shadow(0 4px 12px rgba(0,0,0,0.12));
                    transition: transform .4s cubic-bezier(.22,.68,0,1.15), filter .4s;
                }
                .sp-book-3d:hover { transform: translateY(-8px) rotate(-1.5deg) scale(1.025); filter: drop-shadow(0 32px 48px rgba(0,0,0,0.26)) drop-shadow(0 6px 16px rgba(0,0,0,0.16)); }
                
                .sp-book-3d-sq { border-radius:12px; max-width:100%; filter: none; }
                .sp-book-3d-sq:hover { transform: translateY(-8px) scale(1.025); filter: none; }

                .sp-cover-img { display:block; width:100%; aspect-ratio:2/3; object-fit:cover; border-radius:3px 10px 10px 3px; }
                .sp-cover-img-sq { display:block; width:100%; aspect-ratio:1/1; object-fit:contain; border-radius:12px; }
                .sp-spine {
                    position:absolute; left:0; top:0; bottom:0; width:18px;
                    background:linear-gradient(to right,rgba(0,0,0,0.36) 0%,rgba(0,0,0,0.08) 60%,transparent 100%);
                    border-radius:3px 0 0 3px; pointer-events:none; z-index:1;
                }
                .sp-gloss {
                    position:absolute; inset:0;
                    background:linear-gradient(140deg,rgba(255,255,255,0.22) 0%,transparent 48%);
                    border-radius:3px 10px 10px 3px; pointer-events:none; z-index:2;
                }
                .sp-discount-badge {
                    position:absolute; top:-12px; right:-12px; width:58px; height:58px; z-index:3;
                    background:linear-gradient(135deg,#dc2626,#991b1b);
                    border-radius:50%; display:flex; flex-direction:column;
                    align-items:center; justify-content:center; line-height:1;
                    box-shadow:0 4px 14px rgba(220,38,38,0.5); color:white;
                }

                /* ── Info column ── */
                .sp-info { min-width:0; }

                /* white card wrapper for info */
                .sp-info-card { background:white; border-radius:16px; border:1px solid #e5e7eb; padding:28px; margin-bottom:20px; }

                /* ── Meta Slider (Replacement for Categories) ── */
                .sp-meta-slider-wrap {
                    width: 100%;
                    overflow: hidden;
                    margin-bottom: 20px;
                    position: relative;
                    padding-bottom: 12px;
                    border-bottom: 1px solid #f0f0f0;
                }
                .sp-meta-slider-wrap::after {
                    content: '';
                    position: absolute;
                    top: 0; right: 0; bottom: 0;
                    width: 40px;
                    background: linear-gradient(to right, transparent, white);
                    pointer-events: none;
                }
                .sp-meta-slider {
                    display: flex;
                    align-items: center;
                    overflow-x: auto;
                    gap: 0;
                    scrollbar-width: none; /* Firefox */
                    -ms-overflow-style: none; /* IE/Edge */
                    padding-bottom: 5px;
                    cursor: grab;
                }
                .sp-meta-slider:active { cursor: grabbing; }
                .sp-meta-slider::-webkit-scrollbar { display: none; }
                .sp-meta-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    padding: 0 18px;
                    border-right: 1px solid #e5e7eb;
                    min-width: 120px;
                }
                .sp-meta-item:last-child { border-right: none; }
                .sp-meta-lbl {
                    font-size: 0.65rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    color: #6b7280;
                    font-weight: 700;
                    margin-bottom: 6px;
                    font-family: 'Hind Siliguri', sans-serif;
                }
                .sp-meta-mid {
                    font-size: 1.1rem;
                    font-weight: 700;
                    color: #111827;
                    margin-bottom: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 24px;
                }
                .sp-meta-bot {
                    font-size: 0.85rem;
                    color: #4b5563;
                    font-family: 'Hind Siliguri', sans-serif;
                    text-align: center;
                    max-width: 160px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sp-meta-link {
                    color: #4b5563;
                    text-decoration: none;
                    transition: color 0.15s;
                }
                .sp-meta-link:hover {
                    color: #166534;
                    text-decoration: underline;
                }

                .sp-title {
                    font-family:'Hind Siliguri', sans-serif;
                    font-size:clamp(1.4rem, 2.5vw, 1.8rem);
                    font-weight:700; color:#0f172a; line-height:1.2;
                    margin-bottom:14px;
                    display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px;
                }

                /* Author links */
                .sp-author-link { font-family:'Hind Siliguri', sans-serif; font-size:0.9rem; font-weight:600; color:#166534; text-decoration:none; border-bottom:1.5px solid #bbf7d0; transition:all .15s; line-height:1.5; }
                .sp-author-link:hover { color:#14532d; border-color:#14532d; }

                /* Divider */
                .sp-divider { height:1px; background:#f0f0f0; margin:20px 0; }

                /* Price block */
                .sp-price-block { margin-bottom:22px; }
                .sp-price-row { display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin-bottom:6px; }
                .sp-price-final { font-family:'Hind Siliguri', sans-serif; font-size:clamp(2rem,4vw,2.8rem); font-weight:700; color:#0f172a; line-height:1; }
                .sp-price-orig { font-size:1.15rem; color:#9ca3af; text-decoration:line-through; font-weight:400; }
                .sp-price-save { font-size:0.82rem; color:#166534; font-weight:600; font-family:'Hind Siliguri',sans-serif; margin-top:4px; display:block; }
                .sp-disc-pill { display:inline-flex; align-items:center; padding:3px 10px; background:#fef2f2; border:1px solid #fecaca; border-radius:100px; font-size:0.72rem; font-weight:700; color:#dc2626; font-family:'Hind Siliguri',sans-serif; }

                /* Qty + Buy */
                .sp-action-wrap { background:white; border-radius:16px; border:1px solid #e5e7eb; padding:20px; margin-bottom:20px; }
                .sp-qty-row { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
                .sp-qty-lbl { font-size:0.85rem; font-weight:600; color:#6b7280; font-family:'Hind Siliguri',sans-serif; min-width:56px; }
                .sp-qty-ctrl { display:flex; align-items:stretch; border:2px solid #e5e7eb; border-radius:10px; overflow:hidden; background:white; height:46px; }
                .sp-qty-btn { width:44px; display:flex; align-items:center; justify-content:center; font-size:1.4rem; font-weight:300; color:#6b7280; cursor:pointer; background:none; border:none; transition:background .12s, color .12s; user-select:none; }
                .sp-qty-btn:hover:not(:disabled) { background:#f3f4f6; color:#0f172a; }
                .sp-qty-btn:disabled { opacity:.4; cursor:not-allowed; }
                .sp-qty-num { min-width:44px; text-align:center; font-size:1rem; font-weight:700; color:#0f172a; border-left:1px solid #f3f4f6; border-right:1px solid #f3f4f6; display:flex; align-items:center; justify-content:center; font-family:'Hind Siliguri',sans-serif; }

                .sp-buy-btn {
                    width:100%; height:58px;
                    background:linear-gradient(135deg, #166534 0%, #14532d 50%, #052e16 100%);
                    color:white; border:none; border-radius:12px;
                    font-family:'Hind Siliguri',sans-serif; font-size:1.18rem; font-weight:700;
                    letter-spacing:0.025em; cursor:pointer;
                    display:flex; align-items:center; justify-content:center; gap:10px;
                    position:relative; overflow:hidden;
                    box-shadow:0 4px 20px rgba(22,101,52,0.35);
                    transition:transform .2s, box-shadow .2s, filter .2s;
                }
                .sp-buy-btn::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.12) 0%,transparent 55%); pointer-events:none; }
                .sp-buy-btn::after { content:''; position:absolute; inset:0; border-radius:12px; box-shadow:inset 0 1px 0 rgba(255,255,255,0.15); pointer-events:none; }
                .sp-buy-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 30px rgba(22,101,52,0.45); filter:brightness(1.07); }
                .sp-buy-btn:active:not(:disabled) { transform:translateY(0); }
                .sp-buy-btn:disabled { opacity:.72; cursor:not-allowed; }

                /* Trust badges */
                .sp-trust { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:0; }
                .sp-trust-item { display:flex; align-items:center; gap:9px; padding:11px 13px; background:white; border:1px solid #e5e7eb; border-radius:10px; }
                .sp-trust-icon { flex-shrink:0; width:34px; height:34px; border-radius:9px; background:#f0fdf4; display:flex; align-items:center; justify-content:center; }
                .sp-trust-title { font-size:0.73rem; font-weight:700; color:#111827; font-family:'Hind Siliguri',sans-serif; display:block; }
                .sp-trust-sub { font-size:0.64rem; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; display:block; margin-top:1px; }

                /* ── Sidebar ── */
                .sp-sidebar { display:none; }
                @media(min-width:1100px){ .sp-sidebar { display:flex; flex-direction:column; gap:16px; } }
                .sp-sidebar-sticky { position:sticky; top:90px; display:flex; flex-direction:column; gap:16px; }
                .sp-sidebar-card { background:white; border:1px solid #e5e7eb; border-radius:14px; padding:20px; }
                .sp-sidebar-head { font-size:0.68rem; font-weight:700; text-transform:uppercase; letter-spacing:0.13em; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; margin-bottom:14px; display:flex; align-items:center; gap:8px; }
                .sp-sidebar-head::after { content:''; flex:1; height:1px; background:#f3f4f6; }

                .sp-spec-table { width:100%; border-collapse:collapse; }
                .sp-spec-table tr { border-bottom:1px solid #f9fafb; }
                .sp-spec-table tr:last-child { border-bottom:none; }
                .sp-spec-table td { padding:9px 4px; font-family:'Hind Siliguri',sans-serif; font-size:0.82rem; vertical-align:top; }
                .sp-spec-table td:first-child { color:#9ca3af; font-weight:600; width:45%; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.07em; padding-right:8px; }
                .sp-spec-table td:last-child { color:#111827; font-weight:500; }

                .sp-delivery-item { display:flex; align-items:flex-start; gap:10px; padding:9px 0; border-bottom:1px solid #f9fafb; }
                .sp-delivery-item:last-child { border-bottom:none; padding-bottom:0; }
                .sp-delivery-icon { flex-shrink:0; width:32px; height:32px; border-radius:8px; background:#f0fdf4; display:flex; align-items:center; justify-content:center; margin-top:1px; }
                .sp-delivery-lbl { font-size:0.82rem; font-weight:600; color:#111827; font-family:'Hind Siliguri',sans-serif; display:block; }
                .sp-delivery-sub { font-size:0.72rem; color:#9ca3af; font-family:'Hind Siliguri',sans-serif; display:block; margin-top:1px; }

                /* ── Description section ── */
                .sp-content-section { margin-bottom:48px; }
                .sp-tabs-bar { display:flex; border-bottom:2px solid #e5e7eb; margin-bottom:28px; gap:0; overflow-x:auto; background:white; border-radius:12px 12px 0 0; border:1px solid #e5e7eb; border-bottom:none; padding:0 8px; }
                .sp-tab-btn {
                    padding:14px 22px; font-size:0.92rem; font-weight:600;
                    font-family:'Hind Siliguri',sans-serif; color:#9ca3af;
                    border:none; border-bottom:2px solid transparent; margin-bottom:-1px;
                    cursor:pointer; background:none; white-space:nowrap; transition:all .18s;
                }
                .sp-tab-btn.active { color:#166534; border-bottom-color:#166534; }
                .sp-tab-btn:hover:not(.active) { color:#374151; }

                .sp-tab-content { background:white; border:1px solid #e5e7eb; border-radius:0 0 12px 12px; padding:28px; }

                .sp-desc-body { font-family:'Hind Siliguri',sans-serif; font-size:1rem; line-height:2.05; color:#374151; max-width:720px; }
                .sp-desc-body p { margin-bottom:1.2em; }
                .sp-desc-body h2, .sp-desc-body h3 { font-weight:700; color:#0f172a; margin:1.6em 0 .4em; font-family:'Hind Siliguri', sans-serif; }
                .sp-desc-clamp { max-height:220px; overflow:hidden; position:relative; }
                .sp-desc-clamp::after { content:''; position:absolute; bottom:0; left:0; right:0; height:90px; background:linear-gradient(to bottom,transparent,white); pointer-events:none; }
                .sp-read-more { display:inline-flex; align-items:center; gap:5px; margin-top:18px; font-family:'Hind Siliguri',sans-serif; font-size:0.9rem; font-weight:700; color:#166534; background:none; border:none; cursor:pointer; padding:0; transition:opacity .15s; }
                .sp-read-more:hover { opacity:.75; }

                /* Full spec table in tab */
                .sp-spec-full { width:100%; border-collapse:collapse; font-family:'Hind Siliguri',sans-serif; }
                .sp-spec-full tr { border-bottom:1px solid #f3f4f6; }
                .sp-spec-full tr:last-child { border-bottom:none; }
                .sp-spec-full td { padding:13px 16px; font-size:0.9rem; vertical-align:middle; }
                .sp-spec-full td:first-child { color:#9ca3af; font-weight:700; width:38%; font-size:0.78rem; text-transform:uppercase; letter-spacing:0.09em; }
                .sp-spec-full td:last-child { color:#111827; font-weight:500; }
                .sp-spec-full tr:nth-child(even) td { background:#fafafa; }

                /* ── Related ── */
                .sp-related-hdr { display:flex; align-items:center; gap:14px; margin-bottom:24px; }
                .sp-related-title { font-family:'Hind Siliguri', sans-serif; font-size:1.4rem; font-weight:700; color:#0f172a; white-space:nowrap; }
                .sp-related-line { flex:1; height:2px; background:linear-gradient(to right,#bbf7d0,transparent); border-radius:2px; }

                /* Toast */
                @keyframes toastIn { from{opacity:0;transform:translateX(110%)} to{opacity:1;transform:translateX(0)} }
                @keyframes toastOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-110%)} }
                @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

                .sp-toast { position:fixed; top:88px; right:24px; z-index:9999; display:flex; align-items:center; gap:10px; padding:14px 20px; border-radius:14px; font-family:'Hind Siliguri',sans-serif; font-size:0.92rem; font-weight:500; white-space:nowrap; pointer-events:none; box-shadow:0 8px 32px rgba(0,0,0,0.18); animation:toastIn .32s cubic-bezier(.22,.68,0,1.2) forwards; }
                .sp-toast.hiding { animation:toastOut .28s ease-in forwards; }
                .sp-toast-success { background:#0f172a; color:#fff; }
                .sp-toast-error   { background:#dc2626; color:#fff; }
            `}),e.jsx("div",{className:"sp",children:e.jsxs("div",{className:"sp-container",children:[e.jsxs("nav",{className:"sp-bc",children:[e.jsx(r,{href:route("home"),children:"হোম"}),e.jsx("span",{className:"sp-bc-sep",children:"›"}),e.jsx(r,{href:route("shop"),children:"বই"}),s.categories?.map(i=>e.jsxs("span",{style:{display:"contents"},children:[e.jsx("span",{className:"sp-bc-sep",children:"›"}),e.jsx(r,{href:route("shop",{category:i.id}),children:i.name})]},i.id)),e.jsx("span",{className:"sp-bc-sep",children:"›"}),e.jsx("span",{className:"sp-bc-cur",children:s.name})]}),e.jsxs("div",{className:"sp-main",children:[e.jsx("div",{className:"sp-cover-col",children:e.jsx("div",{className:"sp-sticky",children:e.jsxs("div",{className:`sp-book-3d${p?" sp-book-3d-sq":""}`,style:p?{maxWidth:"100%"}:{maxWidth:240},children:[!p&&e.jsx("div",{className:"sp-spine"}),s.thumbnail?e.jsx("img",{src:`/storage/${s.thumbnail}`,className:p?"sp-cover-img-sq":"sp-cover-img",alt:s.name,onLoad:$}):e.jsx("div",{className:"sp-cover-img",style:{background:"#e5e7eb",display:"flex",alignItems:"center",justifyContent:"center",color:"#9ca3af",fontSize:"0.9rem",fontFamily:"'Hind Siliguri',sans-serif"},children:"কভার নেই"}),!p&&e.jsx("div",{className:"sp-gloss"}),y>0&&e.jsxs("div",{className:"sp-discount-badge",children:[e.jsx("span",{style:{fontSize:"0.55rem",fontWeight:700,opacity:.85,letterSpacing:"0.04em",fontFamily:"'Hind Siliguri',sans-serif"},children:"সেভ"}),e.jsxs("span",{style:{fontSize:"1.1rem",fontWeight:800},children:[y,"%"]})]})]})})}),e.jsxs("div",{className:"sp-info",children:[e.jsxs("div",{className:"sp-info-card",children:[e.jsx("div",{className:"sp-meta-slider-wrap",onMouseEnter:()=>d(!0),onMouseLeave:()=>d(!1),onTouchStart:()=>d(!0),onTouchEnd:()=>d(!1),children:e.jsxs("div",{className:"sp-meta-slider",ref:l,onMouseDown:I,onMouseLeave:E,onMouseUp:T,onMouseMove:X,children:[s.language&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Language"}),e.jsx("span",{className:"sp-meta-mid",children:s.language==="বাংলা"||s.language==="Bangla"?"BN":s.language.substring(0,2).toUpperCase()}),e.jsx("span",{className:"sp-meta-bot",children:s.language})]}),s.publications?.length>0&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Publication"}),e.jsx("span",{className:"sp-meta-mid",children:e.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"})})}),e.jsx(r,{onClick:j,href:route("shop",{publication:s.publications[0].id}),className:"sp-meta-bot sp-meta-link",children:s.publications[0].name})]}),s.authors?.length>0&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Author"}),e.jsx("span",{className:"sp-meta-mid",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"m12 19 7-7 3 3-7 7-3-3z"}),e.jsx("path",{d:"m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"}),e.jsx("path",{d:"m2 2 7.586 7.586"}),e.jsx("circle",{cx:"11",cy:"11",r:"2"})]})}),e.jsx(r,{onClick:j,href:route("shop",{author:s.authors[0].id}),className:"sp-meta-bot sp-meta-link",children:s.authors[0].name})]}),s.isbn?e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"ISBN"}),e.jsx("span",{className:"sp-meta-mid",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"}),e.jsx("path",{d:"M7 7h.01"}),e.jsx("path",{d:"M11 7h.01"}),e.jsx("path",{d:"M15 7h.01"}),e.jsx("path",{d:"M7 11h.01"}),e.jsx("path",{d:"M11 11h.01"}),e.jsx("path",{d:"M15 11h.01"}),e.jsx("path",{d:"M7 15h.01"}),e.jsx("path",{d:"M11 15h.01"}),e.jsx("path",{d:"M15 15h.01"})]})}),e.jsx("span",{className:"sp-meta-bot",children:s.isbn})]}):s.categories?.length>0&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Category"}),e.jsx("span",{className:"sp-meta-mid",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"3",width:"7",height:"7"}),e.jsx("rect",{x:"14",y:"3",width:"7",height:"7"}),e.jsx("rect",{x:"14",y:"14",width:"7",height:"7"}),e.jsx("rect",{x:"3",y:"14",width:"7",height:"7"})]})}),e.jsx(r,{onClick:j,href:route("shop",{category:s.categories[s.categories.length-1].id}),className:"sp-meta-bot sp-meta-link",children:s.categories[s.categories.length-1].name})]}),s.edition&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Edition"}),e.jsx("span",{className:"sp-meta-mid",children:s.edition}),e.jsx("span",{className:"sp-meta-bot",children:"সংস্করণ"})]}),s.pages&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Pages"}),e.jsx("span",{className:"sp-meta-mid",children:s.pages}),e.jsx("span",{className:"sp-meta-bot",children:"পৃষ্ঠা"})]}),s.country&&e.jsxs("div",{className:"sp-meta-item",children:[e.jsx("span",{className:"sp-meta-lbl",children:"Country"}),e.jsx("span",{className:"sp-meta-mid",children:s.country==="বাংলাদেশ"||s.country==="Bangladesh"?"BD":s.country.substring(0,2).toUpperCase()}),e.jsx("span",{className:"sp-meta-bot",children:s.country})]})]})}),e.jsxs("h1",{className:"sp-title",children:[e.jsx("span",{children:s.name}),s.authors?.length>0&&e.jsxs("span",{style:{fontSize:"0.9rem",fontWeight:500,fontFamily:"'Hind Siliguri', sans-serif",color:"#4b5563"},children:["by"," ",s.authors.map((i,t)=>e.jsxs("span",{children:[e.jsx(r,{href:route("shop",{author:i.id}),className:"sp-author-link",children:i.name}),t<s.authors.length-1&&", "]},i.id))]})]}),e.jsx("div",{className:"sp-divider"}),e.jsxs("div",{className:"sp-price-block",children:[e.jsxs("div",{className:"sp-price-row",children:[e.jsxs("span",{className:"sp-price-final",children:["৳",h.toLocaleString()]}),s.discount_value>0&&e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"sp-price-orig",children:["৳",o.toLocaleString()]}),e.jsxs("span",{className:"sp-disc-pill",children:[y,"% ছাড়"]})]})]}),H>0&&e.jsxs("span",{className:"sp-price-save",children:["আপনি সাশ্রয় করছেন ৳",H.toLocaleString()]})]}),s.short_description&&e.jsx("p",{style:{fontSize:"0.9rem",color:"#6b7280",lineHeight:1.8,fontFamily:"'Hind Siliguri',sans-serif",fontWeight:400,margin:"0 0 4px"},children:s.short_description})]}),e.jsxs("div",{className:"sp-action-wrap",children:[e.jsxs("div",{className:"sp-qty-row",children:[e.jsx("span",{className:"sp-qty-lbl",children:"পরিমাণ"}),e.jsxs("div",{className:"sp-qty-ctrl",children:[e.jsx("button",{className:"sp-qty-btn",onClick:()=>w(i=>Math.max(1,i-1)),disabled:m,children:"−"}),e.jsx("span",{className:"sp-qty-num",children:x}),e.jsx("button",{className:"sp-qty-btn",onClick:()=>w(i=>i+1),disabled:m,children:"+"})]}),e.jsxs("span",{style:{fontSize:"0.78rem",color:"#9ca3af",fontFamily:"'Hind Siliguri',sans-serif"},children:["মোট: ",e.jsxs("strong",{style:{color:"#0f172a"},children:["৳",(h*x).toLocaleString()]})]})]}),e.jsx("button",{className:"sp-buy-btn",onClick:R,disabled:m,children:m?e.jsxs(e.Fragment,{children:[e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{animation:"spin 1s linear infinite"},children:e.jsx("path",{d:"M21 12a9 9 0 1 1-6.219-8.56"})}),"অপেক্ষা করুন..."]}):e.jsxs(e.Fragment,{children:[e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),e.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),e.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]}),"এখনই কিনুন"]})})]}),e.jsxs("div",{className:"sp-trust",children:[e.jsxs("div",{className:"sp-trust-item",children:[e.jsx("div",{className:"sp-trust-icon",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"1",y:"3",width:"15",height:"13"}),e.jsx("polygon",{points:"16 8 20 8 23 11 23 16 16 16 16 8"}),e.jsx("circle",{cx:"5.5",cy:"18.5",r:"2.5"}),e.jsx("circle",{cx:"18.5",cy:"18.5",r:"2.5"})]})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-trust-title",children:"দ্রুত ডেলিভারি"}),e.jsx("span",{className:"sp-trust-sub",children:"৩–৫ কার্যদিবস"})]})]}),e.jsxs("div",{className:"sp-trust-item",children:[e.jsx("div",{className:"sp-trust-icon",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("polyline",{points:"23 4 23 10 17 10"}),e.jsx("path",{d:"M20.49 15a9 9 0 1 1-2.12-9.36L23 10"})]})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-trust-title",children:"৭ দিন রিটার্ন"}),e.jsx("span",{className:"sp-trust-sub",children:"ঝামেলামুক্ত"})]})]}),e.jsxs("div",{className:"sp-trust-item",children:[e.jsx("div",{className:"sp-trust-icon",children:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-trust-title",children:"১০০% আসল"}),e.jsx("span",{className:"sp-trust-sub",children:"অরিজিনাল বই"})]})]}),e.jsxs("div",{className:"sp-trust-item",children:[e.jsx("div",{className:"sp-trust-icon",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"1",y:"4",width:"22",height:"16",rx:"2",ry:"2"}),e.jsx("line",{x1:"1",y1:"10",x2:"23",y2:"10"})]})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-trust-title",children:"নিরাপদ পেমেন্ট"}),e.jsx("span",{className:"sp-trust-sub",children:"বিকাশ / কার্ড / নগদ"})]})]})]})]}),e.jsx("div",{className:"sp-sidebar",children:e.jsxs("div",{className:"sp-sidebar-sticky",children:[e.jsxs("div",{className:"sp-sidebar-card",children:[e.jsx("p",{className:"sp-sidebar-head",children:"বইয়ের তথ্য"}),e.jsx("table",{className:"sp-spec-table",children:e.jsxs("tbody",{children:[s.language&&e.jsxs("tr",{children:[e.jsx("td",{children:"ভাষা"}),e.jsx("td",{children:s.language})]}),s.pages&&e.jsxs("tr",{children:[e.jsx("td",{children:"পৃষ্ঠা"}),e.jsx("td",{children:s.pages})]}),s.edition&&e.jsxs("tr",{children:[e.jsx("td",{children:"সংস্করণ"}),e.jsx("td",{children:s.edition})]}),s.country&&e.jsxs("tr",{children:[e.jsx("td",{children:"দেশ"}),e.jsx("td",{children:s.country})]})]})})]}),e.jsxs("div",{className:"sp-sidebar-card",children:[e.jsx("p",{className:"sp-sidebar-head",children:"ডেলিভারি তথ্য"}),e.jsxs("div",{className:"sp-delivery-item",children:[e.jsx("div",{className:"sp-delivery-icon",children:e.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-delivery-lbl",children:"ঢাকার ভেতরে"}),e.jsx("span",{className:"sp-delivery-sub",children:"৳৬০ · ১–২ কার্যদিবস"})]})]}),e.jsxs("div",{className:"sp-delivery-item",children:[e.jsx("div",{className:"sp-delivery-icon",children:e.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"#166534",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-delivery-lbl",children:"ঢাকার বাইরে"}),e.jsx("span",{className:"sp-delivery-sub",children:"৳১০০ · ৩–৫ কার্যদিবস"})]})]}),e.jsxs("div",{className:"sp-delivery-item",children:[e.jsx("div",{className:"sp-delivery-icon",style:{background:"#f0fdf4"},children:e.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"#22c55e",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})}),e.jsxs("div",{children:[e.jsx("span",{className:"sp-delivery-lbl",style:{color:"#166534"},children:"৳৫০০+ অর্ডারে ফ্রি"}),e.jsx("span",{className:"sp-delivery-sub",children:"ঢাকার মধ্যে"})]})]})]})]})})]}),e.jsxs("div",{className:"sp-content-section",children:[e.jsxs("div",{className:"sp-tabs-bar",children:[e.jsx("button",{className:`sp-tab-btn${f==="desc"?" active":""}`,onClick:()=>S("desc"),children:"বইয়ের বিবরণ"}),e.jsx("button",{className:`sp-tab-btn${f==="specs"?" active":""}`,onClick:()=>S("specs"),children:"বিস্তারিত তথ্য"})]}),e.jsxs("div",{className:"sp-tab-content",children:[f==="desc"&&e.jsxs("div",{children:[e.jsx("div",{className:`sp-desc-body${N?"":" sp-desc-clamp"}`,children:s.description?e.jsx("div",{dangerouslySetInnerHTML:{__html:s.description}}):s.short_description?e.jsx("p",{children:s.short_description}):e.jsx("p",{style:{color:"#9ca3af",fontStyle:"italic"},children:"এই বইয়ের জন্য কোনো বিবরণ পাওয়া যায়নি।"})}),!N&&e.jsxs("button",{className:"sp-read-more",onClick:()=>W(!0),children:["আরও পড়ুন",e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"6 9 12 15 18 9"})})]})]}),f==="specs"&&e.jsx("table",{className:"sp-spec-full",children:e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"বইয়ের নাম"}),e.jsx("td",{children:s.name})]}),s.authors?.length>0&&e.jsxs("tr",{children:[e.jsx("td",{children:"লেখক"}),e.jsx("td",{children:s.authors.map((i,t)=>e.jsxs("span",{children:[e.jsx(r,{href:route("shop",{author:i.id}),style:{color:"#166534",textDecoration:"none",fontWeight:"600"},children:i.name}),t<s.authors.length-1&&", "]},i.id))})]}),s.publications?.length>0&&e.jsxs("tr",{children:[e.jsx("td",{children:"প্রকাশনী"}),e.jsx("td",{children:s.publications.map((i,t)=>e.jsxs("span",{children:[e.jsx(r,{href:route("shop",{publication:i.id}),style:{color:"#166534",textDecoration:"none",fontWeight:"600"},children:i.name}),t<s.publications.length-1&&", "]},i.id))})]}),s.language&&e.jsxs("tr",{children:[e.jsx("td",{children:"ভাষা"}),e.jsx("td",{children:s.language})]}),s.pages&&e.jsxs("tr",{children:[e.jsx("td",{children:"পৃষ্ঠা সংখ্যা"}),e.jsx("td",{children:s.pages})]}),s.edition&&e.jsxs("tr",{children:[e.jsx("td",{children:"সংস্করণ"}),e.jsx("td",{children:s.edition})]}),s.country&&e.jsxs("tr",{children:[e.jsx("td",{children:"দেশ"}),e.jsx("td",{children:s.country})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"বিভাগ"}),e.jsx("td",{children:s.categories?.map(i=>i.name).join(", ")||"—"})]})]})})]})]}),v.length>0&&e.jsxs("section",{style:{marginBottom:64},children:[e.jsxs("div",{className:"sp-related-hdr",children:[e.jsx("h2",{className:"sp-related-title",children:"আরও দেখুন"}),e.jsx("div",{className:"sp-related-line"}),e.jsx(r,{href:route("shop"),style:{fontSize:"0.82rem",fontWeight:700,color:"#166534",textDecoration:"none",whiteSpace:"nowrap",fontFamily:"'Hind Siliguri',sans-serif",letterSpacing:"0.01em"},children:"সব বই দেখুন →"})]}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6",children:v.map(i=>e.jsx(V,{product:i},i.id))})]})]})}),c&&e.jsxs("div",{className:`sp-toast sp-toast-${c.type}${c.hiding?" hiding":""}`,role:"status","aria-live":"polite",children:[e.jsx("span",{style:{flexShrink:0},children:c.type==="success"?e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})}):e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"12"}),e.jsx("line",{x1:"12",y1:"16",x2:"12.01",y2:"16"})]})}),c.message]})]})}export{Z as default};
