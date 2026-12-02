// Sistema de estilo: síntesis de tres referencias.
//  · Mercury  → canvas oscuro #171721, tarjetas grafito #1e1e2a planas (sin sombras), radios 12 px, pill cobalto #5266eb
//               como ÚNICA acción primaria, ghost de contorno marfil para lo secundario, ritmo espacioso.
//  · Slash    → titulares en serif didone (Playfair Display sustituye a Ivy Presto) solo ≥ 28 px con tracking +0.01em;
//               Inter para UI/cuerpo (16 px, #e2e3e9); cobre #cc9166 únicamente en eyebrows y enlaces editoriales.
//  · Apple    → titular alineado a la izquierda con una palabra teñida, encabezados con punto final, dos arquetipos de
//               botón y nada más, aire generoso, sin degradados ni sombras.
// Reglas: radios solo 12 px (tarjetas) / 4 px (estructura) / 9999 px (controles). Peso máximo de titulares 500.
// Cromáticos permitidos: cobalto (acción), cobre (editorial), salvia desaturada (estado positivo). Nada más.

export const tokens = `
:root{
  --canvas:#171721; --card:#1e1e2a; --panel:#272735; --hair:#2e3038; --hair2:#464853;
  --steel:#777a88; --fog:#9194a1; --mist:#acafb9; --silver:#c7c9d1; --bone:#e2e3e9; --ivory:#ededf3; --white:#ffffff; --inverse:#000000;
  --cobalt:#5266eb; --cobalt-hover:#6377f0; --copper:#cc9166; --sage:#8fb996; --nav-bg:rgba(23,23,33,.72); --esquema:dark;
  --font-display:'Playfair Display',"Ivy Presto",Georgia,"Times New Roman",serif;
  --font-text:'Inter',ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
  --r-card:12px; --r-pill:9999px; --r-sm:4px;
  --serif:var(--font-display); --sans:var(--font-text);
  /* Escala de medios: ninguna imagen de contenido pasa de estos anchos */
  --media-lg:880px; --media-md:640px;
}
/* Tema claro: la misma voz (serif, cobre, cobalto, sin sombras) sobre el lienzo blanco de la referencia Apple */
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){
  --canvas:#f5f5f7; --card:#ffffff; --panel:#e2e2e5; --hair:#d6d6d6; --hair2:#c7c9d1;
  --steel:#777a88; --fog:#5e616e; --mist:#474747; --silver:#333336; --bone:#1d1d1f; --ivory:#1d1d1f; --white:#08080a; --inverse:#ffffff;
  --cobalt:#0071e3; --cobalt-hover:#0077ed; --copper:#a8663a; --sage:#3f7a48; --nav-bg:rgba(245,245,247,.8); --esquema:light;
}}
:root[data-theme="light"]{
  --canvas:#f5f5f7; --card:#ffffff; --panel:#e2e2e5; --hair:#d6d6d6; --hair2:#c7c9d1;
  --steel:#777a88; --fog:#5e616e; --mist:#474747; --silver:#333336; --bone:#1d1d1f; --ivory:#1d1d1f; --white:#08080a; --inverse:#ffffff;
  --cobalt:#0071e3; --cobalt-hover:#0077ed; --copper:#a8663a; --sage:#3f7a48; --nav-bg:rgba(245,245,247,.8); --esquema:light;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;color-scheme:var(--esquema)}
body{transition:background-color .2s,color .2s}
body{font-family:var(--font-text);font-size:16px;line-height:1.5;background:var(--canvas);color:var(--bone);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
[hidden]{display:none!important}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
h1,h2{font-family:var(--font-display);font-weight:400;letter-spacing:.01em;color:var(--white)}
h3{font-family:var(--font-text);font-weight:500;color:var(--white)}
::selection{background:var(--cobalt);color:#fff}
.wrap{width:min(1216px,100% - 48px);margin-inline:auto}
@media(max-width:480px){.wrap{width:calc(100% - 32px)}}
.eyebrow{display:inline-block;font-size:13px;font-weight:600;letter-spacing:-.02em;line-height:1;color:var(--copper);text-transform:uppercase}
`;

export const cssIndex = tokens + `
/* Nav: transparente sobre el hero, vidrio esmerilado al hacer scroll */
.nav{position:sticky;top:0;z-index:50;background:var(--nav-bg);backdrop-filter:blur(20px) saturate(1.4);border-bottom:1px solid var(--hair)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:12px}
.brand{font-family:var(--font-display);font-size:22px;letter-spacing:.01em;display:flex;align-items:center;gap:10px;color:var(--white);white-space:nowrap}
@media(max-width:480px){.brand{font-size:19px;gap:8px}.nav .btn-sm{padding:8px 12px}.nav .btn-sm svg{display:none}}
.brand .dot{width:8px;height:8px;border-radius:50%;background:var(--copper)}
.nav ul{display:none;list-style:none;gap:4px;font-size:14px;color:var(--fog)}
.nav-acc{display:flex;align-items:center;gap:8px}
.tema{width:38px;height:38px;border-radius:var(--r-pill);border:1px solid var(--hair2);color:var(--ivory);display:inline-flex;align-items:center;justify-content:center;transition:background .15s,border-color .15s}
.tema:hover{background:var(--panel);border-color:var(--steel)}
.tema svg{width:18px;height:18px}
.tema .sol{display:none}.tema .luna{display:block}
:root[data-theme="light"] .tema .sol{display:block}:root[data-theme="light"] .tema .luna{display:none}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]) .tema .sol{display:block}:root:not([data-theme="dark"]) .tema .luna{display:none}}
.nav ul a{padding:6px 10px;border-radius:var(--r-pill);transition:color .15s}
.nav ul a:hover{color:var(--white)}
@media(min-width:820px){.nav ul{display:flex}}

/* Botones: dos arquetipos */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:var(--r-pill);padding:10px 20px;font-size:14px;font-weight:500;line-height:1.4;background:transparent;color:var(--ivory);border:1px solid var(--ivory);white-space:nowrap;transition:background .15s,color .15s,border-color .15s}
.btn:hover{background:var(--panel)}
.btn-wa{background:var(--cobalt);color:#fff;border-color:var(--cobalt)}
.btn-wa:hover{background:var(--cobalt-hover);border-color:var(--cobalt-hover)}
.btn-accent{border-color:var(--steel);color:var(--ivory)}
.btn-sm{padding:8px 16px;font-size:13px}
.btn svg{width:16px;height:16px;flex:none}

/* Hero */
.hero{padding:88px 0 96px;border-bottom:1px solid var(--hair)}
.hero .wrap{display:grid;gap:48px;align-items:center}
@media(min-width:820px){.hero{padding:128px 0 144px}.hero .wrap{grid-template-columns:1fr 260px;gap:72px}}
.kicker{display:inline-block;font-size:13px;font-weight:600;letter-spacing:-.02em;line-height:1;color:var(--copper);text-transform:uppercase;margin-bottom:24px}
.hero h1{font-size:clamp(42px,6vw,76px);line-height:1.02;letter-spacing:.01em;text-wrap:balance}
.hero h1 em{font-style:italic;color:var(--copper)}
.hero .lead{margin-top:28px;font-size:20px;line-height:1.38;letter-spacing:-.04em;font-weight:300;color:var(--mist);max-width:36ch;text-wrap:pretty}
@media(max-width:480px){.hero .lead{font-size:18px;letter-spacing:-.02em}}
.hero .ctas{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:36px}
.hero .proof{display:flex;flex-wrap:wrap;gap:12px 32px;margin-top:48px;font-size:14px;color:var(--fog)}
.hero .proof b{font-family:var(--font-display);font-weight:400;font-size:28px;line-height:1;color:var(--white);margin-right:6px;vertical-align:-3px}
.foto{position:relative;justify-self:center;width:220px;background:var(--card);border-radius:var(--r-card);padding:10px}
.foto img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:8px;background:var(--panel);filter:saturate(.85)}
.foto .tag{padding:16px 8px 6px;font-size:14px;color:var(--fog)}
.foto .tag b{display:block;font-family:var(--font-display);font-weight:400;font-size:21px;color:var(--white);letter-spacing:.01em;margin-bottom:2px}

/* Bandas: un solo canvas continuo, ritmo por aire y hairlines */
section{padding:112px 0}
@media(min-width:820px){section{padding:160px 0}}
.alt{border-block:1px solid var(--hair)}
.sec-head{margin-bottom:48px;max-width:720px}
.sec-head h2{font-size:clamp(32px,5vw,52px);line-height:1.13;letter-spacing:.01em}
.sec-head p{margin-top:16px;color:var(--fog);font-size:18px;line-height:1.38;letter-spacing:-.02em}

/* Cómo trabajo */
.pasos{display:grid;gap:16px}
@media(min-width:720px){.pasos{grid-template-columns:repeat(3,1fr)}}
.paso{background:var(--card);border-radius:var(--r-card);padding:32px}
.paso .n{font-family:var(--font-display);font-size:44px;line-height:1;color:var(--copper);margin-bottom:20px}
.paso h3{font-size:18px;margin-bottom:8px}
.paso p{color:var(--fog);font-size:16px}

/* Planes: renta o compra */
.formas{display:grid;gap:16px}
@media(min-width:720px){.formas{grid-template-columns:repeat(2,1fr)}}
.forma{background:var(--card);border-radius:var(--r-card);padding:32px;display:flex;flex-direction:column;gap:12px}
.forma h3{font-size:22px}
.forma p{color:var(--fog);font-size:16px}
.forma ul{margin:4px 0 0;padding-left:18px;color:var(--fog);font-size:15px;display:grid;gap:6px}
.forma .ideal{margin-top:auto;padding-top:8px;color:var(--ivory);font-weight:500}

/* Filtros */
.filtros{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:32px}
.chip{border:1px solid var(--steel);background:transparent;color:var(--ivory);border-radius:var(--r-pill);padding:8px 14px;font-size:13px;font-weight:500}
.chip[aria-pressed="true"]{background:var(--white);color:var(--inverse);border-color:var(--white)}

/* Casos */
.casos{display:grid;gap:16px}
@media(min-width:820px){.casos{grid-template-columns:repeat(2,1fr)}}
.caso{background:var(--card);border-radius:var(--r-card);display:flex;flex-direction:column;min-width:0;overflow:hidden}
.caso-img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;background:var(--panel);border-bottom:1px solid var(--hair)}
.caso-body{padding:24px 28px 28px;display:flex;flex-direction:column;gap:14px;flex:1}
.caso-link{display:block;overflow:hidden}
.caso-link img{transition:transform .35s ease}
.caso:hover .caso-link img{transform:scale(1.03)}
.caso .eyebrow{margin-bottom:8px}
.caso h3 a:hover{color:var(--copper)}
.btn-ghost{border-color:var(--hair2);color:var(--mist)}
.caso.oculto{display:none}
.caso-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.caso h3{font-family:var(--font-display);font-weight:400;font-size:26px;line-height:1.15;letter-spacing:.01em}
.caso .cli{color:var(--fog);font-size:14px;margin-top:6px}
.estado{font-size:12px;font-weight:500;padding:4px 10px;border-radius:var(--r-pill);white-space:nowrap;flex:none;border:1px solid var(--steel);color:var(--mist);background:transparent}
.e-prod{color:var(--sage);border-color:var(--sage)}
.e-prop{color:var(--copper);border-color:var(--copper)}
.e-acad{color:var(--mist);border-color:var(--steel)}
.e-demo{color:var(--ivory);border-color:var(--ivory)}
.caso .resumen{color:var(--fog);font-size:15px;line-height:1.5}
.psr{display:grid;gap:12px}
.psr div{border-top:1px solid var(--hair);padding-top:12px}
.psr b{display:block;font-size:13px;font-weight:600;letter-spacing:-.02em;text-transform:uppercase;color:var(--copper);margin-bottom:6px}
.psr p{font-size:15px;line-height:1.5;color:var(--silver)}
.psr ul{display:none;padding-left:18px;font-size:15px;line-height:1.5;color:var(--silver)}
.psr li+li{margin-top:4px}
.caso.abierto .psr ul{display:block}
.caso.abierto .psr p{display:none}
.stack{display:flex;flex-wrap:wrap;gap:6px}
.stack span{font-size:12px;border:1px solid var(--hair2);color:var(--mist);border-radius:var(--r-pill);padding:4px 10px}
.caso-acc{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:4px}
.caso-acc .btn{flex:1 1 auto;min-width:0}
.caso-acc .btn-ghost{flex:0 0 auto;padding-inline:12px}
.link-mas{font-size:14px;font-weight:500;color:var(--copper);align-self:flex-start;border-bottom:1px solid transparent}
.link-mas:hover{border-bottom-color:var(--copper)}

/* Productos: software propio listo para usar (captura a la izquierda, ficha a la derecha) */
.productos{display:grid;gap:16px}
.producto{background:var(--card);border-radius:var(--r-card);overflow:hidden;display:grid}
.producto-img{display:flex;align-items:center;justify-content:center;padding:clamp(18px,3.2vw,36px);background:radial-gradient(55% 75% at 80% 105%,rgba(130,190,255,.5),transparent 62%),radial-gradient(45% 60% at 8% -5%,rgba(0,170,255,.4),transparent 60%),linear-gradient(155deg,#08307a 0%,#0046a0 48%,#0b63db 100%)}
.producto-img picture{display:block;width:100%;box-shadow:0 16px 36px rgba(0,10,40,.45),0 3px 10px rgba(0,10,40,.3);transition:transform .3s ease}
.producto-img img{width:100%;height:auto}
.producto:hover .producto-img picture{transform:translateY(-4px)}
@media(min-width:900px){
  .producto{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
}
.producto-body{padding:32px;display:flex;flex-direction:column;gap:16px}
.producto .eyebrow{margin-bottom:10px}
.producto h3{font-family:var(--font-display);font-weight:400;font-size:34px;line-height:1.1;letter-spacing:.01em}
.producto h3 a:hover{color:var(--copper)}
.producto .resumen{color:var(--fog);font-size:16px;line-height:1.5}
.producto .ventajas{margin:0;gap:10px}
.producto .ventajas li{font-size:15px}
.producto .caso-acc .btn{flex:0 1 auto}
@media(max-width:600px){.producto-body{padding:24px}.producto h3{font-size:28px}}

/* Credenciales (página de caso) */
.cred{border:1px solid var(--hair2);border-radius:var(--r-card);padding:12px 14px;font-size:14px;display:grid;gap:6px;background:var(--canvas)}
.cred .row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.cred code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;background:var(--panel);color:var(--ivory);padding:2px 8px;border-radius:var(--r-sm)}
.cred button,.cred a{font-size:13px;font-weight:600;color:var(--copper);padding:2px 0}
.cred small{color:var(--fog);font-size:12px}
.demo-acc{display:flex;flex-wrap:wrap;gap:8px}

/* Sobre mí */
.sobre{display:grid;gap:48px;align-items:start}
@media(min-width:820px){.sobre{grid-template-columns:220px 1fr;gap:72px}}
.sobre img{width:220px;height:auto;aspect-ratio:1;object-fit:cover;border-radius:var(--r-card);background:var(--card);filter:saturate(.85)}
.sobre p{color:var(--bone);margin-bottom:16px;font-size:16px}
.ventajas{display:grid;gap:12px;margin:28px 0;list-style:none}
.ventajas li{display:flex;gap:12px;align-items:flex-start;font-size:16px;color:var(--bone)}
.ventajas b{color:var(--white);font-weight:500}
.ventajas svg{width:18px;height:18px;flex:none;color:var(--copper);margin-top:4px}
.pill-row{display:flex;flex-wrap:wrap;gap:6px}
.pill-row span{font-size:12px;border:1px solid var(--hair2);border-radius:var(--r-pill);padding:5px 12px;color:var(--mist)}

/* FAQ: filas con hairline, sin tarjetas */
.faq{max-width:800px;border-top:1px solid var(--hair)}
details{border-bottom:1px solid var(--hair)}
summary{cursor:pointer;list-style:none;padding:22px 0;font-family:var(--font-display);font-weight:400;font-size:24px;line-height:1.2;letter-spacing:.01em;color:var(--white);display:flex;justify-content:space-between;align-items:center;gap:16px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-family:var(--font-text);font-weight:300;font-size:28px;color:var(--steel);flex:none;line-height:1}
details[open] summary::after{content:"–"}
details p{padding:0 0 24px;color:var(--silver);max-width:64ch}

/* Contacto */
.contacto{display:grid;gap:48px}
@media(min-width:820px){.contacto{grid-template-columns:1fr 1fr;gap:72px}}
form{display:grid;gap:14px;background:var(--card);border-radius:var(--r-card);padding:32px}
label{font-size:13px;font-weight:500;color:var(--mist);display:grid;gap:8px}
input,textarea,select{font:inherit;font-size:16px;color:var(--ivory);background:transparent;border:1px solid var(--steel);border-radius:var(--r-pill);padding:12px 20px;width:100%}
input::placeholder,textarea::placeholder{color:var(--steel)}
textarea{border-radius:16px;min-height:120px;resize:vertical}
input:focus,textarea:focus,select:focus{outline:none;border-color:var(--ivory)}
.form-note{font-size:12px;color:var(--fog)}
.presupuesto{display:grid;gap:8px}
.pres-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}
.pres-h output{font-size:16px;font-weight:600;color:var(--ivory)}
input[type=range]{padding:0;border:0;border-radius:0;height:32px;accent-color:var(--copper);cursor:pointer;touch-action:manipulation}
input[type=range]:disabled{opacity:.35;cursor:not-allowed}
.pres-t{display:flex;justify-content:space-between;font-size:12px;color:var(--fog)}
label.check{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--mist);min-height:44px}
label.check input{width:20px;height:20px;padding:0;border:0;accent-color:var(--copper)}
.dato{display:flex;gap:14px;align-items:flex-start;margin-bottom:24px}
.dato svg{width:20px;height:20px;color:var(--steel);flex:none;margin-top:2px}
.dato b{display:block;color:var(--white);font-weight:500}
.dato span{color:var(--fog);font-size:15px}
.dato a{color:var(--copper)}

footer{border-top:1px solid var(--hair);padding:32px 0 108px;color:var(--fog);font-size:13px}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px}
footer a{color:var(--copper)}

/* WhatsApp flotante: misma acción primaria, mismo pill cobalto */
.wa-float{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:8px;background:var(--cobalt);color:#fff;border-radius:var(--r-pill);padding:12px 20px 12px 14px;font-size:14px;font-weight:500}
.wa-float:hover{background:var(--cobalt-hover)}
.wa-float svg{width:22px;height:22px}
@media(max-width:600px){.caso-body,.paso,form{padding:24px}.caso h3{font-size:24px}.caso-acc .btn{white-space:normal;text-align:center}}
@media(max-width:480px){.wa-float span{display:none}.wa-float{padding:14px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

// PDF imprimible: papel blanco (la tinta oscura no se imprime bien) con la misma voz tipográfica y acentos.
export const cssCaso = tokens + `
@page{size:letter;margin:0}
html{color-scheme:light}
body{background:#fff;color:#1c1d22;transition:none}
h1,h2{color:#08080a}
.hoja{width:8.5in;min-height:11in;margin:0 auto;padding:.5in .6in .45in;display:flex;flex-direction:column;gap:.16in;background:#fff}
.cab{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;border-bottom:1px solid #1c1d22;padding-bottom:14px}
.cab .k{font-size:9pt;letter-spacing:-.01em;text-transform:uppercase;color:var(--copper);font-weight:600}
.cab h1{font-size:26pt;letter-spacing:.01em;line-height:1.05;margin-top:6px;font-weight:400}
.cab .cli{color:#5e616e;font-size:10pt;margin-top:4px}
.cab .yo{text-align:right;font-size:9pt;color:#5e616e;line-height:1.45}
.cab .yo b{display:block;color:#08080a;font-size:10.5pt;font-weight:500}
.estado-pdf{display:inline-block;font-size:8pt;font-weight:500;padding:3px 10px;border-radius:9999px;border:1px solid;margin-top:8px;background:transparent!important}
.resumen{font-size:12pt;line-height:1.38;letter-spacing:-.01em;color:#1c1d22;text-wrap:pretty}
.img-pdf{width:100%;height:1.7in;object-fit:cover;object-position:top;border-radius:8px;border:1px solid #d6d6d6}
.tres{display:grid;grid-template-columns:1fr;gap:12px}
.bloque{border-top:1px solid #d6d6d6;padding-top:8px;break-inside:avoid}
.bloque h2{font-family:var(--font-text);font-size:8.5pt;letter-spacing:-.01em;text-transform:uppercase;margin-bottom:5px;font-weight:600;color:var(--copper)}
.bloque ul{padding-left:16px;font-size:9.6pt;line-height:1.38;color:#2e3038;display:grid;gap:3px}
.stack-pdf{display:flex;flex-wrap:wrap;gap:5px}
.stack-pdf span{font-size:8pt;border:1px solid #c7c9d1;border-radius:9999px;padding:3px 9px;color:#5e616e}
.pie{margin-top:auto;border-top:1px solid #d6d6d6;padding-top:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:9pt;color:#5e616e}
.pie .cta{background:var(--cobalt);color:#fff;font-weight:500;padding:8px 16px;border-radius:9999px;font-size:9.5pt;white-space:nowrap}
.pie a{color:var(--copper)}
.barra{display:flex;gap:8px;justify-content:center;padding:14px;background:#171721;font-size:14px}
.barra a,.barra button{border:1px solid #ededf3;color:#ededf3;border-radius:9999px;padding:8px 16px;font-weight:500}
@media print{.barra{display:none}.hoja{margin:0;min-height:auto;height:11in}}
@media screen and (max-width:700px){.hoja{width:100%;padding:24px 16px}}
`;

// Enlaces de fuentes (Playfair Display para titulares, Inter para UI). display=swap para no bloquear el render.
export const fuentesHead = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&display=swap">`;

// Página de detalle de un caso (se suma a cssIndex)
export const cssDetalle = `
.detalle{padding-bottom:64px}
.det-head{padding:64px 0 40px;max-width:820px}
@media(min-width:820px){.det-head{padding:96px 0 48px}}
.volver{display:inline-block;font-size:14px;color:var(--fog);margin-bottom:28px}
.volver:hover{color:var(--copper)}
.det-head .eyebrow{display:block;margin-bottom:16px}
.det-head h1{font-size:clamp(40px,6vw,72px);line-height:1.04}
.det-cli{margin-top:16px;color:var(--fog);font-size:15px;display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.det-lead{margin-top:20px;font-size:20px;line-height:1.38;letter-spacing:-.02em;font-weight:300;color:var(--silver);max-width:60ch}
.det-acc{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}
.det-img{width:min(var(--media-lg),100% - 48px);margin:24px auto 0}
.det-img img{display:block;width:100%;height:auto;border-radius:var(--r-card);background:var(--card)}
.det-psr{display:grid;gap:16px;margin-top:48px}
@media(min-width:820px){.det-psr{grid-template-columns:repeat(3,1fr);margin-top:64px}}
.det-bloque{background:var(--card);border-radius:var(--r-card);padding:28px}
.det-bloque .eyebrow{display:block;margin-bottom:14px}
.det-bloque ul{padding-left:18px;color:var(--silver);font-size:15px;line-height:1.55;display:grid;gap:8px}
.det-extra{display:grid;gap:32px;margin-top:48px;border-top:1px solid var(--hair);padding-top:40px}
@media(min-width:820px){.det-extra{grid-template-columns:1fr 1fr;gap:72px}}
.det-extra .eyebrow{display:block;margin-bottom:14px}
.det-demo{color:var(--fog);font-size:15px;margin-bottom:12px}
.det-cta{margin-top:96px;background:var(--card);border-radius:var(--r-card);padding:48px 32px;display:flex;flex-direction:column;align-items:flex-start;gap:16px}
.det-cta h2{font-size:clamp(28px,4vw,40px);line-height:1.13}
.det-cta p{color:var(--fog);max-width:52ch}
.siguiente{margin-top:12px;font-size:14px;color:var(--copper)}
`;

// Hoja compartida para las páginas de demo (/assets/sistema.css): mismos colores y componentes del sitio.
// Maqueta "visor": todo cabe en 100dvh; azulejos con ícono; dispositivos (teléfono, tablet, laptop) escalados con visor.js.
export const cssSistema = tokens + `
body.visor{height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden}
.top{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 24px;height:56px;border-bottom:1px solid var(--hair)}
.top .volver{font-size:14px;color:var(--fog)} .top .volver:hover{color:var(--copper)}
.top .wa{background:var(--cobalt);color:#fff;border-radius:var(--r-pill);padding:8px 16px;font-size:13px;font-weight:500;white-space:nowrap}
.visor-main{flex:1;min-height:0;width:min(1320px,100% - 32px);margin:0 auto;padding:16px 0;display:grid;gap:14px;
  grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:'a' 'b' 'c'}
.intro{grid-area:a}.escena{grid-area:b}.detalle{grid-area:c}
.intro h1{font-size:clamp(24px,3.2vw,42px);line-height:1.05;margin:6px 0 8px}
.intro .lead{color:var(--fog);font-size:15px;line-height:1.45;max-width:52ch}
.nota{font-size:12px;color:var(--fog);line-height:1.45}.nota a{color:var(--copper)}
/* Grupos (pestañas tipo píldora) */
.grupos{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.grupo{border:1px solid var(--hair2);border-radius:var(--r-pill);padding:7px 14px;font-size:13px;font-weight:500}
.grupo[aria-pressed="true"]{background:var(--white);color:var(--inverse);border-color:var(--white)}
/* Azulejos con ícono */
.azulejos{display:grid;gap:10px;position:relative}
.azulejo{display:flex;flex-direction:column;align-items:flex-start;gap:10px;text-align:left;background:var(--card);border:1px solid transparent;border-radius:var(--r-card);padding:14px 12px 12px;min-width:0;transition:border-color .15s}
.azulejo:hover{border-color:var(--hair2)}
.azulejo[aria-current="true"]{border-color:var(--copper)}
.azulejo .ico{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--panel);color:var(--bone);transition:background .15s,color .15s}
.azulejo .ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.azulejo[aria-current="true"] .ico{background:var(--copper);color:#fff}
.azulejo b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em;font-weight:500;font-size:13px;line-height:1.25;color:var(--bone)}
.azulejo .d{display:block;font-size:12px;line-height:1.35;color:var(--fog)}
.azulejo[aria-current="true"] b{color:var(--copper)}
.azulejo--fila{flex-direction:row;align-items:center;gap:12px;padding:12px}
.azulejo--fila b{min-height:0;-webkit-line-clamp:1}
/* Escena: el dispositivo se dibuja a tamaño real y visor.js lo escala al espacio libre */
.escena{position:relative;min-height:0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.lienzo{position:relative;flex:1;min-height:0;width:100%}
.lienzo > .dispositivo{position:absolute;left:50%;top:50%;transform-origin:0 0}
.lienzo > .dispositivo.oculto{visibility:hidden}
.pie-escena{flex:none;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px;width:min(420px,100%)}
.pie-escena .txt{flex:1;min-width:0;text-align:center}
.pie-escena b{display:block;font-family:var(--serif);font-weight:400;font-size:18px;line-height:24px;height:24px;color:var(--white);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-escena span{display:block;font-size:12px;line-height:16px;height:16px;color:var(--fog);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-escena a{color:var(--copper)}
.flecha{flex:none;width:40px;height:40px;border-radius:var(--r-pill);border:1px solid var(--hair2);font-size:20px;display:grid;place-items:center}
.flecha:hover{background:var(--card)}
/* Dispositivos */
.dispositivo{background:#0b0b10;box-shadow:0 0 0 1px #2a2a33 inset}
.dispositivo .pantalla{position:relative;overflow:hidden;background:#fff}
.dispositivo .pantalla > img,.dispositivo .pantalla > iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;object-fit:cover;object-position:top}
.dispositivo .pantalla > img.oculto{visibility:hidden}
.telefono{padding:12px;border-radius:52px}.telefono .pantalla{border-radius:40px}
.tablet{padding:22px;border-radius:34px}.tablet .pantalla{border-radius:14px}
.laptop{border-radius:14px;overflow:hidden}.laptop .pantalla{border-radius:0}
.laptop .barra{height:38px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#1c1c22;color:#9194a1;font:500 14px/1 var(--sans)}
.laptop .barra i{width:12px;height:12px;border-radius:50%;display:block}
.laptop .barra i:nth-child(1){background:#ff5f57}.laptop .barra i:nth-child(2){background:#febc2e}.laptop .barra i:nth-child(3){background:#28c840}
.laptop .barra span{flex:1;text-align:center;background:#101014;border-radius:8px;padding:6px 0;margin:0 60px 0 20px}
/* Celular: intro compacta arriba, dispositivo al centro, azulejos abajo en tira horizontal */
@media(max-width:899px){
  .intro .eyebrow,.intro .lead,.nota{display:none}
  .intro h1{font-size:24px;margin:0 0 10px}
  .grupos{margin-top:0}
  .azulejos--tira{grid-auto-flow:column;grid-auto-columns:96px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
  .azulejos--tira::-webkit-scrollbar{display:none}
  .azulejos--tira .azulejo{padding:10px 9px 9px;gap:8px}
  .azulejos--tira .azulejo .ico{width:30px;height:30px}
  .azulejos--tira .azulejo b{font-size:11px}
  .azulejos--tres{grid-template-columns:repeat(3,minmax(0,1fr))}
  .azulejos--tres .azulejo--fila{flex-direction:column;align-items:flex-start;gap:8px;padding:10px}
  .azulejos--tres .d{display:none}
}
/* Escritorio: intro + azulejos a la izquierda, dispositivo a la derecha a todo lo alto */
@media(min-width:900px){
  .visor-main{grid-template-columns:minmax(0,1fr) minmax(320px,440px);grid-template-rows:auto minmax(0,1fr);grid-template-areas:'a b' 'c b';column-gap:56px;row-gap:22px;padding:28px 0 20px}
  .visor-main--ancho{grid-template-columns:320px minmax(0,1fr);column-gap:48px}
  .detalle{min-height:0;display:flex;flex-direction:column}
  .azulejos--tira{grid-template-columns:repeat(auto-fill,minmax(128px,1fr));grid-auto-rows:max-content;align-content:start;min-height:0;overflow:auto}
  .detalle .nota{margin-top:auto;padding-top:10px}
}
@media(min-width:900px) and (max-height:780px){.intro .lead{display:none}.intro h1{font-size:34px}}
@media(max-height:520px){body.visor{height:auto;overflow:auto}.lienzo{height:440px;flex:none}}
@media(prefers-reduced-motion:reduce){.azulejo,.azulejo .ico{transition:none}}
`;
