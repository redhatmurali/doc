import{n}from"../rolldown-runtime-CGguqr29.js";import{m,t}from"../modules/vue-BQiR2FEN.js";import{i,r}from"../dist-DQYE-D8Q.js";var a;function o(){return(o=n((()=>{a={theme:`default`,title:`PostgreSQL Database Fundamentals`,titleTemplate:`%s - Slidev`,addons:[],remoteAssets:!1,monaco:!0,monacoTypesSource:`local`,monacoTypesAdditionalPackages:[],monacoTypesIgnorePackages:[],monacoRunAdditionalDeps:[],monacoRunUseStrict:!0,download:!1,export:{},info:!1,highlighter:`shiki`,twoslash:!0,lineNumbers:!1,colorSchema:`auto`,routerMode:`history`,advanceDebounce:0,aspectRatio:1.7777777777777777,canvasWidth:980,exportFilename:``,selectable:!1,themeConfig:{},fonts:{sans:[`"Avenir Next"`,`"Nunito Sans"`,`ui-sans-serif`,`system-ui`,`-apple-system`,`BlinkMacSystemFont`,`"Segoe UI"`,`Roboto`,`"Helvetica Neue"`,`Arial`,`"Noto Sans"`,`sans-serif`,`"Apple Color Emoji"`,`"Segoe UI Emoji"`,`"Segoe UI Symbol"`,`"Noto Color Emoji"`],serif:[`ui-serif`,`Georgia`,`Cambria`,`"Times New Roman"`,`Times`,`serif`],mono:[`"Fira Code"`,`ui-monospace`,`SFMono-Regular`,`Menlo`,`Monaco`,`Consolas`,`"Liberation Mono"`,`"Courier New"`,`monospace`],math:[],body:`sans`,webfonts:[`Nunito Sans`,`Fira Code`],provider:`google`,local:[`Avenir Next`],italic:!1,weights:[`200`,`400`,`600`],preload:!0},favicon:`https://cdn.jsdelivr.net/gh/slidevjs/slidev/assets/favicon.png`,drawings:{enabled:!0,persist:!1,presenterOnly:!1,syncAll:!0},plantUmlServer:`https://www.plantuml.com/plantuml`,codeCopy:!0,magicMoveCopy:!0,author:``,record:`dev`,camera:{},css:`unocss`,presenter:!0,browserExporter:`dev`,htmlAttrs:{},transition:null,editor:!0,mcp:!0,contextMenu:null,wakeLock:!0,pwa:!1,math:`katex`,typst:null,mdc:!1,comark:!1,seoMeta:{},notesAutoRuby:{},duration:`30min`,timer:`stopwatch`,magicMoveDuration:800,shiki:{},preloadImages:!0,clickAnimation:``,style:`/* =====================================
   GLOBAL SLIDE APPEARANCE
===================================== */

.slidev-page {
  background: #ffffff !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.slidev-layout {
  box-sizing: border-box;
  padding: 48px 64px;
  color: #26364a;
  background:
    radial-gradient(
      circle at 95% 5%,
      rgba(219, 239, 255, 0.38),
      transparent 30%
    ),
    linear-gradient(
      145deg,
      #ffffff 0%,
      #f8fbff 100%
    );
  font-family: Arial, Helvetica, sans-serif;
  font-size: 21px;
  line-height: 1.45;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

/* =====================================
   HEADINGS
===================================== */

h1 {
  color: #123d68;
  font-size: 43px;
  font-weight: 700;
  line-height: 1.15;
  border-bottom: 2px solid #dceaf5;
  padding-bottom: 12px;
  margin-bottom: 26px;
}

h2 {
  color: #145b91;
  font-size: 33px;
  font-weight: 650;
  margin-bottom: 18px;
}

h3 {
  color: #2878ad;
  font-size: 25px;
  font-weight: 600;
}

strong {
  color: #0878c9;
}

/* =====================================
   LISTS
===================================== */

ul, ol {
  padding-left: 28px;
}

li {
  margin-bottom: 9px;
}

li::marker {
  color: #1685ce;
}

/* =====================================
   CODE BLOCKS
===================================== */

pre {
  background: #172b42 !important;
  color: #eaf4ff !important;
  border: 1px solid #263f59;
  border-radius: 9px;
  padding: 18px 20px;
  font-size: 16px;
  line-height: 1.5;
  box-shadow: none;
}

code {
  background: #edf5fc;
  color: #07569b;
  padding: 3px 6px;
  border-radius: 4px;
}

pre code {
  background: transparent;
  color: inherit;
  padding: 0;
}

/* =====================================
   QUOTATIONS
===================================== */

blockquote {
  border-left: 3px solid #9fc9e8;
  background: #f2f8fd;
  border-radius: 0 7px 7px 0;
  padding: 14px 20px;
  color: #34465a;
}

/* =====================================
   TABLES
===================================== */

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 17px;
}

th {
  background: #eaf4fc;
  color: #145b91;
  font-weight: 650;
}

th, td {
  border: 1px solid #e1eaf2;
  padding: 10px 13px;
  text-align: left;
}

tr:nth-child(even) td {
  background: #f8fbfe;
}

/* =====================================
   SLIDE NUMBER
===================================== */

.slidev-page::after {
  color: #7891a8;
  font-size: 13px;
}

/* =====================================
   PRESENTATION COMPONENTS
===================================== */

.lead {
  justify-content: center;
  text-align: center;
}

.lead h1 {
  border: none;
  font-size: 58px;
}

.subtitle {
  color: #64809a;
  font-size: 24px;
}

.columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: stretch;
}

.card {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #e3edf5;
  border-radius: 9px;
  padding: 17px 20px;
}

.card h3 {
  margin-top: 0;
}

.accent {
  color: #0878c9;
  font-weight: 700;
}

.small {
  font-size: 16px;
  color: #64809a;
}

.result {
  background: #eff7fd;
  border: 1px solid #d8e9f6;
  border-radius: 8px;
  padding: 15px;
  color: #07569b;
  text-align: center;
  font-weight: 700;
}
`,slidesTitle:`PostgreSQL Database Fundamentals - Slidev`}})))()}var s,c,l,u,d,f,p;function e(){return(e=n((()=>{r(),t(),o(),s=`build`,c=m(()=>a.aspectRatio),l=m(()=>a.canvasWidth),u=m(()=>Math.ceil(l.value/c.value)),d=m(()=>i(a.themeConfig||{},(n,m)=>[`--slidev-theme-${n}`,m])),f=a.slidesTitle,p=`/doc/slides/postgresql/`})))()}export{u as a,d as c,c as i,a as l,s as n,l as o,p as r,f as s,e as t,o as u};