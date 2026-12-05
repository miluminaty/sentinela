// Sentinela on the phone: an installable web app (no app store). Everything stays on the phone (localStorage).
// Content (entry doors, hacked accounts, stolen phone) comes from the desktop app's own texts: data/<lang>.json,
// built by tools/build_mobile.py. Only the interface words below are written here.
"use strict";
// Anti-clickjacking: GitHub Pages cannot send frame-ancestors, so refuse to be shown inside another site's frame.
if (window.top !== window.self) { try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.style.display = "none"; } }
const UI = {
 pt:{ios_code:"O iPhone não deixa marcar códigos com * e # a partir de uma página. O código {c} foi copiado: abra a app Telefone › Teclado, escreva {c} e toque no botão verde de ligar.",title:"Sentinela no telemóvel",sub:"Feche as portas por onde entram espiões e piratas no seu iPhone ou Android — passo a passo, de graça.",
  done_of:"{a} de {b} proteções feitas",all:"Todas",g_phone:"Telemóvel",g_account:"Contas",g_home:"Casa e Wi-Fi",g_pc:"Computador",
  how:"Como funciona",signs:"Sinais de alarme",protect:"Como se proteger — marque o que já fez",
  tab_prot:"Proteger",tab_sos:"Conta pirateada",tab_stolen:"Roubado",tab_pc:"Análise completa",
  sos_h:"Pirataram uma conta sua?",sos_p:"Escolha a conta. Abra a página oficial para a recuperar ou bloquear e siga os passos pela ordem — de preferência noutro aparelho de confiança.",
  official:"Páginas oficiais",steps:"Passos, por ordem",
  pc_h:"Análise completa no computador",pc_p:"Nenhuma app consegue ver o interior de um iPhone: a Apple não deixa. Para procurar espiões a sério (Pegasus, Predator, apps de espionagem), use o Sentinela num computador: analisa o iPhone pela cópia de segurança e o Android por cabo.",
  pc_btn:"Baixar",pc_note:"Para Windows e Mac.",
  codes_h:"Códigos rápidos: alguém desvia as suas chamadas?",codes_p:"Toque num código para o marcar. O telemóvel mostra se há desvios ativos.",
  c21:"Todos os desvios",c62:"Se não atender / sem rede",c67:"Se estiver ocupado",c61:"Se não responder",c002:"Cancelar todos os desvios",
  install_t:"Instale o Sentinela no ecrã principal",install_s:"Grátis, sem loja de apps.",install:"Instalar",ok:"Percebi",
  ios:"No Safari, toque no botão Partilhar (o quadrado com uma seta, junto ao endereço — pode estar em cima ou em baixo) e depois em «Adicionar ao ecrã principal».",
  webview:"Está dentro do Instagram, Facebook ou TikTok, que não deixam instalar apps. Toque em ⋯ ou ⋮ e escolha «Abrir no navegador» (Safari ou Chrome). Depois toque em «Instalar».",
  other:"No menu do navegador (⋮ ou Partilhar), escolha «Instalar app» ou «Adicionar ao ecrã principal».",
  privacy:"🔒 Tudo fica neste telemóvel. Nada é enviado."},
 en:{ios_code:"iPhone doesn't let web pages dial codes with * and #. The code {c} has been copied: open the Phone app › Keypad, type {c} and tap the green call button.",title:"Sentinela on your phone",sub:"Close the doors spies and hackers use to get into your iPhone or Android — step by step, for free.",
  done_of:"{a} of {b} protections done",all:"All",g_phone:"Phone",g_account:"Accounts",g_home:"Home & Wi-Fi",g_pc:"Computer",
  how:"How it works",signs:"Warning signs",protect:"How to protect yourself — tick what you've done",
  tab_prot:"Protect",tab_sos:"Hacked account",tab_stolen:"Stolen",tab_pc:"Full scan",
  sos_h:"Has one of your accounts been hacked?",sos_p:"Choose the account. Open the official page to recover or lock it, and follow the steps in order — ideally from another trusted device.",
  official:"Official pages",steps:"Steps, in order",
  pc_h:"Full scan on a computer",pc_p:"No app can look inside an iPhone: Apple doesn't allow it. To search for real spyware (Pegasus, Predator, spy apps), use Sentinela on a computer: it checks the iPhone through its backup and Android over a cable.",
  pc_btn:"Download",pc_note:"For Windows and Mac.",
  codes_h:"Quick codes: is someone diverting your calls?",codes_p:"Tap a code to dial it. Your phone shows whether any forwarding is active.",
  c21:"All forwarding",c62:"When unreachable",c67:"When busy",c61:"When not answered",c002:"Cancel all forwarding",
  install_t:"Install Sentinela on your home screen",install_s:"Free, no app store.",install:"Install",ok:"Got it",
  ios:"In Safari, tap the Share button (the square with an arrow, next to the address — it may be at the top or bottom), then «Add to Home Screen».",
  webview:"You're inside Instagram, Facebook or TikTok, which can't install apps. Tap ⋯ or ⋮ and choose «Open in browser» (Safari or Chrome). Then tap «Install».",
  other:"In the browser menu (⋮ or Share), choose «Install app» or «Add to Home Screen».",
  privacy:"🔒 Everything stays on this phone. Nothing is sent."},
 es:{ios_code:"El iPhone no deja marcar códigos con * y # desde una página. Se ha copiado el código {c}: abra la app Teléfono › Teclado, escriba {c} y toque el botón verde de llamar.",title:"Sentinela en el móvil",sub:"Cierre las puertas por las que entran espías y piratas en su iPhone o Android — paso a paso y gratis.",
  done_of:"{a} de {b} protecciones hechas",all:"Todas",g_phone:"Móvil",g_account:"Cuentas",g_home:"Casa y Wi-Fi",g_pc:"Ordenador",
  how:"Cómo funciona",signs:"Señales de alarma",protect:"Cómo protegerse — marque lo que ya hizo",
  tab_prot:"Proteger",tab_sos:"Cuenta pirateada",tab_stolen:"Robado",tab_pc:"Análisis completo",
  sos_h:"¿Le han pirateado una cuenta?",sos_p:"Elija la cuenta. Abra la página oficial para recuperarla o bloquearla y siga los pasos en orden — mejor desde otro aparato de confianza.",
  official:"Páginas oficiales",steps:"Pasos, en orden",
  pc_h:"Análisis completo en el ordenador",pc_p:"Ninguna app puede ver el interior de un iPhone: Apple no lo permite. Para buscar espías de verdad (Pegasus, Predator, apps espía), use Sentinela en un ordenador: analiza el iPhone por la copia de seguridad y el Android por cable.",
  pc_btn:"Descargar",pc_note:"Para Windows y Mac.",
  codes_h:"Códigos rápidos: ¿alguien desvía sus llamadas?",codes_p:"Toque un código para marcarlo. El móvil muestra si hay desvíos activos.",
  c21:"Todos los desvíos",c62:"Sin cobertura",c67:"Si está ocupado",c61:"Si no contesta",c002:"Cancelar todos los desvíos",
  install_t:"Instale Sentinela en la pantalla de inicio",install_s:"Gratis, sin tienda de apps.",install:"Instalar",ok:"Entendido",
  ios:"En Safari, toque el botón Compartir (el cuadrado con una flecha, junto a la dirección — arriba o abajo) y luego «Añadir a pantalla de inicio».",
  webview:"Está dentro de Instagram, Facebook o TikTok, que no permiten instalar apps. Toque ⋯ o ⋮ y elija «Abrir en el navegador» (Safari o Chrome). Luego toque «Instalar».",
  other:"En el menú del navegador (⋮ o Compartir), elija «Instalar app» o «Añadir a pantalla de inicio».",
  privacy:"🔒 Todo se queda en este móvil. No se envía nada."},
 fr:{ios_code:"L'iPhone ne permet pas de composer des codes avec * et # depuis une page. Le code {c} a été copié : ouvrez l'app Téléphone › Clavier, tapez {c} et touchez le bouton vert d'appel.",title:"Sentinela sur le téléphone",sub:"Fermez les portes par lesquelles espions et pirates entrent dans votre iPhone ou Android — étape par étape, gratuitement.",
  done_of:"{a} sur {b} protections faites",all:"Toutes",g_phone:"Téléphone",g_account:"Comptes",g_home:"Maison et Wi-Fi",g_pc:"Ordinateur",
  how:"Comment ça marche",signs:"Signes d'alerte",protect:"Comment vous protéger — cochez ce que vous avez fait",
  tab_prot:"Protéger",tab_sos:"Compte piraté",tab_stolen:"Volé",tab_pc:"Analyse complète",
  sos_h:"Un de vos comptes a été piraté ?",sos_p:"Choisissez le compte. Ouvrez la page officielle pour le récupérer ou le bloquer et suivez les étapes dans l'ordre — de préférence depuis un autre appareil de confiance.",
  official:"Pages officielles",steps:"Étapes, dans l'ordre",
  pc_h:"Analyse complète sur ordinateur",pc_p:"Aucune app ne peut voir l'intérieur d'un iPhone : Apple ne le permet pas. Pour chercher de vrais logiciels espions (Pegasus, Predator, apps espionnes), utilisez Sentinela sur un ordinateur : il analyse l'iPhone via sa sauvegarde et l'Android par câble.",
  pc_btn:"Télécharger",pc_note:"Pour Windows et Mac.",
  codes_h:"Codes rapides : quelqu'un renvoie-t-il vos appels ?",codes_p:"Touchez un code pour le composer. Le téléphone indique si des renvois sont actifs.",
  c21:"Tous les renvois",c62:"Si injoignable",c67:"Si occupé",c61:"Si pas de réponse",c002:"Annuler tous les renvois",
  install_t:"Installez Sentinela sur l'écran d'accueil",install_s:"Gratuit, sans magasin d'apps.",install:"Installer",ok:"Compris",
  ios:"Dans Safari, touchez le bouton Partager (le carré avec une flèche, près de l'adresse — en haut ou en bas), puis «Sur l'écran d'accueil».",
  webview:"Vous êtes dans Instagram, Facebook ou TikTok, qui ne permettent pas d'installer des apps. Touchez ⋯ ou ⋮ et choisissez «Ouvrir dans le navigateur» (Safari ou Chrome). Puis touchez «Installer».",
  other:"Dans le menu du navigateur (⋮ ou Partager), choisissez «Installer l'application» ou «Ajouter à l'écran d'accueil».",
  privacy:"🔒 Tout reste sur ce téléphone. Rien n'est envoyé."},
 de:{ios_code:"Das iPhone erlaubt Webseiten nicht, Codes mit * und # zu wählen. Der Code {c} wurde kopiert: Öffnen Sie Telefon › Ziffernblock, geben Sie {c} ein und tippen Sie auf die grüne Anruftaste.",title:"Sentinela auf dem Handy",sub:"Schließen Sie die Türen, durch die Spione und Hacker in Ihr iPhone oder Android kommen — Schritt für Schritt, kostenlos.",
  done_of:"{a} von {b} Schutzmaßnahmen erledigt",all:"Alle",g_phone:"Handy",g_account:"Konten",g_home:"Zuhause & WLAN",g_pc:"Computer",
  how:"So funktioniert es",signs:"Warnzeichen",protect:"So schützen Sie sich — haken Sie ab, was erledigt ist",
  tab_prot:"Schützen",tab_sos:"Konto gehackt",tab_stolen:"Gestohlen",tab_pc:"Vollanalyse",
  sos_h:"Wurde eines Ihrer Konten gehackt?",sos_p:"Wählen Sie das Konto. Öffnen Sie die offizielle Seite, um es wiederherzustellen oder zu sperren, und folgen Sie den Schritten der Reihe nach — am besten von einem anderen vertrauenswürdigen Gerät.",
  official:"Offizielle Seiten",steps:"Schritte, der Reihe nach",
  pc_h:"Vollanalyse am Computer",pc_p:"Keine App kann in ein iPhone hineinsehen: Apple erlaubt es nicht. Um echte Spionagesoftware zu suchen (Pegasus, Predator, Spionage-Apps), nutzen Sie Sentinela am Computer: Es prüft das iPhone über das Backup und Android per Kabel.",
  pc_btn:"Herunterladen",pc_note:"Für Windows und Mac.",
  codes_h:"Schnellcodes: Leitet jemand Ihre Anrufe um?",codes_p:"Tippen Sie auf einen Code, um ihn zu wählen. Das Handy zeigt, ob Umleitungen aktiv sind.",
  c21:"Alle Umleitungen",c62:"Wenn nicht erreichbar",c67:"Wenn besetzt",c61:"Wenn keine Antwort",c002:"Alle Umleitungen löschen",
  install_t:"Sentinela auf dem Startbildschirm installieren",install_s:"Kostenlos, ohne App-Store.",install:"Installieren",ok:"Verstanden",
  ios:"Tippen Sie in Safari auf Teilen (das Quadrat mit Pfeil, neben der Adresse — oben oder unten) und dann auf «Zum Home-Bildschirm».",
  webview:"Sie sind in Instagram, Facebook oder TikTok, dort lassen sich keine Apps installieren. Tippen Sie auf ⋯ oder ⋮ und wählen Sie «Im Browser öffnen» (Safari oder Chrome). Dann auf «Installieren».",
  other:"Wählen Sie im Browser-Menü (⋮ oder Teilen) «App installieren» oder «Zum Startbildschirm hinzufügen».",
  privacy:"🔒 Alles bleibt auf diesem Handy. Nichts wird gesendet."},
 it:{ios_code:"L'iPhone non permette di comporre codici con * e # da una pagina. Il codice {c} è stato copiato: apri l'app Telefono › Tastierino, digita {c} e tocca il pulsante verde di chiamata.",title:"Sentinela sul telefono",sub:"Chiudi le porte da cui spie e pirati entrano nel tuo iPhone o Android — passo dopo passo, gratis.",
  done_of:"{a} di {b} protezioni fatte",all:"Tutte",g_phone:"Telefono",g_account:"Account",g_home:"Casa e Wi-Fi",g_pc:"Computer",
  how:"Come funziona",signs:"Segnali d'allarme",protect:"Come proteggerti — spunta ciò che hai fatto",
  tab_prot:"Proteggi",tab_sos:"Account violato",tab_stolen:"Rubato",tab_pc:"Analisi completa",
  sos_h:"Ti hanno violato un account?",sos_p:"Scegli l'account. Apri la pagina ufficiale per recuperarlo o bloccarlo e segui i passi in ordine — meglio da un altro dispositivo di fiducia.",
  official:"Pagine ufficiali",steps:"Passi, in ordine",
  pc_h:"Analisi completa sul computer",pc_p:"Nessuna app può vedere l'interno di un iPhone: Apple non lo permette. Per cercare spyware veri (Pegasus, Predator, app spia), usa Sentinela su un computer: analizza l'iPhone tramite il backup e l'Android via cavo.",
  pc_btn:"Scarica",pc_note:"Per Windows e Mac.",
  codes_h:"Codici rapidi: qualcuno devia le tue chiamate?",codes_p:"Tocca un codice per comporlo. Il telefono mostra se ci sono deviazioni attive.",
  c21:"Tutte le deviazioni",c62:"Se non raggiungibile",c67:"Se occupato",c61:"Se non risponde",c002:"Annulla tutte le deviazioni",
  install_t:"Installa Sentinela nella schermata Home",install_s:"Gratis, senza app store.",install:"Installa",ok:"Ho capito",
  ios:"In Safari tocca il pulsante Condividi (il quadrato con la freccia, vicino all'indirizzo — in alto o in basso), poi «Aggiungi alla schermata Home».",
  webview:"Sei dentro Instagram, Facebook o TikTok, che non permettono di installare app. Tocca ⋯ o ⋮ e scegli «Apri nel browser» (Safari o Chrome). Poi tocca «Installa».",
  other:"Nel menu del browser (⋮ o Condividi), scegli «Installa app» o «Aggiungi a schermata Home».",
  privacy:"🔒 Tutto resta su questo telefono. Non viene inviato nulla."},
 nl:{ios_code:"Een iPhone laat webpagina's geen codes met * en # bellen. De code {c} is gekopieerd: open de Telefoon-app › Toetsen, typ {c} en tik op de groene belknop.",title:"Sentinela op je telefoon",sub:"Sluit de deuren waarlangs spionnen en hackers je iPhone of Android binnenkomen — stap voor stap, gratis.",
  done_of:"{a} van {b} beschermingen gedaan",all:"Alle",g_phone:"Telefoon",g_account:"Accounts",g_home:"Thuis & wifi",g_pc:"Computer",
  how:"Hoe het werkt",signs:"Alarmsignalen",protect:"Zo bescherm je je — vink af wat je gedaan hebt",
  tab_prot:"Beschermen",tab_sos:"Account gehackt",tab_stolen:"Gestolen",tab_pc:"Volledige scan",
  sos_h:"Is een van je accounts gehackt?",sos_p:"Kies het account. Open de officiële pagina om het te herstellen of te blokkeren en volg de stappen op volgorde — liefst vanaf een ander vertrouwd apparaat.",
  official:"Officiële pagina's",steps:"Stappen, op volgorde",
  pc_h:"Volledige scan op de computer",pc_p:"Geen enkele app kan in een iPhone kijken: Apple staat het niet toe. Om echte spyware te zoeken (Pegasus, Predator, spionage-apps), gebruik je Sentinela op een computer: die controleert de iPhone via de back-up en Android via een kabel.",
  pc_btn:"Downloaden",pc_note:"Voor Windows en Mac.",
  codes_h:"Snelle codes: schakelt iemand je oproepen door?",codes_p:"Tik op een code om ze te bellen. Je telefoon toont of er doorschakelingen actief zijn.",
  c21:"Alle doorschakelingen",c62:"Bij onbereikbaar",c67:"Bij in gesprek",c61:"Bij geen antwoord",c002:"Alle doorschakelingen wissen",
  install_t:"Installeer Sentinela op je beginscherm",install_s:"Gratis, zonder app store.",install:"Installeren",ok:"Begrepen",
  ios:"Tik in Safari op de Deel-knop (het vierkant met een pijl, naast het adres — boven of onder) en dan op «Zet op beginscherm».",
  webview:"Je zit in Instagram, Facebook of TikTok, waar je geen apps kunt installeren. Tik op ⋯ of ⋮ en kies «Openen in browser» (Safari of Chrome). Tik dan op «Installeren».",
  other:"Kies in het browsermenu (⋮ of Delen) «App installeren» of «Toevoegen aan startscherm».",
  privacy:"🔒 Alles blijft op deze telefoon. Er wordt niets verzonden."}
};
const LANGS = Object.keys(UI);
const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

let lang = store.get("lang", null) || ((navigator.language || "en").slice(0, 2).toLowerCase());
if (!UI[lang]) lang = "en";
let D = null, filter = "all", sosCur = null;
const done = store.get("done", {});          // "vectorId:index" → true
const sosDone = store.get("sosDone", {});    // "accountId:index" → true
const u = k => UI[lang][k] || UI.en[k] || k;

// text with dialable codes (*#21#, ##002#…) turned into tap-to-call links
function withCodes(text) {
  const frag = document.createDocumentFragment(), re = /([*#]{1,2}\d{2,3}#)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    frag.append(text.slice(last, m.index));
    const a = el("a", "tel", m[1]); a.href = "tel:" + m[1].replace(/#/g, "%23"); frag.append(a);
    last = m.index + m[1].length;
  }
  frag.append(text.slice(last));
  return frag;
}

function progress() {
  let total = 0, n = 0;
  D.vectors.forEach(v => v.protect.forEach((_, i) => { total++; if (done[v.id + ":" + i]) n++; }));
  const pct = total ? Math.round(n * 100 / total) : 0;
  $("#ringFg").style.strokeDasharray = pct + " 100";
  $("#pct").textContent = pct + "%";
  $("#doneOf").textContent = u("done_of").replace("{a}", n).replace("{b}", total);
}

function renderChips() {
  const box = $("#chips"); box.textContent = "";
  ["all", "phone", "account", "home", "pc"].forEach(g => {
    if (g !== "all" && !D.vectors.some(v => v.g === g)) return;
    const b = el("button", "chip" + (filter === g ? " on" : ""), u(g === "all" ? "all" : "g_" + g));
    b.onclick = () => { filter = g; renderChips(); renderVectors(); };
    box.append(b);
  });
}

function renderVectors() {
  const box = $("#vecList"); box.textContent = "";
  D.vectors.filter(v => filter === "all" || v.g === filter).forEach(v => {
    const d = el("details", "vec"), s = el("summary");
    const cnt = v.protect.filter((_, i) => done[v.id + ":" + i]).length;
    const p = el("span", "vp" + (cnt === v.protect.length ? " full" : ""), cnt + "/" + v.protect.length);
    s.append(el("span", "vi", v.icon), el("span", "vn", v.name), p);
    const b = el("div", "vb");
    b.append(el("h4", null, u("how")), el("p", null, v.how), el("h4", null, u("signs")));
    const ul = el("ul"); v.signs.forEach(x => ul.append(el("li", null, x))); b.append(ul, el("h4", null, u("protect")));
    v.protect.forEach((t, i) => {
      const lab = el("label", "step"), cb = el("input"), sp = el("span");
      cb.type = "checkbox"; cb.checked = !!done[v.id + ":" + i]; sp.append(withCodes(t));
      cb.onchange = () => {
        if (cb.checked) done[v.id + ":" + i] = true; else delete done[v.id + ":" + i];
        store.set("done", done); progress();
        const c = v.protect.filter((_, j) => done[v.id + ":" + j]).length;
        p.textContent = c + "/" + v.protect.length; p.classList.toggle("full", c === v.protect.length);
      };
      lab.append(cb, sp); b.append(lab);
    });
    d.append(s, b); box.append(d);
  });
}

function renderSOS() {
  const grid = $("#sosGrid"); grid.textContent = "";
  D.sos.forEach(a => {
    const b = el("button", "tile" + (sosCur === a.id ? " on" : ""));
    b.append(el("i", null, a.icon), el("span", null, a.name));
    b.onclick = () => { sosCur = a.id; renderSOS(); $("#sosBox").scrollIntoView({ behavior: "smooth", block: "start" }); };
    grid.append(b);
  });
  const box = $("#sosBox"); box.textContent = "";
  const a = D.sos.find(x => x.id === sosCur); if (!a) return;
  const c = el("div", "card"); c.append(el("h3", null, a.icon + " " + a.name));
  if (a.links && a.links.length) {
    c.append(el("p", "mut small", u("official")));
    const l = el("div", "links");
    a.links.forEach(([t, href]) => { const x = el("a", null, t + " ↗"); x.href = href; x.target = "_blank"; x.rel = "noopener noreferrer"; l.append(x); });
    c.append(l);
  }
  c.append(el("p", "mut small", u("steps")));
  a.steps.forEach((t, i) => {
    const lab = el("label", "step"), cb = el("input"), sp = el("span");
    cb.type = "checkbox"; cb.checked = !!sosDone[a.id + ":" + i]; sp.append(withCodes(t));
    cb.onchange = () => { if (cb.checked) sosDone[a.id + ":" + i] = true; else delete sosDone[a.id + ":" + i]; store.set("sosDone", sosDone); };
    lab.append(cb, sp); c.append(lab);
  });
  box.append(c);
}

function renderStolen() {
  const S = D.stolen, box = $("#stolenBox"); box.textContent = "";
  box.append(el("h2", null, S.title), el("p", "mut", S.intro), el("div", "warn", S.warn), el("h3", null, S.find_h));
  const f = el("div", "find");
  S.find.forEach(([ic, name, href]) => {
    const a = el("a"); a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.append(el("i", null, ic), document.createTextNode(name), el("span", null, href.replace(/^https:\/\/(www\.)?/, "")));
    f.append(a);
  });
  box.append(f, el("p", "mut small", S.find_note));
  S.groups.forEach(([h, items]) => {
    const c = el("div", "card"); c.append(el("h3", null, h));
    items.forEach(([b, t]) => { const q = el("div", "q"); q.append(el("b", null, b), el("div", null, t)); c.append(q); });
    box.append(c);
  });
  const c = el("div", "card"); c.append(el("h3", null, S.imei_h), el("p", "mut", S.imei));
  const a = el("a", "tel", "*#06#"); a.href = "tel:*%2306%23"; c.append(a);
  box.append(c);
}

function renderCodes() {
  const box = $("#codes"); box.textContent = "";
  [["*#21#", "c21"], ["*#62#", "c62"], ["*#67#", "c67"], ["*#61#", "c61"], ["##002#", "c002"]].forEach(([code, k]) => {
    const a = el("a"); a.href = "tel:" + code.replace(/#/g, "%23");
    a.append(el("b", null, code), el("span", null, u(k))); box.append(a);
  });
}

function applyUI() {
  document.documentElement.lang = lang;
  $("#lang").value = lang;
  document.querySelectorAll("[data-i]").forEach(e => { const t = u(e.dataset.i); if (t) e.textContent = t; });
}

async function load(l) {
  lang = l; store.set("lang", l); applyUI();
  const r = await fetch("data/" + l + ".json");
  D = await r.json();
  renderChips(); renderVectors(); progress(); renderSOS(); renderStolen(); renderCodes();
}

// tabs (also via #sos, #stolen, #pc links)
function show(v) {
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("hide", s.id !== "v-" + v));
  document.querySelectorAll(".tabbar button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  scrollTo(0, 0);
}
document.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => { show(b.dataset.v); history.replaceState(null, "", "#" + b.dataset.v); });
$("#lang").onchange = e => load(e.target.value);

// ---- install (no app store): Android/Chrome prompt, iPhone instructions, in-app browsers → open in a real browser
let deferred = null;
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ua = navigator.userAgent;
const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const inApp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Line\//i.test(ua);
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; });
function sheet(text) { $("#modalText").textContent = text; $("#modal").classList.remove("hide"); }
$("#modalOk").onclick = () => $("#modal").classList.add("hide");
$("#modal").onclick = e => { if (e.target.id === "modal") $("#modal").classList.add("hide"); };
if (!standalone && !store.get("installClosed", false)) $("#install").classList.remove("hide");
$("#installX").onclick = () => { $("#install").classList.add("hide"); store.set("installClosed", true); };
$("#installBtn").onclick = async () => {
  if (inApp) return sheet(u("webview"));
  if (deferred) { deferred.prompt(); const c = await deferred.userChoice; deferred = null; if (c.outcome === "accepted") $("#install").classList.add("hide"); return; }
  sheet(isIOS ? u("ios") : u("other"));
};
// iPhone blocks tel: links containing * or # from web pages: copy the code and explain how to dial it
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (!a || !isIOS) return;
  const code = decodeURIComponent(a.getAttribute("href").slice(4));
  if (!/[*#]/.test(code)) return;
  e.preventDefault();
  try { navigator.clipboard.writeText(code); } catch (x) {}
  sheet(u("ios_code").replace(/\{c\}/g, code));
});
addEventListener("appinstalled", () => $("#install").classList.add("hide"));
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

const start = (location.hash || "").slice(1);
load(lang).then(() => { if (["prot", "sos", "stolen", "pc"].includes(start)) show(start); });
// arrived from the site's download button (?install=1): open the install help straight away
if (new URLSearchParams(location.search).has("install") && !standalone) {
  store.set("installClosed", false); $("#install").classList.remove("hide");
  if (inApp) sheet(u("webview")); else if (isIOS) sheet(u("ios"));
}
