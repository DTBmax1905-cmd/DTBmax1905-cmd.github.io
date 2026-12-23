(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const Nt="modulepreload",Dt=function(e,t){return new URL(e,t).href},it={},_t=function(t,n,i){let s=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),v=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=Promise.allSettled(n.map(p=>{if(p=Dt(p,i),p in it)return;it[p]=!0;const g=p.endsWith(".css"),R=g?'[rel="stylesheet"]':"";if(!!i)for(let d=l.length-1;d>=0;d--){const m=l[d];if(m.href===p&&(!g||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${R}`))return;const f=document.createElement("link");if(f.rel=g?"stylesheet":Nt,g||(f.as="script"),f.crossOrigin="",f.href=p,v&&f.setAttribute("nonce",v),document.head.appendChild(f),g)return new Promise((d,m)=>{f.addEventListener("load",d),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${p}`)))})}))}function r(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return s.then(l=>{for(const c of l||[])c.status==="rejected"&&r(c.reason);return t().catch(r)})},gt=[];let Se=null,Oe=null,Le=null;function B(e,t){gt.push({segments:e.split("/").filter(Boolean),gestionnaire:t})}function Ot(e){Oe=e}function Ht(e){Le=e}function Vt(e){Se=e,window.addEventListener("hashchange",()=>He()),He()}function O(e){window.location.hash===`#${e}`?He():window.location.hash=e}function Bt(e,t){if(e.length!==t.length)return null;const n={};for(let i=0;i<e.length;i++){const s=e[i];if(s.startsWith(":"))n[s.slice(1)]=decodeURIComponent(t[i]);else if(s!==t[i])return null}return n}async function He(){if(!Se)return;const e=window.location.hash.replace(/^#/,"")||"/",[t,n]=e.split("?"),i=t.split("/").filter(Boolean),s=new URLSearchParams(n||"");for(const r of gt){const l=Bt(r.segments,i);if(l){Le==null||Le(t||"/"),await r.gestionnaire(Se,{params:l,query:s}),window.scrollTo(0,0);return}}Oe&&await Oe(Se,{params:{},query:s})}let ae=null;function zt(e){ae=e}function _(e){var n;if(!ae)return;if(ae.innerHTML="",e.retourVers){const i=document.createElement("button");i.className="bouton-retour",i.setAttribute("aria-label","Retour"),i.textContent="←",i.addEventListener("click",()=>O(e.retourVers)),ae.appendChild(i)}const t=document.createElement("h1");if(t.textContent=e.titre,ae.appendChild(t),(n=e.actions)!=null&&n.length){const i=document.createElement("div");i.className="entete-actions";for(const s of e.actions){const r=document.createElement("button");r.setAttribute("aria-label",s.label),r.title=s.label,r.textContent=s.icone,r.addEventListener("click",s.onClick),i.appendChild(r)}ae.appendChild(i)}document.title=`${e.titre} · Mes recettes Cookeo`}const Ve=(e,t)=>t.some(n=>e instanceof n);let nt,rt;function Ft(){return nt||(nt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ut(){return rt||(rt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Be=new WeakMap,Pe=new WeakMap,Ce=new WeakMap;function Jt(e){const t=new Promise((n,i)=>{const s=()=>{e.removeEventListener("success",r),e.removeEventListener("error",l)},r=()=>{n(ie(e.result)),s()},l=()=>{i(e.error),s()};e.addEventListener("success",r),e.addEventListener("error",l)});return Ce.set(t,e),t}function Gt(e){if(Be.has(e))return;const t=new Promise((n,i)=>{const s=()=>{e.removeEventListener("complete",r),e.removeEventListener("error",l),e.removeEventListener("abort",l)},r=()=>{n(),s()},l=()=>{i(e.error||new DOMException("AbortError","AbortError")),s()};e.addEventListener("complete",r),e.addEventListener("error",l),e.addEventListener("abort",l)});Be.set(e,t)}let ze={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return Be.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ie(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function bt(e){ze=e(ze)}function Wt(e){return Ut().includes(e)?function(...t){return e.apply(Fe(this),t),ie(this.request)}:function(...t){return ie(e.apply(Fe(this),t))}}function Qt(e){return typeof e=="function"?Wt(e):(e instanceof IDBTransaction&&Gt(e),Ve(e,Ft())?new Proxy(e,ze):e)}function ie(e){if(e instanceof IDBRequest)return Jt(e);if(Pe.has(e))return Pe.get(e);const t=Qt(e);return t!==e&&(Pe.set(e,t),Ce.set(t,e)),t}const Fe=e=>Ce.get(e);function Kt(e,t,{blocked:n,upgrade:i,blocking:s,terminated:r}={}){const l=indexedDB.open(e,t),c=ie(l);return i&&l.addEventListener("upgradeneeded",v=>{i(ie(l.result),v.oldVersion,v.newVersion,ie(l.transaction),v)}),n&&l.addEventListener("blocked",v=>n(v.oldVersion,v.newVersion,v)),c.then(v=>{r&&v.addEventListener("close",()=>r()),s&&v.addEventListener("versionchange",p=>s(p.oldVersion,p.newVersion,p))}).catch(()=>{}),c}const Yt=["get","getKey","getAll","getAllKeys","count"],Xt=["put","add","delete","clear"],ke=new Map;function st(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(ke.get(t))return ke.get(t);const n=t.replace(/FromIndex$/,""),i=t!==n,s=Xt.includes(n);if(!(n in(i?IDBIndex:IDBObjectStore).prototype)||!(s||Yt.includes(n)))return;const r=async function(l,...c){const v=this.transaction(l,s?"readwrite":"readonly");let p=v.store;return i&&(p=p.index(c.shift())),(await Promise.all([p[n](...c),s&&v.done]))[0]};return ke.set(t,r),r}bt(e=>({...e,get:(t,n,i)=>st(t,n)||e.get(t,n,i),has:(t,n)=>!!st(t,n)||e.has(t,n)}));const Zt=["continue","continuePrimaryKey","advance"],at={},Ue=new WeakMap,vt=new WeakMap,ei={get(e,t){if(!Zt.includes(t))return e[t];let n=at[t];return n||(n=at[t]=function(...i){Ue.set(this,vt.get(this)[t](...i))}),n}};async function*ti(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;const n=new Proxy(t,ei);for(vt.set(n,t),Ce.set(n,Fe(t));t;)yield n,t=await(Ue.get(n)||t.continue()),Ue.delete(n)}function ot(e,t){return t===Symbol.asyncIterator&&Ve(e,[IDBIndex,IDBObjectStore,IDBCursor])||t==="iterate"&&Ve(e,[IDBIndex,IDBObjectStore])}bt(e=>({...e,get(t,n,i){return ot(t,n)?ti:e.get(t,n,i)},has(t,n){return ot(t,n)||e.has(t,n)}}));const le=[{id:"aperitif",label:"Apéritif"},{id:"entree",label:"Entrée"},{id:"soupe",label:"Soupe"},{id:"plat",label:"Plat principal"},{id:"accompagnement",label:"Accompagnement"},{id:"dessert",label:"Dessert"},{id:"sauce",label:"Sauce"},{id:"autre",label:"Autre"}],Je=[{id:"toute-saison",label:"Toute saison"},{id:"printemps",label:"Printemps"},{id:"ete",label:"Été"},{id:"automne",label:"Automne"},{id:"hiver",label:"Hiver"}],me=[{id:"facile",label:"Facile"},{id:"moyen",label:"Moyen"},{id:"difficile",label:"Difficile"}],ht=[{id:"economique",label:"Économique"},{id:"moyen",label:"Moyen"},{id:"eleve",label:"Élevé"}],Qe=[{id:"g",label:"g",categorie:"proportionnelle"},{id:"kg",label:"kg",categorie:"proportionnelle"},{id:"ml",label:"ml",categorie:"proportionnelle"},{id:"cl",label:"cl",categorie:"proportionnelle"},{id:"l",label:"L",categorie:"proportionnelle"},{id:"piece",label:"pièce(s)",categorie:"proportionnelle"},{id:"c_soupe",label:"c. à soupe",categorie:"proportionnelle"},{id:"c_cafe",label:"c. à café",categorie:"proportionnelle"},{id:"gousse",label:"gousse(s)",categorie:"proportionnelle"},{id:"tranche",label:"tranche(s)",categorie:"proportionnelle"},{id:"sachet",label:"sachet(s)",categorie:"proportionnelle"},{id:"boite",label:"boîte(s)",categorie:"proportionnelle"},{id:"brique",label:"brique(s)",categorie:"proportionnelle"},{id:"pincee",label:"pincée",categorie:"non-proportionnelle"},{id:"qs",label:"quantité suffisante",categorie:"non-proportionnelle"},{id:"au_gout",label:"au goût",categorie:"non-proportionnelle"}],yt=[{id:"pression",label:"Cuisson sous pression",icone:"🌀",personnalise:!1},{id:"rapide",label:"Cuisson rapide (= sous pression)",icone:"⚡",personnalise:!1},{id:"dorer",label:"Dorer",icone:"🍳",personnalise:!1},{id:"mijoter",label:"Mijoter",icone:"🍲",personnalise:!1},{id:"vapeur",label:"Cuisson vapeur",icone:"♨️",personnalise:!1},{id:"rechauffer",label:"Réchauffer",icone:"🔥",personnalise:!1},{id:"maintien_chaud",label:"Maintien au chaud",icone:"🕯️",personnalise:!1},{id:"hors_appareil",label:"Préparation hors appareil",icone:"🔪",personnalise:!1},{id:"repos",label:"Repos",icone:"⏳",personnalise:!1}],$t=["Fruits & légumes","Viandes & poissons","Crémerie","Épicerie salée","Épicerie sucrée","Surgelés","Boissons","Boulangerie","Autre"],Ke=["Gluten","Lactose","Œuf","Arachide","Fruits à coque","Soja","Poisson","Crustacés","Céleri","Moutarde","Sésame","Sulfites"],xt=["Végétarien","Végan","Sans gluten","Sans lactose","Pauvre en sucre","Riche en protéines"];function ii(){return{id:"parametres",theme:"clair",portionsDefaut:4,typesPlatsPersonnalises:[],categories:["Rapide","Batch cooking","Convivial","Léger","Réconfortant"],tags:[],modesCuisson:yt.map(e=>({...e})),rayons:[...$t],allergenesConnus:[...Ke],regimesConnus:[...xt],historiqueRecherche:[],reductionAnimations:!1}}function ni(){const e=new Date().toISOString();return{id:"foyer",membres:[],repasAPlanifier:["diner"],repasExterieurs:[],tempsDisponibleParJour:{},dateCreation:e,dateModification:e}}const fe=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],Ge={lundi:"Lundi",mardi:"Mardi",mercredi:"Mercredi",jeudi:"Jeudi",vendredi:"Vendredi",samedi:"Samedi",dimanche:"Dimanche"};function D(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}function Q(e,t){return e?t?D(e).includes(D(t)):!0:!1}function N(){return typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`id-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}function $(e){if(!e)return"";const t=document.createElement("div");return t.textContent=e,t.innerHTML}function Ee(e){return e.split(",").map(t=>t.trim()).filter(Boolean)}function Ye(e){if(!e)return"—";const t=new Date(e);return isNaN(t.getTime())?"—":t.toLocaleDateString("fr-FR")}function te(e){if(!e||e<=0)return"—";const t=Math.floor(e/60),n=e%60;return t===0?`${n} min`:n===0?`${t} h`:`${t} h ${n.toString().padStart(2,"0")}`}function z(){return new Date().toISOString()}const ri="cookeo-recettes-db",si=2;let Te=null;function I(){return Te||(Te=Kt(ri,si,{upgrade(e){if(!e.objectStoreNames.contains("recettes")){const t=e.createObjectStore("recettes",{keyPath:"id"});t.createIndex("titre","titre"),t.createIndex("dateCreation","dateCreation"),t.createIndex("dateModification","dateModification")}e.objectStoreNames.contains("collections")||e.createObjectStore("collections",{keyPath:"id"}),e.objectStoreNames.contains("listesCourses")||e.createObjectStore("listesCourses",{keyPath:"id"}),e.objectStoreNames.contains("parametres")||e.createObjectStore("parametres",{keyPath:"id"}),e.objectStoreNames.contains("foyer")||e.createObjectStore("foyer",{keyPath:"id"})}})),Te}class ai extends Error{constructor(t){super("Impossible d'écrire dans le stockage local de l'appareil. L'espace disponible est peut-être insuffisant, ou la navigation privée empêche l'enregistrement."),this.cause=t}}async function U(e){try{return await e()}catch(t){throw new ai(t)}}function Re(e){return{...e,ingredients:(e.ingredients||[]).map((t,n)=>({...t,nomNormalise:D(t.libelle||""),ordre:typeof t.ordre=="number"&&!Number.isNaN(t.ordre)?t.ordre:n,facultatif:!!t.facultatif})),etapes:(e.etapes||[]).map((t,n)=>({...t,ordre:typeof t.ordre=="number"&&!Number.isNaN(t.ordre)?t.ordre:n,ingredientsConcernes:Array.isArray(t.ingredientsConcernes)?t.ingredientsConcernes:[],prechauffage:!!t.prechauffage}))}}async function J(e=!1){const n=await(await I()).getAll("recettes");return(e?n:n.filter(i=>!i.supprimeLe)).map(Re)}async function oi(){return(await(await I()).getAll("recettes")).filter(n=>!!n.supprimeLe).map(Re)}async function ce(e){const n=await(await I()).get("recettes",e);return n?Re(n):void 0}async function ge(e){return U(async()=>{const t=await I();return e.dateModification=z(),await t.put("recettes",e),e})}function li(){const e=z();return{id:N(),titre:"",typePlat:"plat",categories:[],tags:[],saisons:["toute-saison"],portionsReference:4,tempsPreparation:10,tempsCuisson:15,difficulte:"facile",cout:"moyen",ingredients:[],etapes:[],allergenes:[],regimes:[],necessitePrechauffage:!1,dateCreation:e,dateModification:e,nombreRealisations:0,note:0,favori:!1,aTester:!1}}async function ci(e){const t=await ce(e);if(!t)return;const n={...t,id:N(),titre:`${t.titre} (copie)`,dateCreation:z(),dateModification:z(),nombreRealisations:0,dateDerniereRealisation:void 0,favori:!1,supprimeLe:void 0,ingredients:t.ingredients.map(i=>({...i,id:N()})),etapes:t.etapes.map(i=>({...i,id:N()}))};return await ge(n),n}async function ui(e){return U(async()=>{const t=await I(),n=await t.get("recettes",e);n&&(n.supprimeLe=z(),await t.put("recettes",n))})}async function St(e){return U(async()=>{const t=await I(),n=await t.get("recettes",e);n&&(delete n.supprimeLe,await t.put("recettes",n))})}async function di(e){return U(async()=>{await(await I()).delete("recettes",e)})}async function pi(e){return U(async()=>{const t=await I(),n=await t.get("recettes",e);n&&(n.nombreRealisations+=1,n.dateDerniereRealisation=z(),await t.put("recettes",n))})}async function mi(e){const t=await I(),n=await t.get("recettes",e);n&&(n.derniereConsultation=z(),await t.put("recettes",n))}function fi(e){const t=new Map;for(const i of e){const s=D(i.titre);t.has(s)||t.set(s,[]),t.get(s).push(i)}const n=new Map;for(const[i,s]of t)s.length>1&&n.set(i,s);return n}async function be(){return(await I()).getAll("collections")}async function Ae(e){return U(async()=>{await(await I()).put("collections",e)})}async function gi(e){await(await I()).delete("collections",e)}async function Lt(){return(await I()).getAll("listesCourses")}async function bi(e){return(await I()).get("listesCourses",e)}async function oe(e){return U(async()=>{const t=await I();e.dateModification=z(),await t.put("listesCourses",e)})}async function vi(e){await(await I()).delete("listesCourses",e)}async function Y(){var i;const e=await I(),t=await e.get("parametres","parametres");if(t){const s=(i=t.modesCuisson)==null?void 0:i.find(r=>r.id==="rapide");return s&&!s.label.includes("sous pression")&&(s.label="Cuisson rapide (= sous pression)",await e.put("parametres",t)),t}const n=ii();return await e.put("parametres",n),n}async function ee(e){return U(async()=>{await(await I()).put("parametres",e)})}async function Et(){const e=await I(),t=await e.get("foyer","foyer");if(t)return t;const n=ni();return await e.put("foyer",n),n}async function hi(e){return U(async()=>{const t=await I();e.dateModification=z(),await t.put("foyer",e)})}async function yi(e){if(!e.trim())return;const t=await Y(),n=t.historiqueRecherche.filter(i=>D(i)!==D(e));n.unshift(e.trim()),t.historiqueRecherche=n.slice(0,10),await ee(t)}async function $i(){const[e,t,n,i]=await Promise.all([J(!0),be(),Lt(),Y()]);return{version:1,exporteLe:z(),recettes:e,collections:t,listesCourses:n,parametres:i}}async function xi(e,t="ignorer"){const n={recettesAjoutees:0,recettesRemplacees:0,recettesIgnorees:0,erreurs:[]};if(!e||typeof e!="object")return n.erreurs.push("Le fichier ne contient pas de données JSON valides."),n;const i=e;if(!Array.isArray(i.recettes))return n.erreurs.push('Le fichier ne contient pas de tableau "recettes" valide.'),n;const s=await I();for(const r of i.recettes)try{const l=Si(r),c=await s.get("recettes",l.id);if(c&&t==="ignorer"){n.recettesIgnorees+=1;continue}await s.put("recettes",l),c?n.recettesRemplacees+=1:n.recettesAjoutees+=1}catch(l){n.erreurs.push(`Recette "${(r==null?void 0:r.titre)??"(sans titre)"}" ignorée : ${l.message}`)}if(Array.isArray(i.collections))for(const r of i.collections)r&&typeof r=="object"&&r.id&&await s.put("collections",r);if(Array.isArray(i.listesCourses))for(const r of i.listesCourses)r&&typeof r=="object"&&r.id&&await s.put("listesCourses",r);return n}function Si(e){if(!e||typeof e!="object")throw new Error("format invalide");const t=e;if(!t.id||typeof t.id!="string")throw new Error("identifiant manquant");if(!t.titre||typeof t.titre!="string")throw new Error("titre manquant");return Re({id:t.id,titre:t.titre,photo:typeof t.photo=="string"?t.photo:void 0,description:typeof t.description=="string"?t.description:void 0,typePlat:t.typePlat||"autre",categories:Array.isArray(t.categories)?t.categories:[],tags:Array.isArray(t.tags)?t.tags:[],cuisine:typeof t.cuisine=="string"?t.cuisine:void 0,saisons:Array.isArray(t.saisons)&&t.saisons.length?t.saisons:["toute-saison"],portionsReference:typeof t.portionsReference=="number"&&t.portionsReference>0?t.portionsReference:4,tempsPreparation:typeof t.tempsPreparation=="number"?t.tempsPreparation:0,tempsCuisson:typeof t.tempsCuisson=="number"?t.tempsCuisson:0,tempsRepos:typeof t.tempsRepos=="number"?t.tempsRepos:void 0,difficulte:t.difficulte||"facile",cout:t.cout||"moyen",ingredients:Array.isArray(t.ingredients)?t.ingredients:[],etapes:Array.isArray(t.etapes)?t.etapes:[],conseils:typeof t.conseils=="string"?t.conseils:void 0,variantes:typeof t.variantes=="string"?t.variantes:void 0,allergenes:Array.isArray(t.allergenes)?t.allergenes:[],regimes:Array.isArray(t.regimes)?t.regimes:[],necessitePrechauffage:!!t.necessitePrechauffage,consigneMaintienChaud:typeof t.consigneMaintienChaud=="string"?t.consigneMaintienChaud:void 0,dateCreation:typeof t.dateCreation=="string"?t.dateCreation:z(),dateModification:z(),nombreRealisations:typeof t.nombreRealisations=="number"?t.nombreRealisations:0,dateDerniereRealisation:typeof t.dateDerniereRealisation=="string"?t.dateDerniereRealisation:void 0,note:typeof t.note=="number"?t.note:0,favori:!!t.favori,aTester:!!t.aTester,source:typeof t.source=="string"?t.source:void 0,urlSource:typeof t.urlSource=="string"?t.urlSource:void 0,classificationNutritionnelle:t.classificationNutritionnelle&&typeof t.classificationNutritionnelle=="object"?t.classificationNutritionnelle:void 0})}async function Li(e){return U(async()=>{const t=await I();let n=0,i=0;for(const[s,r]of Object.entries(e)){const l=await t.get("recettes",s);if(!l){i+=1;continue}l.classificationNutritionnelle={...r,classificationVerifiee:!1},await t.put("recettes",l),n+=1}return{misesAJour:n,introuvables:i}})}async function Ei(){const e=await I();await Promise.all([e.clear("recettes"),e.clear("collections"),e.clear("listesCourses"),e.clear("parametres")])}const lt="cookeo-demo-injectee-v1";function H(e){const t=new Date;return t.setDate(t.getDate()-e),t.toISOString()}function q(e,t,n,i={}){return{id:N(),nomNormalise:D(e),libelle:e,quantite:t,unite:n,facultatif:!1,ordre:0,...i}}function M(e,t,n={}){return{id:N(),ordre:e,instruction:t,prechauffage:!1,ingredientsConcernes:[],...n}}function qi(){const e={dateCreation:H(40),dateModification:H(5),nombreRealisations:0,note:0,favori:!1,aTester:!1,necessitePrechauffage:!1,allergenes:[],regimes:[],tags:[],categories:[],saisons:["toute-saison"]};return[{...e,titre:"Verrines fraîcheur avocat-crevettes",description:"Un apéritif léger et coloré, prêt en 15 minutes sans cuisson.",typePlat:"aperitif",categories:["Convivial","Léger"],tags:["sans cuisson","frais"],cuisine:"Méditerranéenne",saisons:["printemps","ete"],portionsReference:4,tempsPreparation:15,tempsCuisson:0,difficulte:"facile",cout:"moyen",allergenes:["Crustacés"],regimes:[],ingredients:[q("Avocats mûrs",2,"piece",{notePreparation:"écrasés à la fourchette"}),q("Crevettes cuites décortiquées",200,"g"),q("Citron vert",1,"piece"),q("Tomates cerises",150,"g",{notePreparation:"coupées en dés"}),q("Ciboulette fraîche",1,"c_soupe",{facultatif:!0}),q("Sel et poivre",null,"qs")],etapes:[M(1,"Écraser les avocats à la fourchette avec le jus de citron vert, saler et poivrer.",{mode:"hors_appareil"}),M(2,"Répartir la purée d'avocat dans le fond des verrines.",{mode:"hors_appareil"}),M(3,"Ajouter les dés de tomates puis les crevettes sur le dessus.",{mode:"hors_appareil"}),M(4,"Parsemer de ciboulette et réserver au frais jusqu'au service.",{mode:"hors_appareil",duree:10,conseil:"Encore meilleur préparé 30 minutes à l'avance."})],favori:!0,note:4,nombreRealisations:3,dateDerniereRealisation:H(12),source:"Adaptation personnelle"},{...e,titre:"Soupe de courgettes légère",description:"Une soupe veloutée sans crème, parfaite en entrée ou en dîner léger.",typePlat:"soupe",categories:["Léger","Rapide"],tags:["végétarien","sans lactose"],saisons:["ete","automne"],portionsReference:4,tempsPreparation:10,tempsCuisson:15,difficulte:"facile",cout:"economique",regimes:["Végétarien","Sans lactose"],ingredients:[q("Courgettes",800,"g",{notePreparation:"coupées en rondelles"}),q("Pomme de terre",1,"piece",{notePreparation:"en dés"}),q("Oignon",1,"piece",{notePreparation:"émincé"}),q("Bouillon de légumes",800,"ml"),q("Huile d'olive",1,"c_soupe"),q("Crème fraîche liquide",2,"c_soupe",{facultatif:!0,substitution:"crème de soja pour une version sans lactose"}),q("Sel, poivre, muscade",null,"qs")],etapes:[M(1,"Faire revenir l'oignon avec l'huile d'olive quelques minutes.",{mode:"dorer",duree:5}),M(2,"Ajouter les courgettes, la pomme de terre et le bouillon.",{mode:"hors_appareil"}),M(3,"Lancer la cuisson sous pression.",{mode:"pression",duree:10,niveauLiquide:"800 ml de bouillon"}),M(4,"Mixer finement, ajuster l'assaisonnement et ajouter la crème hors du feu si désiré.",{mode:"hors_appareil",conseil:"Un filet d'huile d'olive avant de servir apporte du fondant."})],note:5,nombreRealisations:6,dateDerniereRealisation:H(4),variantes:"Remplacer les courgettes par du potiron en automne."},{...e,titre:"Poulet basquaise en cocotte",description:"Un classique familial, poivrons et tomates confits avec le poulet.",typePlat:"plat",categories:["Réconfortant","Convivial"],tags:["sans gluten"],cuisine:"Basque",saisons:["automne","hiver"],portionsReference:6,tempsPreparation:20,tempsCuisson:20,difficulte:"moyen",cout:"moyen",regimes:["Sans gluten"],necessitePrechauffage:!1,ingredients:[q("Hauts de cuisse de poulet",8,"piece"),q("Poivrons rouges et verts",3,"piece",{notePreparation:"en lanières",groupe:"Légumes"}),q("Oignons",2,"piece",{notePreparation:"émincés",groupe:"Légumes"}),q("Tomates concassées",400,"g",{groupe:"Sauce"}),q("Concentré de tomate",1,"c_soupe",{groupe:"Sauce"}),q("Ail",2,"gousse",{notePreparation:"écrasées",groupe:"Sauce"}),q("Piment d'Espelette",1,"c_cafe",{facultatif:!0}),q("Huile d'olive",1,"c_soupe"),q("Sel, poivre",null,"qs")],etapes:[M(1,"Faire dorer les morceaux de poulet sur toutes les faces.",{mode:"dorer",duree:8}),M(2,"Réserver la viande, faire revenir les oignons et poivrons.",{mode:"dorer",duree:5}),M(3,"Ajouter l'ail, les tomates, le concentré et remettre le poulet.",{mode:"hors_appareil"}),M(4,"Cuire sous pression avec le piment d'Espelette.",{mode:"pression",duree:15,intensite:"Pression haute"}),M(5,"Laisser reposer quelques minutes avant de servir.",{mode:"repos",duree:5})],favori:!0,note:5,nombreRealisations:9,dateDerniereRealisation:H(2),conseils:"Accompagner de riz créole ou de pommes de terre vapeur.",source:"Recette de famille, adaptée pour le multicuiseur"},{...e,titre:"Chili con carne généreux",description:"Un chili bien épicé, riche en haricots rouges et en viande.",typePlat:"plat",categories:["Batch cooking","Réconfortant"],tags:["épicé","congélation"],saisons:["automne","hiver"],portionsReference:6,tempsPreparation:15,tempsCuisson:25,difficulte:"facile",cout:"moyen",ingredients:[q("Viande hachée de bœuf",500,"g"),q("Haricots rouges cuits",400,"g",{notePreparation:"égouttés"}),q("Tomates concassées",400,"g"),q("Oignon",1,"piece",{notePreparation:"émincé"}),q("Poivron rouge",1,"piece",{notePreparation:"en dés"}),q("Ail",2,"gousse"),q("Cumin",1,"c_cafe"),q("Paprika fumé",1,"c_cafe",{facultatif:!0}),q("Piment en poudre",1,"c_cafe",{facultatif:!0,notePreparation:"à doser selon le goût"}),q("Huile",1,"c_soupe")],etapes:[M(1,"Faire revenir l'oignon, l'ail et le poivron.",{mode:"dorer",duree:5}),M(2,"Ajouter la viande hachée et faire dorer.",{mode:"dorer",duree:6}),M(3,"Ajouter les tomates, les haricots et les épices, mélanger.",{mode:"hors_appareil"}),M(4,"Laisser mijoter à couvert.",{mode:"mijoter",duree:20,conseil:"Plus il mijote longtemps, plus les saveurs se développent."})],note:4,nombreRealisations:5,dateDerniereRealisation:H(20),variantes:"Version végétarienne : remplacer la viande par des protéines de soja texturées."},{...e,titre:"Risotto crémeux au chorizo",description:"Un risotto onctueux relevé par le chorizo, sans avoir à touiller sans arrêt.",typePlat:"plat",categories:["Convivial"],tags:[],cuisine:"Italienne revisitée",saisons:["automne","hiver"],portionsReference:4,tempsPreparation:10,tempsCuisson:18,difficulte:"moyen",cout:"moyen",ingredients:[q("Riz arborio",300,"g"),q("Chorizo doux",120,"g",{notePreparation:"en rondelles"}),q("Oignon",1,"piece",{notePreparation:"émincé"}),q("Bouillon de volaille",700,"ml"),q("Vin blanc sec",100,"ml",{facultatif:!0}),q("Parmesan râpé",50,"g",{groupe:"Finition"}),q("Beurre",20,"g",{groupe:"Finition"})],etapes:[M(1,"Faire revenir l'oignon et le chorizo quelques minutes.",{mode:"dorer",duree:4}),M(2,"Ajouter le riz et le faire nacrer, puis déglacer au vin blanc.",{mode:"dorer",duree:2}),M(3,"Ajouter le bouillon et lancer la cuisson risotto.",{mode:"pression",duree:7,niveauLiquide:"700 ml de bouillon"}),M(4,"Hors du feu, incorporer le parmesan et le beurre.",{mode:"hors_appareil",conseil:"Ajouter le fromage hors cuisson pour un risotto bien crémeux."})],note:4,aTester:!1,nombreRealisations:2,dateDerniereRealisation:H(30)},{...e,titre:"Riz cantonais express",description:"L'accompagnement passe-partout, prêt en moins de 20 minutes.",typePlat:"accompagnement",categories:["Rapide"],tags:["restes","anti-gaspi"],saisons:["toute-saison"],portionsReference:4,tempsPreparation:10,tempsCuisson:8,difficulte:"facile",cout:"economique",ingredients:[q("Riz cuit (idéalement de la veille)",400,"g"),q("Petits pois",100,"g"),q("Jambon blanc",100,"g",{notePreparation:"en dés",facultatif:!0}),q("Œufs",2,"piece"),q("Sauce soja",1,"c_soupe"),q("Huile",1,"c_soupe")],etapes:[M(1,"Battre les œufs en omelette et les cuire rapidement, réserver en morceaux.",{mode:"dorer",duree:3}),M(2,"Faire revenir le riz avec l'huile, les petits pois et le jambon.",{mode:"rapide",duree:5}),M(3,"Ajouter l'omelette en morceaux et la sauce soja, mélanger.",{mode:"hors_appareil"})],note:3,nombreRealisations:8,dateDerniereRealisation:H(6),allergenes:["Œuf","Soja","Gluten"]},{...e,titre:"Compote pomme-poire maison",description:"Une compote simple, sans sucre ajouté, parfumée à la vanille.",typePlat:"dessert",categories:["Léger"],tags:["sans sucre ajouté","enfants"],saisons:["automne","hiver"],portionsReference:6,tempsPreparation:15,tempsCuisson:12,difficulte:"facile",cout:"economique",regimes:["Végan","Sans gluten","Sans lactose"],ingredients:[q("Pommes",4,"piece",{notePreparation:"épluchées et coupées en morceaux"}),q("Poires",3,"piece",{notePreparation:"épluchées et coupées en morceaux"}),q("Gousse de vanille",1,"piece",{facultatif:!0}),q("Eau",50,"ml")],etapes:[M(1,"Placer les fruits coupés et la vanille dans la cuve avec l'eau.",{mode:"hors_appareil"}),M(2,"Cuire à la vapeur jusqu'à ce que les fruits soient bien tendres.",{mode:"vapeur",duree:12}),M(3,"Mixer plus ou moins finement selon la texture souhaitée.",{mode:"hors_appareil",conseil:"Se conserve 4 jours au réfrigérateur, ou se congèle en portions."})],note:5,favori:!0,nombreRealisations:4,dateDerniereRealisation:H(15)},{...e,titre:"Yaourts maison nature",description:"Des yaourts fermes et doux, grâce à la fonction maintien au chaud.",typePlat:"dessert",categories:["Batch cooking"],tags:["fait maison"],saisons:["toute-saison"],portionsReference:8,tempsPreparation:10,tempsCuisson:0,tempsRepos:480,difficulte:"moyen",cout:"economique",regimes:[],allergenes:["Lactose"],consigneMaintienChaud:"Maintenir à température douce et constante pendant toute la fermentation, sans ouvrir la cuve.",ingredients:[q("Lait entier",1,"l"),q("Yaourt nature (avec ferments actifs)",1,"piece",{notePreparation:"à température ambiante"}),q("Lait en poudre",2,"c_soupe",{facultatif:!0,notePreparation:"pour des yaourts plus fermes"})],etapes:[M(1,"Mélanger le lait, le yaourt et le lait en poudre jusqu'à obtenir un mélange lisse.",{mode:"hors_appareil"}),M(2,"Répartir dans des pots et couvrir.",{mode:"hors_appareil"}),M(3,"Lancer le programme de maintien au chaud pendant toute la nuit.",{mode:"maintien_chaud",duree:480,minuteur:480,conseil:"Ne pas déplacer les pots pendant la fermentation."}),M(4,"Laisser refroidir puis placer au réfrigérateur au moins 4 h avant de déguster.",{mode:"repos",duree:240})],note:4,aTester:!0,nombreRealisations:1,dateDerniereRealisation:H(45)},{...e,titre:"Sauce bolognaise maison",description:"Une base de sauce tomate-viande, à préparer en grande quantité et à congeler en portions.",typePlat:"sauce",categories:["Batch cooking"],tags:["congélation","base"],saisons:["toute-saison"],portionsReference:8,tempsPreparation:15,tempsCuisson:30,difficulte:"facile",cout:"economique",ingredients:[q("Viande hachée de bœuf",600,"g"),q("Tomates concassées",800,"g"),q("Carottes",2,"piece",{notePreparation:"en petits dés"}),q("Oignon",1,"piece",{notePreparation:"émincé"}),q("Céleri",1,"branche",{facultatif:!0}),q("Ail",2,"gousse"),q("Herbes de Provence",1,"c_soupe"),q("Huile d'olive",1,"c_soupe"),q("Sel, poivre",null,"qs")],etapes:[M(1,"Faire revenir l'oignon, les carottes et le céleri.",{mode:"dorer",duree:6}),M(2,"Ajouter la viande et faire dorer en émiettant.",{mode:"dorer",duree:6}),M(3,"Ajouter les tomates, l'ail et les herbes.",{mode:"hors_appareil"}),M(4,"Laisser mijoter à découvert pour réduire.",{mode:"mijoter",duree:25,conseil:"Se congèle très bien en portions individuelles."})],note:5,nombreRealisations:12,dateDerniereRealisation:H(3),favori:!0}]}async function wi(){if(localStorage.getItem(lt)||(localStorage.setItem(lt,"1"),(await J(!0)).length>0))return;const t=qi(),n=[];for(const s of t){const r={id:N(),...s};r.ingredients.forEach((l,c)=>l.ordre=c),await ge(r),n.push(r)}if((await be()).length===0){const s=l=>{var c;return(c=n.find(v=>v.titre===l))==null?void 0:c.id},r=[{id:N(),nom:"Repas rapides",icone:"⚡",recetteIds:[s("Riz cantonais express"),s("Soupe de courgettes légère")].filter(Boolean),dateCreation:H(20)},{id:N(),nom:"Invités",icone:"🎉",recetteIds:[s("Verrines fraîcheur avocat-crevettes"),s("Poulet basquaise en cocotte"),s("Risotto crémeux au chorizo")].filter(Boolean),dateCreation:H(20)},{id:N(),nom:"Batch cooking",icone:"🧊",recetteIds:[s("Chili con carne généreux"),s("Sauce bolognaise maison")].filter(Boolean),dateCreation:H(20)}];for(const l of r)await Ae(l)}}const ne=[];let V=null,ue=null,Ie=null;function Ci(){V=document.createElement("div"),V.className="zone-minuteurs zone-minuteurs-globale",V.setAttribute("aria-live","polite"),V.style.position="fixed",V.style.left="0",V.style.right="0",V.style.top="calc(var(--hauteur-entete) + env(safe-area-inset-top, 0px))",V.style.zIndex="40",V.style.padding="8px",document.body.appendChild(V)}function qt(e,t){const n=`min-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;return ne.push({id:n,label:e,dureeInitiale:t*60,finPrevue:Date.now()+t*60*1e3,termine:!1}),Ai(),qe(),n}function Ri(e){const t=ne.findIndex(n=>n.id===e);t>=0&&ne.splice(t,1),qe()}function Ai(){ue===null&&(ue=window.setInterval(()=>{let e=!1;for(const t of ne)Math.max(0,Math.round((t.finPrevue-Date.now())/1e3))===0&&!t.termine&&(t.termine=!0,e=!0,ji(t.label));qe(),e&&qe(),ne.length===0&&ue!==null&&(window.clearInterval(ue),ue=null)},1e3))}function ji(e){try{if(!Ie){const n=window.AudioContext||window.webkitAudioContext;Ie=new n}const t=Ie;for(let n=0;n<3;n++){const i=t.createOscillator(),s=t.createGain();i.frequency.value=880,i.connect(s),s.connect(t.destination);const r=t.currentTime+n*.4;s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.3,r+.02),s.gain.exponentialRampToValueAtTime(1e-4,r+.3),i.start(r),i.stop(r+.32)}}catch{}if("vibrate"in navigator)try{navigator.vibrate([300,100,300,100,300])}catch{}if("Notification"in window&&Notification.permission==="granted")try{new Notification("Minuteur terminé",{body:e})}catch{}}function Mi(e){const t=Math.floor(e/60),n=e%60;return`${t}:${n.toString().padStart(2,"0")}`}function qe(){if(V){if(ne.length===0){V.innerHTML="";return}V.innerHTML=ne.map(e=>{const t=Math.max(0,Math.round((e.finPrevue-Date.now())/1e3));return`
        <div class="minuteur-actif ${e.termine?"termine":""}" data-minuteur-id="${e.id}">
          <span>⏱️ ${Pi(e.label)}</span>
          <span class="temps">${e.termine?"Terminé !":Mi(t)}</span>
          <button type="button" data-arreter="${e.id}">${e.termine?"OK":"Arrêter"}</button>
        </div>`}).join(""),V.querySelectorAll("[data-arreter]").forEach(e=>{e.addEventListener("click",()=>Ri(e.dataset.arreter))})}}function Pi(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}const We={aperitif:"🥂",entree:"🥗",soupe:"🍜",plat:"🍽️",accompagnement:"🥔",dessert:"🍰",sauce:"🥣",autre:"🍴"},ki={facile:"●",moyen:"●●",difficile:"●●●"};function G(e,t){var l;const n=((l=le.find(c=>c.id===e.typePlat))==null?void 0:l.label)??"Autre",i=(e.tempsPreparation||0)+(e.tempsCuisson||0),s=e.photo?`<img class="photo" src="${e.photo}" alt="" loading="lazy" />`:`<div class="photo-vide" aria-hidden="true">${We[e.typePlat]}</div>`,r=(t==null?void 0:t.ingredientsManquants)!==void 0?t.ingredientsManquants===0?"<span>✅ Tout disponible</span>":`<span>🛒 ${t.ingredientsManquants} manquant${t.ingredientsManquants>1?"s":""}</span>`:"";return`
    <div class="carte-recette-wrapper">
      ${e.favori?'<span class="badge-favori" aria-hidden="true">⭐</span>':""}
      <a class="carte-recette" href="#/recettes/${e.id}" data-id-recette="${e.id}">
        ${s}
        <div class="corps">
          <h3>${$(e.titre)}</h3>
          <div class="meta">
            <span>${We[e.typePlat]} ${n}</span>
            <span>⏱️ ${te(i)}</span>
            <span>${ki[e.difficulte]}</span>
            ${e.note>0?`<span>${"★".repeat(e.note)}${"☆".repeat(5-e.note)}</span>`:""}
            ${r}
          </div>
        </div>
      </a>
    </div>
  `}function F(e,t,n,i=""){return`
    <div class="etat-vide">
      <div class="icone" aria-hidden="true">${e}</div>
      <h2>${$(t)}</h2>
      <p>${$(n)}</p>
      ${i}
    </div>
  `}const Ti=async e=>{var l;_({titre:"Mes recettes Cookeo"}),e.innerHTML='<p class="etat-chargement">Chargement…</p>';const t=await J();if(t.length===0){e.innerHTML=F("🍲","Bienvenue dans tes recettes Cookeo","Tu n'as pas encore de recette enregistrée. Commence par ajouter ta première recette : elle sera disponible ici, même hors connexion.",'<a href="#/recettes/nouvelle" class="btn btn-primaire">➕ Ajouter une recette</a>');return}const n=t.filter(c=>c.favori),i=[...t].filter(c=>c.derniereConsultation).sort((c,v)=>v.derniereConsultation>c.derniereConsultation?1:-1).slice(0,6),s=[...t].sort((c,v)=>v.dateCreation>c.dateCreation?1:-1).slice(0,6),r=ct(t,3);e.innerHTML=`
    <div class="grille-stats">
      <div class="stat-carte"><div class="valeur">${t.length}</div><div class="libelle">Recette${t.length>1?"s":""} au total</div></div>
      <div class="stat-carte"><div class="valeur">${n.length}</div><div class="libelle">Favorite${n.length>1?"s":""}</div></div>
    </div>

    <a href="#/recettes/nouvelle" class="btn btn-primaire btn-pleine-largeur" style="margin-bottom: var(--espace-6);">
      ➕ Ajouter une recette
    </a>

    <div class="section">
      <div class="section-titre">
        <h2>🎲 Une idée pour aujourd'hui</h2>
        <button type="button" class="btn btn-fantome" id="btn-nouvelle-suggestion" style="white-space:nowrap;">🎲 Surprends-moi</button>
      </div>
      <div id="zone-suggestions" class="defilement-horizontal">
        ${r.map(c=>G(c)).join("")}
      </div>
    </div>

    ${n.length?`<div class="section">
             <div class="section-titre"><h2>⭐ Favorites</h2><a href="#/recettes?favoris=1">Tout voir</a></div>
             <div class="defilement-horizontal">${n.slice(0,6).map(c=>G(c)).join("")}</div>
           </div>`:""}

    ${i.length?`<div class="section">
             <div class="section-titre"><h2>🕓 Consultées récemment</h2></div>
             <div class="defilement-horizontal">${i.map(c=>G(c)).join("")}</div>
           </div>`:""}

    <div class="section">
      <div class="section-titre"><h2>🆕 Ajoutées récemment</h2><a href="#/recettes?tri=recent">Tout voir</a></div>
      <div class="defilement-horizontal">${s.map(c=>G(c)).join("")}</div>
    </div>
  `,(l=e.querySelector("#btn-nouvelle-suggestion"))==null||l.addEventListener("click",()=>{const c=e.querySelector("#zone-suggestions");c.innerHTML=ct(t,3).map(v=>G(v)).join("")})};function ct(e,t){const n=[...e];for(let i=n.length-1;i>0;i--){const s=Math.floor(Math.random()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n.slice(0,t)}function de(){return{recherche:"",ingredientsDisponibles:[],modeIngredients:"tous",ingredientsExclus:[],seulementRealisables:!1,typesPlats:[],tempsMax:null,personnesMin:null,difficultes:[],saisons:[],favorisSeuls:!1,statut:"tous",noteMin:0,regimes:[],allergenesExclus:[],modesCuisson:[],tri:"alpha"}}function Ii(e,t){return!!(!t.trim()||Q(e.titre,t)||Q(e.description,t)||Q(e.conseils,t)||e.tags.some(n=>Q(n,t))||e.categories.some(n=>Q(n,t))||e.ingredients.some(n=>Q(n.libelle,t)))}function Ni(e,t){let n=e.filter(i=>Ii(i,t.recherche)).filter(i=>t.typesPlats.length?t.typesPlats.includes(i.typePlat):!0).filter(i=>t.tempsMax?i.tempsPreparation+i.tempsCuisson<=t.tempsMax:!0).filter(i=>t.personnesMin?i.portionsReference>=t.personnesMin:!0).filter(i=>t.difficultes.length?t.difficultes.includes(i.difficulte):!0).filter(i=>t.saisons.length?i.saisons.some(s=>t.saisons.includes(s)):!0).filter(i=>t.favorisSeuls?i.favori:!0).filter(i=>t.statut==="testees"?i.nombreRealisations>0:!0).filter(i=>t.statut==="a-tester"?i.aTester:!0).filter(i=>t.noteMin?i.note>=t.noteMin:!0).filter(i=>t.regimes.length?t.regimes.every(s=>i.regimes.includes(s)):!0).filter(i=>t.allergenesExclus.length?!i.allergenes.some(s=>t.allergenesExclus.includes(s)):!0).filter(i=>t.modesCuisson.length?i.etapes.some(s=>s.mode&&t.modesCuisson.includes(s.mode)):!0).filter(i=>t.ingredientsExclus.length?!i.ingredients.some(s=>t.ingredientsExclus.includes(s.nomNormalise)):!0).map(i=>Di(i,t.ingredientsDisponibles));return t.ingredientsDisponibles.length?(n=n.filter(i=>{const s=i.recette.ingredients.map(r=>r.nomNormalise);return t.modeIngredients==="tous"?t.ingredientsDisponibles.every(r=>s.includes(r)):t.ingredientsDisponibles.some(r=>s.includes(r))}),t.seulementRealisables&&(n=n.filter(i=>i.ingredientsManquants===0)),n.sort((i,s)=>i.ingredientsManquants-s.ingredientsManquants)):n=_i(n,t.tri),n}function Di(e,t){const n=e.ingredients.filter(s=>!s.facultatif),i=n.filter(s=>t.includes(s.nomNormalise)).length;return{recette:e,ingredientsManquants:Math.max(0,n.length-i),ingredientsDisponiblesCount:i}}function _i(e,t){const n=[...e];switch(t){case"alpha":n.sort((i,s)=>D(i.recette.titre).localeCompare(D(s.recette.titre)));break;case"recent":n.sort((i,s)=>s.recette.dateCreation>i.recette.dateCreation?1:-1);break;case"duree":n.sort((i,s)=>i.recette.tempsPreparation+i.recette.tempsCuisson-(s.recette.tempsPreparation+s.recette.tempsCuisson));break;case"note":n.sort((i,s)=>s.recette.note-i.recette.note);break;case"frequence":n.sort((i,s)=>s.recette.nombreRealisations-i.recette.nombreRealisations);break}return n}function Oi(e){const t=new Map;for(const n of e)for(const i of n.ingredients)t.has(i.nomNormalise)||t.set(i.nomNormalise,i.libelle);return Array.from(t.entries()).map(([n,i])=>({nomNormalise:n,libelle:i})).sort((n,i)=>n.libelle.localeCompare(i.libelle,"fr"))}const Hi=[{rayon:"Fruits & légumes",mots:["tomate","oignon","ail","carotte","pomme de terre","courgette","poireau","salade","persil","basilic","citron","pomme","poire","banane","champignon","poivron","echalote","échalote","celeri","céleri","concombre","brocoli","epinard","épinard","herbe","gingembre","orange","fraise","framboise","abricot","prune","melon","raisin","chou"]},{rayon:"Viandes & poissons",mots:["poulet","boeuf","bœuf","porc","veau","agneau","saumon","merlan","cabillaud","jambon","steak","lardons","dinde","poisson","crevette","chorizo","saucisse"]},{rayon:"Crémerie",mots:["lait","beurre","crème","creme","fromage","yaourt","oeuf","œuf","mascarpone","parmesan","gruyère","gruyere","mozzarella"]},{rayon:"Épicerie salée",mots:["riz","pâtes","pates","farine","huile","sel","poivre","bouillon","sauce soja","moutarde","vinaigre","lentille","haricot","conserve","epice","épice","curry","coulis"]},{rayon:"Épicerie sucrée",mots:["sucre","chocolat","vanille","miel","confiture","levure","farine","biscuit","pépite"]},{rayon:"Surgelés",mots:["surgelé","surgele","glace"]},{rayon:"Boissons",mots:["eau","jus","vin","café","cafe","thé","the"]},{rayon:"Boulangerie",mots:["pain","baguette","brioche"]}];function Xe(e){const t=D(e);for(const n of Hi)if(n.mots.some(i=>t.includes(i)))return n.rayon;return"Autre"}let y=de(),X=!1,Z=!1,ve="",he="";function ye(e,t,n,i,s=""){const r=t.trim()?e.filter(c=>Q(c.libelle,t)):e;if(!r.length)return`<p class="aide">Aucun ingrédient ne correspond à « ${$(t)} ».</p>`;const l=new Map;for(const c of r){const v=Xe(c.libelle);l.has(v)||l.set(v,[]),l.get(v).push(c)}return[...$t,"Autre"].filter((c,v,p)=>p.indexOf(c)===v&&l.has(c)).map(c=>`
        <div class="groupe-rayon-ingredients" style="margin-bottom: var(--espace-3);">
          <h3 style="font-size: 0.85rem; margin-bottom: var(--espace-1);">${$(c)}</h3>
          <div class="grille-choix">
            ${l.get(c).map(v=>`<button type="button" class="choix-toggle ${s}" ${i}="${v.nomNormalise}" aria-pressed="${n.includes(v.nomNormalise)}">${$(v.libelle)}</button>`).join("")}
          </div>
        </div>`).join("")}const Vi=async(e,t)=>{var L,w;_({titre:"Mes recettes"}),t.query.get("favoris")==="1"?y={...de(),favorisSeuls:!0}:t.query.get("tri")==="recent"&&(y={...de(),tri:"recent"});const[n,i]=await Promise.all([J(),Y()]),s=Oi(n);e.innerHTML=`
    <div class="barre-recherche" role="search">
      <span aria-hidden="true">🔎</span>
      <input type="search" id="champ-recherche" placeholder="Titre, ingrédient, tag, note…"
        aria-label="Rechercher une recette" value="${$(y.recherche)}" />
      <button type="button" id="btn-effacer-recherche" aria-label="Effacer la recherche" ${y.recherche?"":"hidden"}>✕</button>
    </div>
    <div id="zone-historique"></div>

    <div class="groupe-boutons" style="margin: var(--espace-3) 0;">
      <button type="button" class="btn btn-secondaire" id="btn-toggle-ingredients" aria-expanded="${X}">
        🥕 Chercher par ingrédients
      </button>
      <button type="button" class="btn btn-secondaire" id="btn-toggle-filtres" aria-expanded="${Z}">
        🧰 Filtres
      </button>
      <a class="btn btn-secondaire" href="#/collections">📂 Collections</a>
      <label class="visually-hidden" for="select-tri">Trier par</label>
      <select id="select-tri" aria-label="Trier les recettes">
        <option value="alpha">Alphabétique</option>
        <option value="recent">Ajout récent</option>
        <option value="duree">Durée</option>
        <option value="note">Note</option>
        <option value="frequence">Fréquence de réalisation</option>
      </select>
    </div>

    <div id="panneau-ingredients" ${X?"":"hidden"}></div>
    <div id="panneau-filtres" ${Z?"":"hidden"}></div>

    <div id="pastilles-actives"></div>
    <h2 class="visually-hidden">Résultats</h2>
    <div id="zone-resultats" aria-live="polite"></div>
  `;const r=e.querySelector("#champ-recherche"),l=e.querySelector("#btn-effacer-recherche"),c=e.querySelector("#select-tri");c.value=y.tri,s.length===0&&(e.querySelector("#btn-toggle-ingredients").disabled=!0);function v(){return!!e.querySelector("#champ-recherche")}function p(){var C;if(!v())return;const S=Ni(n,y),x=e.querySelector("#zone-resultats");if(S.length===0)x.innerHTML=F("🔍","Aucune recette ne correspond","Essaie de retirer un filtre ou de modifier ta recherche.",'<button type="button" class="btn btn-secondaire" id="btn-reinit-vide">Réinitialiser les filtres</button>'),(C=x.querySelector("#btn-reinit-vide"))==null||C.addEventListener("click",()=>{y=de(),r.value="",c.value="alpha",R()});else if(y.ingredientsDisponibles.length){const j=u=>G(u.recette,{ingredientsManquants:u.ingredientsManquants}),T=S.filter(u=>u.ingredientsManquants===0),o=S.filter(u=>u.ingredientsManquants>0&&u.ingredientsManquants<=2),a=S.filter(u=>u.ingredientsManquants>2);x.innerHTML=`
        ${T.length?`<h3>✅ Tu peux les faire maintenant (${T.length})</h3>${T.map(j).join("")}`:""}
        ${o.length?`<h3>🥕 Il manque 1 ou 2 ingrédients (${o.length})</h3>${o.map(j).join("")}`:""}
        ${a.length?`<details class="carte" style="margin-top: var(--espace-4);"><summary>Autres recettes — il manque davantage d'ingrédients (${a.length})</summary><div style="margin-top: var(--espace-3);">${a.map(j).join("")}</div></details>`:""}
      `}else x.innerHTML=S.map(j=>G(j.recette,void 0)).join("");g()}function g(){var C,j,T,o,a,u,h;const S=e.querySelector("#pastilles-actives"),x=[];y.favorisSeuls&&x.push({label:"⭐ Favorites",onRetirer:()=>y.favorisSeuls=!1}),y.statut==="testees"&&x.push({label:"✅ Déjà testées",onRetirer:()=>y.statut="tous"}),y.statut==="a-tester"&&x.push({label:"🆕 À tester",onRetirer:()=>y.statut="tous"});for(const E of y.typesPlats){const A=((C=le.find(P=>P.id===E))==null?void 0:C.label)??E;x.push({label:A,onRetirer:()=>y.typesPlats=y.typesPlats.filter(P=>P!==E)})}for(const E of y.difficultes){const A=((j=me.find(P=>P.id===E))==null?void 0:j.label)??E;x.push({label:A,onRetirer:()=>y.difficultes=y.difficultes.filter(P=>P!==E)})}for(const E of y.saisons){const A=((T=Je.find(P=>P.id===E))==null?void 0:T.label)??E;x.push({label:A,onRetirer:()=>y.saisons=y.saisons.filter(P=>P!==E)})}y.tempsMax&&x.push({label:`≤ ${y.tempsMax} min`,onRetirer:()=>y.tempsMax=null}),y.personnesMin&&x.push({label:`≥ ${y.personnesMin} pers.`,onRetirer:()=>y.personnesMin=null}),y.noteMin&&x.push({label:`Note ≥ ${y.noteMin}★`,onRetirer:()=>y.noteMin=0});for(const E of y.regimes)x.push({label:E,onRetirer:()=>y.regimes=y.regimes.filter(A=>A!==E)});for(const E of y.allergenesExclus)x.push({label:`Sans ${E}`,onRetirer:()=>y.allergenesExclus=y.allergenesExclus.filter(A=>A!==E)});for(const E of y.modesCuisson){const A=((o=yt.find(P=>P.id===E))==null?void 0:o.label)??E;x.push({label:A,onRetirer:()=>y.modesCuisson=y.modesCuisson.filter(P=>P!==E)})}for(const E of y.ingredientsDisponibles){const A=((a=s.find(P=>P.nomNormalise===E))==null?void 0:a.libelle)??E;x.push({label:`+ ${A}`,onRetirer:()=>y.ingredientsDisponibles=y.ingredientsDisponibles.filter(P=>P!==E)})}for(const E of y.ingredientsExclus){const A=((u=s.find(P=>P.nomNormalise===E))==null?void 0:u.libelle)??E;x.push({label:`− ${A}`,onRetirer:()=>y.ingredientsExclus=y.ingredientsExclus.filter(P=>P!==E)})}if(!x.length){S.innerHTML="";return}S.innerHTML=`
      <div class="rangee-pastilles">
        ${x.map((E,A)=>`<span class="pastille pastille-active" data-pastille-index="${A}">${$(E.label)} <button type="button" aria-label="Retirer ce filtre">✕</button></span>`).join("")}
        <button type="button" class="btn btn-fantome" id="btn-reinit-filtres">Réinitialiser les filtres</button>
      </div>
    `,S.querySelectorAll("[data-pastille-index] button").forEach((E,A)=>{E.addEventListener("click",()=>{x[A].onRetirer(),R()})}),(h=S.querySelector("#btn-reinit-filtres"))==null||h.addEventListener("click",()=>{const E=y.recherche;y={...de(),recherche:E},R()})}function R(){b(),f(i.modesCuisson),p()}function b(){var j,T,o,a;const S=e.querySelector("#panneau-ingredients");if(S.toggleAttribute("hidden",!X),!X)return;S.innerHTML=`
      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Ingrédients disponibles</h2>
        <p class="aide">Sélectionne ce que tu as sous la main : les recettes réalisables remontent en premier.</p>

        <div class="barre-recherche" role="search" style="margin-bottom: var(--espace-3);">
          <span aria-hidden="true">🔎</span>
          <input type="search" id="recherche-ingredients-dispo" placeholder="Chercher un ingrédient…"
            aria-label="Chercher parmi les ingrédients disponibles" value="${$(ve)}" />
        </div>
        <div id="grille-ingredients-dispo">${ye(s,ve,y.ingredientsDisponibles,"data-ingredient")}</div>

        <div class="champ" style="margin-top: var(--espace-4);">
          <label class="champ-checkbox">
            <input type="checkbox" id="check-seulement-realisables" ${y.seulementRealisables?"checked":""} />
            Afficher uniquement les recettes réalisables
          </label>
        </div>
        <div class="champ">
          <label for="select-mode-ingredients">Correspondance</label>
          <select id="select-mode-ingredients">
            <option value="tous" ${y.modeIngredients==="tous"?"selected":""}>Contient tous les ingrédients choisis</option>
            <option value="au-moins-un" ${y.modeIngredients==="au-moins-un"?"selected":""}>Contient au moins un ingrédient choisi</option>
          </select>
        </div>

        <details>
          <summary>Exclure certains ingrédients</summary>
          <div class="barre-recherche" role="search" style="margin: var(--espace-3) 0;">
            <span aria-hidden="true">🔎</span>
            <input type="search" id="recherche-ingredients-exclus" placeholder="Chercher un ingrédient…"
              aria-label="Chercher parmi les ingrédients à exclure" value="${$(he)}" />
          </div>
          <div id="grille-ingredients-exclus">${ye(s,he,y.ingredientsExclus,"data-ingredient-exclu","exclu")}</div>
        </details>
      </div>
    `,S.querySelector("#grille-ingredients-dispo").addEventListener("click",u=>{const h=u.target.closest("[data-ingredient]");if(!h)return;const E=h.dataset.ingredient,A=y.ingredientsDisponibles.indexOf(E);A>=0?y.ingredientsDisponibles.splice(A,1):y.ingredientsDisponibles.push(E),h.setAttribute("aria-pressed",String(A<0)),p()}),S.querySelector("#grille-ingredients-exclus").addEventListener("click",u=>{const h=u.target.closest("[data-ingredient-exclu]");if(!h)return;const E=h.dataset.ingredientExclu,A=y.ingredientsExclus.indexOf(E);A>=0?y.ingredientsExclus.splice(A,1):y.ingredientsExclus.push(E),h.setAttribute("aria-pressed",String(A<0)),p()});let x;(j=S.querySelector("#recherche-ingredients-dispo"))==null||j.addEventListener("input",u=>{ve=u.target.value,window.clearTimeout(x),x=window.setTimeout(()=>{S.querySelector("#grille-ingredients-dispo").innerHTML=ye(s,ve,y.ingredientsDisponibles,"data-ingredient")},120)});let C;(T=S.querySelector("#recherche-ingredients-exclus"))==null||T.addEventListener("input",u=>{he=u.target.value,window.clearTimeout(C),C=window.setTimeout(()=>{S.querySelector("#grille-ingredients-exclus").innerHTML=ye(s,he,y.ingredientsExclus,"data-ingredient-exclu","exclu")},120)}),(o=S.querySelector("#check-seulement-realisables"))==null||o.addEventListener("change",u=>{y.seulementRealisables=u.target.checked,p()}),(a=S.querySelector("#select-mode-ingredients"))==null||a.addEventListener("change",u=>{y.modeIngredients=u.target.value,p()})}function f(S){var C,j,T,o,a;const x=e.querySelector("#panneau-filtres");x.toggleAttribute("hidden",!Z),Z&&(x.innerHTML=`
      <div class="carte" style="margin-bottom: var(--espace-4);">
        <div class="champ">
          <label>Type de plat</label>
          <div class="grille-choix">
            ${le.map(u=>`<button type="button" class="choix-toggle" data-filtre="typePlat" data-valeur="${u.id}" aria-pressed="${y.typesPlats.includes(u.id)}">${u.label}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label>Difficulté</label>
          <div class="grille-choix">
            ${me.map(u=>`<button type="button" class="choix-toggle" data-filtre="difficulte" data-valeur="${u.id}" aria-pressed="${y.difficultes.includes(u.id)}">${u.label}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label>Saison</label>
          <div class="grille-choix">
            ${Je.map(u=>`<button type="button" class="choix-toggle" data-filtre="saison" data-valeur="${u.id}" aria-pressed="${y.saisons.includes(u.id)}">${u.label}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label>Mode de cuisson</label>
          <div class="grille-choix">
            ${S.map(u=>`<button type="button" class="choix-toggle" data-filtre="mode" data-valeur="${u.id}" aria-pressed="${y.modesCuisson.includes(u.id)}">${u.icone??""} ${u.label}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label for="champ-temps-max">Temps total maximum (minutes)</label>
          <input type="number" id="champ-temps-max" min="0" step="5" value="${y.tempsMax??""}" placeholder="Pas de limite" />
        </div>
        <div class="champ">
          <label for="champ-personnes-min">Nombre de personnes (au moins)</label>
          <input type="number" id="champ-personnes-min" min="1" value="${y.personnesMin??""}" placeholder="Peu importe" />
        </div>
        <div class="champ">
          <label>Note minimale</label>
          <div class="etoiles" id="etoiles-filtre">
            ${[1,2,3,4,5].map(u=>`<button type="button" data-note="${u}" class="${u<=y.noteMin?"pleine":""}" aria-label="${u} étoile(s) minimum">★</button>`).join("")}
            ${y.noteMin?'<button type="button" id="btn-effacer-note" class="btn btn-fantome" style="margin-left:8px;">Effacer</button>':""}
          </div>
        </div>
        <div class="champ">
          <label class="champ-checkbox"><input type="checkbox" id="check-favoris" ${y.favorisSeuls?"checked":""} /> Favorites uniquement</label>
        </div>
        <div class="champ">
          <label for="select-statut">Statut</label>
          <select id="select-statut">
            <option value="tous" ${y.statut==="tous"?"selected":""}>Toutes les recettes</option>
            <option value="testees" ${y.statut==="testees"?"selected":""}>Déjà testées</option>
            <option value="a-tester" ${y.statut==="a-tester"?"selected":""}>À tester</option>
          </select>
        </div>
        <div class="champ">
          <label>Régime alimentaire</label>
          <div class="grille-choix">
            ${xt.map(u=>`<button type="button" class="choix-toggle" data-filtre="regime" data-valeur="${u}" aria-pressed="${y.regimes.includes(u)}">${u}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label>Exclure les allergènes</label>
          <div class="grille-choix">
            ${Ke.map(u=>`<button type="button" class="choix-toggle exclu" data-filtre="allergene" data-valeur="${u}" aria-pressed="${y.allergenesExclus.includes(u)}">${u}</button>`).join("")}
          </div>
        </div>
      </div>
    `,x.querySelectorAll("[data-filtre]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.filtre,E=u.dataset.valeur,P={typePlat:"typesPlats",difficulte:"difficultes",saison:"saisons",mode:"modesCuisson",regime:"regimes",allergene:"allergenesExclus"}[h],je=y[P],Me=je.indexOf(E);Me>=0?je.splice(Me,1):je.push(E),u.setAttribute("aria-pressed",String(Me<0)),p()})}),(C=x.querySelector("#champ-temps-max"))==null||C.addEventListener("input",u=>{const h=u.target.value;y.tempsMax=h?Number(h):null,p()}),(j=x.querySelector("#champ-personnes-min"))==null||j.addEventListener("input",u=>{const h=u.target.value;y.personnesMin=h?Number(h):null,p()}),x.querySelectorAll("#etoiles-filtre [data-note]").forEach(u=>{u.addEventListener("click",()=>{y.noteMin=Number(u.dataset.note),f(S),p()})}),(T=x.querySelector("#btn-effacer-note"))==null||T.addEventListener("click",()=>{y.noteMin=0,f(S),p()}),(o=x.querySelector("#check-favoris"))==null||o.addEventListener("change",u=>{y.favorisSeuls=u.target.checked,p()}),(a=x.querySelector("#select-statut"))==null||a.addEventListener("change",u=>{y.statut=u.target.value,p()}))}async function d(){const S=e.querySelector("#zone-historique");if(document.activeElement!==r||!i.historiqueRecherche.length||y.recherche){S.innerHTML="";return}S.innerHTML=`
      <div class="rangee-pastilles">
        ${i.historiqueRecherche.map((x,C)=>`<span class="pastille" data-historique-index="${C}" style="cursor:pointer;">🕓 ${$(x)}</span>`).join("")}
      </div>
    `,S.querySelectorAll("[data-historique-index]").forEach(x=>{x.addEventListener("click",()=>{r.value=i.historiqueRecherche[Number(x.dataset.historiqueIndex)],y.recherche=r.value,l.hidden=!1,p(),S.innerHTML=""})})}let m;r.addEventListener("input",()=>{y.recherche=r.value,l.hidden=!r.value,d(),window.clearTimeout(m),m=window.setTimeout(p,150)}),r.addEventListener("focus",d),r.addEventListener("blur",()=>{window.setTimeout(()=>{const S=e.querySelector("#zone-historique");S&&(S.innerHTML="")},150)}),r.addEventListener("change",()=>{r.value.trim()&&yi(r.value.trim())}),l.addEventListener("click",()=>{r.value="",y.recherche="",l.hidden=!0,r.focus(),p()}),c.addEventListener("change",()=>{y.tri=c.value,p()}),(L=e.querySelector("#btn-toggle-ingredients"))==null||L.addEventListener("click",()=>{X=!X,b(),e.querySelector("#btn-toggle-ingredients").setAttribute("aria-expanded",String(X))}),(w=e.querySelector("#btn-toggle-filtres"))==null||w.addEventListener("click",()=>{Z=!Z,f(i.modesCuisson),e.querySelector("#btn-toggle-filtres").setAttribute("aria-expanded",String(Z))}),b(),f(i.modesCuisson),p()};function re(e){return new Promise(t=>{const n=document.createElement("div");n.className="fond-modale";const i=document.createElement("div");i.className="modale",i.setAttribute("role","alertdialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-labelledby","titre-confirmation");const s="saisie-confirmation";i.innerHTML=`
      <h2 id="titre-confirmation">${Ne(e.titre)}</h2>
      <p>${Ne(e.message)}</p>
      ${e.texteASaisir?`<div class="champ">
               <label for="${s}">Tape « ${Ne(e.texteASaisir)} » pour confirmer</label>
               <input type="text" id="${s}" autocomplete="off" />
             </div>`:""}
      <div class="actions-modale">
        <button type="button" class="btn btn-secondaire" data-role="annuler">${e.annulerLabel??"Annuler"}</button>
        <button type="button" class="btn ${e.danger?"btn-danger":"btn-primaire"}" data-role="confirmer">${e.confirmerLabel??"Confirmer"}</button>
      </div>
    `,n.appendChild(i),document.body.appendChild(n);const r=i.querySelector('[data-role="confirmer"]'),l=i.querySelector('[data-role="annuler"]'),c=i.querySelector(`#${s}`);e.texteASaisir&&(r.disabled=!0,c==null||c.addEventListener("input",()=>{r.disabled=c.value.trim()!==e.texteASaisir}));function v(g){n.remove(),document.removeEventListener("keydown",p),t(g)}function p(g){g.key==="Escape"&&v(!1)}r.addEventListener("click",()=>v(!0)),l.addEventListener("click",()=>v(!1)),n.addEventListener("click",g=>{g.target===n&&v(!1)}),document.addEventListener("keydown",p),(c??l).focus()})}function Ne(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}let se=null,De=null;function k(e){se==null||se.remove(),De&&window.clearTimeout(De);const t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");const n=document.createElement("span");if(n.textContent=e.message,t.appendChild(n),e.actionLabel&&e.onAction){const s=document.createElement("button");s.textContent=e.actionLabel,s.addEventListener("click",()=>{var r;(r=e.onAction)==null||r.call(e),i()}),t.appendChild(s)}document.body.appendChild(t),se=t,De=window.setTimeout(i,e.duree??5e3);function i(){t.remove(),se===t&&(se=null)}}function wt(e,t,n,i){if(t<=0)return e;const s=e*n/t;return Bi(s,i)}function Bi(e,t){if(e<=0)return 0;switch(t){case"g":case"ml":return e<10?W(e,.5):e<50?W(e,5):e<200?W(e,10):W(e,25);case"kg":case"l":return W(e,.05);case"cl":return W(e,1);case"c_soupe":case"c_cafe":return W(e,.25);case"piece":case"gousse":case"tranche":case"sachet":case"boite":case"brique":return W(e,.5);default:return Math.round(e*100)/100}}function W(e,t){return Math.round(e/t)*t}const zi=[[1/4,"¼"],[1/3,"⅓"],[1/2,"½"],[2/3,"⅔"],[3/4,"¾"]];function Ze(e){if(e===null)return"";if(e===0)return"0";const t=Math.floor(e),n=e-t;if(n>.02&&e<10){for(const[s,r]of zi)if(Math.abs(n-s)<.04)return t>0?`${t} ${r}`:r}return(Math.round(e*100)/100).toLocaleString("fr-FR",{maximumFractionDigits:2})}function et(e){const t=Qe.find(n=>n.id===e);return t?t.label:e}function ut(e){return`cookeo-coches-${e}`}const Fi=async(e,t)=>{const n=t.params.id,i=await ce(n);if(!i||i.supprimeLe){e.innerHTML='<div class="etat-vide"><div class="icone">🍽️</div><h2>Recette introuvable</h2><p>Elle a peut-être été supprimée.</p><a class="btn btn-primaire" href="#/recettes">Retour aux recettes</a></div>',_({titre:"Recette",retourVers:"/recettes"});return}await mi(n);const s=await Y(),r=await be();let l=i.portionsReference;const c=new Set(JSON.parse(sessionStorage.getItem(ut(n))||"[]"));_({titre:i.titre,retourVers:"/recettes",actions:[{icone:i.favori?"⭐":"☆",label:i.favori?"Retirer des favoris":"Ajouter aux favoris",onClick:b},{icone:"✏️",label:"Modifier",onClick:()=>O(`/recettes/${n}/modifier`)},{icone:"⋯",label:"Plus d'actions",onClick:f}]});function v(){var C,j,T;const L=((C=le.find(o=>o.id===i.typePlat))==null?void 0:C.label)??"Autre",w=(j=me.find(o=>o.id===i.difficulte))==null?void 0:j.label,S=(T=ht.find(o=>o.id===i.cout))==null?void 0:T.label,x=i.tempsPreparation+i.tempsCuisson+(i.tempsRepos??0);e.innerHTML=`
      ${i.photo?`<img src="${i.photo}" alt="" style="width:100%; border-radius: var(--rayon-carte); margin-bottom: var(--espace-4); max-height:260px; object-fit:cover;" />`:""}

      ${i.aTester?'<div class="bandeau-info">🆕 Recette marquée « à tester »</div>':""}

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <div class="meta" style="margin-bottom: var(--espace-3);">
          <span>${We[i.typePlat]} ${L}</span>
          <span>⏱️ Total ${te(x)}</span>
          <span>👩‍🍳 Préparation ${te(i.tempsPreparation)}</span>
          <span>🔥 Cuisson ${te(i.tempsCuisson)}</span>
          ${i.tempsRepos?`<span>⏳ Repos ${te(i.tempsRepos)}</span>`:""}
          <span>Difficulté : ${w}</span>
          <span>Coût : ${S}</span>
        </div>
        ${i.description?`<p>${$(i.description)}</p>`:""}
        ${i.categories.length||i.tags.length?`<div class="rangee-pastilles">
                ${i.categories.map(o=>`<span class="pastille">${$(o)}</span>`).join("")}
                ${i.tags.map(o=>`<span class="pastille">#${$(o)}</span>`).join("")}
              </div>`:""}
        ${i.allergenes.length?`<p class="bandeau-erreur" style="margin-top: var(--espace-3);">⚠️ Contient : ${i.allergenes.map($).join(", ")}</p>`:""}
        <div class="etoiles" style="margin-top: var(--espace-3);" role="group" aria-label="Note personnelle">
          ${[1,2,3,4,5].map(o=>`<button type="button" data-note="${o}" class="${o<=i.note?"pleine":""}" aria-label="${o} étoile(s)">★</button>`).join("")}
        </div>
        <p class="aide" style="margin-top: var(--espace-2);">
          Réalisée ${i.nombreRealisations} fois${i.dateDerniereRealisation?` · dernière fois le ${Ye(i.dateDerniereRealisation)}`:""}
        </p>
        <button type="button" class="btn btn-secondaire" id="btn-marquer-realisee">✅ J'ai cuisiné cette recette</button>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <div class="section-titre">
          <h2>Portions</h2>
          <div class="groupe-boutons" role="group" aria-label="Nombre de personnes">
            <button type="button" class="btn-icone" id="btn-moins-portion" aria-label="Diminuer le nombre de personnes">−</button>
            <strong style="min-width:60px; text-align:center; align-self:center;" id="valeur-portions">${l} pers.</strong>
            <button type="button" class="btn-icone" id="btn-plus-portion" aria-label="Augmenter le nombre de personnes">+</button>
          </div>
        </div>
        ${l!==i.portionsReference?`<p class="aide">Quantités recalculées pour ${l} personnes (recette prévue pour ${i.portionsReference} à l'origine).</p>`:""}
        ${l!==i.portionsReference&&i.etapes.some(o=>o.duree)?'<p class="bandeau-info">⏱️ Les temps de cuisson ne sont pas automatiquement multipliés : adapte-les si besoin selon la quantité réelle dans la cuve.</p>':""}
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Ingrédients</h2>
        ${g()}
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <div class="section-titre">
          <h2>Étapes</h2>
          <a href="#/recettes/${n}/cuisine" class="btn btn-primaire">👩‍🍳 Mode cuisine</a>
        </div>
        <ol>
          ${i.etapes.sort((o,a)=>o.ordre-a.ordre).map(o=>`
              <li class="etape-cuisson">
                <span class="numero">${o.ordre}</span>${o.titre?`<strong>${$(o.titre)}</strong>`:""}
                <p style="margin-top:8px;">${$(o.instruction)}</p>
                ${o.mode?`<span class="mode-badge">${p(o.mode,s)}</span>`:""}
                ${o.duree?`<span class="mode-badge">⏱️ ${te(o.duree)}</span>`:""}
                ${o.niveauLiquide?`<span class="mode-badge">💧 ${$(o.niveauLiquide)}</span>`:""}
                ${o.prechauffage?'<span class="mode-badge">🔆 Préchauffage requis</span>':""}
                ${o.conseil?`<p class="aide">💡 ${$(o.conseil)}</p>`:""}
                ${o.minuteur||o.duree?`<div style="margin-top:8px;"><button type="button" class="btn btn-secondaire" data-lancer-minuteur="${o.minuteur??o.duree}" data-titre-etape="${$(o.titre||`Étape ${o.ordre}`)}">⏱️ Lancer un minuteur (${o.minuteur??o.duree} min)</button></div>`:""}
              </li>`).join("")}
        </ol>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Collections</h2>
        ${r.length?`<div class="rangee-pastilles">
                ${r.map(o=>`<button type="button" class="choix-toggle" data-collection="${o.id}" aria-pressed="${o.recetteIds.includes(n)}">${o.icone??"📂"} ${$(o.nom)}</button>`).join("")}
              </div>`:`<p class="aide">Aucune collection créée pour l'instant.</p>`}
        <a href="#/collections" class="btn btn-fantome" style="margin-top: var(--espace-2);">Gérer les collections</a>
      </div>

      ${i.consigneMaintienChaud?`<div class="carte" style="margin-bottom: var(--espace-4);"><h2>Maintien au chaud</h2><p>${$(i.consigneMaintienChaud)}</p></div>`:""}
      ${i.conseils?`<div class="carte" style="margin-bottom: var(--espace-4);"><h2>Conseils</h2><p>${$(i.conseils)}</p></div>`:""}
      ${i.variantes?`<div class="carte" style="margin-bottom: var(--espace-4);"><h2>Variantes</h2><p>${$(i.variantes)}</p></div>`:""}
      ${i.source||i.urlSource?`<div class="carte" style="margin-bottom: var(--espace-4);"><h2>Source</h2><p>${$(i.source??"")} ${i.urlSource?`<a href="${$(i.urlSource)}" target="_blank" rel="noopener">Lien</a>`:""}</p></div>`:""}

      <div class="groupe-boutons" style="margin-bottom: var(--espace-7);">
        <button type="button" class="btn btn-secondaire" id="btn-dupliquer">📋 Dupliquer</button>
        <button type="button" class="btn btn-secondaire" id="btn-partager">🔗 Partager</button>
        <button type="button" class="btn btn-secondaire" id="btn-imprimer">🖨️ Imprimer</button>
        <button type="button" class="btn btn-danger" id="btn-supprimer">🗑️ Supprimer</button>
      </div>
    `,R()}function p(L,w){const S=w.modesCuisson.find(x=>x.id===L);return S?`${S.icone??""} ${S.label}`:L}function g(){const L=new Map;for(const S of[...i.ingredients].sort((x,C)=>x.ordre-C.ordre)){const x=S.groupe||"";L.has(x)||L.set(x,[]),L.get(x).push(S)}let w="";for(const[S,x]of L){w+=S?`<h3 style="margin-top: var(--espace-3);">${$(S)}</h3>`:"",w+='<ul class="liste-ingredients">';for(const C of x){const j=C.quantite!==null?wt(C.quantite,i.portionsReference,l,C.unite):null,T=j!==null?`${Ze(j)} ${et(C.unite)}`:"",o=c.has(C.id);w+=`
          <li>
            <input type="checkbox" id="ing-${C.id}" data-ingredient-id="${C.id}" ${o?"checked":""} />
            <label for="ing-${C.id}" class="libelle ${o?"coche":""}">
              ${T?`<strong>${T}</strong> `:""}${$(C.libelle)}
              ${C.notePreparation?` <em>(${$(C.notePreparation)})</em>`:""}
              ${C.facultatif?' <span class="facultatif">— facultatif</span>':""}
              ${C.substitution?`<br /><span class="aide">ou : ${$(C.substitution)}</span>`:""}
            </label>
          </li>`}w+="</ul>"}return w||"<p>Aucun ingrédient renseigné.</p>"}function R(){var L,w,S,x,C,j,T;(L=e.querySelector("#btn-moins-portion"))==null||L.addEventListener("click",()=>{l>1&&(l-=1,v())}),(w=e.querySelector("#btn-plus-portion"))==null||w.addEventListener("click",()=>{l+=1,v()}),e.querySelectorAll("[data-ingredient-id]").forEach(o=>{o.addEventListener("change",()=>{var u;const a=o.dataset.ingredientId;o.checked?c.add(a):c.delete(a),sessionStorage.setItem(ut(n),JSON.stringify(Array.from(c))),(u=o.nextElementSibling)==null||u.classList.toggle("coche",o.checked)})}),e.querySelectorAll(".etoiles [data-note]").forEach(o=>{o.addEventListener("click",async()=>{const a=Number(o.dataset.note);i.note=i.note===a?0:a,await ge(i),v()})}),(S=e.querySelector("#btn-marquer-realisee"))==null||S.addEventListener("click",async()=>{await pi(n);const o=await ce(n);o&&Object.assign(i,o),k({message:"Réalisation enregistrée, bon appétit ! 🍽️"}),v()}),(x=e.querySelector("#btn-dupliquer"))==null||x.addEventListener("click",async()=>{const o=await ci(n);o&&(k({message:"Recette dupliquée"}),O(`/recettes/${o.id}/modifier`))}),e.querySelectorAll("[data-lancer-minuteur]").forEach(o=>{o.addEventListener("click",()=>{const a=Number(o.dataset.lancerMinuteur);qt(`${i.titre} — ${o.dataset.titreEtape}`,a),k({message:`Minuteur lancé pour ${a} min`})})}),(C=e.querySelector("#btn-imprimer"))==null||C.addEventListener("click",()=>window.print()),(j=e.querySelector("#btn-partager"))==null||j.addEventListener("click",d),(T=e.querySelector("#btn-supprimer"))==null||T.addEventListener("click",m),e.querySelectorAll("[data-collection]").forEach(o=>{o.addEventListener("click",async()=>{const a=r.find(h=>h.id===o.dataset.collection),u=a.recetteIds.indexOf(n);u>=0?a.recetteIds.splice(u,1):a.recetteIds.push(n),o.setAttribute("aria-pressed",String(u<0)),await Ae(a),k({message:u<0?`Ajoutée à « ${a.nom} »`:`Retirée de « ${a.nom} »`})})})}async function b(){i.favori=!i.favori,await ge(i),_({titre:i.titre,retourVers:"/recettes",actions:[{icone:i.favori?"⭐":"☆",label:i.favori?"Retirer des favoris":"Ajouter aux favoris",onClick:b},{icone:"✏️",label:"Modifier",onClick:()=>O(`/recettes/${n}/modifier`)},{icone:"⋯",label:"Plus d'actions",onClick:f}]})}function f(){var L;(L=e.querySelector(".groupe-boutons"))==null||L.scrollIntoView({behavior:"smooth"})}async function d(){const L=Ui(i);if(navigator.share)try{await navigator.share({title:i.titre,text:L});return}catch{}try{await navigator.clipboard.writeText(L),k({message:"Recette copiée dans le presse-papiers"})}catch{k({message:"Impossible de copier automatiquement. Sélectionne le texte manuellement."})}}async function m(){await re({titre:"Supprimer cette recette ?",message:`« ${i.titre} » sera déplacée dans la corbeille. Tu pourras la restaurer depuis les réglages.`,confirmerLabel:"Supprimer",danger:!0})&&(await ui(n),k({message:"Recette supprimée",actionLabel:"Annuler",onAction:async()=>{await St(n),O(`/recettes/${n}`)}}),O("/recettes"))}v()};function Ui(e){const t=[`🍽️ ${e.titre}`,""];e.description&&t.push(e.description,""),t.push(`Pour ${e.portionsReference} personnes`,""),t.push("Ingrédients :");for(const n of e.ingredients){const i=n.quantite!==null?`${Ze(n.quantite)} ${et(n.unite)} `:"";t.push(`- ${i}${n.libelle}`)}t.push("","Étapes :");for(const n of e.etapes.sort((i,s)=>i.ordre-s.ordre))t.push(`${n.ordre}. ${n.instruction}`);return t.push("","Recette envoyée depuis mon appli Mes recettes Cookeo (usage personnel)."),t.join(`
`)}let pe=null;async function Ji(){try{if("wakeLock"in navigator)return pe=await navigator.wakeLock.request("screen"),!0}catch{}return!1}function Gi(){pe==null||pe.release().catch(()=>{}),pe=null}const Wi=async(e,t)=>{const n=t.params.id,i=await ce(n);if(!i||i.supprimeLe){e.innerHTML='<p class="etat-vide">Recette introuvable.</p>';return}const s=await Y(),r=[...i.etapes].sort((g,R)=>g.ordre-R.ordre);document.body.classList.add("mode-cuisine");const l=await Ji();window.addEventListener("beforeunload",Gi,{once:!0});let c=0;_({titre:i.titre,retourVers:`/recettes/${n}`});function v(g){if(!g)return"";const R=s.modesCuisson.find(b=>b.id===g);return R?`${R.icone??""} ${R.label}`:g}function p(){var b,f,d;if(r.length===0){e.innerHTML=`<p class="etat-vide">Cette recette n'a pas encore d'étapes détaillées.</p>`;return}const g=r[c],R=i.ingredients.filter(m=>{var L;return(L=g.ingredientsConcernes)==null?void 0:L.includes(m.id)});e.innerHTML=`
      <div class="ecran-cuisine">
        ${l?"":`<p class="bandeau-info">💡 Ton navigateur ne permet pas de garantir que l'écran reste allumé automatiquement : pense à ajuster la mise en veille de ton téléphone si besoin.</p>`}
        <div class="barre-progression-etapes" role="img" aria-label="Étape ${c+1} sur ${r.length}">
          ${r.map((m,L)=>`<span class="${L<c?"faite":L===c?"courante":""}"></span>`).join("")}
        </div>

        <div class="etape-cuisine-unique">
          <p class="aide">Étape ${c+1} / ${r.length}</p>
          ${g.titre?`<h2>${$(g.titre)}</h2>`:`<h2>Étape ${g.ordre}</h2>`}
          <p class="instruction">${$(g.instruction)}</p>

          <div class="rangee-pastilles">
            ${g.mode?`<span class="pastille">${v(g.mode)}</span>`:""}
            ${g.duree?`<span class="pastille">⏱️ ${te(g.duree)}</span>`:""}
            ${g.niveauLiquide?`<span class="pastille">💧 ${$(g.niveauLiquide)}</span>`:""}
            ${g.prechauffage?'<span class="pastille">🔆 Préchauffage requis</span>':""}
          </div>

          ${R.length?`<div style="margin-top: var(--espace-4);">
                  <strong>Ingrédients de cette étape :</strong>
                  <ul>${R.map(m=>`<li>${$(m.libelle)}</li>`).join("")}</ul>
                </div>`:""}

          ${g.conseil?`<p class="bandeau-info">💡 ${$(g.conseil)}</p>`:""}

          ${g.minuteur||g.duree?`<button type="button" class="btn btn-primaire btn-pleine-largeur" id="btn-minuteur-etape">⏱️ Lancer le minuteur (${g.minuteur??g.duree} min)</button>`:""}
        </div>

        <div class="navigation-etapes">
          <button type="button" class="btn btn-secondaire" id="btn-precedente" ${c===0?"disabled":""}>← Précédente</button>
          ${c<r.length-1?'<button type="button" class="btn btn-primaire" id="btn-suivante">Suivante →</button>':`<a class="btn btn-primaire" href="#/recettes/${n}">🎉 Terminé</a>`}
        </div>
      </div>
    `,(b=e.querySelector("#btn-precedente"))==null||b.addEventListener("click",()=>{c=Math.max(0,c-1),p()}),(f=e.querySelector("#btn-suivante"))==null||f.addEventListener("click",()=>{c=Math.min(r.length-1,c+1),p()}),(d=e.querySelector("#btn-minuteur-etape"))==null||d.addEventListener("click",()=>{const m=g.minuteur??g.duree;qt(`${i.titre} — étape ${g.ordre}`,m),k({message:`Minuteur lancé pour ${m} min`})})}p()};function Qi(e,t=900){return new Promise((n,i)=>{const s=new FileReader;s.onerror=()=>i(new Error("Lecture du fichier impossible")),s.onload=()=>{const r=new Image;r.onerror=()=>i(new Error("Image invalide")),r.onload=()=>{const l=Math.min(1,t/r.width),c=document.createElement("canvas");c.width=Math.round(r.width*l),c.height=Math.round(r.height*l);const v=c.getContext("2d");if(!v){n(s.result);return}v.drawImage(r,0,0,c.width,c.height),n(c.toDataURL("image/jpeg",.85))},r.src=s.result},s.readAsDataURL(e)})}function Ki(e){return`cookeo-brouillon-${e}`}const Ct=async(e,t)=>{var m,L,w,S,x,C,j,T;const n=t.params.id,i=!!n,s=await Y();let r;if(i){const o=await ce(n);if(!o){e.innerHTML='<p class="etat-vide">Recette introuvable.</p>';return}r=structuredClone(o)}else r=li();const l=Ki(r.id),c=localStorage.getItem(l);if(c)try{await re({titre:"Reprendre le brouillon ?",message:"Une version non enregistrée de cette recette a été trouvée (fermeture accidentelle, par exemple). Veux-tu la reprendre ?",confirmerLabel:"Reprendre le brouillon",annulerLabel:"Ignorer et repartir de zéro"})?r=JSON.parse(c):localStorage.removeItem(l)}catch{localStorage.removeItem(l)}const v={};_({titre:i?"Modifier la recette":"Nouvelle recette",retourVers:i?`/recettes/${n}`:"/recettes"}),e.innerHTML=`
    <form id="form-recette" novalidate>
      <fieldset>
        <legend>Informations générales</legend>

        <div class="champ">
          <label for="f-titre">Titre *</label>
          <input type="text" id="f-titre" required value="${$(r.titre)}" />
          <span class="erreur" id="erreur-titre" role="alert"></span>
        </div>

        <div class="champ">
          <label for="f-photo">Photo (facultative)</label>
          <input type="file" id="f-photo" accept="image/*" />
          <div id="apercu-photo" style="margin-top:8px;">${r.photo?`<img src="${r.photo}" alt="" style="max-width:200px; border-radius:12px;" />`:""}</div>
        </div>

        <div class="champ">
          <label for="f-description">Description courte</label>
          <textarea id="f-description">${$(r.description??"")}</textarea>
        </div>

        <div class="champ">
          <label for="f-type">Type de plat</label>
          <select id="f-type">
            ${le.map(o=>`<option value="${o.id}" ${r.typePlat===o.id?"selected":""}>${o.label}</option>`).join("")}
          </select>
        </div>

        <div class="champ">
          <label for="f-categories">Catégories (séparées par des virgules)</label>
          <input type="text" id="f-categories" value="${$(r.categories.join(", "))}" list="liste-categories" />
          <datalist id="liste-categories">${s.categories.map(o=>`<option value="${$(o)}"></option>`).join("")}</datalist>
        </div>

        <div class="champ">
          <label for="f-tags">Tags (séparés par des virgules)</label>
          <input type="text" id="f-tags" value="${$(r.tags.join(", "))}" />
        </div>

        <div class="champ">
          <label for="f-cuisine">Cuisine / inspiration</label>
          <input type="text" id="f-cuisine" value="${$(r.cuisine??"")}" />
        </div>

        <div class="champ">
          <label>Saison</label>
          <div class="grille-choix">
            ${Je.map(o=>`<button type="button" class="choix-toggle" data-saison="${o.id}" aria-pressed="${r.saisons.includes(o.id)}">${o.label}</button>`).join("")}
          </div>
        </div>

        <div class="champ">
          <label for="f-portions">Portions de référence *</label>
          <input type="number" id="f-portions" min="1" required value="${r.portionsReference}" />
        </div>

        <div class="champ">
          <label for="f-prepa">Temps de préparation (minutes)</label>
          <input type="number" id="f-prepa" min="0" value="${r.tempsPreparation}" />
        </div>
        <div class="champ">
          <label for="f-cuisson">Temps de cuisson (minutes)</label>
          <input type="number" id="f-cuisson" min="0" value="${r.tempsCuisson}" />
        </div>
        <div class="champ">
          <label for="f-repos">Temps de repos (minutes, facultatif)</label>
          <input type="number" id="f-repos" min="0" value="${r.tempsRepos??""}" />
        </div>

        <div class="champ">
          <label for="f-difficulte">Difficulté</label>
          <select id="f-difficulte">
            ${me.map(o=>`<option value="${o.id}" ${r.difficulte===o.id?"selected":""}>${o.label}</option>`).join("")}
          </select>
        </div>
        <div class="champ">
          <label for="f-cout">Coût estimatif</label>
          <select id="f-cout">
            ${ht.map(o=>`<option value="${o.id}" ${r.cout===o.id?"selected":""}>${o.label}</option>`).join("")}
          </select>
        </div>

        <div class="champ champ-checkbox">
          <input type="checkbox" id="f-prechauffage" ${r.necessitePrechauffage?"checked":""} />
          <label for="f-prechauffage">Nécessite un préchauffage</label>
        </div>

        <div class="champ">
          <label for="f-maintien">Consigne de maintien au chaud (facultatif)</label>
          <input type="text" id="f-maintien" value="${$(r.consigneMaintienChaud??"")}" />
        </div>

        <div class="champ">
          <label>Allergènes présents</label>
          <div class="grille-choix">
            ${s.allergenesConnus.map(o=>`<button type="button" class="choix-toggle exclu" data-allergene="${$(o)}" aria-pressed="${r.allergenes.includes(o)}">${$(o)}</button>`).join("")}
          </div>
        </div>
        <div class="champ">
          <label>Régimes compatibles</label>
          <div class="grille-choix">
            ${s.regimesConnus.map(o=>`<button type="button" class="choix-toggle" data-regime="${$(o)}" aria-pressed="${r.regimes.includes(o)}">${$(o)}</button>`).join("")}
          </div>
        </div>

        <div class="champ champ-checkbox">
          <input type="checkbox" id="f-favori" ${r.favori?"checked":""} />
          <label for="f-favori">Ajouter aux favoris</label>
        </div>
        <div class="champ champ-checkbox">
          <input type="checkbox" id="f-a-tester" ${r.aTester?"checked":""} />
          <label for="f-a-tester">Marquer « à tester »</label>
        </div>

        <div class="champ">
          <label for="f-source">Source</label>
          <input type="text" id="f-source" value="${$(r.source??"")}" placeholder="Ex. : recette de ma mère, adaptée du livret Cookeo…" />
        </div>
        <div class="champ">
          <label for="f-url-source">URL source (facultative)</label>
          <input type="url" id="f-url-source" value="${$(r.urlSource??"")}" />
        </div>
      </fieldset>

      <fieldset>
        <legend>Ingrédients</legend>
        <div id="zone-ingredients"></div>
        <button type="button" class="btn btn-secondaire btn-pleine-largeur" id="btn-ajouter-ingredient">➕ Ajouter un ingrédient</button>
      </fieldset>

      <fieldset>
        <legend>Étapes de préparation</legend>
        <div id="zone-etapes"></div>
        <button type="button" class="btn btn-secondaire btn-pleine-largeur" id="btn-ajouter-etape">➕ Ajouter une étape</button>
      </fieldset>

      <fieldset>
        <legend>Conseils et variantes</legend>
        <div class="champ">
          <label for="f-conseils">Conseils personnels</label>
          <textarea id="f-conseils">${$(r.conseils??"")}</textarea>
        </div>
        <div class="champ">
          <label for="f-variantes">Variantes</label>
          <textarea id="f-variantes">${$(r.variantes??"")}</textarea>
        </div>
      </fieldset>

      <div class="bandeau-info" id="bandeau-doublon" hidden></div>

      <div class="groupe-boutons" style="margin-bottom: var(--espace-7);">
        <button type="submit" class="btn btn-primaire">💾 Enregistrer la recette</button>
        <a href="${i?`#/recettes/${n}`:"#/recettes"}" class="btn btn-secondaire" id="btn-annuler">Annuler</a>
      </div>
    </form>
  `;const p=e.querySelector("#form-recette");function g(o,a,u=h=>h){const h=p.querySelector(`#${o}`);h==null||h.addEventListener("input",()=>{r[a]=u(h.value),d()})}g("f-titre","titre"),g("f-description","description"),g("f-type","typePlat"),g("f-categories","categories",Ee),g("f-tags","tags",Ee),g("f-cuisine","cuisine"),g("f-portions","portionsReference",o=>Math.max(1,Number(o)||1)),g("f-prepa","tempsPreparation",o=>Math.max(0,Number(o)||0)),g("f-cuisson","tempsCuisson",o=>Math.max(0,Number(o)||0)),g("f-repos","tempsRepos",o=>o?Math.max(0,Number(o)):void 0),g("f-difficulte","difficulte"),g("f-cout","cout"),g("f-maintien","consigneMaintienChaud"),g("f-source","source"),g("f-url-source","urlSource"),g("f-conseils","conseils"),g("f-variantes","variantes"),(m=p.querySelector("#f-prechauffage"))==null||m.addEventListener("change",o=>{r.necessitePrechauffage=o.target.checked,d()}),(L=p.querySelector("#f-favori"))==null||L.addEventListener("change",o=>{r.favori=o.target.checked,d()}),(w=p.querySelector("#f-a-tester"))==null||w.addEventListener("change",o=>{r.aTester=o.target.checked,d()}),p.querySelectorAll("[data-saison]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.saison,u=r.saisons.indexOf(a);u>=0?r.saisons.splice(u,1):r.saisons.push(a),o.setAttribute("aria-pressed",String(u<0)),d()})}),p.querySelectorAll("[data-allergene]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.allergene,u=r.allergenes.indexOf(a);u>=0?r.allergenes.splice(u,1):r.allergenes.push(a),o.setAttribute("aria-pressed",String(u<0)),d()})}),p.querySelectorAll("[data-regime]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.regime,u=r.regimes.indexOf(a);u>=0?r.regimes.splice(u,1):r.regimes.push(a),o.setAttribute("aria-pressed",String(u<0)),d()})}),(S=p.querySelector("#f-photo"))==null||S.addEventListener("change",async o=>{var u;const a=(u=o.target.files)==null?void 0:u[0];if(a)try{r.photo=await Qi(a),p.querySelector("#apercu-photo").innerHTML=`<img src="${r.photo}" alt="" style="max-width:200px; border-radius:12px;" />`,d()}catch{k({message:"Impossible de charger cette image. Réessaie avec une autre photo."})}});function R(){const o=p.querySelector("#zone-ingredients");if(r.ingredients.sort((a,u)=>a.ordre-u.ordre),!r.ingredients.length){o.innerHTML=`<p class="aide">Aucun ingrédient pour l'instant.</p>`;return}o.innerHTML=r.ingredients.map((a,u)=>`
      <div class="carte" style="margin-bottom: var(--espace-3);" data-ligne-ingredient="${a.id}">
        <div class="groupe-boutons" style="justify-content: flex-end; margin-bottom: var(--espace-2);">
          <button type="button" class="btn-icone" data-monter="${a.id}" aria-label="Monter" ${u===0?"disabled":""}>↑</button>
          <button type="button" class="btn-icone" data-descendre="${a.id}" aria-label="Descendre" ${u===r.ingredients.length-1?"disabled":""}>↓</button>
          <button type="button" class="btn-icone" data-supprimer-ingredient="${a.id}" aria-label="Supprimer cet ingrédient">🗑️</button>
        </div>
        <div class="champ">
          <label for="ing-libelle-${a.id}">Ingrédient</label>
          <input type="text" id="ing-libelle-${a.id}" value="${$(a.libelle)}" placeholder="Ex. : Tomates bien mûres" />
        </div>
        <div class="groupe-boutons">
          <div class="champ" style="flex:1;">
            <label for="ing-qte-${a.id}">Quantité</label>
            <input type="number" step="0.01" id="ing-qte-${a.id}" value="${a.quantite??""}" placeholder="Laisser vide si non chiffrable" />
          </div>
          <div class="champ" style="flex:1;">
            <label for="ing-unite-${a.id}">Unité</label>
            <select id="ing-unite-${a.id}">
              ${Qe.map(h=>`<option value="${h.id}" ${a.unite===h.id?"selected":""}>${h.label}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="champ">
          <label for="ing-groupe-${a.id}">Groupe (facultatif, ex. « Sauce »)</label>
          <input type="text" id="ing-groupe-${a.id}" value="${$(a.groupe??"")}" />
        </div>
        <div class="champ">
          <label for="ing-note-${a.id}">Note de préparation (ex. « émincé »)</label>
          <input type="text" id="ing-note-${a.id}" value="${$(a.notePreparation??"")}" />
        </div>
        <div class="champ">
          <label for="ing-sub-${a.id}">Substitution possible</label>
          <input type="text" id="ing-sub-${a.id}" value="${$(a.substitution??"")}" />
        </div>
        <div class="champ champ-checkbox">
          <input type="checkbox" id="ing-facultatif-${a.id}" ${a.facultatif?"checked":""} />
          <label for="ing-facultatif-${a.id}">Ingrédient facultatif</label>
        </div>
      </div>
    `).join("");for(const a of r.ingredients){const u=h=>o.querySelector(h);u(`#ing-libelle-${a.id}`).addEventListener("input",h=>{a.libelle=h.target.value,a.nomNormalise=D(a.libelle),d()}),u(`#ing-qte-${a.id}`).addEventListener("input",h=>{const E=h.target.value;a.quantite=E===""?null:Number(E),d()}),o.querySelector(`#ing-unite-${a.id}`).addEventListener("change",h=>{a.unite=h.target.value,d()}),u(`#ing-groupe-${a.id}`).addEventListener("input",h=>{a.groupe=h.target.value||void 0,d()}),u(`#ing-note-${a.id}`).addEventListener("input",h=>{a.notePreparation=h.target.value||void 0,d()}),u(`#ing-sub-${a.id}`).addEventListener("input",h=>{a.substitution=h.target.value||void 0,d()}),u(`#ing-facultatif-${a.id}`).addEventListener("change",h=>{a.facultatif=h.target.checked,d()})}o.querySelectorAll("[data-supprimer-ingredient]").forEach(a=>{a.addEventListener("click",()=>{r.ingredients=r.ingredients.filter(u=>u.id!==a.dataset.supprimerIngredient),r.ingredients.forEach((u,h)=>u.ordre=h),R(),d()})}),o.querySelectorAll("[data-monter]").forEach(a=>{a.addEventListener("click",()=>$e(r.ingredients,a.dataset.monter,-1,R))}),o.querySelectorAll("[data-descendre]").forEach(a=>{a.addEventListener("click",()=>$e(r.ingredients,a.dataset.descendre,1,R))})}(x=p.querySelector("#btn-ajouter-ingredient"))==null||x.addEventListener("click",()=>{var a;const o={id:N(),nomNormalise:"",libelle:"",quantite:null,unite:"g",facultatif:!1,ordre:r.ingredients.length};r.ingredients.push(o),R(),d(),(a=p.querySelector(`#ing-libelle-${o.id}`))==null||a.focus()});function b(){const o=p.querySelector("#zone-etapes");if(r.etapes.sort((a,u)=>a.ordre-u.ordre),!r.etapes.length){o.innerHTML=`<p class="aide">Aucune étape pour l'instant.</p>`;return}o.innerHTML=r.etapes.map((a,u)=>`
      <div class="carte" style="margin-bottom: var(--espace-3);">
        <div class="groupe-boutons" style="justify-content: space-between; margin-bottom: var(--espace-2);">
          <strong>Étape ${u+1}</strong>
          <div class="groupe-boutons">
            <button type="button" class="btn-icone" data-monter-etape="${a.id}" aria-label="Monter" ${u===0?"disabled":""}>↑</button>
            <button type="button" class="btn-icone" data-descendre-etape="${a.id}" aria-label="Descendre" ${u===r.etapes.length-1?"disabled":""}>↓</button>
            <button type="button" class="btn-icone" data-supprimer-etape="${a.id}" aria-label="Supprimer cette étape">🗑️</button>
          </div>
        </div>
        <div class="champ">
          <label for="et-titre-${a.id}">Titre court (facultatif)</label>
          <input type="text" id="et-titre-${a.id}" value="${$(a.titre??"")}" />
        </div>
        <div class="champ">
          <label for="et-instruction-${a.id}">Instruction *</label>
          <textarea id="et-instruction-${a.id}">${$(a.instruction)}</textarea>
        </div>
        <div class="groupe-boutons">
          <div class="champ" style="flex:1;">
            <label for="et-mode-${a.id}">Mode de cuisson</label>
            <select id="et-mode-${a.id}">
              <option value="">—</option>
              ${s.modesCuisson.map(h=>`<option value="${h.id}" ${a.mode===h.id?"selected":""}>${h.icone??""} ${h.label}</option>`).join("")}
            </select>
          </div>
          <div class="champ" style="flex:1;">
            <label for="et-duree-${a.id}">Durée (minutes)</label>
            <input type="number" id="et-duree-${a.id}" min="0" value="${a.duree??""}" />
          </div>
        </div>
        <div class="champ">
          <label for="et-intensite-${a.id}">Intensité / température</label>
          <input type="text" id="et-intensite-${a.id}" value="${$(a.intensite??"")}" placeholder="Ex. : Pression haute, Doré 2…" />
        </div>
        <div class="champ">
          <label for="et-liquide-${a.id}">Niveau d'eau / liquide</label>
          <input type="text" id="et-liquide-${a.id}" value="${$(a.niveauLiquide??"")}" placeholder="Ex. : 500 ml" />
        </div>
        <div class="champ champ-checkbox">
          <input type="checkbox" id="et-prechauffage-${a.id}" ${a.prechauffage?"checked":""} />
          <label for="et-prechauffage-${a.id}">Nécessite un préchauffage</label>
        </div>
        <div class="champ">
          <label>Ingrédients concernés</label>
          <div class="grille-choix">
            ${r.ingredients.filter(h=>h.libelle.trim()).map(h=>`<button type="button" class="choix-toggle" data-etape-ingredient="${a.id}" data-valeur-ingredient="${h.id}" aria-pressed="${a.ingredientsConcernes.includes(h.id)}">${$(h.libelle)}</button>`).join("")||`<span class="aide">Ajoute d'abord des ingrédients ci-dessus.</span>`}
          </div>
        </div>
        <div class="champ">
          <label for="et-minuteur-${a.id}">Minuteur suggéré (minutes, si différent de la durée)</label>
          <input type="number" id="et-minuteur-${a.id}" min="0" value="${a.minuteur??""}" />
        </div>
        <div class="champ">
          <label for="et-conseil-${a.id}">Conseil (facultatif)</label>
          <input type="text" id="et-conseil-${a.id}" value="${$(a.conseil??"")}" />
        </div>
      </div>
    `).join("");for(const a of r.etapes){const u=h=>o.querySelector(h);u(`#et-titre-${a.id}`).addEventListener("input",h=>{a.titre=h.target.value||void 0,d()}),u(`#et-instruction-${a.id}`).addEventListener("input",h=>{a.instruction=h.target.value,d()}),o.querySelector(`#et-mode-${a.id}`).addEventListener("change",h=>{a.mode=h.target.value||void 0,d()}),u(`#et-duree-${a.id}`).addEventListener("input",h=>{const E=h.target.value;a.duree=E?Number(E):void 0,d()}),u(`#et-intensite-${a.id}`).addEventListener("input",h=>{a.intensite=h.target.value||void 0,d()}),u(`#et-liquide-${a.id}`).addEventListener("input",h=>{a.niveauLiquide=h.target.value||void 0,d()}),u(`#et-prechauffage-${a.id}`).addEventListener("change",h=>{a.prechauffage=h.target.checked,d()}),u(`#et-minuteur-${a.id}`).addEventListener("input",h=>{const E=h.target.value;a.minuteur=E?Number(E):void 0,d()}),u(`#et-conseil-${a.id}`).addEventListener("input",h=>{a.conseil=h.target.value||void 0,d()})}o.querySelectorAll("[data-etape-ingredient]").forEach(a=>{a.addEventListener("click",()=>{const u=r.etapes.find(A=>A.id===a.dataset.etapeIngredient),h=a.dataset.valeurIngredient,E=u.ingredientsConcernes.indexOf(h);E>=0?u.ingredientsConcernes.splice(E,1):u.ingredientsConcernes.push(h),a.setAttribute("aria-pressed",String(E<0)),d()})}),o.querySelectorAll("[data-supprimer-etape]").forEach(a=>{a.addEventListener("click",()=>{r.etapes=r.etapes.filter(u=>u.id!==a.dataset.supprimerEtape),r.etapes.forEach((u,h)=>u.ordre=h+1),b(),d()})}),o.querySelectorAll("[data-monter-etape]").forEach(a=>{a.addEventListener("click",()=>{$e(r.etapes,a.dataset.monterEtape,-1,b,!0)})}),o.querySelectorAll("[data-descendre-etape]").forEach(a=>{a.addEventListener("click",()=>{$e(r.etapes,a.dataset.descendreEtape,1,b,!0)})})}(C=p.querySelector("#btn-ajouter-etape"))==null||C.addEventListener("click",()=>{var a;const o={id:N(),ordre:r.etapes.length+1,instruction:"",prechauffage:!1,ingredientsConcernes:[]};r.etapes.push(o),b(),d(),(a=p.querySelector(`#et-instruction-${o.id}`))==null||a.focus()}),R(),b();async function f(){var A;const o=p.querySelector("#bandeau-doublon");if(!r.titre.trim()){o.hidden=!0;return}const u=(await J()).filter(P=>P.id!==r.id),E=fi([...u,r]).get(D(r.titre));E?(o.hidden=!1,o.textContent=`⚠️ Une autre recette porte déjà ce titre (« ${(A=E.find(P=>P.id!==r.id))==null?void 0:A.titre} »). Vérifie qu'il ne s'agit pas d'un doublon.`):o.hidden=!0}(j=p.querySelector("#f-titre"))==null||j.addEventListener("blur",f);function d(){localStorage.setItem(l,JSON.stringify(r))}p.addEventListener("submit",async o=>{o.preventDefault(),Object.keys(v).forEach(A=>delete v[A]);const a=p.querySelector("#f-titre"),u=p.querySelector("#f-portions");let h=!0;r.titre.trim()||(v.titre="Le titre est obligatoire.",h=!1),(!r.portionsReference||r.portionsReference<1)&&(v.portions="Indique un nombre de personnes valide.",h=!1);const E=r.etapes.filter(A=>!A.instruction.trim());if(E.length&&k({message:`${E.length} étape(s) sans instruction seront ignorées à l'enregistrement.`}),p.querySelector("#erreur-titre").textContent=v.titre??"",a.classList.toggle("champ-invalide",!!v.titre),u.classList.toggle("champ-invalide",!!v.portions),!h){a.focus(),k({message:"Corrige les champs en rouge avant d'enregistrer."});return}r.etapes=r.etapes.filter(A=>A.instruction.trim()).map((A,P)=>({...A,ordre:P+1})),r.ingredients=r.ingredients.filter(A=>A.libelle.trim()).map((A,P)=>({...A,ordre:P,nomNormalise:D(A.libelle)})),r.classificationNutritionnelle&&(r.classificationNutritionnelle.classificationVerifiee=!0),await ge(r),localStorage.removeItem(l),k({message:"Recette enregistrée 🎉"}),O(`/recettes/${r.id}`)}),(T=p.querySelector("#btn-annuler"))==null||T.addEventListener("click",async o=>{o.preventDefault(),await re({titre:"Abandonner les modifications ?",message:"Le brouillon en cours ne sera pas enregistré.",confirmerLabel:"Abandonner",danger:!0})&&(localStorage.removeItem(l),O(i?`/recettes/${n}`:"/recettes"))})};function $e(e,t,n,i,s=!1){const r=e.findIndex(c=>c.id===t),l=r+n;r<0||l<0||l>=e.length||([e[r],e[l]]=[e[l],e[r]],e.forEach((c,v)=>c.ordre=s?v+1:v),i())}function Yi(e,t,n){const i=e.recettesLiees.find(s=>s.recetteId===t.id);i?i.portions=n:e.recettesLiees.push({recetteId:t.id,portions:n});for(const s of t.ingredients){if(s.facultatif)continue;const r=s.quantite!==null?wt(s.quantite,t.portionsReference,n,s.unite):null,l=e.items.find(c=>c.nomNormalise===s.nomNormalise&&c.unite===s.unite&&!c.manuel);if(l)l.quantite!==null&&r!==null?l.quantite+=r:l.quantite=null,l.recettesSources.includes(t.titre)||l.recettesSources.push(t.titre);else{const c={id:N(),nomNormalise:s.nomNormalise,libelle:s.libelle,quantite:r,unite:s.unite,rayon:Xe(s.libelle),coche:!1,manuel:!1,recettesSources:[t.titre]};e.items.push(c)}}}function Xi(e,t,n){e.recettesLiees=e.recettesLiees.filter(i=>i.recetteId!==t),e.items=e.items.map(i=>({...i,recettesSources:i.recettesSources.filter(s=>s!==n)})).filter(i=>i.manuel||i.recettesSources.length>0)}function Zi(e,t,n,i){e.items.push({id:N(),nomNormalise:D(t),libelle:t,quantite:n,unite:i,rayon:Xe(t),coche:!1,manuel:!0,recettesSources:[]})}function dt(e){const t=new Map;for(const i of e.items)t.has(i.rayon)||t.set(i.rayon,[]),t.get(i.rayon).push(i);const n=[`🛒 ${e.nom}`,""];for(const[i,s]of t){n.push(`— ${i} —`);for(const r of s){const l=r.quantite!==null?`${r.quantite} ${r.unite} `:"";n.push(`${r.coche?"[x]":"[ ]"} ${l}${r.libelle}`)}n.push("")}return n.join(`
`)}const en=async e=>{var n;_({titre:"Listes de courses"});const t=await Lt();t.length?e.innerHTML=`
      <button type="button" class="btn btn-primaire btn-pleine-largeur" id="btn-creer-liste" style="margin-bottom: var(--espace-5);">➕ Nouvelle liste</button>
      <h2 class="visually-hidden">Tes listes de courses</h2>
      ${t.sort((i,s)=>s.dateModification>i.dateModification?1:-1).map(i=>{const s=i.items.filter(r=>!r.coche).length;return`
          <a class="carte" href="#/courses/${i.id}" style="display:block; margin-bottom: var(--espace-3); text-decoration:none; color:inherit;">
            <h3 style="margin:0;">${$(i.nom)}</h3>
            <p class="aide" style="margin:4px 0 0;">${i.items.length} article${i.items.length>1?"s":""} · ${s} restant${s>1?"s":""} · modifiée le ${Ye(i.dateModification)}</p>
          </a>`}).join("")}
    `:e.innerHTML=F("🛒","Aucune liste de courses","Crée une liste pour regrouper les ingrédients de plusieurs recettes.",'<button type="button" class="btn btn-primaire" id="btn-creer-liste">➕ Nouvelle liste</button>'),(n=e.querySelector("#btn-creer-liste"))==null||n.addEventListener("click",async()=>{const i=`Courses du ${new Date().toLocaleDateString("fr-FR")}`,s={id:N(),nom:i,dateCreation:new Date().toISOString(),dateModification:new Date().toISOString(),items:[],recettesLiees:[]};await oe(s),O(`/courses/${s.id}`)})},tn=async(e,t)=>{const n=t.params.id;let i=await bi(n);if(!i){e.innerHTML='<p class="etat-vide">Liste introuvable.</p>',_({titre:"Liste",retourVers:"/courses"});return}const s=await J();_({titre:i.nom,retourVers:"/courses",actions:[{icone:"🗑️",label:"Supprimer la liste",onClick:r}]});async function r(){await re({titre:"Supprimer cette liste ?",message:`« ${i.nom} » sera définitivement supprimée.`,confirmerLabel:"Supprimer",danger:!0})&&(await vi(n),O("/courses"))}function l(){var p,g,R,b,f,d;const c=s.filter(m=>!i.recettesLiees.some(L=>L.recetteId===m.id)),v=new Map;for(const m of i.items)v.has(m.rayon)||v.set(m.rayon,[]),v.get(m.rayon).push(m);e.innerHTML=`
      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Recettes de cette liste</h2>
        ${i.recettesLiees.length?`<ul>${i.recettesLiees.map(m=>{const L=s.find(w=>w.id===m.recetteId);return L?`<li style="display:flex; align-items:center; gap:8px; padding:6px 0;">
                    <span style="flex:1;">${$(L.titre)} — ${m.portions} pers.</span>
                    <button type="button" class="btn-icone" data-retirer-recette="${L.id}" aria-label="Retirer de la liste">🗑️</button>
                  </li>`:""}).join("")}</ul>`:`<p class="aide">Aucune recette ajoutée pour l'instant.</p>`}
        ${c.length?`<div class="groupe-boutons" style="margin-top: var(--espace-3);">
                <select id="select-recette-a-ajouter" aria-label="Choisir une recette">
                  ${c.map(m=>`<option value="${m.id}">${$(m.titre)}</option>`).join("")}
                </select>
                <input type="number" id="portions-a-ajouter" min="1" value="${((p=c[0])==null?void 0:p.portionsReference)??4}" style="width:80px;" aria-label="Nombre de personnes" />
                <button type="button" class="btn btn-secondaire" id="btn-ajouter-recette">➕ Ajouter à la liste</button>
              </div>`:""}
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Ajouter un article manuellement</h2>
        <div class="groupe-boutons">
          <input type="text" id="champ-article-manuel" placeholder="Nom de l'article" aria-label="Nom de l'article" style="flex:2;" />
          <input type="number" id="champ-qte-manuel" placeholder="Qté" aria-label="Quantité" style="width:70px;" />
          <select id="champ-unite-manuel" aria-label="Unité">
            ${Qe.map(m=>`<option value="${m.id}">${m.label}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-secondaire" id="btn-ajouter-manuel">➕</button>
        </div>
      </div>

      ${i.items.length===0?F("🛒","Liste vide","Ajoute une recette ou un article pour commencer."):Array.from(v.entries()).map(([m,L])=>`
              <div class="carte" style="margin-bottom: var(--espace-4);">
                <h3>${$(m)}</h3>
                <ul class="liste-ingredients">
                  ${L.map(w=>{const S=w.quantite!==null?`${Ze(w.quantite)} ${et(w.unite)} `:"";return`
                      <li>
                        <input type="checkbox" id="art-${w.id}" data-article-id="${w.id}" ${w.coche?"checked":""} />
                        <label for="art-${w.id}" class="libelle ${w.coche?"coche":""}" style="flex:1;">
                          <strong>${S}</strong>${$(w.libelle)}
                          ${w.recettesSources.length?`<br /><span class="aide">${w.recettesSources.map($).join(", ")}</span>`:""}
                        </label>
                        <button type="button" class="btn-icone" data-supprimer-article="${w.id}" aria-label="Supprimer cet article">🗑️</button>
                      </li>`}).join("")}
                </ul>
              </div>`).join("")}

      <div class="groupe-boutons" style="margin-bottom: var(--espace-7);">
        <button type="button" class="btn btn-secondaire" id="btn-copier">📋 Copier</button>
        <button type="button" class="btn btn-secondaire" id="btn-partager-liste">🔗 Partager</button>
        <button type="button" class="btn btn-secondaire" id="btn-imprimer-liste">🖨️ Imprimer</button>
      </div>
    `,e.querySelectorAll("[data-article-id]").forEach(m=>{m.addEventListener("change",async()=>{var w,S;const L=i.items.find(x=>x.id===m.dataset.articleId);L.coche=m.checked,await oe(i),(S=(w=m.closest("li"))==null?void 0:w.querySelector(".libelle"))==null||S.classList.toggle("coche",m.checked)})}),e.querySelectorAll("[data-supprimer-article]").forEach(m=>{m.addEventListener("click",async()=>{i.items=i.items.filter(L=>L.id!==m.dataset.supprimerArticle),await oe(i),l()})}),e.querySelectorAll("[data-retirer-recette]").forEach(m=>{m.addEventListener("click",async()=>{const L=s.find(w=>w.id===m.dataset.retirerRecette);Xi(i,L.id,L.titre),await oe(i),l()})}),(g=e.querySelector("#btn-ajouter-recette"))==null||g.addEventListener("click",async()=>{const m=e.querySelector("#select-recette-a-ajouter"),L=e.querySelector("#portions-a-ajouter"),w=await ce(m.value);if(!w)return;const S=Math.max(1,Number(L.value)||w.portionsReference);Yi(i,w,S),await oe(i),k({message:`Ingrédients de « ${w.titre} » ajoutés`}),l()}),(R=e.querySelector("#btn-ajouter-manuel"))==null||R.addEventListener("click",async()=>{const m=e.querySelector("#champ-article-manuel"),L=e.querySelector("#champ-qte-manuel"),w=e.querySelector("#champ-unite-manuel");if(!m.value.trim()){m.focus();return}Zi(i,m.value.trim(),L.value?Number(L.value):null,w.value),await oe(i),l()}),(b=e.querySelector("#btn-copier"))==null||b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(dt(i)),k({message:"Liste copiée dans le presse-papiers"})}catch{k({message:"Impossible de copier automatiquement."})}}),(f=e.querySelector("#btn-partager-liste"))==null||f.addEventListener("click",async()=>{const m=dt(i);if(navigator.share)try{await navigator.share({title:i.nom,text:m});return}catch{}await navigator.clipboard.writeText(m),k({message:"Liste copiée dans le presse-papiers"})}),(d=e.querySelector("#btn-imprimer-liste"))==null||d.addEventListener("click",()=>window.print())}l()},nn=async e=>{var s;_({titre:"Collections",retourVers:"/recettes"});const t=await be(),n=await J();function i(r){return r.recetteIds.filter(l=>n.some(c=>c.id===l)).length}e.innerHTML=`
    <div class="champ" style="display:flex; gap: var(--espace-2); margin-bottom: var(--espace-5);">
      <input type="text" id="champ-nouvelle-collection" placeholder="Nom de la nouvelle collection" aria-label="Nom de la nouvelle collection" style="flex:1;" />
      <button type="button" class="btn btn-primaire" id="btn-creer-collection">➕ Créer</button>
    </div>
    ${t.length?t.map(r=>`
        <a class="carte" href="#/collections/${r.id}" style="display:flex; align-items:center; gap: var(--espace-3); text-decoration:none; color:inherit; margin-bottom: var(--espace-3);">
          <span style="font-size:1.6rem;" aria-hidden="true">${r.icone??"📂"}</span>
          <span style="flex:1;">
            <strong>${$(r.nom)}</strong><br />
            <span class="aide">${i(r)} recette${i(r)>1?"s":""}</span>
          </span>
        </a>`).join(""):F("📂","Aucune collection","Crée une collection pour regrouper des recettes par thème (repas rapides, invités, hiver…).")}
  `,(s=e.querySelector("#btn-creer-collection"))==null||s.addEventListener("click",async()=>{const r=e.querySelector("#champ-nouvelle-collection"),l=r.value.trim();if(!l){r.focus();return}const c={id:N(),nom:l,recetteIds:[],dateCreation:new Date().toISOString(),icone:"📂"};await Ae(c),O(`/collections/${c.id}`)})},Rt=async(e,t)=>{var p;const n=t.params.id,s=(await be()).find(g=>g.id===n);if(!s){e.innerHTML='<p class="etat-vide">Collection introuvable.</p>',_({titre:"Collection",retourVers:"/collections"});return}_({titre:s.nom,retourVers:"/collections",actions:[{icone:"🗑️",label:"Supprimer la collection",onClick:r}]});async function r(){await re({titre:"Supprimer cette collection ?",message:`« ${s.nom} » sera supprimée. Les recettes qu'elle contient ne seront pas supprimées.`,confirmerLabel:"Supprimer",danger:!0})&&(await gi(n),O("/collections"))}const l=await J(),c=l.filter(g=>s.recetteIds.includes(g.id)),v=l.filter(g=>!s.recetteIds.includes(g.id));e.innerHTML=`
    <h2 class="visually-hidden">Recettes de cette collection</h2>
    ${c.length?c.map(g=>G(g)).join(""):F("📂","Collection vide","Ajoute des recettes existantes à cette collection ci-dessous.")}
    ${v.length?`<div class="carte" style="margin-top: var(--espace-4);">
            <h2>Ajouter une recette</h2>
            <div class="groupe-boutons">
              <select id="select-recette-collection" aria-label="Choisir une recette">
                ${v.map(g=>`<option value="${g.id}">${$(g.titre)}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-secondaire" id="btn-ajouter-a-collection">➕ Ajouter</button>
            </div>
          </div>`:""}
  `,(p=e.querySelector("#btn-ajouter-a-collection"))==null||p.addEventListener("click",async()=>{const g=e.querySelector("#select-recette-collection");s.recetteIds.push(g.value),await Ae(s),k({message:"Recette ajoutée à la collection"}),Rt(e,t)})};function pt(e,t,n){const i=new Blob([t],{type:n}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=e,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(s)}function mt(e){return new Promise((t,n)=>{const i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>n(new Error("Lecture du fichier impossible")),i.readAsText(e)})}function rn(e){return/[";\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function sn(e){var i,s;const n=[["Titre","Type de plat","Portions","Préparation (min)","Cuisson (min)","Difficulté","Note","Favori","À tester","Réalisations","Ingrédients","Tags","Catégories"].join(";")];for(const r of e){const l=[r.titre,((i=le.find(c=>c.id===r.typePlat))==null?void 0:i.label)??r.typePlat,String(r.portionsReference),String(r.tempsPreparation),String(r.tempsCuisson),((s=me.find(c=>c.id===r.difficulte))==null?void 0:s.label)??r.difficulte,String(r.note),r.favori?"Oui":"Non",r.aTester?"Oui":"Non",String(r.nombreRealisations),r.ingredients.map(c=>c.libelle).join(", "),r.tags.join(", "),r.categories.join(", ")].map(rn);n.push(l.join(";"))}return"\uFEFF"+n.join(`
`)}const an=async e=>{_({titre:"Réglages"});const t=await Y();function n(){e.innerHTML=`
      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Apparence</h2>
        <div class="champ">
          <label for="select-theme">Thème</label>
          <select id="select-theme">
            <option value="clair" ${t.theme==="clair"?"selected":""}>Clair</option>
            <option value="sombre" ${t.theme==="sombre"?"selected":""}>Sombre</option>
            <option value="systeme" ${t.theme==="systeme"?"selected":""}>Selon l'appareil</option>
          </select>
        </div>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Préférences de cuisine</h2>
        <div class="champ">
          <label for="champ-portions-defaut">Nombre de personnes par défaut</label>
          <input type="number" id="champ-portions-defaut" min="1" value="${t.portionsDefaut}" />
        </div>
      </div>

      ${i("categories","Catégories de recettes",t.categories)}
      ${i("tags","Tags suggérés",t.tags)}
      ${s()}
      ${i("rayons","Rayons de la liste de courses",t.rayons)}
      ${i("allergenesConnus","Allergènes suivis",t.allergenesConnus)}
      ${i("regimesConnus","Régimes alimentaires suivis",t.regimesConnus)}

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Foyer et menus</h2>
        <p>Membres du foyer, allergies, préférences et contraintes de temps utilisés par le moteur de menus.</p>
        <a class="btn btn-secondaire" href="#/foyer">🍽️ Configurer le foyer</a>
        <div class="champ" style="margin-top: var(--espace-4);">
          <label for="champ-import-nutrition">Importer une classification nutritionnelle (JSON)</label>
          <input type="file" id="champ-import-nutrition" accept="application/json" />
          <span class="aide">Complète les recettes avec les infos utilisées par le moteur de menus (poisson, légumes secs, féculents…), sans jamais toucher aux photos, notes ou autres personnalisations déjà enregistrées.</span>
        </div>
        <div id="resultat-import-nutrition"></div>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Corbeille</h2>
        <p>Retrouve les recettes supprimées récemment.</p>
        <a class="btn btn-secondaire" href="#/parametres/corbeille">🗑️ Voir la corbeille</a>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-4);">
        <h2>Sauvegarde et portabilité</h2>
        <p class="aide">Exporte régulièrement tes recettes : les données ne vivent que sur cet appareil. Si tu effaces les données de navigation ou changes de téléphone sans export, tes recettes seront perdues.</p>
        <div class="groupe-boutons">
          <button type="button" class="btn btn-secondaire" id="btn-export-json">⬇️ Exporter tout (JSON)</button>
          <button type="button" class="btn btn-secondaire" id="btn-export-csv">⬇️ Exporter en CSV</button>
        </div>
        <div class="champ" style="margin-top: var(--espace-4);">
          <label for="champ-import">Importer une sauvegarde JSON</label>
          <input type="file" id="champ-import" accept="application/json" />
          <div class="champ champ-checkbox" style="margin-top:8px;">
            <input type="checkbox" id="check-remplacer" />
            <label for="check-remplacer">Remplacer les recettes existantes en cas de doublon d'identifiant</label>
          </div>
        </div>
        <div id="resultat-import"></div>
      </div>

      <div class="carte" style="margin-bottom: var(--espace-7); border-color: var(--couleur-danger);">
        <h2 style="color: var(--couleur-danger);">Zone sensible</h2>
        <p class="aide">Cette action supprime définitivement toutes tes recettes, listes de courses et réglages de cet appareil. Exporte d'abord une sauvegarde si besoin.</p>
        <button type="button" class="btn btn-danger" id="btn-reinit">Réinitialiser toutes les données</button>
      </div>
    `,r()}function i(l,c,v){return`
      <div class="carte" style="margin-bottom: var(--espace-4);" data-gestionnaire="${l}">
        <h2>${c}</h2>
        <div class="rangee-pastilles">
          ${v.map(p=>`<span class="pastille">${$(p)} <button type="button" data-retirer-valeur="${$(p)}" aria-label="Retirer ${$(p)}">✕</button></span>`).join("")||'<span class="aide">Aucun élément</span>'}
        </div>
        <div class="groupe-boutons" style="margin-top: var(--espace-2);">
          <input type="text" class="champ-ajout-valeur" placeholder="Ajouter un élément…" aria-label="Ajouter à ${c}" />
          <button type="button" class="btn btn-secondaire btn-ajouter-valeur">➕</button>
        </div>
      </div>
    `}function s(){return`
      <div class="carte" style="margin-bottom: var(--espace-4);" data-gestionnaire="modesCuisson">
        <h2>Modes de cuisson</h2>
        <div class="rangee-pastilles">
          ${t.modesCuisson.map(l=>`<span class="pastille">${l.icone??""} ${$(l.label)} <button type="button" data-retirer-mode="${l.id}" aria-label="Retirer ${$(l.label)}">✕</button></span>`).join("")}
        </div>
        <div class="groupe-boutons" style="margin-top: var(--espace-2);">
          <input type="text" id="champ-ajout-mode" placeholder="Nouveau mode…" aria-label="Nouveau mode de cuisson" />
          <button type="button" class="btn btn-secondaire" id="btn-ajouter-mode">➕</button>
        </div>
      </div>
    `}function r(){var l,c,v,p,g,R,b,f;(l=e.querySelector("#select-theme"))==null||l.addEventListener("change",async d=>{var m;t.theme=d.target.value,await ee(t),(m=window.__appliquerTheme)==null||m.call(window)}),(c=e.querySelector("#champ-portions-defaut"))==null||c.addEventListener("change",async d=>{t.portionsDefaut=Math.max(1,Number(d.target.value)||4),await ee(t)}),e.querySelectorAll("[data-gestionnaire]").forEach(d=>{const m=d.dataset.gestionnaire;if(m==="modesCuisson")return;const L=d.querySelector(".champ-ajout-valeur"),w=d.querySelector(".btn-ajouter-valeur"),S=async()=>{const x=L.value.trim();if(!x)return;const C=t[m];C.includes(x)||C.push(x),await ee(t),n()};w.addEventListener("click",S),L.addEventListener("keydown",x=>{x.key==="Enter"&&(x.preventDefault(),S())}),d.querySelectorAll("[data-retirer-valeur]").forEach(x=>{x.addEventListener("click",async()=>{const C=t[m],j=C.indexOf(x.dataset.retirerValeur);j>=0&&C.splice(j,1),await ee(t),n()})})}),(v=e.querySelector("#btn-ajouter-mode"))==null||v.addEventListener("click",async()=>{const m=e.querySelector("#champ-ajout-mode").value.trim();m&&(t.modesCuisson.push({id:N(),label:m,personnalise:!0}),await ee(t),n())}),e.querySelectorAll("[data-retirer-mode]").forEach(d=>{d.addEventListener("click",async()=>{t.modesCuisson=t.modesCuisson.filter(m=>m.id!==d.dataset.retirerMode),await ee(t),n()})}),(p=e.querySelector("#btn-export-json"))==null||p.addEventListener("click",async()=>{const d=await $i();pt(`mes-recettes-cookeo-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(d,null,2),"application/json")}),(g=e.querySelector("#btn-export-csv"))==null||g.addEventListener("click",async()=>{const d=await J();pt(`mes-recettes-cookeo-${new Date().toISOString().slice(0,10)}.csv`,sn(d),"text/csv")}),(R=e.querySelector("#champ-import"))==null||R.addEventListener("change",async d=>{var w;const m=(w=d.target.files)==null?void 0:w[0];if(!m)return;const L=e.querySelector("#check-remplacer").checked?"remplacer":"ignorer";try{const S=await mt(m),x=JSON.parse(S),C=await xi(x,L),j=e.querySelector("#resultat-import");j.innerHTML=`
          <div class="bandeau-info" style="margin-top: var(--espace-3);">
            ✅ ${C.recettesAjoutees} recette(s) ajoutée(s), ${C.recettesRemplacees} remplacée(s), ${C.recettesIgnorees} ignorée(s).
            ${C.erreurs.length?`<br />⚠️ ${C.erreurs.length} recette(s) en erreur : ${C.erreurs.map($).join(" — ")}`:""}
          </div>
        `,k({message:"Import terminé"})}catch(S){e.querySelector("#resultat-import").innerHTML=`<div class="bandeau-erreur">Le fichier n'a pas pu être importé : ${S.message}</div>`}}),(b=e.querySelector("#champ-import-nutrition"))==null||b.addEventListener("change",async d=>{var w;const m=(w=d.target.files)==null?void 0:w[0];if(!m)return;const L=e.querySelector("#resultat-import-nutrition");try{const S=await mt(m),x=JSON.parse(S),C=x!=null&&x.classifications&&typeof x.classifications=="object"?x.classifications:x,j=await Li(C);L.innerHTML=`
          <div class="bandeau-info" style="margin-top: var(--espace-3);">
            ✅ ${j.misesAJour} recette(s) classée(s).
            ${j.introuvables?`<br />⚠️ ${j.introuvables} identifiant(s) non trouvé(s) dans le carnet.`:""}
          </div>
        `,k({message:"Classification nutritionnelle importée"})}catch(S){L.innerHTML=`<div class="bandeau-erreur">Le fichier n'a pas pu être importé : ${S.message}</div>`}}),(f=e.querySelector("#btn-reinit"))==null||f.addEventListener("click",async()=>{await re({titre:"Réinitialiser toutes les données ?",message:"Toutes tes recettes, listes de courses et réglages seront supprimés définitivement de cet appareil. Cette action est irréversible.",confirmerLabel:"Tout supprimer",danger:!0,texteASaisir:"SUPPRIMER"})&&(await Ei(),k({message:"Toutes les données ont été réinitialisées"}),O("/"))})}n()},on=async e=>{_({titre:"Corbeille",retourVers:"/parametres"});async function t(){const n=await oi();if(!n.length){e.innerHTML=F("🗑️","Corbeille vide","Les recettes supprimées récemment apparaîtront ici.");return}e.innerHTML=`
      <p class="aide">Les recettes supprimées restent ici jusqu'à ce que tu les restaures ou les supprimes définitivement.</p>
      ${n.map(i=>`
        <div class="carte" style="margin-bottom: var(--espace-3); display:flex; align-items:center; gap: var(--espace-3);">
          <span style="flex:1;">${$(i.titre)}<br /><span class="aide">Supprimée le ${Ye(i.supprimeLe)}</span></span>
          <button type="button" class="btn btn-secondaire" data-restaurer="${i.id}">Restaurer</button>
          <button type="button" class="btn btn-danger" data-purger="${i.id}">Supprimer définitivement</button>
        </div>`).join("")}
    `,e.querySelectorAll("[data-restaurer]").forEach(i=>{i.addEventListener("click",async()=>{await St(i.dataset.restaurer),k({message:"Recette restaurée"}),t()})}),e.querySelectorAll("[data-purger]").forEach(i=>{i.addEventListener("click",async()=>{await re({titre:"Supprimer définitivement ?",message:"Cette recette ne pourra plus être restaurée.",confirmerLabel:"Supprimer définitivement",danger:!0})&&(await di(i.dataset.purger),k({message:"Recette supprimée définitivement"}),t())})})}t()},ln=async e=>{_({titre:"Page introuvable",retourVers:"/"}),e.innerHTML=F("🧭","Page introuvable","Cette page n'existe pas ou plus.",`<a class="btn btn-primaire" href="#/">Retour à l'accueil</a>`)},cn=[{id:"tres_rapide",label:"Très peu de temps (≤ 15 min)"},{id:"rapide",label:"Rapide (≤ 30 min)"},{id:"trente_min",label:"Environ 30 min"},{id:"sans_contrainte",label:"Pas de contrainte de temps"}],un=[{id:"cantine",label:"Cantine"},{id:"travail",label:"Repas au travail"},{id:"autre",label:"Autre lieu"}];function dn(){return{id:N(),prenom:"",typeAlimentation:"omnivore",allergies:[],exclusions:[],preferencesIngredients:[],presentAuxRepas:{diner:!0}}}const pn=async e=>{var g,R;const t=await Et();_({titre:"Le foyer",retourVers:"/parametres"});function n(b,f){return b.preferencesIngredients.filter(d=>d.niveau===f).map(d=>d.ingredientNormalise).join(", ")}function i(b,f,d){b.preferencesIngredients=b.preferencesIngredients.filter(m=>m.niveau!==f);for(const m of Ee(d))b.preferencesIngredients.push({ingredientNormalise:D(m),niveau:f})}function s(b,f){return`
      <div class="carte" style="margin-bottom: var(--espace-3);" data-membre="${b.id}">
        <div class="groupe-boutons" style="justify-content: space-between; margin-bottom: var(--espace-2);">
          <strong>👤 Membre ${f+1}</strong>
          <button type="button" class="btn-icone" data-supprimer-membre="${b.id}" aria-label="Supprimer ce membre">🗑️</button>
        </div>

        <div class="champ">
          <label for="m-prenom-${b.id}">Prénom</label>
          <input type="text" id="m-prenom-${b.id}" value="${$(b.prenom)}" placeholder="Ex. : Léo" />
        </div>

        <div class="groupe-boutons">
          <div class="champ" style="flex:1;">
            <label for="m-naissance-${b.id}">Date de naissance (facultatif, plus précis)</label>
            <input type="date" id="m-naissance-${b.id}" value="${b.dateNaissance??""}" />
          </div>
          <div class="champ" style="flex:1;">
            <label for="m-age-${b.id}">Âge approximatif (si pas de date)</label>
            <input type="number" id="m-age-${b.id}" min="0" max="120" value="${b.ageApproximatif??""}" />
          </div>
        </div>

        <div class="champ">
          <label for="m-alimentation-${b.id}">Type d'alimentation</label>
          <select id="m-alimentation-${b.id}">
            <option value="omnivore" ${b.typeAlimentation==="omnivore"?"selected":""}>Omnivore</option>
            <option value="vegetarien" ${b.typeAlimentation==="vegetarien"?"selected":""}>Végétarien</option>
            <option value="sans_porc" ${b.typeAlimentation==="sans_porc"?"selected":""}>Sans porc</option>
            <option value="autre" ${b.typeAlimentation==="autre"?"selected":""}>Autre</option>
          </select>
        </div>

        <div class="champ">
          <label>Allergies</label>
          <div class="grille-choix">
            ${Ke.map(d=>`<button type="button" class="choix-toggle exclu" data-membre-allergie="${b.id}" data-valeur="${$(d)}" aria-pressed="${b.allergies.includes(d)}">${$(d)}</button>`).join("")}
          </div>
        </div>

        <div class="champ">
          <label for="m-exclusions-${b.id}">Ne mange jamais (séparé par des virgules)</label>
          <input type="text" id="m-exclusions-${b.id}" value="${$(b.exclusions.join(", "))}" placeholder="Ex. : champignons, olives" />
          <span class="aide">Contrainte stricte — ces recettes ne seront jamais proposées pour ce foyer.</span>
        </div>

        <div class="champ">
          <label for="m-aime-${b.id}">Aime particulièrement (facultatif)</label>
          <input type="text" id="m-aime-${b.id}" value="${$(n(b,"aime"))}" placeholder="Ex. : pâtes, saumon" />
        </div>
        <div class="champ">
          <label for="m-naime-pas-${b.id}">Aime moins (facultatif)</label>
          <input type="text" id="m-naime-pas-${b.id}" value="${$(n(b,"n_aime_pas"))}" placeholder="Ex. : épinards" />
          <span class="aide">Pénalise légèrement une recette sans l'exclure — différent de « ne mange jamais ».</span>
        </div>

        <div class="champ champ-checkbox">
          <input type="checkbox" id="m-present-diner-${b.id}" ${b.presentAuxRepas.diner!==!1?"checked":""} />
          <label for="m-present-diner-${b.id}">Présent au dîner en semaine (par défaut)</label>
        </div>
      </div>
    `}function r(b,f){return`
      <div class="carte" style="margin-bottom: var(--espace-3);" data-repas-exterieur="${f}">
        <div class="groupe-boutons">
          <div class="champ" style="flex:1;">
            <label for="re-jour-${f}">Jour</label>
            <select id="re-jour-${f}">
              ${fe.map(d=>`<option value="${d}" ${b.jour===d?"selected":""}>${Ge[d]}</option>`).join("")}
            </select>
          </div>
          <div class="champ" style="flex:1;">
            <label for="re-lieu-${f}">Lieu</label>
            <select id="re-lieu-${f}">
              ${un.map(d=>`<option value="${d.id}" ${b.lieu===d.id?"selected":""}>${d.label}</option>`).join("")}
            </select>
          </div>
          <button type="button" class="btn-icone" data-supprimer-repas-exterieur="${f}" aria-label="Supprimer">🗑️</button>
        </div>
      </div>
    `}e.innerHTML=`
    <form id="form-foyer" novalidate>
      <fieldset>
        <legend>Membres du foyer</legend>
        <p class="aide">Sert à adapter les portions par âge et à respecter les allergies, exclusions et préférences de chacun dans le moteur de menus.</p>
        <div id="zone-membres"></div>
        <button type="button" class="btn btn-secondaire btn-pleine-largeur" id="btn-ajouter-membre">➕ Ajouter un membre du foyer</button>
      </fieldset>

      <fieldset>
        <legend>Temps disponible pour cuisiner, par jour</legend>
        <p class="aide">Facultatif — laisse « non précisé » si ça n'a pas d'importance ce jour-là.</p>
        <div id="zone-temps"></div>
      </fieldset>

      <fieldset>
        <legend>Dîners déjà pris à l'extérieur</legend>
        <p class="aide">Ces soirs-là, le moteur ne proposera pas de recette.</p>
        <div id="zone-repas-exterieurs"></div>
        <button type="button" class="btn btn-secondaire btn-pleine-largeur" id="btn-ajouter-repas-exterieur">➕ Ajouter un dîner extérieur</button>
      </fieldset>

      <div class="groupe-boutons" style="margin-bottom: var(--espace-7);">
        <button type="submit" class="btn btn-primaire">💾 Enregistrer le foyer</button>
      </div>
    </form>
  `;const l=e.querySelector("#form-foyer");function c(){const b=l.querySelector("#zone-membres");if(!t.membres.length){b.innerHTML=`<p class="aide">Aucun membre pour l'instant — ajoute au moins une personne pour pouvoir générer des menus.</p>`;return}b.innerHTML=t.membres.map((f,d)=>s(f,d)).join("");for(const f of t.membres){const d=m=>b.querySelector(m);d(`#m-prenom-${f.id}`).addEventListener("input",m=>{f.prenom=m.target.value}),d(`#m-naissance-${f.id}`).addEventListener("change",m=>{f.dateNaissance=m.target.value||void 0}),d(`#m-age-${f.id}`).addEventListener("input",m=>{const L=m.target.value;f.ageApproximatif=L?Number(L):void 0}),d(`#m-alimentation-${f.id}`).addEventListener("change",m=>{f.typeAlimentation=m.target.value}),d(`#m-exclusions-${f.id}`).addEventListener("input",m=>{f.exclusions=Ee(m.target.value)}),d(`#m-aime-${f.id}`).addEventListener("input",m=>{i(f,"aime",m.target.value)}),d(`#m-naime-pas-${f.id}`).addEventListener("input",m=>{i(f,"n_aime_pas",m.target.value)}),d(`#m-present-diner-${f.id}`).addEventListener("change",m=>{f.presentAuxRepas.diner=m.target.checked})}b.querySelectorAll("[data-membre-allergie]").forEach(f=>{f.addEventListener("click",()=>{const d=t.membres.find(w=>w.id===f.dataset.membreAllergie),m=f.dataset.valeur,L=d.allergies.indexOf(m);L>=0?d.allergies.splice(L,1):d.allergies.push(m),f.setAttribute("aria-pressed",String(L<0))})}),b.querySelectorAll("[data-supprimer-membre]").forEach(f=>{f.addEventListener("click",()=>{t.membres=t.membres.filter(d=>d.id!==f.dataset.supprimerMembre),c()})})}(g=l.querySelector("#btn-ajouter-membre"))==null||g.addEventListener("click",()=>{var f;t.membres.push(dn()),c();const b=t.membres[t.membres.length-1];(f=l.querySelector(`#m-prenom-${b.id}`))==null||f.focus()});function v(){const b=l.querySelector("#zone-temps");b.innerHTML=`
      <div class="grille-choix" style="flex-direction: column; align-items: stretch;">
        ${fe.map(f=>{const d=t.tempsDisponibleParJour[f]??"";return`
            <div class="champ" style="display:flex; align-items:center; gap: var(--espace-3);">
              <label for="temps-${f}" style="min-width: 90px;">${Ge[f]}</label>
              <select id="temps-${f}" data-jour="${f}">
                <option value="">Non précisé</option>
                ${cn.map(m=>`<option value="${m.id}" ${d===m.id?"selected":""}>${m.label}</option>`).join("")}
              </select>
            </div>
          `}).join("")}
      </div>
    `,b.querySelectorAll("select[data-jour]").forEach(f=>{f.addEventListener("change",()=>{const d=f.dataset.jour,m=f.value;m?t.tempsDisponibleParJour[d]=m:delete t.tempsDisponibleParJour[d]})})}v();function p(){const b=l.querySelector("#zone-repas-exterieurs");if(!t.repasExterieurs.length){b.innerHTML=`<p class="aide">Aucun dîner extérieur prévu pour l'instant.</p>`;return}b.innerHTML=t.repasExterieurs.map((f,d)=>r(f,d)).join(""),t.repasExterieurs.forEach((f,d)=>{b.querySelector(`#re-jour-${d}`).addEventListener("change",m=>{f.jour=m.target.value}),b.querySelector(`#re-lieu-${d}`).addEventListener("change",m=>{f.lieu=m.target.value})}),b.querySelectorAll("[data-supprimer-repas-exterieur]").forEach(f=>{f.addEventListener("click",()=>{const d=Number(f.dataset.supprimerRepasExterieur);t.repasExterieurs.splice(d,1),p()})})}p(),(R=l.querySelector("#btn-ajouter-repas-exterieur"))==null||R.addEventListener("click",()=>{t.repasExterieurs.push({jour:"lundi",repas:"diner",lieu:"cantine"}),p()}),c(),l.addEventListener("submit",async b=>{if(b.preventDefault(),!t.membres.length){k({message:"Ajoute au moins un membre du foyer avant d'enregistrer."});return}if(t.membres.some(d=>!d.prenom.trim())){k({message:"Donne un prénom à chaque membre pour pouvoir les distinguer dans les explications de menu."});return}await hi(t),k({message:"Foyer enregistré 🎉"}),O("/menus")})};function _e(e){return e.typeAlimentation!=="vegetarien"}const mn=[{id:"poisson_semaine",portee:"semaine",population:"general",type:"cible",minimum:2,unite:"repas de poisson par semaine (dont au moins 1 gras)",sousRegle:{categorie:"poisson_gras",minimum:1},source:"Repères Manger Bouger / PNNS — au moins 2 fois par semaine dont un poisson gras",dateVerification:"2026-08-27",niveau:"objectif_officiel",estApplicable:(e,t)=>_e(t)},{id:"legumineuses_semaine",portee:"semaine",population:"general",type:"cible",minimum:2,unite:"repas contenant des légumes secs par semaine",source:"Repères Manger Bouger / PNNS — légumes secs au moins 2 fois par semaine",dateVerification:"2026-08-27",niveau:"objectif_officiel",estApplicable:()=>!0},{id:"viande_hors_volaille_semaine",portee:"semaine",population:"adulte",type:"plafond",maximum:3,unite:"repas de viande hors volaille par semaine (approx. de la limite de 500 g/semaine — non mesurée en grammes)",source:"Repères Manger Bouger / PNNS — viande hors volaille limitée à 500 g par semaine",dateVerification:"2026-08-27",niveau:"limite_officielle",estApplicable:(e,t)=>_e(t)},{id:"charcuterie_semaine",portee:"semaine",population:"general",type:"plafond",maximum:1,unite:"repas de charcuterie par semaine (approx. de la limite de 150 g/semaine — non mesurée en grammes)",source:"Repères Manger Bouger / PNNS — charcuterie limitée à 150 g par semaine",dateVerification:"2026-08-27",niveau:"limite_officielle",estApplicable:(e,t)=>_e(t)},{id:"cereales_completes_semaine",portee:"semaine",population:"general",type:"cible",minimum:3,unite:"dîners avec féculent complet ou semi-complet par semaine (objectif quotidien du repère officiel, ramené à la semaine car seuls les dîners sont planifiés en phase 1)",source:"Repères Manger Bouger / PNNS — privilégier les céréales complètes à chaque repas",dateVerification:"2026-08-27",niveau:"recommandation_officielle",estApplicable:()=>!0}],fn=["porc","jambon","lardon","bacon","saucisse","chorizo","andouille","boudin","saucisson","pancetta","chair a saucisse","travers de porc","roti de porc","echine","jarret de porc"],gn={legumeSec:{presence:!1},feculent:{present:!1},sourcesProteines:[],charcuterie:{presence:!1},fruitsACoque:{presence:!1},matieresGrassesPrincipales:[],roleRepas:"plat_principal",classificationVerifiee:!1};function At(e){return e.classificationNutritionnelle??gn}const bn={tres_rapide:15,rapide:30,trente_min:30,sans_contrainte:null};function vn(e){return(e.tempsPreparation||0)+(e.tempsCuisson||0)}function hn(e){return e.presentAuxRepas.diner!==!1}function tt(e){return e.membres.filter(hn)}function yn(e,t){return e.allergenes.some(n=>D(n)===D(t))}function $n(e){const t=D([e.titre,e.description??"",...e.ingredients.map(n=>n.libelle),...e.tags].join(" "));return fn.some(n=>t.includes(n))}function xn(e,t){return!(t.typeAlimentation==="vegetarien"&&!e.regimes.includes("Végétarien")||t.typeAlimentation==="sans_porc"&&$n(e))}function Sn(e,t){const n=e.ingredients.map(i=>i.nomNormalise);for(const i of t.exclusions){const s=D(i);if(n.some(r=>r.includes(s))||Q(e.titre,i))return!1}return!0}function Ln(e,t){const n=e.ingredients.map(i=>i.nomNormalise);return!t.preferencesIngredients.some(i=>i.niveau==="refuse"&&n.includes(i.ingredientNormalise))}function En(e,t){return tt(t).every(i=>!(i.allergies.some(s=>yn(e,s))||!xn(e,i)||!Sn(e,i)||!Ln(e,i)))}function qn(e,t,n){const i=t.tempsDisponibleParJour[n];if(!i)return!0;const s=bn[i];return s===null?!0:vn(e)<=s}function jt(){return{poisson:0,poissonGras:0,legumineuses:0,viandeHorsVolaille:0,charcuterie:0,cerealesCompletes:0}}function K(e,t){return e.sourcesProteines.includes(t)}function Mt(e,t){const n=At(t);return{poisson:e.poisson+(K(n,"poisson_maigre")||K(n,"poisson_gras")?1:0),poissonGras:e.poissonGras+(K(n,"poisson_gras")?1:0),legumineuses:e.legumineuses+(n.legumeSec.presence?1:0),viandeHorsVolaille:e.viandeHorsVolaille+(K(n,"viande_hors_volaille")?1:0),charcuterie:e.charcuterie+(n.charcuterie.presence?1:0),cerealesCompletes:e.cerealesCompletes+(n.feculent.present&&n.feculent.type!=="raffine"&&n.feculent.type?1:0)}}function wn(e,t){let n=jt();for(const i of e){if(!i.recetteId)continue;const s=t.get(i.recetteId);s&&(n=Mt(n,s))}return n}const xe=(e,t,n)=>{const i=mn.find(s=>s.id===n);return i?t.length===0||t.some(s=>i.estApplicable(e,s)):!1};function Cn(e,t,n,i){const s=At(e);let r=0;const l=[],c=xe(t,i,"poisson_semaine"),v=xe(t,i,"legumineuses_semaine"),p=xe(t,i,"viande_hors_volaille_semaine"),g=xe(t,i,"charcuterie_semaine");(K(s,"poisson_maigre")||K(s,"poisson_gras"))&&c&&(n.poisson<2&&(r+=12,l.push("Apporte un repas de poisson (objectif : 2 par semaine dont 1 gras).")),K(s,"poisson_gras")&&n.poissonGras<1&&(r+=6,l.push("Poisson gras — complète l'objectif hebdomadaire sur ce point précis."))),s.legumeSec.presence&&v&&n.legumineuses<2&&(r+=10,l.push("Apporte des légumes secs (objectif : au moins 2 par semaine).")),K(s,"viande_hors_volaille")&&p&&n.viandeHorsVolaille>=3&&(r-=40,l.push("Déjà 3 repas de viande hors volaille cette semaine — recette pénalisée, pas exclue.")),s.charcuterie.presence&&g&&n.charcuterie>=1&&(r-=40,l.push("Charcuterie déjà présente une fois cette semaine — recette pénalisée, pas exclue.")),s.feculent.present&&s.feculent.type&&s.feculent.type!=="raffine"&&n.cerealesCompletes<3&&(r+=4,l.push("Féculent complet ou semi-complet — contribue à varier les céréales sur la semaine."));for(const b of i)for(const f of b.preferencesIngredients)e.ingredients.some(m=>m.nomNormalise===f.ingredientNormalise)&&(f.niveau==="aime"?(r+=3,l.push(`Contient un ingrédient apprécié par ${b.prenom}.`)):f.niveau==="n_aime_pas"&&(r-=5,l.push(`Contient un ingrédient moins apprécié par ${b.prenom}.`)));return e.classificationNutritionnelle||l.push("Classification nutritionnelle pas encore vérifiée pour cette recette."),r+=Math.random()*2,{score:r,explication:l}}function Pt(e,t,n,i){let s=e.filter(l=>!i.has(l.id)&&En(l,t));const r=s.filter(l=>qn(l,t,n));return r.length>0?r:s}function kt(e,t,n,i){if(!e.length)return null;let s=null;for(const r of e){const{score:l,explication:c}=Cn(r,t,n,i);(!s||l>s.score)&&(s={recette:r,score:l,explication:c})}return s?{recette:s.recette,explication:s.explication}:null}function Rn(e,t){const n=[];let i=jt();const s=new Set,r=tt(e);for(const l of fe){if(!e.repasAPlanifier.includes("diner"))continue;const c=e.repasExterieurs.find(g=>g.jour===l&&g.repas==="diner");if(c&&c.lieu!=="maison"){n.push({jour:l,repas:"diner",recetteId:null,explication:[`Dîner prévu à l'extérieur (${c.lieu}) — rien à planifier.`]});continue}const v=Pt(t,e,l,s),p=kt(v,e,i,r);if(!p){n.push({jour:l,repas:"diner",recetteId:null,explication:["Aucune recette du carnet ne correspond aux contraintes actuelles du foyer pour ce soir-là."]});continue}s.add(p.recette.id),i=Mt(i,p.recette),n.push({jour:l,repas:"diner",recetteId:p.recette.id,explication:p.explication.length?p.explication:["Choisie parmi les recettes compatibles avec le foyer, sans contrainte particulière à mettre en avant ce soir-là."]})}return{id:N(),dateGeneration:new Date().toISOString(),repas:n}}function An(e,t,n,i){const s=new Map(i.map(f=>[f.id,f])),r=e.repas.filter(f=>f.jour!==t),l=wn(r,s),c=new Set(r.map(f=>f.recetteId).filter(f=>!!f)),v=e.repas.find(f=>f.jour===t);v!=null&&v.recetteId&&c.add(v.recetteId);const p=tt(n),g=Pt(i,n,t,c),R=kt(g,n,l,p),b=R?{jour:t,repas:"diner",recetteId:R.recette.id,explication:R.explication.length?R.explication:["Choisie parmi les recettes compatibles avec le foyer."]}:{jour:t,repas:"diner",recetteId:null,explication:["Aucune autre recette du carnet ne correspond aux contraintes actuelles."]};return{...e,repas:[...r,b].sort((f,d)=>fe.indexOf(f.jour)-fe.indexOf(d.jour))}}const Tt="cookeo-plan-semaine";function jn(){try{const e=localStorage.getItem(Tt);return e?JSON.parse(e):null}catch{return null}}function ft(e){localStorage.setItem(Tt,JSON.stringify(e))}const Mn=async e=>{var v;const t=await Et();if(_({titre:"Menus de la semaine",actions:[{icone:"⚙️",label:"Modifier le foyer",onClick:()=>O("/foyer")}]}),!t.membres.length){e.innerHTML=F("🍽️","Configure ton foyer pour commencer","Le moteur de menus a besoin de connaître au moins une personne du foyer (âge, allergies, préférences) pour proposer des dîners adaptés.",'<a href="#/foyer" class="btn btn-primaire">Configurer le foyer</a>');return}const n=await J();if(!n.length){e.innerHTML=F("📖","Aucune recette disponible","Ajoute quelques recettes à ton carnet avant de générer un menu de la semaine.",'<a href="#/recettes/nouvelle" class="btn btn-primaire">Ajouter une recette</a>');return}const i=new Map(n.map(p=>[p.id,p]));let s=jn();function r(p){return p.length?`<ul class="explication-menu">${p.map(g=>`<li>${$(g)}</li>`).join("")}</ul>`:""}function l(p,g){const R=g.repas.find(f=>f.jour===p);if(!R)return"";const b=R.recetteId?i.get(R.recetteId):void 0;return`
      <div class="carte carte-jour-menu" style="margin-bottom: var(--espace-3);" data-jour="${p}">
        <div class="groupe-boutons" style="justify-content: space-between; align-items: center;">
          <h3 style="margin:0;">${Ge[p]}</h3>
          <button type="button" class="btn btn-secondaire" data-regenerer="${p}">🔁 Changer</button>
        </div>
        ${b?G(b):'<p class="aide">Rien de planifié ce soir-là.</p>'}
        ${r(R.explication)}
      </div>
    `}function c(){const p=e.querySelector("#zone-plan-menus");if(!p)return;if(!s){p.innerHTML="";return}const g=s;p.innerHTML=g.repas.map(R=>l(R.jour,g)).join(""),p.querySelectorAll("[data-regenerer]").forEach(R=>{R.addEventListener("click",()=>{s&&(s=An(s,R.dataset.regenerer,t,n),ft(s),c())})})}e.innerHTML=`
    <div class="groupe-boutons" style="margin-bottom: var(--espace-4);">
      <button type="button" class="btn btn-primaire" id="btn-generer-plan">
        ${s?"🔄 Recommencer toute la semaine":"✨ Générer un menu pour la semaine"}
      </button>
    </div>
    <div id="zone-plan-menus"></div>
  `,(v=e.querySelector("#btn-generer-plan"))==null||v.addEventListener("click",()=>{s=Rn(t,n),ft(s);const p=e.querySelector("#btn-generer-plan");p.textContent="🔄 Recommencer toute la semaine",c()}),c()},Pn=document.querySelector("#app");Pn.innerHTML=`
  <a href="#contenu-principal" class="visually-hidden">Aller au contenu principal</a>
  <header class="entete-app" id="entete-app"></header>
  <main class="conteneur" id="contenu-principal" tabindex="-1"></main>
  <nav class="nav-inferieure" id="nav-inferieure" aria-label="Navigation principale">
    <a href="#/" data-chemin="/"><span class="icone-nav" aria-hidden="true">🏠</span>Accueil</a>
    <a href="#/recettes" data-chemin="/recettes"><span class="icone-nav" aria-hidden="true">📖</span>Recettes</a>
    <a href="#/courses" data-chemin="/courses"><span class="icone-nav" aria-hidden="true">🛒</span>Courses</a>
    <a href="#/menus" data-chemin="/menus"><span class="icone-nav" aria-hidden="true">🍽️</span>Menus</a>
    <a href="#/parametres" data-chemin="/parametres"><span class="icone-nav" aria-hidden="true">⚙️</span>Réglages</a>
  </nav>
`;zt(document.querySelector("#entete-app"));Ci();const It=document.querySelector("#contenu-principal"),kn=Array.from(document.querySelectorAll("#nav-inferieure a")),Tn={"/":"accueil","/recettes":"recettes","/collections":"recettes","/courses":"courses","/menus":"menus","/foyer":"menus","/parametres":"parametres"};Ht(e=>{document.body.classList.remove("mode-cuisine");const t="/"+(e.split("/")[1]??""),n=t==="/"?"/":t;for(const s of kn)s.dataset.chemin===n?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current");const i=Tn[n];i?document.documentElement.setAttribute("data-section",i):document.documentElement.removeAttribute("data-section"),It.focus({preventScroll:!0})});B("/",Ti);B("/recettes",Vi);B("/recettes/nouvelle",Ct);B("/recettes/:id/modifier",Ct);B("/recettes/:id/cuisine",Wi);B("/recettes/:id",Fi);B("/courses",en);B("/courses/:id",tn);B("/collections",nn);B("/collections/:id",Rt);B("/menus",Mn);B("/foyer",pn);B("/parametres",an);B("/parametres/corbeille",on);Ot(ln);async function we(){const e=await Y(),t=e.theme==="systeme"?window.matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair":e.theme;document.documentElement.setAttribute("data-theme",t)}async function In(){await wi(),await we(),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",we),Vt(It)}In();window.addEventListener("focus",we);window.__appliquerTheme=we;window.__naviguer=O;"serviceWorker"in navigator&&_t(async()=>{const{registerSW:e}=await import("./virtual_pwa-register-Ml3UljNG.js");return{registerSW:e}},[],import.meta.url).then(({registerSW:e})=>{e({immediate:!0})}).catch(()=>{});export{_t as _};
