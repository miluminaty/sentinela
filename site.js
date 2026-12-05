// Anti-clickjacking: GitHub Pages cannot send frame-ancestors, so refuse to be shown inside another site's frame.
if (window.top !== window.self) { try { window.top.location.replace(window.location.href); } catch (e) { document.documentElement.style.display = "none"; } }
// Sentinela website: language (auto + manual), buy / download links from config.js. No trackers, no cookies.
const T = {
pt: {
 nav_feat:"Funcionalidades", nav_plans:"Planos", nav_faq:"Perguntas", nav_dl:"Baixar",
 hero_h:"Foi espiado ou pirateado? Descubra — e descubra de onde veio o ataque.",
 hero_p:"O Sentinela analisa o seu computador, iPhone e Android como fazem os profissionais de segurança, explica tudo em linguagem simples e ajuda-o a proteger-se e a apresentar queixa.",
 cta_dl:"Baixar", cta_dl_short:"Baixar", cta_plans:"Ver planos",
 hero_note:"Windows 10 e 11 · Mac em breve · iPhone e Android analisados a partir do computador",
 trust1:"🔒 Tudo corre no seu computador — nada sobre si é enviado", trust2:"🧬 Listas de spyware da Amnistia Internacional, Citizen Lab e Kaspersky", trust3:"🌐 7 línguas",
 feat_h:"O que o Sentinela faz",
 f1t:"Análise profunda do computador", f1p:"Mais de 40 verificações: vírus, programas espiões, ferramentas de hackers, ligações a 30 000 servidores criminosos, truques para voltar depois de reiniciar, drivers e certificados maliciosos.",
 f2t:"iPhone: quem usou a câmara e o microfone", f2p:"Lê o Relatório de Privacidade do próprio iPhone, sem cabo (por QR code): hora exata de cada uso, todas as apps, servidores de espiões. Com cabo, procura Pegasus e Predator com a ferramenta da Amnistia Internacional.",
 f3t:"Android: apps espiãs escondidas", f3p:"Encontra apps espiãs conhecidas e novas: escondidas, instaladas fora da loja, com Acessibilidade ou poderes de administrador.",
 f4t:"O seu Wi-Fi e todos os aparelhos", f4p:"Quem está ligado à sua rede, aparelhos novos, câmaras e routers vulneráveis e ataques «homem no meio».",
 f5t:"Rastrear o atacante", f5p:"Para cada IP suspeito: país, cidade aproximada no mapa, fornecedor e contacto de denúncia — com relatório pronto para a polícia.",
 f6t:"Conta pirateada? Recupere-a", f6p:"16 contas (WhatsApp, iMessage, Instagram, Google, Apple, banco…): botões para as páginas oficiais, passos por ordem e um diário com a hora de cada medida.",
 f7t:"Todas as portas de entrada", f7p:"26 formas de ataque explicadas — incluindo os casos de 2025 e 2026 — com proteções para iPhone e Android.",
 f8t:"Vigilância em tempo real (PREMIUM)", f8p:"Alerta no ecrã quando aparece uma ferramenta de hacker, uma ligação suspeita ou um aparelho novo na rede.",
 f9t:"Palavras-passe roubadas", f9p:"Verifica se uma palavra-passe apareceu em fugas de dados — sem a enviar para a internet.",
 f10t:"Prova que funciona", f10p:"Autoteste com rastos reais de Pegasus, Predator e apps espiãs: veja com os seus olhos que os detetores funcionam.",
 how_h:"Como funciona", s1t:"Baixe e abra", s1p:"Um programa para Windows. Abre no seu navegador, mas tudo corre no seu computador.",
 s2t:"Analise", s2p:"Computador em 1 a 15 minutos. iPhone por QR code, Android por cabo.", s3t:"Proteja-se", s3p:"Passos simples para resolver, recuperar contas e, se for preciso, um relatório para a polícia.",
 plans_h:"Planos", plans_p:"Comece grátis. Pague só se precisar dos detalhes e das soluções.",
 p_free_n:"Grátis", free1:"Análise completa do computador", free2:"Nota de segurança e lista dos problemas", free3:"Guias: conta pirateada, portas de entrada, telemóvel roubado",
 once:"uma vez", month:"/mês", popular:"Recomendado", buy:"Comprar", soon:"Em breve",
 one1:"Tudo do plano grátis", one2:"Uma análise profunda com todos os detalhes e soluções", one3:"Rastreio do atacante e relatório para a polícia", one4:"1 computador",
 pro1:"Todos os detalhes, análises ilimitadas", pro2:"Vigilância em tempo real", pro3:"Histórico de 30 dias", pro4:"Rastreio do atacante e relatórios", pro5:"Até 3 computadores",
 prem_watch:"Vigilância diária em tempo real", prem1:"Tudo do PRO", prem2:"Histórico de 1 ano", prem3:"Até 10 computadores", prem4:"Apoio prioritário",
 prices_note:"Preços com IVA incluído. Pagamento seguro pelo Gumroad. As assinaturas cancelam-se a qualquer momento.",
 honest_h:"Sem promessas falsas",
 honest_p:"Nenhuma ferramenta garante 100% de deteção: um resultado limpo quer dizer «nenhum indício conhecido». A localização de um IP é aproximada e mostra a última máquina usada no ataque, não necessariamente a pessoa — só a polícia pode pedir ao fornecedor o nome do titular. Nenhum site consegue analisar o seu telemóvel: o Sentinela usa os relatórios que o próprio iPhone e Android fornecem.",
 faq_h:"Perguntas frequentes",
 q1:"Os meus dados são enviados para algum lado?", a1:"Não. A análise corre no seu computador. Só saem para a internet: as listas públicas de ameaças (que são descarregadas), o IP que decidir rastrear e os primeiros 5 caracteres da impressão digital de uma palavra-passe que quiser verificar — nunca a palavra-passe.",
 q2:"Garante que encontra tudo?", a2:"Nenhum produto honesto o pode garantir. O Sentinela usa as listas públicas mais completas (Amnistia Internacional, Citizen Lab, Kaspersky, abuse.ch) e também deteta comportamentos suspeitos de ameaças novas. Pode confirmá-lo com o autoteste.",
 q3:"Como analisa o meu iPhone?", a3:"Pelo Relatório de Privacidade das Apps que o próprio iPhone cria, enviado ao computador por QR code no mesmo Wi-Fi. Com cabo, analisa uma cópia de segurança com o MVT da Amnistia Internacional, a ferramenta que descobriu o Pegasus.",
 q4:"Preciso de saber de informática?", a4:"Não. Tudo é explicado em linguagem simples, passo a passo, em 7 línguas.",
 q5:"Posso cancelar ou pedir reembolso?", a5:"As assinaturas cancelam-se a qualquer momento e deixam de ser cobradas no mês seguinte. As condições de reembolso estão nos Termos de venda.",
 q6:"Funciona no Mac?", a6:"A versão para Mac está em testes e chega em breve.",
 dl_h:"Baixar o Sentinela", dl_p:"Grátis. Ative um plano a qualquer momento com a chave que recebe por e-mail depois da compra.",
 dl_req:"Windows 10 ou 11 (64 bits).", dl_soon:"O download estará disponível em breve.",
 dl_warn:"⚠️ Na primeira vez, o Windows pode mostrar «O Windows protegeu o computador», porque o Sentinela ainda não tem um certificado comercial. Clique em «Mais informações» › «Executar mesmo assim». Baixe sempre só deste site.",
 foot_priv:"Privacidade", foot_terms:"Termos de venda", foot_legal:"Aviso legal", foot_contact:"Contacto",
 foot_note:"O Sentinela não está associado à Apple, Google, Meta nem à Amnistia Internacional."
},
en: {
 nav_feat:"Features", nav_plans:"Plans", nav_faq:"FAQ", nav_dl:"Download",
 hero_h:"Spied on or hacked? Find out — and find out where the attack came from.",
 hero_p:"Sentinela checks your computer, iPhone and Android the way security professionals do, explains everything in plain language and helps you protect yourself and report it.",
 cta_dl:"Free download for Windows", cta_dl_short:"Download", cta_plans:"See plans",
 hero_note:"Windows 10 and 11 · Mac coming soon · iPhone and Android checked from your computer",
 trust1:"🔒 Everything runs on your computer — nothing about you is uploaded", trust2:"🧬 Spyware lists from Amnesty International, Citizen Lab and Kaspersky", trust3:"🌐 7 languages",
 feat_h:"What Sentinela does",
 f1t:"Deep computer scan", f1p:"40+ checks: viruses, spyware, hacker tools, connections to 30,000 criminal servers, tricks used to come back after a restart, malicious drivers and certificates.",
 f2t:"iPhone: who used the camera and microphone", f2p:"Reads the iPhone's own Privacy Report, cable-free (via QR code): the exact time of every use, every app, spy servers. With a cable, it looks for Pegasus and Predator with Amnesty International's tool.",
 f3t:"Android: hidden spy apps", f3p:"Finds known and new spy apps: hidden, installed outside the store, with Accessibility or admin powers.",
 f4t:"Your Wi-Fi and every device on it", f4p:"Who is on your network, new devices, vulnerable cameras and routers, and «man-in-the-middle» attacks.",
 f5t:"Trace the attacker", f5p:"For every suspicious IP: country, approximate city on a map, provider and abuse contact — plus a ready-made police report.",
 f6t:"Account hacked? Get it back", f6p:"16 accounts (WhatsApp, iMessage, Instagram, Google, Apple, bank…): buttons to the official pages, steps in order and a log with the time of every action.",
 f7t:"Every way in", f7p:"26 attack paths explained — including 2025 and 2026 cases — with protections for iPhone and Android.",
 f8t:"Real-time watch (PREMIUM)", f8p:"On-screen alert when a hacker tool, a suspicious connection or a new device on your network appears.",
 f9t:"Leaked passwords", f9p:"Checks whether a password appeared in data breaches — without sending it over the internet.",
 f10t:"Proof that it works", f10p:"Self-test with real traces of Pegasus, Predator and spy apps: see for yourself that the detectors work.",
 how_h:"How it works", s1t:"Download and open", s1p:"A Windows program. It opens in your browser, but everything runs on your computer.",
 s2t:"Scan", s2p:"Computer in 1 to 15 minutes. iPhone via QR code, Android via cable.", s3t:"Protect yourself", s3p:"Simple steps to fix things, recover accounts and, if needed, a report for the police.",
 plans_h:"Plans", plans_p:"Start for free. Pay only if you need the details and the fixes.",
 p_free_n:"Free", free1:"Full computer scan", free2:"Security score and list of problems", free3:"Guides: hacked account, ways in, stolen phone",
 once:"one-time", month:"/month", popular:"Recommended", buy:"Buy", soon:"Coming soon",
 one1:"Everything in Free", one2:"One deep scan with every detail and fix", one3:"Attacker trace and police report", one4:"1 computer",
 pro1:"All details, unlimited scans", pro2:"Real-time watch", pro3:"30-day history", pro4:"Attacker tracing and reports", pro5:"Up to 3 computers",
 prem_watch:"Daily real-time watch", prem1:"Everything in PRO", prem2:"1-year history", prem3:"Up to 10 computers", prem4:"Priority support",
 prices_note:"Prices include VAT. Secure payment via Gumroad. Subscriptions can be cancelled at any time.",
 honest_h:"No false promises",
 honest_p:"No tool can guarantee 100% detection: a clean result means «no known indicator». An IP's location is approximate and shows the last machine used in the attack, not necessarily the person — only the police can ask the provider for the subscriber's name. No website can scan your phone: Sentinela uses the reports the iPhone and Android themselves provide.",
 faq_h:"Frequently asked questions",
 q1:"Is my data sent anywhere?", a1:"No. The scan runs on your computer. The only things that go online: the public threat lists (downloaded), any IP you choose to trace, and the first 5 characters of the fingerprint of a password you want to check — never the password.",
 q2:"Does it guarantee it finds everything?", a2:"No honest product can. Sentinela uses the most complete public lists (Amnesty International, Citizen Lab, Kaspersky, abuse.ch) and also detects suspicious behaviour from new threats. You can check it with the self-test.",
 q3:"How does it check my iPhone?", a3:"Through the App Privacy Report the iPhone itself creates, sent to the computer via QR code on the same Wi-Fi. With a cable, it analyses a backup with Amnesty International's MVT, the tool that exposed Pegasus.",
 q4:"Do I need technical knowledge?", a4:"No. Everything is explained in plain language, step by step, in 7 languages.",
 q5:"Can I cancel or get a refund?", a5:"Subscriptions can be cancelled at any time and stop being charged the next month. Refund conditions are in the Terms of sale.",
 q6:"Does it work on Mac?", a6:"The Mac version is being tested and is coming soon.",
 dl_h:"Download Sentinela", dl_p:"Free. Activate a plan at any time with the key you receive by e-mail after purchase.",
 dl_req:"Windows 10 or 11 (64-bit).", dl_soon:"The download will be available soon.",
 dl_warn:"⚠️ The first time, Windows may show «Windows protected your PC» because Sentinela doesn't have a commercial certificate yet. Click «More info» › «Run anyway». Only ever download it from this website.",
 foot_priv:"Privacy", foot_terms:"Terms of sale", foot_legal:"Legal notice", foot_contact:"Contact",
 foot_note:"Sentinela is not affiliated with Apple, Google, Meta or Amnesty International."
},
es: {
 nav_feat:"Funciones", nav_plans:"Planes", nav_faq:"Preguntas", nav_dl:"Descargar",
 hero_h:"¿Le espían o le han pirateado? Descúbralo — y descubra de dónde vino el ataque.",
 hero_p:"Sentinela analiza su ordenador, iPhone y Android como lo hacen los profesionales de la seguridad, lo explica todo con palabras sencillas y le ayuda a protegerse y a denunciar.",
 cta_dl:"Descarga gratuita para Windows", cta_dl_short:"Descargar", cta_plans:"Ver planes",
 hero_note:"Windows 10 y 11 · Mac próximamente · iPhone y Android analizados desde el ordenador",
 trust1:"🔒 Todo funciona en su ordenador — no se envía nada sobre usted", trust2:"🧬 Listas de spyware de Amnistía Internacional, Citizen Lab y Kaspersky", trust3:"🌐 7 idiomas",
 feat_h:"Qué hace Sentinela",
 f1t:"Análisis profundo del ordenador", f1p:"Más de 40 comprobaciones: virus, programas espía, herramientas de hackers, conexiones a 30 000 servidores criminales, trucos para volver tras reiniciar, controladores y certificados maliciosos.",
 f2t:"iPhone: quién usó la cámara y el micrófono", f2p:"Lee el Informe de privacidad del propio iPhone, sin cable (por código QR): la hora exacta de cada uso, todas las apps, servidores espía. Con cable, busca Pegasus y Predator con la herramienta de Amnistía Internacional.",
 f3t:"Android: apps espía ocultas", f3p:"Encuentra apps espía conocidas y nuevas: ocultas, instaladas fuera de la tienda, con Accesibilidad o permisos de administrador.",
 f4t:"Su Wi-Fi y todos los aparatos", f4p:"Quién está conectado a su red, aparatos nuevos, cámaras y routers vulnerables y ataques de «intermediario».",
 f5t:"Rastrear al atacante", f5p:"Para cada IP sospechosa: país, ciudad aproximada en el mapa, proveedor y contacto de denuncia — con un informe listo para la policía.",
 f6t:"¿Cuenta pirateada? Recupérela", f6p:"16 cuentas (WhatsApp, iMessage, Instagram, Google, Apple, banco…): botones a las páginas oficiales, pasos en orden y un diario con la hora de cada medida.",
 f7t:"Todas las puertas de entrada", f7p:"26 formas de ataque explicadas — incluidos casos de 2025 y 2026 — con protecciones para iPhone y Android.",
 f8t:"Vigilancia en tiempo real (PREMIUM)", f8p:"Alerta en pantalla cuando aparece una herramienta de hacker, una conexión sospechosa o un aparato nuevo en la red.",
 f9t:"Contraseñas robadas", f9p:"Comprueba si una contraseña apareció en fugas de datos — sin enviarla por internet.",
 f10t:"Prueba de que funciona", f10p:"Autoprueba con rastros reales de Pegasus, Predator y apps espía: compruebe usted mismo que los detectores funcionan.",
 how_h:"Cómo funciona", s1t:"Descargue y abra", s1p:"Un programa para Windows. Se abre en su navegador, pero todo funciona en su ordenador.",
 s2t:"Analice", s2p:"Ordenador en 1 a 15 minutos. iPhone por código QR, Android por cable.", s3t:"Protéjase", s3p:"Pasos sencillos para resolver, recuperar cuentas y, si hace falta, un informe para la policía.",
 plans_h:"Planes", plans_p:"Empiece gratis. Pague solo si necesita los detalles y las soluciones.",
 p_free_n:"Gratis", free1:"Análisis completo del ordenador", free2:"Nota de seguridad y lista de problemas", free3:"Guías: cuenta pirateada, puertas de entrada, móvil robado",
 once:"pago único", month:"/mes", popular:"Recomendado", buy:"Comprar", soon:"Próximamente",
 one1:"Todo lo del plan gratis", one2:"Un análisis profundo con todos los detalles y soluciones", one3:"Rastreo del atacante e informe para la policía", one4:"1 ordenador",
 pro1:"Todos los detalles, análisis ilimitados", pro2:"Vigilancia en tiempo real", pro3:"Historial de 30 días", pro4:"Rastreo del atacante e informes", pro5:"Hasta 3 ordenadores",
 prem_watch:"Vigilancia diaria en tiempo real", prem1:"Todo lo del PRO", prem2:"Historial de 1 año", prem3:"Hasta 10 ordenadores", prem4:"Soporte prioritario",
 prices_note:"Precios con IVA incluido. Pago seguro con Gumroad. Las suscripciones se cancelan en cualquier momento.",
 honest_h:"Sin falsas promesas",
 honest_p:"Ninguna herramienta garantiza una detección del 100 %: un resultado limpio significa «ningún indicio conocido». La ubicación de una IP es aproximada y muestra la última máquina usada en el ataque, no necesariamente a la persona — solo la policía puede pedir al proveedor el nombre del titular. Ningún sitio web puede analizar su móvil: Sentinela usa los informes que el propio iPhone y Android proporcionan.",
 faq_h:"Preguntas frecuentes",
 q1:"¿Se envían mis datos a algún sitio?", a1:"No. El análisis se hace en su ordenador. Solo sale a internet: las listas públicas de amenazas (que se descargan), la IP que decida rastrear y los primeros 5 caracteres de la huella de una contraseña que quiera comprobar — nunca la contraseña.",
 q2:"¿Garantiza que lo encuentra todo?", a2:"Ningún producto honesto puede garantizarlo. Sentinela usa las listas públicas más completas (Amnistía Internacional, Citizen Lab, Kaspersky, abuse.ch) y también detecta comportamientos sospechosos de amenazas nuevas. Puede comprobarlo con la autoprueba.",
 q3:"¿Cómo analiza mi iPhone?", a3:"Con el Informe de privacidad de las apps que crea el propio iPhone, enviado al ordenador por código QR en la misma red Wi-Fi. Con cable, analiza una copia de seguridad con el MVT de Amnistía Internacional, la herramienta que descubrió Pegasus.",
 q4:"¿Necesito saber de informática?", a4:"No. Todo se explica con palabras sencillas, paso a paso, en 7 idiomas.",
 q5:"¿Puedo cancelar o pedir un reembolso?", a5:"Las suscripciones se cancelan en cualquier momento y dejan de cobrarse el mes siguiente. Las condiciones de reembolso están en los Términos de venta.",
 q6:"¿Funciona en Mac?", a6:"La versión para Mac está en pruebas y llegará pronto.",
 dl_h:"Descargar Sentinela", dl_p:"Gratis. Active un plan cuando quiera con la clave que recibe por correo tras la compra.",
 dl_req:"Windows 10 u 11 (64 bits).", dl_soon:"La descarga estará disponible pronto.",
 dl_warn:"⚠️ La primera vez, Windows puede mostrar «Windows protegió su PC» porque Sentinela aún no tiene un certificado comercial. Haga clic en «Más información» › «Ejecutar de todas formas». Descárguelo siempre solo desde este sitio.",
 foot_priv:"Privacidad", foot_terms:"Términos de venta", foot_legal:"Aviso legal", foot_contact:"Contacto",
 foot_note:"Sentinela no está asociado con Apple, Google, Meta ni Amnistía Internacional."
},
fr: {
 nav_feat:"Fonctions", nav_plans:"Offres", nav_faq:"Questions", nav_dl:"Télécharger",
 hero_h:"Espionné ou piraté ? Découvrez-le — et découvrez d'où vient l'attaque.",
 hero_p:"Sentinela analyse votre ordinateur, votre iPhone et votre Android comme le font les professionnels de la sécurité, explique tout simplement et vous aide à vous protéger et à porter plainte.",
 cta_dl:"Téléchargement gratuit pour Windows", cta_dl_short:"Télécharger", cta_plans:"Voir les offres",
 hero_note:"Windows 10 et 11 · Mac bientôt · iPhone et Android analysés depuis l'ordinateur",
 trust1:"🔒 Tout fonctionne sur votre ordinateur — rien vous concernant n'est envoyé", trust2:"🧬 Listes de logiciels espions d'Amnesty International, Citizen Lab et Kaspersky", trust3:"🌐 7 langues",
 feat_h:"Ce que fait Sentinela",
 f1t:"Analyse approfondie de l'ordinateur", f1p:"Plus de 40 vérifications : virus, logiciels espions, outils de pirates, connexions à 30 000 serveurs criminels, astuces pour revenir après un redémarrage, pilotes et certificats malveillants.",
 f2t:"iPhone : qui a utilisé la caméra et le micro", f2p:"Lit le Rapport de confidentialité de l'iPhone lui-même, sans câble (par QR code) : l'heure exacte de chaque utilisation, toutes les apps, les serveurs espions. Avec un câble, recherche Pegasus et Predator avec l'outil d'Amnesty International.",
 f3t:"Android : apps espionnes cachées", f3p:"Trouve les apps espionnes connues et nouvelles : cachées, installées hors du store, avec l'Accessibilité ou des droits d'administrateur.",
 f4t:"Votre Wi-Fi et tous les appareils", f4p:"Qui est connecté à votre réseau, nouveaux appareils, caméras et routeurs vulnérables, attaques « de l'homme du milieu ».",
 f5t:"Tracer l'attaquant", f5p:"Pour chaque IP suspecte : pays, ville approximative sur la carte, fournisseur et contact de signalement — avec un rapport prêt pour la police.",
 f6t:"Compte piraté ? Récupérez-le", f6p:"16 comptes (WhatsApp, iMessage, Instagram, Google, Apple, banque…) : boutons vers les pages officielles, étapes dans l'ordre et un journal avec l'heure de chaque mesure.",
 f7t:"Toutes les portes d'entrée", f7p:"26 façons d'attaquer expliquées — y compris des cas de 2025 et 2026 — avec des protections pour iPhone et Android.",
 f8t:"Surveillance en temps réel (PREMIUM)", f8p:"Alerte à l'écran dès qu'un outil de pirate, une connexion suspecte ou un nouvel appareil apparaît sur le réseau.",
 f9t:"Mots de passe volés", f9p:"Vérifie si un mot de passe figure dans des fuites de données — sans l'envoyer sur Internet.",
 f10t:"La preuve que ça marche", f10p:"Autotest avec de vraies traces de Pegasus, Predator et d'apps espionnes : constatez vous-même que les détecteurs fonctionnent.",
 how_h:"Comment ça marche", s1t:"Téléchargez et ouvrez", s1p:"Un programme pour Windows. Il s'ouvre dans votre navigateur, mais tout fonctionne sur votre ordinateur.",
 s2t:"Analysez", s2p:"Ordinateur en 1 à 15 minutes. iPhone par QR code, Android par câble.", s3t:"Protégez-vous", s3p:"Des étapes simples pour corriger, récupérer vos comptes et, si besoin, un rapport pour la police.",
 plans_h:"Offres", plans_p:"Commencez gratuitement. Payez seulement si vous avez besoin des détails et des solutions.",
 p_free_n:"Gratuit", free1:"Analyse complète de l'ordinateur", free2:"Note de sécurité et liste des problèmes", free3:"Guides : compte piraté, portes d'entrée, téléphone volé",
 once:"une fois", month:"/mois", popular:"Recommandé", buy:"Acheter", soon:"Bientôt",
 one1:"Tout le gratuit", one2:"Une analyse approfondie avec tous les détails et solutions", one3:"Traçage de l'attaquant et rapport pour la police", one4:"1 ordinateur",
 pro1:"Tous les détails, analyses illimitées", pro2:"Surveillance en temps réel", pro3:"Historique de 30 jours", pro4:"Traçage de l'attaquant et rapports", pro5:"Jusqu'à 3 ordinateurs",
 prem_watch:"Surveillance quotidienne en temps réel", prem1:"Tout le PRO", prem2:"Historique d'1 an", prem3:"Jusqu'à 10 ordinateurs", prem4:"Assistance prioritaire",
 prices_note:"Prix TVA comprise. Paiement sécurisé via Gumroad. Les abonnements sont résiliables à tout moment.",
 honest_h:"Pas de fausses promesses",
 honest_p:"Aucun outil ne garantit une détection à 100 % : un résultat propre signifie « aucun indice connu ». La localisation d'une IP est approximative et montre la dernière machine utilisée pour l'attaque, pas forcément la personne — seule la police peut demander au fournisseur le nom de l'abonné. Aucun site ne peut analyser votre téléphone : Sentinela utilise les rapports fournis par l'iPhone et l'Android eux-mêmes.",
 faq_h:"Questions fréquentes",
 q1:"Mes données sont-elles envoyées quelque part ?", a1:"Non. L'analyse se fait sur votre ordinateur. Seuls partent sur Internet : les listes publiques de menaces (téléchargées), l'IP que vous choisissez de tracer et les 5 premiers caractères de l'empreinte d'un mot de passe que vous voulez vérifier — jamais le mot de passe.",
 q2:"Garantit-il de tout trouver ?", a2:"Aucun produit honnête ne peut le garantir. Sentinela utilise les listes publiques les plus complètes (Amnesty International, Citizen Lab, Kaspersky, abuse.ch) et détecte aussi les comportements suspects des nouvelles menaces. Vous pouvez le vérifier avec l'autotest.",
 q3:"Comment analyse-t-il mon iPhone ?", a3:"Grâce au Rapport de confidentialité des apps créé par l'iPhone lui-même, envoyé à l'ordinateur par QR code sur le même Wi-Fi. Avec un câble, il analyse une sauvegarde avec le MVT d'Amnesty International, l'outil qui a révélé Pegasus.",
 q4:"Faut-il s'y connaître en informatique ?", a4:"Non. Tout est expliqué simplement, étape par étape, en 7 langues.",
 q5:"Puis-je résilier ou être remboursé ?", a5:"Les abonnements sont résiliables à tout moment et ne sont plus facturés le mois suivant. Les conditions de remboursement figurent dans les Conditions de vente.",
 q6:"Ça marche sur Mac ?", a6:"La version Mac est en test et arrive bientôt.",
 dl_h:"Télécharger Sentinela", dl_p:"Gratuit. Activez une offre quand vous voulez avec la clé reçue par e-mail après l'achat.",
 dl_req:"Windows 10 ou 11 (64 bits).", dl_soon:"Le téléchargement sera bientôt disponible.",
 dl_warn:"⚠️ La première fois, Windows peut afficher « Windows a protégé votre ordinateur » car Sentinela n'a pas encore de certificat commercial. Cliquez sur « Informations complémentaires » › « Exécuter quand même ». Téléchargez-le uniquement depuis ce site.",
 foot_priv:"Confidentialité", foot_terms:"Conditions de vente", foot_legal:"Mentions légales", foot_contact:"Contact",
 foot_note:"Sentinela n'est pas affilié à Apple, Google, Meta ni à Amnesty International."
},
de: {
 nav_feat:"Funktionen", nav_plans:"Tarife", nav_faq:"Fragen", nav_dl:"Herunterladen",
 hero_h:"Ausspioniert oder gehackt? Finden Sie es heraus — und woher der Angriff kam.",
 hero_p:"Sentinela prüft Ihren Computer, Ihr iPhone und Android wie Sicherheitsprofis, erklärt alles in einfacher Sprache und hilft Ihnen, sich zu schützen und Anzeige zu erstatten.",
 cta_dl:"Kostenlos für Windows herunterladen", cta_dl_short:"Herunterladen", cta_plans:"Tarife ansehen",
 hero_note:"Windows 10 und 11 · Mac bald verfügbar · iPhone und Android vom Computer aus geprüft",
 trust1:"🔒 Alles läuft auf Ihrem Computer — nichts über Sie wird hochgeladen", trust2:"🧬 Spyware-Listen von Amnesty International, Citizen Lab und Kaspersky", trust3:"🌐 7 Sprachen",
 feat_h:"Was Sentinela macht",
 f1t:"Gründliche Computerprüfung", f1p:"Über 40 Prüfungen: Viren, Spyware, Hacker-Tools, Verbindungen zu 30.000 kriminellen Servern, Tricks für die Rückkehr nach einem Neustart, schädliche Treiber und Zertifikate.",
 f2t:"iPhone: Wer hat Kamera und Mikrofon benutzt?", f2p:"Liest den Datenschutzbericht des iPhones selbst, ohne Kabel (per QR-Code): genaue Uhrzeit jeder Nutzung, alle Apps, Spionageserver. Mit Kabel sucht es nach Pegasus und Predator mit dem Tool von Amnesty International.",
 f3t:"Android: versteckte Spionage-Apps", f3p:"Findet bekannte und neue Spionage-Apps: versteckt, außerhalb des Stores installiert, mit Bedienungshilfen- oder Administratorrechten.",
 f4t:"Ihr WLAN und alle Geräte", f4p:"Wer in Ihrem Netz ist, neue Geräte, anfällige Kameras und Router sowie «Man-in-the-Middle»-Angriffe.",
 f5t:"Den Angreifer verfolgen", f5p:"Für jede verdächtige IP: Land, ungefähre Stadt auf der Karte, Anbieter und Missbrauchskontakt — mit fertigem Bericht für die Polizei.",
 f6t:"Konto gehackt? Holen Sie es zurück", f6p:"16 Konten (WhatsApp, iMessage, Instagram, Google, Apple, Bank…): Schaltflächen zu den offiziellen Seiten, Schritte der Reihe nach und ein Protokoll mit der Uhrzeit jeder Maßnahme.",
 f7t:"Alle Einfallstore", f7p:"26 Angriffswege erklärt — einschließlich Fällen aus 2025 und 2026 — mit Schutz für iPhone und Android.",
 f8t:"Echtzeit-Überwachung (PREMIUM)", f8p:"Warnung auf dem Bildschirm, wenn ein Hacker-Tool, eine verdächtige Verbindung oder ein neues Gerät im Netz auftaucht.",
 f9t:"Gestohlene Passwörter", f9p:"Prüft, ob ein Passwort in Datenlecks auftaucht — ohne es über das Internet zu senden.",
 f10t:"Der Beweis, dass es funktioniert", f10p:"Selbsttest mit echten Spuren von Pegasus, Predator und Spionage-Apps: Sehen Sie selbst, dass die Detektoren funktionieren.",
 how_h:"So funktioniert es", s1t:"Herunterladen und öffnen", s1p:"Ein Windows-Programm. Es öffnet sich im Browser, aber alles läuft auf Ihrem Computer.",
 s2t:"Prüfen", s2p:"Computer in 1 bis 15 Minuten. iPhone per QR-Code, Android per Kabel.", s3t:"Schützen Sie sich", s3p:"Einfache Schritte zur Behebung, Kontowiederherstellung und bei Bedarf ein Bericht für die Polizei.",
 plans_h:"Tarife", plans_p:"Starten Sie kostenlos. Zahlen Sie nur, wenn Sie die Details und Lösungen brauchen.",
 p_free_n:"Kostenlos", free1:"Vollständige Computerprüfung", free2:"Sicherheitsnote und Liste der Probleme", free3:"Ratgeber: gehacktes Konto, Einfallstore, gestohlenes Handy",
 once:"einmalig", month:"/Monat", popular:"Empfohlen", buy:"Kaufen", soon:"Bald verfügbar",
 one1:"Alles aus Kostenlos", one2:"Eine gründliche Prüfung mit allen Details und Lösungen", one3:"Verfolgung des Angreifers und Polizeibericht", one4:"1 Computer",
 pro1:"Alle Details, unbegrenzte Prüfungen", pro2:"Echtzeit-Überwachung", pro3:"30 Tage Verlauf", pro4:"Angreifer-Verfolgung und Berichte", pro5:"Bis zu 3 Computer",
 prem_watch:"Tägliche Echtzeit-Überwachung", prem1:"Alles aus PRO", prem2:"1 Jahr Verlauf", prem3:"Bis zu 10 Computer", prem4:"Bevorzugter Support",
 prices_note:"Preise inkl. MwSt. Sichere Zahlung über Gumroad. Abos jederzeit kündbar.",
 honest_h:"Keine falschen Versprechen",
 honest_p:"Kein Tool kann 100 % Erkennung garantieren: Ein sauberes Ergebnis bedeutet «kein bekannter Hinweis». Der Standort einer IP ist ungefähr und zeigt das letzte beim Angriff genutzte Gerät, nicht unbedingt die Person — nur die Polizei kann beim Anbieter den Namen des Inhabers erfragen. Keine Website kann Ihr Handy prüfen: Sentinela nutzt die Berichte, die iPhone und Android selbst liefern.",
 faq_h:"Häufige Fragen",
 q1:"Werden meine Daten irgendwohin gesendet?", a1:"Nein. Die Prüfung läuft auf Ihrem Computer. Online gehen nur: die öffentlichen Bedrohungslisten (heruntergeladen), eine IP, die Sie verfolgen möchten, und die ersten 5 Zeichen des Fingerabdrucks eines Passworts, das Sie prüfen — nie das Passwort.",
 q2:"Findet es garantiert alles?", a2:"Kein ehrliches Produkt kann das garantieren. Sentinela nutzt die umfassendsten öffentlichen Listen (Amnesty International, Citizen Lab, Kaspersky, abuse.ch) und erkennt auch verdächtiges Verhalten neuer Bedrohungen. Prüfen Sie es mit dem Selbsttest.",
 q3:"Wie prüft es mein iPhone?", a3:"Über den App-Datenschutzbericht, den das iPhone selbst erstellt, per QR-Code im selben WLAN an den Computer gesendet. Mit Kabel analysiert es ein Backup mit dem MVT von Amnesty International, dem Tool, das Pegasus aufgedeckt hat.",
 q4:"Brauche ich IT-Kenntnisse?", a4:"Nein. Alles wird einfach erklärt, Schritt für Schritt, in 7 Sprachen.",
 q5:"Kann ich kündigen oder eine Erstattung erhalten?", a5:"Abos sind jederzeit kündbar und werden ab dem Folgemonat nicht mehr berechnet. Die Erstattungsbedingungen stehen in den Verkaufsbedingungen.",
 q6:"Funktioniert es auf dem Mac?", a6:"Die Mac-Version wird getestet und kommt bald.",
 dl_h:"Sentinela herunterladen", dl_p:"Kostenlos. Aktivieren Sie jederzeit einen Tarif mit dem Schlüssel, den Sie nach dem Kauf per E-Mail erhalten.",
 dl_req:"Windows 10 oder 11 (64 Bit).", dl_soon:"Der Download ist bald verfügbar.",
 dl_warn:"⚠️ Beim ersten Mal zeigt Windows eventuell «Der Computer wurde durch Windows geschützt», weil Sentinela noch kein kommerzielles Zertifikat hat. Klicken Sie auf «Weitere Informationen» › «Trotzdem ausführen». Laden Sie es nur von dieser Website herunter.",
 foot_priv:"Datenschutz", foot_terms:"Verkaufsbedingungen", foot_legal:"Impressum", foot_contact:"Kontakt",
 foot_note:"Sentinela ist nicht mit Apple, Google, Meta oder Amnesty International verbunden."
},
it: {
 nav_feat:"Funzioni", nav_plans:"Piani", nav_faq:"Domande", nav_dl:"Scarica",
 hero_h:"Spiato o violato? Scoprilo — e scopri da dove è arrivato l'attacco.",
 hero_p:"Sentinela analizza computer, iPhone e Android come fanno i professionisti della sicurezza, spiega tutto in parole semplici e ti aiuta a proteggerti e a sporgere denuncia.",
 cta_dl:"Scarica gratis per Windows", cta_dl_short:"Scarica", cta_plans:"Vedi i piani",
 hero_note:"Windows 10 e 11 · Mac in arrivo · iPhone e Android analizzati dal computer",
 trust1:"🔒 Tutto funziona sul tuo computer — nulla su di te viene inviato", trust2:"🧬 Elenchi di spyware di Amnesty International, Citizen Lab e Kaspersky", trust3:"🌐 7 lingue",
 feat_h:"Cosa fa Sentinela",
 f1t:"Analisi approfondita del computer", f1p:"Oltre 40 controlli: virus, spyware, strumenti di hacker, connessioni a 30.000 server criminali, trucchi per tornare dopo un riavvio, driver e certificati dannosi.",
 f2t:"iPhone: chi ha usato fotocamera e microfono", f2p:"Legge il Resoconto privacy dell'iPhone stesso, senza cavo (con codice QR): l'ora esatta di ogni uso, tutte le app, i server spia. Con il cavo cerca Pegasus e Predator con lo strumento di Amnesty International.",
 f3t:"Android: app spia nascoste", f3p:"Trova app spia note e nuove: nascoste, installate fuori dallo store, con Accessibilità o permessi di amministratore.",
 f4t:"Il tuo Wi-Fi e tutti i dispositivi", f4p:"Chi è connesso alla tua rete, nuovi dispositivi, telecamere e router vulnerabili e attacchi «man-in-the-middle».",
 f5t:"Traccia l'attaccante", f5p:"Per ogni IP sospetto: paese, città approssimativa sulla mappa, fornitore e contatto per le segnalazioni — con un resoconto pronto per la polizia.",
 f6t:"Account violato? Recuperalo", f6p:"16 account (WhatsApp, iMessage, Instagram, Google, Apple, banca…): pulsanti verso le pagine ufficiali, passaggi in ordine e un diario con l'ora di ogni misura.",
 f7t:"Tutte le porte d'ingresso", f7p:"26 modi di attacco spiegati — compresi casi del 2025 e 2026 — con protezioni per iPhone e Android.",
 f8t:"Sorveglianza in tempo reale (PREMIUM)", f8p:"Avviso sullo schermo quando compare uno strumento di hacker, una connessione sospetta o un nuovo dispositivo nella rete.",
 f9t:"Password rubate", f9p:"Verifica se una password è comparsa in fughe di dati — senza inviarla su internet.",
 f10t:"La prova che funziona", f10p:"Autotest con tracce reali di Pegasus, Predator e app spia: verifica con i tuoi occhi che i rilevatori funzionano.",
 how_h:"Come funziona", s1t:"Scarica e apri", s1p:"Un programma per Windows. Si apre nel browser, ma tutto funziona sul tuo computer.",
 s2t:"Analizza", s2p:"Computer in 1–15 minuti. iPhone con codice QR, Android con cavo.", s3t:"Proteggiti", s3p:"Passaggi semplici per risolvere, recuperare gli account e, se serve, un resoconto per la polizia.",
 plans_h:"Piani", plans_p:"Inizia gratis. Paga solo se ti servono i dettagli e le soluzioni.",
 p_free_n:"Gratis", free1:"Analisi completa del computer", free2:"Voto di sicurezza ed elenco dei problemi", free3:"Guide: account violato, porte d'ingresso, telefono rubato",
 once:"una volta", month:"/mese", popular:"Consigliato", buy:"Acquista", soon:"In arrivo",
 one1:"Tutto del piano gratis", one2:"Un'analisi approfondita con tutti i dettagli e le soluzioni", one3:"Tracciamento dell'attaccante e resoconto per la polizia", one4:"1 computer",
 pro1:"Tutti i dettagli, analisi illimitate", pro2:"Sorveglianza in tempo reale", pro3:"Cronologia di 30 giorni", pro4:"Tracciamento dell'attaccante e resoconti", pro5:"Fino a 3 computer",
 prem_watch:"Sorveglianza quotidiana in tempo reale", prem1:"Tutto del PRO", prem2:"Cronologia di 1 anno", prem3:"Fino a 10 computer", prem4:"Assistenza prioritaria",
 prices_note:"Prezzi IVA inclusa. Pagamento sicuro con Gumroad. Gli abbonamenti si annullano in qualsiasi momento.",
 honest_h:"Nessuna falsa promessa",
 honest_p:"Nessuno strumento garantisce un rilevamento al 100%: un risultato pulito significa «nessun indizio noto». La posizione di un IP è approssimativa e mostra l'ultima macchina usata nell'attacco, non necessariamente la persona — solo la polizia può chiedere al fornitore il nome del titolare. Nessun sito può analizzare il tuo telefono: Sentinela usa i resoconti forniti dallo stesso iPhone e Android.",
 faq_h:"Domande frequenti",
 q1:"I miei dati vengono inviati da qualche parte?", a1:"No. L'analisi avviene sul tuo computer. Vanno su internet solo: gli elenchi pubblici delle minacce (scaricati), l'IP che decidi di tracciare e i primi 5 caratteri dell'impronta di una password che vuoi verificare — mai la password.",
 q2:"Garantisce di trovare tutto?", a2:"Nessun prodotto onesto può garantirlo. Sentinela usa gli elenchi pubblici più completi (Amnesty International, Citizen Lab, Kaspersky, abuse.ch) e rileva anche comportamenti sospetti di minacce nuove. Puoi verificarlo con l'autotest.",
 q3:"Come analizza il mio iPhone?", a3:"Con il Resoconto privacy app creato dallo stesso iPhone, inviato al computer con codice QR sulla stessa rete Wi-Fi. Con il cavo analizza un backup con l'MVT di Amnesty International, lo strumento che ha scoperto Pegasus.",
 q4:"Devo sapere di informatica?", a4:"No. Tutto è spiegato in parole semplici, passo dopo passo, in 7 lingue.",
 q5:"Posso annullare o chiedere un rimborso?", a5:"Gli abbonamenti si annullano in qualsiasi momento e non vengono più addebitati dal mese successivo. Le condizioni di rimborso sono nei Termini di vendita.",
 q6:"Funziona su Mac?", a6:"La versione per Mac è in prova e arriverà presto.",
 dl_h:"Scarica Sentinela", dl_p:"Gratis. Attiva un piano quando vuoi con la chiave che ricevi via e-mail dopo l'acquisto.",
 dl_req:"Windows 10 o 11 (64 bit).", dl_soon:"Il download sarà disponibile presto.",
 dl_warn:"⚠️ La prima volta Windows può mostrare «Windows ha protetto il PC» perché Sentinela non ha ancora un certificato commerciale. Clicca «Ulteriori informazioni» › «Esegui comunque». Scaricalo sempre e solo da questo sito.",
 foot_priv:"Privacy", foot_terms:"Termini di vendita", foot_legal:"Note legali", foot_contact:"Contatto",
 foot_note:"Sentinela non è affiliato ad Apple, Google, Meta né ad Amnesty International."
},
nl: {
 nav_feat:"Functies", nav_plans:"Abonnementen", nav_faq:"Vragen", nav_dl:"Downloaden",
 hero_h:"Bespioneerd of gehackt? Ontdek het — en ontdek waar de aanval vandaan kwam.",
 hero_p:"Sentinela controleert je computer, iPhone en Android zoals beveiligingsprofessionals dat doen, legt alles in gewone taal uit en helpt je jezelf te beschermen en aangifte te doen.",
 cta_dl:"Gratis downloaden voor Windows", cta_dl_short:"Downloaden", cta_plans:"Bekijk abonnementen",
 hero_note:"Windows 10 en 11 · Mac binnenkort · iPhone en Android gecontroleerd vanaf de computer",
 trust1:"🔒 Alles draait op je computer — er wordt niets over jou verstuurd", trust2:"🧬 Spywarelijsten van Amnesty International, Citizen Lab en Kaspersky", trust3:"🌐 7 talen",
 feat_h:"Wat Sentinela doet",
 f1t:"Grondige computercontrole", f1p:"Meer dan 40 controles: virussen, spyware, hackertools, verbindingen met 30.000 criminele servers, trucs om na een herstart terug te komen, schadelijke drivers en certificaten.",
 f2t:"iPhone: wie gebruikte de camera en microfoon", f2p:"Leest het privacyrapport van de iPhone zelf, zonder kabel (via QR-code): de exacte tijd van elk gebruik, alle apps, spionageservers. Met een kabel zoekt hij naar Pegasus en Predator met de tool van Amnesty International.",
 f3t:"Android: verborgen spionage-apps", f3p:"Vindt bekende en nieuwe spionage-apps: verborgen, buiten de store geïnstalleerd, met Toegankelijkheid of beheerdersrechten.",
 f4t:"Je wifi en alle apparaten", f4p:"Wie op je netwerk zit, nieuwe apparaten, kwetsbare camera's en routers en «man-in-the-middle»-aanvallen.",
 f5t:"De aanvaller traceren", f5p:"Voor elk verdacht IP: land, geschatte stad op de kaart, provider en misbruikcontact — met een kant-en-klaar rapport voor de politie.",
 f6t:"Account gehackt? Krijg het terug", f6p:"16 accounts (WhatsApp, iMessage, Instagram, Google, Apple, bank…): knoppen naar de officiële pagina's, stappen op volgorde en een logboek met het tijdstip van elke maatregel.",
 f7t:"Alle toegangswegen", f7p:"26 aanvalsroutes uitgelegd — inclusief gevallen uit 2025 en 2026 — met bescherming voor iPhone en Android.",
 f8t:"Realtime bewaking (PREMIUM)", f8p:"Melding op het scherm als er een hackertool, een verdachte verbinding of een nieuw apparaat op je netwerk opduikt.",
 f9t:"Gestolen wachtwoorden", f9p:"Controleert of een wachtwoord in datalekken voorkomt — zonder het via internet te versturen.",
 f10t:"Het bewijs dat het werkt", f10p:"Zelftest met echte sporen van Pegasus, Predator en spionage-apps: zie zelf dat de detectoren werken.",
 how_h:"Hoe het werkt", s1t:"Downloaden en openen", s1p:"Een Windows-programma. Het opent in je browser, maar alles draait op je computer.",
 s2t:"Controleren", s2p:"Computer in 1 tot 15 minuten. iPhone via QR-code, Android via kabel.", s3t:"Bescherm jezelf", s3p:"Eenvoudige stappen om het op te lossen, accounts terug te krijgen en zo nodig een rapport voor de politie.",
 plans_h:"Abonnementen", plans_p:"Begin gratis. Betaal alleen als je de details en oplossingen nodig hebt.",
 p_free_n:"Gratis", free1:"Volledige computercontrole", free2:"Veiligheidsscore en lijst met problemen", free3:"Gidsen: gehackt account, toegangswegen, gestolen telefoon",
 once:"eenmalig", month:"/maand", popular:"Aanbevolen", buy:"Kopen", soon:"Binnenkort",
 one1:"Alles van Gratis", one2:"Eén grondige controle met alle details en oplossingen", one3:"Tracering van de aanvaller en politierapport", one4:"1 computer",
 pro1:"Alle details, onbeperkt controleren", pro2:"Realtime bewaking", pro3:"30 dagen geschiedenis", pro4:"Tracering van aanvallers en rapporten", pro5:"Tot 3 computers",
 prem_watch:"Dagelijkse realtime bewaking", prem1:"Alles van PRO", prem2:"1 jaar geschiedenis", prem3:"Tot 10 computers", prem4:"Voorrang bij ondersteuning",
 prices_note:"Prijzen incl. btw. Veilig betalen via Gumroad. Abonnementen zijn op elk moment opzegbaar.",
 honest_h:"Geen valse beloftes",
 honest_p:"Geen enkele tool kan 100% detectie garanderen: een schoon resultaat betekent «geen bekende aanwijzing». De locatie van een IP is bij benadering en toont de laatste machine die bij de aanval is gebruikt, niet per se de persoon — alleen de politie kan de provider om de naam van de abonnee vragen. Geen website kan je telefoon controleren: Sentinela gebruikt de rapporten die de iPhone en Android zelf leveren.",
 faq_h:"Veelgestelde vragen",
 q1:"Worden mijn gegevens ergens naartoe gestuurd?", a1:"Nee. De controle draait op je computer. Alleen dit gaat online: de openbare dreigingslijsten (gedownload), een IP dat je wilt traceren en de eerste 5 tekens van de vingerafdruk van een wachtwoord dat je wilt controleren — nooit het wachtwoord.",
 q2:"Vindt hij gegarandeerd alles?", a2:"Geen eerlijk product kan dat garanderen. Sentinela gebruikt de meest complete openbare lijsten (Amnesty International, Citizen Lab, Kaspersky, abuse.ch) en detecteert ook verdacht gedrag van nieuwe dreigingen. Controleer het met de zelftest.",
 q3:"Hoe controleert hij mijn iPhone?", a3:"Via het App-privacyrapport dat de iPhone zelf maakt, via QR-code op dezelfde wifi naar de computer gestuurd. Met een kabel analyseert hij een back-up met de MVT van Amnesty International, de tool die Pegasus ontdekte.",
 q4:"Moet ik verstand hebben van computers?", a4:"Nee. Alles wordt in gewone taal uitgelegd, stap voor stap, in 7 talen.",
 q5:"Kan ik opzeggen of mijn geld terugkrijgen?", a5:"Abonnementen zijn op elk moment opzegbaar en worden vanaf de volgende maand niet meer in rekening gebracht. De terugbetalingsvoorwaarden staan in de verkoopvoorwaarden.",
 q6:"Werkt het op een Mac?", a6:"De Mac-versie wordt getest en komt binnenkort.",
 dl_h:"Sentinela downloaden", dl_p:"Gratis. Activeer wanneer je wilt een abonnement met de sleutel die je na aankoop per e-mail krijgt.",
 dl_req:"Windows 10 of 11 (64-bit).", dl_soon:"De download is binnenkort beschikbaar.",
 dl_warn:"⚠️ De eerste keer kan Windows «Uw pc is beveiligd door Windows» tonen, omdat Sentinela nog geen commercieel certificaat heeft. Klik op «Meer informatie» › «Toch uitvoeren». Download het alleen van deze website.",
 foot_priv:"Privacy", foot_terms:"Verkoopvoorwaarden", foot_legal:"Juridische informatie", foot_contact:"Contact",
 foot_note:"Sentinela is niet verbonden aan Apple, Google, Meta of Amnesty International."
}
};
const LANGS = Object.keys(T);
// "See what you get" section (app screenshots) + free-sample line in the free plan.
const EXTRA = {
pt: {see_h:"Veja o que recebe — grátis",
 see_p:"Analise o computador sem pagar nada. O problema mais grave aparece completo, com o passo a passo para resolver. Os outros detalhes abrem-se com um plano, só se quiser.",
 see_c2:"✅ O problema mais grave, completo e grátis", see_c1:"🔒 O resto abre-se quando quiser — pagamento único ou mensal",
 see_demo:"Imagens da app com dados de demonstração.", free4:"O problema mais grave explicado por completo, com a solução"},
en: {see_h:"See what you get — free",
 see_p:"Scan your computer without paying anything. The most serious problem is shown in full, with step-by-step instructions to fix it. The other details unlock with a plan, only if you want.",
 see_c2:"✅ The most serious problem, in full and free", see_c1:"🔒 Unlock the rest whenever you want — one-time or monthly",
 see_demo:"App screenshots with demo data.", free4:"The most serious problem fully explained, with the fix"},
es: {see_h:"Vea lo que recibe — gratis",
 see_p:"Analice su ordenador sin pagar nada. El problema más grave aparece completo, con el paso a paso para resolverlo. Los demás detalles se desbloquean con un plan, solo si lo desea.",
 see_c2:"✅ El problema más grave, completo y gratis", see_c1:"🔒 El resto se desbloquea cuando quiera — pago único o mensual",
 see_demo:"Imágenes de la app con datos de demostración.", free4:"El problema más grave explicado por completo, con la solución"},
fr: {see_h:"Voyez ce que vous obtenez — gratuitement",
 see_p:"Analysez votre ordinateur sans rien payer. Le problème le plus grave s'affiche en entier, avec la solution étape par étape. Les autres détails se débloquent avec une offre, seulement si vous le souhaitez.",
 see_c2:"✅ Le problème le plus grave, complet et gratuit", see_c1:"🔒 Le reste se débloque quand vous voulez — paiement unique ou mensuel",
 see_demo:"Captures de l'application avec des données de démonstration.", free4:"Le problème le plus grave expliqué en entier, avec la solution"},
de: {see_h:"Sehen Sie, was Sie bekommen — kostenlos",
 see_p:"Prüfen Sie Ihren Computer, ohne etwas zu bezahlen. Das schwerwiegendste Problem wird vollständig angezeigt, mit einer Schritt-für-Schritt-Lösung. Die übrigen Details schalten Sie mit einem Tarif frei — nur wenn Sie möchten.",
 see_c2:"✅ Das schwerwiegendste Problem, vollständig und kostenlos", see_c1:"🔒 Den Rest schalten Sie frei, wann Sie wollen — einmalig oder monatlich",
 see_demo:"Bilder der App mit Demo-Daten.", free4:"Das schwerwiegendste Problem vollständig erklärt, mit Lösung"},
it: {see_h:"Guardi cosa riceve — gratis",
 see_p:"Analizzi il computer senza pagare nulla. Il problema più grave appare completo, con la soluzione passo dopo passo. Gli altri dettagli si sbloccano con un piano, solo se lo desidera.",
 see_c2:"✅ Il problema più grave, completo e gratis", see_c1:"🔒 Il resto si sblocca quando vuole — pagamento unico o mensile",
 see_demo:"Immagini dell'app con dati dimostrativi.", free4:"Il problema più grave spiegato per intero, con la soluzione"},
nl: {see_h:"Zie wat u krijgt — gratis",
 see_p:"Scan uw computer zonder iets te betalen. Het ernstigste probleem wordt volledig getoond, met de oplossing stap voor stap. De andere details ontgrendelt u met een abonnement, alleen als u dat wilt.",
 see_c2:"✅ Het ernstigste probleem, volledig en gratis", see_c1:"🔒 De rest ontgrendelt u wanneer u wilt — eenmalig of per maand",
 see_demo:"Afbeeldingen van de app met demogegevens.", free4:"Het ernstigste probleem volledig uitgelegd, met de oplossing"},
};
for (const l of LANGS) Object.assign(T[l], EXTRA[l] || {});
// Every device: Windows, Mac and a phone web app (no app store)
const EXTRA2 = {
pt:{cta_dl:"Baixar", cta_phone:"Baixar", hero_note:"Windows · Mac · iPhone e Android",
 s1p:"Uma app para Windows e Mac, e uma versão para o telemóvel que se instala a partir deste site. Tudo corre no seu aparelho.",
 q6:"Funciona no Mac e no telemóvel?", a6:"Sim. A versão para Mac é nova (beta): se algo não funcionar, diga-nos. No iPhone e no Android, a app instala-se a partir deste site, sem loja de apps. A análise a fundo do telemóvel faz-se ligando-o ao computador.",
 dl_other:"Outros aparelhos:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Mac Intel", os_phone:"iPhone e Android",
 req_mac:"macOS 11 ou mais recente · beta", req_phone:"iPhone e Android · grátis · sem loja de apps",
 warn_mac:"⚠️ Na primeira vez, o Mac pode dizer que não consegue verificar o programador, porque o Sentinela ainda não tem um certificado da Apple. Abra Definições do Sistema › Privacidade e Segurança e clique em «Abrir mesmo assim». Baixe sempre só deste site.",
 warn_phone:"Abra a página e toque em «Instalar»: o ícone do Sentinela fica no ecrã principal, como uma app. A análise a fundo do telemóvel (espiões como o Pegasus) faz-se no computador."},
en:{cta_dl:"Download", cta_phone:"Download", hero_note:"Windows · Mac · iPhone and Android",
 s1p:"An app for Windows and Mac, plus a phone version you install from this site. Everything runs on your device.",
 q6:"Does it work on Mac and on phones?", a6:"Yes. The Mac version is new (beta): if something doesn't work, tell us. On iPhone and Android, the app installs from this site, with no app store. The in-depth phone check is done by connecting the phone to a computer.",
 dl_other:"Other devices:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Intel Mac", os_phone:"iPhone and Android",
 req_mac:"macOS 11 or later · beta", req_phone:"iPhone and Android · free · no app store",
 warn_mac:"⚠️ The first time, your Mac may say it can't verify the developer, because Sentinela doesn't have an Apple certificate yet. Open System Settings › Privacy & Security and click «Open Anyway». Only ever download from this site.",
 warn_phone:"Open the page and tap «Install»: the Sentinela icon goes on your home screen, like an app. The in-depth phone check (spyware such as Pegasus) is done on a computer."},
es:{cta_dl:"Descargar", cta_phone:"Descargar", hero_note:"Windows · Mac · iPhone y Android",
 s1p:"Una app para Windows y Mac, y una versión para el móvil que se instala desde este sitio. Todo funciona en su aparato.",
 q6:"¿Funciona en Mac y en el móvil?", a6:"Sí. La versión para Mac es nueva (beta): si algo no funciona, díganoslo. En iPhone y Android, la app se instala desde este sitio, sin tienda de apps. El análisis a fondo del móvil se hace conectándolo al ordenador.",
 dl_other:"Otros aparatos:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Mac Intel", os_phone:"iPhone y Android",
 req_mac:"macOS 11 o posterior · beta", req_phone:"iPhone y Android · gratis · sin tienda de apps",
 warn_mac:"⚠️ La primera vez, el Mac puede decir que no puede verificar al desarrollador, porque Sentinela aún no tiene un certificado de Apple. Abra Ajustes del Sistema › Privacidad y seguridad y haga clic en «Abrir igualmente». Descargue siempre solo desde este sitio.",
 warn_phone:"Abra la página y toque «Instalar»: el icono de Sentinela queda en la pantalla de inicio, como una app. El análisis a fondo del móvil (espías como Pegasus) se hace en el ordenador."},
fr:{cta_dl:"Télécharger", cta_phone:"Télécharger", hero_note:"Windows · Mac · iPhone et Android",
 s1p:"Une app pour Windows et Mac, et une version pour le téléphone qui s'installe depuis ce site. Tout fonctionne sur votre appareil.",
 q6:"Ça marche sur Mac et sur téléphone ?", a6:"Oui. La version Mac est nouvelle (bêta) : si quelque chose ne marche pas, dites-le-nous. Sur iPhone et Android, l'app s'installe depuis ce site, sans magasin d'apps. L'analyse approfondie du téléphone se fait en le branchant à un ordinateur.",
 dl_other:"Autres appareils :", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Mac Intel", os_phone:"iPhone et Android",
 req_mac:"macOS 11 ou plus récent · bêta", req_phone:"iPhone et Android · gratuit · sans magasin d'apps",
 warn_mac:"⚠️ La première fois, le Mac peut dire qu'il ne peut pas vérifier le développeur, car Sentinela n'a pas encore de certificat Apple. Ouvrez Réglages Système › Confidentialité et sécurité et cliquez sur «Ouvrir quand même». Téléchargez toujours uniquement depuis ce site.",
 warn_phone:"Ouvrez la page et touchez «Installer» : l'icône de Sentinela s'ajoute à l'écran d'accueil, comme une app. L'analyse approfondie du téléphone (espions comme Pegasus) se fait sur ordinateur."},
de:{cta_dl:"Herunterladen", cta_phone:"Herunterladen", hero_note:"Windows · Mac · iPhone und Android",
 s1p:"Eine App für Windows und Mac, dazu eine Handy-Version, die Sie von dieser Website installieren. Alles läuft auf Ihrem Gerät.",
 q6:"Funktioniert es auf dem Mac und auf dem Handy?", a6:"Ja. Die Mac-Version ist neu (Beta): Wenn etwas nicht funktioniert, sagen Sie es uns. Auf iPhone und Android wird die App von dieser Website installiert, ohne App-Store. Die gründliche Handy-Prüfung erfolgt, indem Sie das Handy mit einem Computer verbinden.",
 dl_other:"Andere Geräte:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Intel-Mac", os_phone:"iPhone und Android",
 req_mac:"macOS 11 oder neuer · Beta", req_phone:"iPhone und Android · kostenlos · ohne App-Store",
 warn_mac:"⚠️ Beim ersten Mal meldet der Mac eventuell, dass der Entwickler nicht überprüft werden kann, weil Sentinela noch kein Apple-Zertifikat hat. Öffnen Sie Systemeinstellungen › Datenschutz & Sicherheit und klicken Sie auf «Dennoch öffnen». Laden Sie nur von dieser Website herunter.",
 warn_phone:"Öffnen Sie die Seite und tippen Sie auf «Installieren»: Das Sentinela-Symbol erscheint auf dem Startbildschirm, wie eine App. Die gründliche Handy-Prüfung (Spionagesoftware wie Pegasus) erfolgt am Computer."},
it:{cta_dl:"Scarica", cta_phone:"Scarica", hero_note:"Windows · Mac · iPhone e Android",
 s1p:"Un'app per Windows e Mac, più una versione per il telefono che si installa da questo sito. Tutto funziona sul tuo dispositivo.",
 q6:"Funziona su Mac e sul telefono?", a6:"Sì. La versione per Mac è nuova (beta): se qualcosa non funziona, diccelo. Su iPhone e Android, l'app si installa da questo sito, senza app store. L'analisi approfondita del telefono si fa collegandolo a un computer.",
 dl_other:"Altri dispositivi:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Mac Intel", os_phone:"iPhone e Android",
 req_mac:"macOS 11 o successivo · beta", req_phone:"iPhone e Android · gratis · senza app store",
 warn_mac:"⚠️ La prima volta, il Mac può dire che non riesce a verificare lo sviluppatore, perché Sentinela non ha ancora un certificato Apple. Apri Impostazioni di Sistema › Privacy e sicurezza e clicca «Apri comunque». Scarica sempre solo da questo sito.",
 warn_phone:"Apri la pagina e tocca «Installa»: l'icona di Sentinela va nella schermata Home, come un'app. L'analisi approfondita del telefono (spyware come Pegasus) si fa sul computer."},
nl:{cta_dl:"Downloaden", cta_phone:"Downloaden", hero_note:"Windows · Mac · iPhone en Android",
 s1p:"Een app voor Windows en Mac, plus een telefoonversie die je vanaf deze site installeert. Alles draait op je eigen toestel.",
 q6:"Werkt het op een Mac en op de telefoon?", a6:"Ja. De Mac-versie is nieuw (bèta): als iets niet werkt, laat het ons weten. Op iPhone en Android installeer je de app vanaf deze site, zonder app store. De grondige telefooncontrole gebeurt door de telefoon op een computer aan te sluiten.",
 dl_other:"Andere toestellen:", os_win:"Windows", os_mac:"Mac (Apple M1–M4)", os_intel:"Intel-Mac", os_phone:"iPhone en Android",
 req_mac:"macOS 11 of nieuwer · bèta", req_phone:"iPhone en Android · gratis · zonder app store",
 warn_mac:"⚠️ De eerste keer kan je Mac zeggen dat de ontwikkelaar niet geverifieerd kan worden, omdat Sentinela nog geen Apple-certificaat heeft. Open Systeeminstellingen › Privacy en beveiliging en klik op «Toch openen». Download alleen vanaf deze site.",
 warn_phone:"Open de pagina en tik op «Installeren»: het Sentinela-icoon komt op je beginscherm, zoals een app. De grondige telefooncontrole (spyware zoals Pegasus) gebeurt op een computer."}
};
for (const l of LANGS) Object.assign(T[l], EXTRA2[l] || {});

// which device is visiting: decides the main download button
function device() {
  const ua = navigator.userAgent || "", pf = navigator.platform || "";
  if (/iPhone|iPad|iPod|Android/i.test(ua) || (pf === "MacIntel" && navigator.maxTouchPoints > 1)) return "phone";
  if (/Mac/i.test(pf) || /Macintosh/i.test(ua)) return "mac";
  return "win";
}
const DEVICE = device();

function pickLang(){
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS.includes(q)) return q;
  try { const s = localStorage.getItem("sentinela_lang"); if (s && LANGS.includes(s)) return s; } catch (e) {}
  for (const l of (navigator.languages || [navigator.language || "en"])) {
    const c = String(l).slice(0, 2).toLowerCase(); if (LANGS.includes(c)) return c;
  }
  return "en";
}
function apply(lang){
  const d = T[lang] || T.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { const k = el.dataset.i; if (d[k] != null) el.textContent = d[k]; });
  document.querySelectorAll("img[data-shot]").forEach(i => { i.src = "img/app_" + lang + "_" + i.dataset.shot + ".jpg"; });
  const sel = document.getElementById("lang"); if (sel) sel.value = lang;
  const S = window.SITE || {};
  // buy buttons: Gumroad links from config.js, or "coming soon"
  document.querySelectorAll(".buy").forEach(b => {
    const url = (S.buy || {})[b.dataset.plan];
    if (url) { b.href = url; b.target = "_blank"; b.rel = "noopener"; b.classList.remove("off"); b.textContent = d.buy; }
    else { b.removeAttribute("href"); b.classList.add("off"); b.textContent = d.soon; }
  });
  // download: main button for the visitor's device, the other devices listed underneath
  const URLS = { win: S.download_url, mac: S.mac_url, intel: S.mac_intel_url, phone: S.mobile_url };
  const dl = document.getElementById("dlBtn");
  if (dl) {
    const url = URLS[DEVICE];
    if (url) { dl.href = url; dl.classList.remove("off"); dl.textContent = DEVICE === "phone" ? d.cta_phone : d.cta_dl; }
    else { dl.removeAttribute("href"); dl.classList.add("off"); dl.textContent = d.dl_soon; }
  }
  const info = document.getElementById("dlInfo");
  if (info) info.textContent = DEVICE === "phone" ? d.req_phone : DEVICE === "mac" ? d.req_mac + (S.version ? " · v" + S.version : "")
    : d.dl_req + (S.download_size ? " · " + S.download_size : "") + (S.version ? " · v" + S.version : "");
  const warn = document.getElementById("dlWarn");
  if (warn) warn.textContent = DEVICE === "phone" ? d.warn_phone : DEVICE === "mac" ? d.warn_mac : d.dl_warn;
  document.querySelectorAll("#dlOthers a[data-os]").forEach(a => {
    const os = a.dataset.os, url = URLS[os];
    a.textContent = d["os_" + os];
    a.classList.toggle("hide", !url || os === DEVICE);
    if (url) a.href = url;
  });
  if (DEVICE === "phone" && URLS.phone) {
    const inst = URLS.phone + (URLS.phone.includes("?") ? "&" : "?") + "install=1";
    if (dl) dl.href = inst;
    document.querySelectorAll('a[href="#download"]').forEach(a => { a.href = inst; });
  }
  document.querySelectorAll("[data-dev]").forEach(e => e.classList.toggle("hide", e.dataset.dev !== DEVICE));
  const mail = document.getElementById("mail");
  if (mail) { if (S.support_email) mail.href = "mailto:" + S.support_email; else mail.style.display = "none"; }
}
let LANG = pickLang();
apply(LANG);
document.getElementById("lang")?.addEventListener("change", e => {
  LANG = e.target.value; try { localStorage.setItem("sentinela_lang", LANG); } catch (err) {} apply(LANG);
});

// gentle entrance for the app screenshots (CSS does nothing without the "js" class)
(function () {
  const figs = document.querySelectorAll(".shots figure");
  if (!("IntersectionObserver" in window) || !figs.length) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  figs.forEach(f => io.observe(f));
})();
