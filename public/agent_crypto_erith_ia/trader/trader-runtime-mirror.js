(()=>{
"use strict";
const BUILD="40.6.720";
const frame=document.getElementById("traderInterfaceRuntime");
const status=document.getElementById("traderBootstrapStatus");
if(!frame)return;

function mount(){
  let win,doc;
  try{win=frame.contentWindow;doc=frame.contentDocument||win?.document;}catch(_){return false;}
  if(!doc?.documentElement||!doc?.body)return false;

  doc.documentElement.dataset.agentCryptoSurface="trader";
  doc.body.classList.add("atlas-trader-runtime-mirror");
  doc.body.dataset.traderRuntimeMirror=BUILD;

  // Same Operator profile as the Yoann Interface. Presentation metadata never
  // creates an Administrator session or changes the Bridge role.
  for(const [id,source] of [
    ["erithYohanOperatorLayer0","../administrator/js/yohan-operator-profile.js?v=40.6.720&rev=operator-trader-r32rc3"],
    ["erithYohanOperatorLayer1","../administrator/js/yohan-operator-bridge-client.js?v=40.6.720&rev=operator-trader-r32rc3"]
  ]){
    if(doc.getElementById(id))continue;
    const script=doc.createElement("script");
    script.id=id;
    script.src=new URL(source,doc.baseURI).href;
    script.dataset.operatorDeliveryBuild=BUILD;
    doc.body.appendChild(script);
  }

  if(!doc.getElementById("agentCryptoTraderRuntimeMirrorStyle")){
    const style=doc.createElement("style");
    style.id="agentCryptoTraderRuntimeMirrorStyle";
    style.textContent=[
      "body.atlas-trader-runtime-mirror main.shell > :not(#accueil):not(#livecheck):not(#market-zone){display:none!important}",
      "body.atlas-trader-runtime-mirror #accueil .atlas-view-switcher{display:none!important}",
      "body.atlas-trader-runtime-mirror #accueil .atlas-v2-nav-essential [data-atlas-essential-target]:not([data-atlas-essential-target='livecheck']):not([data-atlas-essential-target='market-workspace']):not([data-atlas-essential-target='analyste']){display:none!important}",
      "body.atlas-trader-runtime-mirror #accueil .atlas-v2-nav-advanced.atlas-admin-dock{display:flex!important;flex:0 0 auto!important;margin-left:auto!important;width:auto!important;min-width:max-content!important}",
      "body.atlas-trader-runtime-mirror #accueil .atlas-v2-nav-advanced .atlas-admin-command-bar{display:flex!important;align-items:center!important;width:auto!important;min-width:0!important}",
      "body.atlas-trader-runtime-mirror #accueil .atlas-v2-nav-advanced .atlas-admin-command-shortcuts,body.atlas-trader-runtime-mirror #accueil #atlasAdminGraphToggle,body.atlas-trader-runtime-mirror #accueil #atlasAdminCenterToggle,body.atlas-trader-runtime-mirror #accueil #atlasAdminCenterDrawer{display:none!important}",
      "body.atlas-trader-runtime-mirror #accueil #atlasAetherStatusToggle{display:inline-flex!important}",
      "body.atlas-trader-runtime-mirror #atlasMarketDomainSwitch{pointer-events:none!important;cursor:default!important}",
      "body.atlas-trader-runtime-mirror #market-zone{margin-top:12px}",
      "body.atlas-trader-runtime-mirror .shell{padding-bottom:28px}"
    ].join("\n");
    doc.head.appendChild(style);
  }

  const hero=doc.getElementById("accueil");
  const eyebrow=hero?.querySelector(".title-block > .eyebrow");
  const brand=hero?.querySelector(".brandline");
  if(eyebrow)eyebrow.textContent="ERITH.IA · TRADING DESK";
  if(brand){
    const left=brand.querySelector("span"),right=brand.querySelector("strong");
    if(left)left.textContent="Agent-Crypto";
    if(right)right.textContent="· Trader";
  }

  const adminLink=doc.getElementById("traderSurfaceAdminLink");
  if(adminLink){
    adminLink.href="../administrator/yohan.html";
    adminLink.target="_top";
    adminLink.rel="noopener";
    adminLink.setAttribute("aria-label","Ouvrir Operator");
    adminLink.setAttribute("title","Ouvrir Operator");
  }

  const marketSwitch=doc.getElementById("atlasMarketDomainSwitch");
  if(marketSwitch){
    marketSwitch.setAttribute("aria-label","Marché Crypto · runtime Interface partagé");
    marketSwitch.setAttribute("title","Trader : marché Crypto partagé avec l’Interface");
    marketSwitch.disabled=true;
  }

  // Trader-only one-shot reconciliation of displayed USD and the actual
  // chart/table source. The shared graph owner already listens for this event.
  // A second event is needed when the canonical quote state started as USD:
  // setDisplayCurrency then returns without emitting, leaving old EUR history.
  // Do not relabel EUR prices. The native USD graph owner must refetch/repaint.
  if(doc.documentElement.dataset.operatorTraderUsdBoot!=="1"){
    doc.documentElement.dataset.operatorTraderUsdBoot="1";
    const quote=win.AgentCryptoQuoteCurrencyArchitecture;
    const current=quote?.snapshot?.();
    if(typeof quote?.setDisplayCurrency==="function"){
      const alreadyUsd=current?.displayCurrency==="USD";
      quote.setDisplayCurrency("USD",{reason:"operator-trader-default-usd"});
      if(alreadyUsd){
        try{win.dispatchEvent(new win.CustomEvent("agent-crypto:quote-architecture-changed",{
          detail:{...quote.snapshot(),reason:"operator-trader-usd-redraw"}
        }));}catch(_){}
      }
    }
  }
  // MASTER read-only PAPER ticket style, scoped to the Trader iframe only.
  if(!doc.getElementById("traderOrderEntryStyle")){
    const sheet=doc.createElement("link");
    sheet.id="traderOrderEntryStyle";
    sheet.rel="stylesheet";
    sheet.href=new URL("../trader/trader-order-entry.css",doc.baseURI).href;
    doc.head.appendChild(sheet);
  }
  // Trader-only read surfaces mounted inside the SAME Administrator runtime.
  // No duplicated market/chart owner and no real order route.
  if(!doc.getElementById("traderOkxAccountScript")){
    const script=doc.createElement("script");
    script.id="traderOkxAccountScript";
    script.src=new URL("../trader/trader-okx-account.js?feature=okx-position-fr-fix&v=40.6.720&rev=operator-standalone-aether-20261130",doc.baseURI).href;
    doc.head.appendChild(script);
  }
  if(!doc.getElementById("traderHistoricalPanelScript")){
    const script=doc.createElement("script");
    script.id="traderHistoricalPanelScript";
    script.src=new URL("../trader/trader-historical-panel.js?reader=visible-coffre",doc.baseURI).href;
    doc.head.appendChild(script);
  }
  // Trader-only CT/USDT one-minute watch. Reuses the canonical candle owner:
  // one request per minute, visible tab only, no Administrator mutation or order.
  if(!win.AgentCryptoMarketMinuteRefresh&&!doc.getElementById("traderCtMinuteWatchScript")){
    const script=doc.createElement("script");
    script.id="traderCtMinuteWatchScript";
    script.src=new URL("../trader/trader-candles-minute-watch.js",doc.baseURI).href;
    script.onerror=()=>{
      if(status){status.textContent="Suivi minute CT indisponible";status.dataset.state="error";}
    };
    doc.head.appendChild(script);
  }
  // Native Trader-only module. Contract and panel execute in the iframe that
  // owns the navigation, sessionStorage and private OKX read surface.
  if(!doc.getElementById("traderAiCtContractScript")){
    const contract=doc.createElement("script");
    contract.id="traderAiCtContractScript";
    contract.src=new URL("../trader/ai-ct-contract.js?scope=native",doc.baseURI).href;
    const reportFailure=()=>{
      if(status){status.textContent="Passerelle IA CT indisponible (script non chargé)";status.dataset.state="error";}
    };
    contract.onerror=reportFailure;
    contract.onload=()=>{
      if(!win.AgentCryptoAiCtContract){reportFailure();return;}
      if(doc.getElementById("traderAiCtPanelScript"))return;
      const panel=doc.createElement("script");
      panel.id="traderAiCtPanelScript";
      panel.src=new URL("../trader/ai-ct-panel.js?scope=native",doc.baseURI).href;
      panel.onerror=reportFailure;
      doc.head.appendChild(panel);
    };
    doc.head.appendChild(contract);
  }
  // Existing Operator technical reading data sync, no new source owner or Bridge capability.
  if(!doc.getElementById("traderTechnicalReadingSyncScript")){
    const script=doc.createElement("script");
    script.id="traderTechnicalReadingSyncScript";
    script.src=new URL("../trader/technical-reading-data-sync.js",doc.baseURI).href;
    script.onerror=()=>{
      if(status){status.textContent="Synchronisation Lecture technique indisponible";status.dataset.state="error";}
    };
    doc.head.appendChild(script);
  }
  // Visible PAPER laboratory. Its arithmetic is isolated and it only consumes
  // canonical publicly loaded BTC/CT series. Never inherits Bridge credentials.
  if(!doc.getElementById("traderPaperLabCoreScript")){
    const script=doc.createElement("script");
    script.id="traderPaperLabCoreScript";
    script.src=new URL("../trader/trader-paper-lab-core.js",doc.baseURI).href;
    script.onload=()=>{
      if(!win.AgentCryptoPaperLabCore){
        if(status){status.textContent="Laboratoire PAPER non chargé";status.dataset.state="error";}
        return;
      }
      if(doc.getElementById("traderPaperLabViewScript"))return;
      const view=doc.createElement("script");
      view.id="traderPaperLabViewScript";
      view.src=new URL("../trader/trader-paper-lab-view.js",doc.baseURI).href;
      view.onerror=()=>{
        if(status){status.textContent="Vue laboratoire PAPER indisponible";status.dataset.state="error";}
      };
      // MASTER parity: augment the existing PAPER lab, never replace the Yoann slot.
      // The reports are public and lazily fetched by their canonical readers.
      const mountPublicPaper=()=>{
        const add=(id,file,next)=>{
          if(doc.getElementById(id)){next?.();return;}
          const part=doc.createElement("script");
          part.id=id;
          part.src=new URL("../trader/"+file,doc.baseURI).href;
          part.onload=()=>next?.();
          part.onerror=()=>{
            if(status){status.textContent="Lecture PAPER publique indisponible";status.dataset.state="error";}
          };
          doc.head.appendChild(part);
        };
        add("traderStrategyComparatorScript","strategy-comparator.js");
        const decisionView=()=>add("traderPaperDecisionViewScript","trader-paper-decision-view.js");
        const orderEntry=()=>add("traderOrderEntryViewScript","trader-order-entry-view.js",decisionView);
        const decisionCore=()=>add("traderPaperDecisionCoreScript","trader-paper-decision-core.js",orderEntry);
        if(win.AgentCryptoSpotPaperOrders)decisionCore();
        else add("traderSpotPaperOrdersReadScript","spot-paper-order-engine.js",decisionCore);
      };
      // The Yoann handoff slot is mounted by the PAPER view. Never load TRADUS
      // ahead of that slot or inject a navigation entry into Market/Graphique.
      view.onload=()=>{
        if(!doc.getElementById("traderYoannOperatorSection")){
          if(status){status.textContent="Zone Operator Yoann introuvable";status.dataset.state="error";}
          return;
        }
        mountPublicPaper();
        if(doc.getElementById("traderTradusReadOnlyScript"))return;
        const tradus=doc.createElement("script");
        tradus.id="traderTradusReadOnlyScript";
        tradus.src=new URL("../trader/trader-tradus-readonly.js",doc.baseURI).href;
        tradus.onerror=()=>{
          if(status){status.textContent="Vue TRADUS indisponible";status.dataset.state="error";}
        };
        doc.head.appendChild(tradus);
      };
      doc.head.appendChild(view);
    };
    script.onerror=()=>{
      if(status){status.textContent="Moteur de simulation PAPER indisponible";status.dataset.state="error";}
    };
    doc.head.appendChild(script);
  }
  // Trader-only continuity, deliberately not loaded in the public Interface.
  if(!doc.getElementById("traderCtSelectionMemoryScript")){
    const script=doc.createElement("script");
    script.id="traderCtSelectionMemoryScript";
    script.src=new URL("../trader/ct-selection-memory.js",doc.baseURI).href;
    script.onerror=()=>{
      if(status){status.textContent="Mémoire CT du Trader indisponible";status.dataset.state="error";}
    };
    doc.head.appendChild(script);
  }
  doc.title="ERITH.IA · Trading Desk — "+BUILD;
  try{
    win.dispatchEvent(new CustomEvent("agent-crypto:trader-runtime-mirror",{detail:{
      build:BUILD,
      administrator_runtime:true,
      filtered_presentation_only:true,
      real_orders:false,
      native_header:true,
      header_injection:false,
  minimum_nav:true,
  minimum_nav_items:Object.freeze(["Livecheck","Marché","Graphique","Aether"]),
      minimum_nav:true,
      minimum_nav_items:["Livecheck","Marché","Graphique","Aether"],
      btc_case_study:true,
      btc_case_study_owner:"administrator/index.html#traderOkbCaseStudy",
      okx_private_read:true,
      okx_account_owner:"trader/trader-okx-account.js",
      okx_bridge:"127.0.0.1:8787"
    }}));
  }catch(_){}

  if(status){
    status.textContent="Interface Administrator montée · filtrage Trader actif";
    status.dataset.state="ready";
  }
  frame.dataset.ready="true";
  return true;
}


frame.addEventListener("load",()=>{
  if(!mount()&&status){
    status.textContent="Interface chargée mais filtrage Trader indisponible";
    status.dataset.state="error";
  }
},{once:false});

globalThis.AgentCryptoTraderRuntimeMirror=Object.freeze({
  build:BUILD,
  mount,
  frame:()=>frame,
  administrator_runtime:true,
  filtered_presentation_only:true,
  duplicated_market_owner:false,
  duplicated_chart_owner:false,
  duplicated_math_owner:false,
  duplicated_detail_owner:false,
  real_orders:false,
  native_header:true,
  header_injection:false,
  btc_case_study:true,
  btc_case_study_owner:"administrator/index.html#traderOkbCaseStudy",
  okx_private_read:true,
  okx_account_owner:"trader/trader-okx-account.js",
  okx_bridge:"127.0.0.1:8787"
});
})();