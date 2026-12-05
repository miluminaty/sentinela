// Sentinela on the phone: guided check-up + real-time protection (encrypted DNS that blocks known bad servers).
// Honest by design: no web app (and no iPhone app) can see inside the phone. The check-up walks the person through
// the phone's OWN settings; the protection is Quad9 DNS (free, non-profit), set up by the person.
// Everything stays on the phone (localStorage). Uses helpers from m.js: $, el, store, withCodes, lang.
"use strict";
const DNS_HOST = "dns.quad9.net";
const QUAD9_OFFICIAL = "https://docs.quad9.net/assets/mobileconfig/Quad9_Secured_DNS_over_HTTPS_20260119.mobileconfig";
async function copyText(text, btn, okLabel, label) {
  try { await navigator.clipboard.writeText(text); } catch (e) {
    const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select();
    try { document.execCommand("copy"); } catch (x) {} t.remove();
  }
  btn.textContent = okLabel; setTimeout(() => { btn.textContent = label; }, 4000);
}
const CK = {
pt:{tab:"Check-up",h:"Check-up do telemóvel",p:"Responda às perguntas olhando para as definições do seu telemóvel. No fim vê o que está bem e o que corrigir. Demora 5 minutos.",
 rt_h:"🛡️ Proteção em tempo real",rt_p:"Bloqueia na hora as ligações do telemóvel a servidores conhecidos de espiões, burlas e vírus — em todas as apps, no Wi-Fi e nos dados móveis. As ligações ficam encriptadas: a rede Wi-Fi onde está não consegue ver nem desviar os sites que visita.",
 rt_btn:"Ativar proteção",rt_ios:["Toque em «Ativar proteção» e depois em «Permitir».","Abra Definições › «Perfil descarregado» (no topo) › Instalar.","Em Definições › Geral › VPN e gestão de dispositivos › DNS, escolha «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Se o iPhone mostrar «Transferir» em vez de «Permitir»: toque em Transferir, abra a app Ficheiros › Transferências e toque em «sentinela-dns». Depois siga o passo 2.",
 rt_safari:"⚠️ A proteção só se instala pelo Safari (não funciona dentro da app no ecrã principal, no Chrome nem no Instagram/Facebook). Toque em «Copiar link», abra o Safari, cole o link na barra de endereço e toque em Ir.",rt_copylink:"Copiar link",rt_linkok:"Link copiado ✓ — agora abra o Safari e cole-o",rt_official:"Alternativa: perfil oficial do Quad9",
 rt_and:["Abra Definições › Ligações (ou «Rede e Internet») › Mais definições › DNS privado.","Escolha «Nome do anfitrião do fornecedor de DNS privado».","Cole dns.quad9.net (botão em baixo) e toque em Guardar."],
 rt_copy:"Copiar dns.quad9.net",rt_copied:"Copiado ✓",rt_done:"Já ativei a proteção",
 rt_note:"Usa o Quad9, um serviço de segurança gratuito e sem fins lucrativos (Suíça) que não guarda o seu IP. Bloqueia servidores já conhecidos como perigosos; não vê dentro das apps e não esconde o seu IP (não é uma VPN de anonimato). Pode retirá-la quando quiser.",
 ios:"iPhone",android:"Android",yes:"Sim",no:"Não",where:"Onde ver:",fix:"O que fazer:",acc:"Contas e banco",
 res_h:"Resultado",res_ok:"✅ Nenhum sinal de alarme nestas verificações.",res_bad:"⚠️ {n} ponto(s) para corrigir:",res_wait:"Responda a todas as perguntas para ver o resultado ({a} de {b}).",
 res_note:"Nenhuma verificação garante 100%. Para procurar espiões a sério (Pegasus, Predator), faça a análise completa no computador.",reset:"Recomeçar",
 safer_h:"O que fica mais seguro",safer:["🌐 Ligações: servidores perigosos bloqueados na hora e DNS encriptado.","🏦 Banco: com as notificações do banco ligadas, é avisado no momento de cada pagamento ou acesso.","🔐 Contas: verificação em dois passos e alertas de início de sessão.","📞 Chamadas: desvios escondidos detetados com *#21#.","📱 Telemóvel: perfis, apps e aparelhos estranhos encontrados e removidos."],
 safer_note:"O Sentinela não entra nas suas contas nem no seu banco: quem o avisa é o próprio banco e cada serviço. Nada sai deste telemóvel.",
 q:{ios:[
  ["Há algum perfil ou gestão de dispositivo que não reconhece?","Definições › Geral › VPN e gestão de dispositivos (o «Sentinela DNS» é a sua proteção — é normal).","Toque no perfil › Remover perfil. Se o telemóvel é da empresa, pergunte primeiro à empresa."],
  ["Há algum aparelho que não reconhece na sua conta Apple?","Definições › [o seu nome] › desça até à lista de aparelhos.","Toque no aparelho › Remover da conta. Depois mude a palavra-passe da conta Apple."],
  ["Alguém que não devia vê a sua localização ou dados partilhados?","Definições › Privacidade e segurança › Verificação de segurança.","Pare a partilha com essa pessoa ou use «Reposição de emergência»."],
  ["Há apps que não se lembra de ter instalado?","No ecrã principal, deslize até ao fim: Biblioteca de apps (lista A–Z).","Mantenha o dedo na app › Apagar app."],
  ["O telemóvel aquece, gasta bateria ou dados sem razão, ou o ponto verde/laranja aparece sem estar a usar a câmara ou o micro?","Definições › Bateria e Definições › Dados móveis.","Veja que app gasta mais e apague as que não conhece. Se continuar, faça a análise completa no computador."],
  ["Há uma atualização do iOS à espera?","Definições › Geral › Atualização de software.","Instale-a já: as atualizações fecham as falhas que os espiões usam."],
  ["A autenticação de dois fatores da conta Apple está desligada?","Definições › [o seu nome] › Início de sessão e segurança.","Ative-a: sem o seu telemóvel, ninguém entra na conta."]],
 android:[
  ["Há alguma app de administração do dispositivo que não reconhece?","Definições › Segurança › Mais definições › Apps de administração do dispositivo.","Desative-a e depois desinstale a app."],
  ["Alguma app desconhecida tem acesso à Acessibilidade?","Definições › Acessibilidade › Apps instaladas.","Desligue o acesso e desinstale a app: é o truque mais usado pelas apps espiãs."],
  ["Alguma app tem autorização para instalar apps desconhecidas?","Definições › Apps › Acesso especial › Instalar apps desconhecidas.","Desligue para todas as apps que não usa de propósito para isso."],
  ["O Play Protect está desligado ou mostra avisos?","Play Store › a sua foto › Play Protect.","Ative «Analisar apps com o Play Protect» e toque em Analisar."],
  ["Há apps que não se lembra de ter instalado (às vezes sem ícone)?","Definições › Apps › ver todas as apps.","Desinstale-as."],
  ["Há aparelhos desconhecidos na sua conta Google?","Definições › Google › Gerir a sua Conta Google › Segurança › Os seus dispositivos.","Termine a sessão nesse aparelho e mude a palavra-passe."],
  ["Há uma atualização do sistema à espera?","Definições › Atualização de software (ou Sistema › Atualização).","Instale-a já: as atualizações fecham as falhas que os espiões usam."]],
 acc:[
  ["Ao marcar *#21#, aparece algum desvio de chamadas ativo?","Toque no código: o telemóvel mostra o estado dos desvios.","Marque ##002# para cancelar todos os desvios e fale com a operadora."],
  ["As notificações da app do banco (cada pagamento e cada acesso) estão desligadas?","App do banco › Definições › Notificações / Alertas.","Ligue-as: o banco avisa-o no momento de cada movimento ou início de sessão."],
  ["O WhatsApp não tem a verificação em dois passos ativa?","WhatsApp › Definições › Conta › Verificação em dois passos.","Ative-a com um PIN de 6 dígitos: impede que lhe roubem o WhatsApp."],
  ["Usa a mesma palavra-passe em várias contas (e-mail, banco, redes sociais)?","Pense nas suas contas principais.","Mude primeiro a do e-mail e a do banco; deixe o telemóvel sugerir palavras-passe fortes."]]}},
en:{tab:"Check-up",h:"Phone check-up",p:"Answer the questions while looking at your phone's settings. At the end you'll see what's fine and what to fix. Takes 5 minutes.",
 rt_h:"🛡️ Real-time protection",rt_p:"Instantly blocks your phone's connections to known spyware, scam and malware servers — in every app, on Wi-Fi and mobile data. Lookups are encrypted: the Wi-Fi network you're on can't see or redirect the sites you visit.",
 rt_btn:"Turn on protection",rt_ios:["Tap «Turn on protection», then «Allow».","Open Settings › «Profile Downloaded» (at the top) › Install.","In Settings › General › VPN & Device Management › DNS, choose «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"If your iPhone shows «Download» instead of «Allow»: tap Download, open the Files app › Downloads and tap «sentinela-dns». Then follow step 2.",
 rt_safari:"⚠️ The protection can only be installed from Safari (not inside the home-screen app, Chrome or Instagram/Facebook). Tap «Copy link», open Safari, paste the link into the address bar and tap Go.",rt_copylink:"Copy link",rt_linkok:"Link copied ✓ — now open Safari and paste it",rt_official:"Alternative: Quad9's official profile",
 rt_and:["Open Settings › Connections (or «Network & internet») › More settings › Private DNS.","Choose «Private DNS provider hostname».","Paste dns.quad9.net (button below) and tap Save."],
 rt_copy:"Copy dns.quad9.net",rt_copied:"Copied ✓",rt_done:"I've turned the protection on",
 rt_note:"Uses Quad9, a free, non-profit security service (Switzerland) that doesn't store your IP. It blocks servers already known to be dangerous; it can't see inside apps and doesn't hide your IP (it's not an anonymity VPN). You can remove it at any time.",
 ios:"iPhone",android:"Android",yes:"Yes",no:"No",where:"Where to look:",fix:"What to do:",acc:"Accounts and bank",
 res_h:"Result",res_ok:"✅ No warning signs in these checks.",res_bad:"⚠️ {n} thing(s) to fix:",res_wait:"Answer every question to see the result ({a} of {b}).",
 res_note:"No check is 100% certain. To search for real spyware (Pegasus, Predator), run the full scan on a computer.",reset:"Start again",
 safer_h:"What gets safer",safer:["🌐 Connections: dangerous servers blocked instantly, encrypted DNS.","🏦 Bank: with your bank's notifications on, you're told the moment any payment or login happens.","🔐 Accounts: two-step verification and login alerts.","📞 Calls: hidden call forwarding spotted with *#21#.","📱 Phone: unknown profiles, apps and devices found and removed."],
 safer_note:"Sentinela never gets into your accounts or your bank: the bank and each service alert you themselves. Nothing leaves this phone.",
 q:{ios:[
  ["Is there a profile or device management you don't recognise?","Settings › General › VPN & Device Management («Sentinela DNS» is your protection — that's fine).","Tap the profile › Remove Profile. If it's a work phone, ask your employer first."],
  ["Is there a device you don't recognise on your Apple Account?","Settings › [your name] › scroll down to the device list.","Tap the device › Remove from Account. Then change your Apple Account password."],
  ["Can someone who shouldn't see your location or shared data?","Settings › Privacy & Security › Safety Check.","Stop sharing with that person or use «Emergency Reset»."],
  ["Are there apps you don't remember installing?","On the home screen, swipe to the end: App Library (A–Z list).","Press and hold the app › Delete App."],
  ["Does the phone get hot, drain battery or data for no reason, or does the green/orange dot appear when you're not using the camera or mic?","Settings › Battery and Settings › Mobile Data.","See which app uses most and delete any you don't know. If it continues, run the full scan on a computer."],
  ["Is an iOS update waiting?","Settings › General › Software Update.","Install it now: updates close the holes spyware uses."],
  ["Is two-factor authentication off on your Apple Account?","Settings › [your name] › Sign-In & Security.","Turn it on: without your phone, nobody gets in."]],
 android:[
  ["Is there a device admin app you don't recognise?","Settings › Security › More settings › Device admin apps.","Deactivate it, then uninstall the app."],
  ["Does an unknown app have Accessibility access?","Settings › Accessibility › Installed apps.","Turn off its access and uninstall it: it's the trick spy apps use most."],
  ["Is any app allowed to install unknown apps?","Settings › Apps › Special access › Install unknown apps.","Turn it off for every app you don't deliberately use for that."],
  ["Is Play Protect off or showing warnings?","Play Store › your photo › Play Protect.","Turn on «Scan apps with Play Protect» and tap Scan."],
  ["Are there apps you don't remember installing (sometimes with no icon)?","Settings › Apps › see all apps.","Uninstall them."],
  ["Are there unknown devices on your Google Account?","Settings › Google › Manage your Google Account › Security › Your devices.","Sign out of that device and change your password."],
  ["Is a system update waiting?","Settings › Software update (or System › Update).","Install it now: updates close the holes spyware uses."]],
 acc:[
  ["When you dial *#21#, is any call forwarding active?","Tap the code: your phone shows the forwarding status.","Dial ##002# to cancel all forwarding and call your carrier."],
  ["Are your bank app's notifications (every payment and login) turned off?","Bank app › Settings › Notifications / Alerts.","Turn them on: your bank tells you the moment money moves or someone logs in."],
  ["Is WhatsApp two-step verification off?","WhatsApp › Settings › Account › Two-step verification.","Turn it on with a 6-digit PIN: it stops your WhatsApp being stolen."],
  ["Do you use the same password on several accounts (e-mail, bank, social media)?","Think about your main accounts.","Change your e-mail and bank passwords first; let your phone suggest strong ones."]]}},
es:{tab:"Revisión",h:"Revisión del móvil",p:"Responda mirando los ajustes de su móvil. Al final verá qué está bien y qué corregir. Son 5 minutos.",
 rt_h:"🛡️ Protección en tiempo real",rt_p:"Bloquea al instante las conexiones del móvil a servidores conocidos de espías, estafas y virus — en todas las apps, en Wi-Fi y datos móviles. Las consultas van cifradas: la red Wi-Fi donde está no puede ver ni desviar los sitios que visita.",
 rt_btn:"Activar protección",rt_ios:["Toque «Activar protección» y luego «Permitir».","Abra Ajustes › «Perfil descargado» (arriba) › Instalar.","En Ajustes › General › VPN y gestión de dispositivos › DNS, elija «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Si el iPhone muestra «Descargar» en vez de «Permitir»: toque Descargar, abra la app Archivos › Descargas y toque «sentinela-dns». Luego siga el paso 2.",
 rt_safari:"⚠️ La protección solo se instala desde Safari (no funciona dentro de la app de la pantalla de inicio, en Chrome ni en Instagram/Facebook). Toque «Copiar enlace», abra Safari, pegue el enlace en la barra de direcciones y toque Ir.",rt_copylink:"Copiar enlace",rt_linkok:"Enlace copiado ✓ — ahora abra Safari y péguelo",rt_official:"Alternativa: perfil oficial de Quad9",
 rt_and:["Abra Ajustes › Conexiones (o «Redes e Internet») › Más ajustes › DNS privado.","Elija «Nombre de host del proveedor de DNS privado».","Pegue dns.quad9.net (botón de abajo) y toque Guardar."],
 rt_copy:"Copiar dns.quad9.net",rt_copied:"Copiado ✓",rt_done:"Ya activé la protección",
 rt_note:"Usa Quad9, un servicio de seguridad gratuito y sin ánimo de lucro (Suiza) que no guarda su IP. Bloquea servidores ya conocidos como peligrosos; no ve dentro de las apps ni oculta su IP (no es una VPN de anonimato). Puede quitarla cuando quiera.",
 ios:"iPhone",android:"Android",yes:"Sí",no:"No",where:"Dónde mirar:",fix:"Qué hacer:",acc:"Cuentas y banco",
 res_h:"Resultado",res_ok:"✅ Ninguna señal de alarma en estas comprobaciones.",res_bad:"⚠️ {n} punto(s) que corregir:",res_wait:"Responda a todas las preguntas para ver el resultado ({a} de {b}).",
 res_note:"Ninguna comprobación garantiza el 100 %. Para buscar espías de verdad (Pegasus, Predator), haga el análisis completo en el ordenador.",reset:"Empezar de nuevo",
 safer_h:"Qué queda más seguro",safer:["🌐 Conexiones: servidores peligrosos bloqueados al instante y DNS cifrado.","🏦 Banco: con las notificaciones del banco activadas, le avisan al momento de cada pago o acceso.","🔐 Cuentas: verificación en dos pasos y alertas de inicio de sesión.","📞 Llamadas: desvíos ocultos detectados con *#21#.","📱 Móvil: perfiles, apps y aparatos extraños encontrados y eliminados."],
 safer_note:"Sentinela no entra en sus cuentas ni en su banco: quien le avisa es el propio banco y cada servicio. Nada sale de este móvil.",
 q:{ios:[
  ["¿Hay algún perfil o gestión de dispositivo que no reconoce?","Ajustes › General › VPN y gestión de dispositivos («Sentinela DNS» es su protección — es normal).","Toque el perfil › Eliminar perfil. Si el móvil es de la empresa, pregunte antes."],
  ["¿Hay algún aparato que no reconoce en su cuenta de Apple?","Ajustes › [su nombre] › baje hasta la lista de aparatos.","Toque el aparato › Eliminar de la cuenta. Después cambie la contraseña de Apple."],
  ["¿Alguien que no debería ve su ubicación o datos compartidos?","Ajustes › Privacidad y seguridad › Comprobación de seguridad.","Deje de compartir con esa persona o use «Restablecimiento de emergencia»."],
  ["¿Hay apps que no recuerda haber instalado?","En la pantalla de inicio, deslice hasta el final: Biblioteca de apps (lista A–Z).","Mantenga pulsada la app › Eliminar app."],
  ["¿El móvil se calienta, gasta batería o datos sin motivo, o aparece el punto verde/naranja sin usar la cámara o el micro?","Ajustes › Batería y Ajustes › Datos móviles.","Vea qué app gasta más y borre las que no conoce. Si sigue, haga el análisis completo en el ordenador."],
  ["¿Hay una actualización de iOS pendiente?","Ajustes › General › Actualización de software.","Instálela ya: cierran los fallos que usan los espías."],
  ["¿La autenticación de doble factor de Apple está desactivada?","Ajustes › [su nombre] › Inicio de sesión y seguridad.","Actívela: sin su móvil nadie entra en la cuenta."]],
 android:[
  ["¿Hay alguna app de administración del dispositivo que no reconoce?","Ajustes › Seguridad › Más ajustes › Apps de administración del dispositivo.","Desactívela y luego desinstale la app."],
  ["¿Alguna app desconocida tiene acceso a Accesibilidad?","Ajustes › Accesibilidad › Apps instaladas.","Quite el acceso y desinstale la app: es el truco más usado por las apps espía."],
  ["¿Alguna app tiene permiso para instalar apps desconocidas?","Ajustes › Aplicaciones › Acceso especial › Instalar apps desconocidas.","Desactívelo en todas las que no use a propósito para eso."],
  ["¿Play Protect está desactivado o muestra avisos?","Play Store › su foto › Play Protect.","Active «Analizar apps con Play Protect» y toque Analizar."],
  ["¿Hay apps que no recuerda haber instalado (a veces sin icono)?","Ajustes › Aplicaciones › ver todas.","Desinstálelas."],
  ["¿Hay aparatos desconocidos en su cuenta de Google?","Ajustes › Google › Gestionar tu cuenta › Seguridad › Tus dispositivos.","Cierre la sesión en ese aparato y cambie la contraseña."],
  ["¿Hay una actualización del sistema pendiente?","Ajustes › Actualización de software (o Sistema › Actualización).","Instálela ya: cierran los fallos que usan los espías."]],
 acc:[
  ["Al marcar *#21#, ¿aparece algún desvío de llamadas activo?","Toque el código: el móvil muestra el estado de los desvíos.","Marque ##002# para cancelar todos los desvíos y llame a su operador."],
  ["¿Las notificaciones de la app del banco (cada pago y acceso) están desactivadas?","App del banco › Ajustes › Notificaciones / Alertas.","Actívelas: el banco le avisa al momento de cada movimiento o acceso."],
  ["¿WhatsApp no tiene la verificación en dos pasos activada?","WhatsApp › Ajustes › Cuenta › Verificación en dos pasos.","Actívela con un PIN de 6 cifras: impide que le roben el WhatsApp."],
  ["¿Usa la misma contraseña en varias cuentas (correo, banco, redes)?","Piense en sus cuentas principales.","Cambie primero la del correo y la del banco; deje que el móvil sugiera contraseñas fuertes."]]}},
fr:{tab:"Check-up",h:"Check-up du téléphone",p:"Répondez en regardant les réglages de votre téléphone. À la fin, vous voyez ce qui va et ce qu'il faut corriger. 5 minutes.",
 rt_h:"🛡️ Protection en temps réel",rt_p:"Bloque immédiatement les connexions du téléphone vers les serveurs connus d'espions, d'arnaques et de virus — dans toutes les apps, en Wi-Fi et en données mobiles. Les requêtes sont chiffrées : le Wi-Fi où vous êtes ne peut ni voir ni détourner les sites que vous visitez.",
 rt_btn:"Activer la protection",rt_ios:["Touchez «Activer la protection» puis «Autoriser».","Ouvrez Réglages › «Profil téléchargé» (en haut) › Installer.","Dans Réglages › Général › VPN et gestion de l'appareil › DNS, choisissez «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Si l'iPhone affiche «Télécharger» au lieu d'«Autoriser» : touchez Télécharger, ouvrez l'app Fichiers › Téléchargements et touchez «sentinela-dns». Puis suivez l'étape 2.",
 rt_safari:"⚠️ La protection ne s'installe que depuis Safari (pas dans l'app de l'écran d'accueil, ni dans Chrome, ni dans Instagram/Facebook). Touchez «Copier le lien», ouvrez Safari, collez le lien dans la barre d'adresse et touchez OK.",rt_copylink:"Copier le lien",rt_linkok:"Lien copié ✓ — ouvrez maintenant Safari et collez-le",rt_official:"Autre solution : profil officiel de Quad9",
 rt_and:["Ouvrez Paramètres › Connexions (ou «Réseau et Internet») › Plus de paramètres › DNS privé.","Choisissez «Nom d'hôte du fournisseur DNS privé».","Collez dns.quad9.net (bouton ci-dessous) et touchez Enregistrer."],
 rt_copy:"Copier dns.quad9.net",rt_copied:"Copié ✓",rt_done:"J'ai activé la protection",
 rt_note:"Utilise Quad9, un service de sécurité gratuit et à but non lucratif (Suisse) qui ne garde pas votre IP. Il bloque les serveurs déjà connus comme dangereux ; il ne voit pas dans les apps et ne cache pas votre IP (ce n'est pas un VPN d'anonymat). Vous pouvez le retirer à tout moment.",
 ios:"iPhone",android:"Android",yes:"Oui",no:"Non",where:"Où regarder :",fix:"Que faire :",acc:"Comptes et banque",
 res_h:"Résultat",res_ok:"✅ Aucun signe d'alerte dans ces vérifications.",res_bad:"⚠️ {n} point(s) à corriger :",res_wait:"Répondez à toutes les questions pour voir le résultat ({a} sur {b}).",
 res_note:"Aucune vérification n'est sûre à 100 %. Pour chercher de vrais espions (Pegasus, Predator), faites l'analyse complète sur ordinateur.",reset:"Recommencer",
 safer_h:"Ce qui devient plus sûr",safer:["🌐 Connexions : serveurs dangereux bloqués immédiatement, DNS chiffré.","🏦 Banque : avec les notifications de la banque activées, vous êtes prévenu à chaque paiement ou connexion.","🔐 Comptes : validation en deux étapes et alertes de connexion.","📞 Appels : renvois cachés détectés avec *#21#.","📱 Téléphone : profils, apps et appareils inconnus trouvés et supprimés."],
 safer_note:"Sentinela n'entre jamais dans vos comptes ni dans votre banque : c'est la banque et chaque service qui vous préviennent. Rien ne quitte ce téléphone.",
 q:{ios:[
  ["Y a-t-il un profil ou une gestion de l'appareil que vous ne reconnaissez pas ?","Réglages › Général › VPN et gestion de l'appareil («Sentinela DNS» est votre protection — c'est normal).","Touchez le profil › Supprimer le profil. Si c'est un téléphone pro, demandez d'abord à l'employeur."],
  ["Un appareil inconnu figure-t-il sur votre compte Apple ?","Réglages › [votre nom] › descendez jusqu'à la liste des appareils.","Touchez l'appareil › Supprimer du compte. Puis changez le mot de passe Apple."],
  ["Quelqu'un qui ne devrait pas voit-il votre position ou vos données partagées ?","Réglages › Confidentialité et sécurité › Contrôle de sécurité.","Arrêtez le partage avec cette personne ou utilisez «Réinitialisation d'urgence»."],
  ["Y a-t-il des apps que vous ne vous souvenez pas d'avoir installées ?","Sur l'écran d'accueil, glissez jusqu'au bout : Bibliothèque d'apps (liste A–Z).","Maintenez le doigt sur l'app › Supprimer l'app."],
  ["Le téléphone chauffe, vide la batterie ou les données sans raison, ou le point vert/orange apparaît sans caméra ni micro ?","Réglages › Batterie et Réglages › Données cellulaires.","Voyez quelle app consomme le plus et supprimez celles que vous ne connaissez pas. Si ça continue, faites l'analyse complète sur ordinateur."],
  ["Une mise à jour d'iOS est-elle en attente ?","Réglages › Général › Mise à jour logicielle.","Installez-la tout de suite : elle ferme les failles utilisées par les espions."],
  ["L'identification à deux facteurs du compte Apple est-elle désactivée ?","Réglages › [votre nom] › Connexion et sécurité.","Activez-la : sans votre téléphone, personne n'entre."]],
 android:[
  ["Y a-t-il une app d'administration de l'appareil que vous ne reconnaissez pas ?","Paramètres › Sécurité › Plus de paramètres › Applis d'administration de l'appareil.","Désactivez-la puis désinstallez l'app."],
  ["Une app inconnue a-t-elle l'accès à l'Accessibilité ?","Paramètres › Accessibilité › Applis installées.","Coupez l'accès et désinstallez l'app : c'est l'astuce la plus utilisée par les apps espionnes."],
  ["Une app a-t-elle le droit d'installer des applis inconnues ?","Paramètres › Applications › Accès spécial › Installer des applis inconnues.","Désactivez pour toutes celles que vous n'utilisez pas exprès pour ça."],
  ["Play Protect est-il désactivé ou affiche-t-il des alertes ?","Play Store › votre photo › Play Protect.","Activez «Analyser les applis avec Play Protect» et touchez Analyser."],
  ["Y a-t-il des apps que vous ne vous souvenez pas d'avoir installées (parfois sans icône) ?","Paramètres › Applications › voir toutes les applis.","Désinstallez-les."],
  ["Y a-t-il des appareils inconnus sur votre compte Google ?","Paramètres › Google › Gérer votre compte › Sécurité › Vos appareils.","Déconnectez cet appareil et changez le mot de passe."],
  ["Une mise à jour du système est-elle en attente ?","Paramètres › Mise à jour logicielle (ou Système › Mise à jour).","Installez-la tout de suite : elle ferme les failles utilisées par les espions."]],
 acc:[
  ["En composant *#21#, un renvoi d'appels est-il actif ?","Touchez le code : le téléphone affiche l'état des renvois.","Composez ##002# pour annuler tous les renvois et appelez votre opérateur."],
  ["Les notifications de l'app de votre banque (chaque paiement et connexion) sont-elles désactivées ?","App de la banque › Réglages › Notifications / Alertes.","Activez-les : la banque vous prévient à chaque mouvement ou connexion."],
  ["La validation en deux étapes de WhatsApp est-elle désactivée ?","WhatsApp › Réglages › Compte › Validation en deux étapes.","Activez-la avec un code à 6 chiffres : elle empêche le vol de votre WhatsApp."],
  ["Utilisez-vous le même mot de passe sur plusieurs comptes (e-mail, banque, réseaux) ?","Pensez à vos comptes principaux.","Changez d'abord celui de l'e-mail et de la banque ; laissez le téléphone proposer des mots de passe forts."]]}},
de:{tab:"Check-up",h:"Handy-Check-up",p:"Beantworten Sie die Fragen mit Blick in die Einstellungen Ihres Handys. Am Ende sehen Sie, was in Ordnung ist und was zu tun ist. Dauert 5 Minuten.",
 rt_h:"🛡️ Echtzeitschutz",rt_p:"Blockiert sofort die Verbindungen Ihres Handys zu bekannten Spionage-, Betrugs- und Virenservern — in allen Apps, im WLAN und mobil. Die Anfragen sind verschlüsselt: Das WLAN, in dem Sie sind, kann die besuchten Seiten weder sehen noch umleiten.",
 rt_btn:"Schutz einschalten",rt_ios:["Tippen Sie auf «Schutz einschalten» und dann auf «Zulassen».","Öffnen Sie Einstellungen › «Profil geladen» (oben) › Installieren.","Wählen Sie unter Einstellungen › Allgemein › VPN und Geräteverwaltung › DNS «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Zeigt das iPhone «Laden» statt «Zulassen»: Tippen Sie auf Laden, öffnen Sie die App Dateien › Downloads und tippen Sie auf «sentinela-dns». Dann weiter mit Schritt 2.",
 rt_safari:"⚠️ Der Schutz lässt sich nur über Safari installieren (nicht in der Home-Bildschirm-App, in Chrome oder Instagram/Facebook). Tippen Sie auf «Link kopieren», öffnen Sie Safari, fügen Sie den Link in die Adressleiste ein und tippen Sie auf Öffnen.",rt_copylink:"Link kopieren",rt_linkok:"Link kopiert ✓ — jetzt Safari öffnen und einfügen",rt_official:"Alternative: offizielles Quad9-Profil",
 rt_and:["Öffnen Sie Einstellungen › Verbindungen (oder «Netzwerk & Internet») › Weitere Einstellungen › Privates DNS.","Wählen Sie «Hostname des privaten DNS-Anbieters».","Fügen Sie dns.quad9.net ein (Taste unten) und tippen Sie auf Speichern."],
 rt_copy:"dns.quad9.net kopieren",rt_copied:"Kopiert ✓",rt_done:"Ich habe den Schutz eingeschaltet",
 rt_note:"Nutzt Quad9, einen kostenlosen, gemeinnützigen Sicherheitsdienst (Schweiz), der Ihre IP nicht speichert. Er blockiert bereits als gefährlich bekannte Server; er sieht nicht in Apps hinein und verbirgt Ihre IP nicht (kein Anonymitäts-VPN). Sie können ihn jederzeit entfernen.",
 ios:"iPhone",android:"Android",yes:"Ja",no:"Nein",where:"Wo nachsehen:",fix:"Was tun:",acc:"Konten und Bank",
 res_h:"Ergebnis",res_ok:"✅ Keine Warnzeichen bei diesen Prüfungen.",res_bad:"⚠️ {n} Punkt(e) zu beheben:",res_wait:"Beantworten Sie alle Fragen, um das Ergebnis zu sehen ({a} von {b}).",
 res_note:"Keine Prüfung ist 100 % sicher. Um echte Spionagesoftware (Pegasus, Predator) zu suchen, machen Sie die Vollanalyse am Computer.",reset:"Neu beginnen",
 safer_h:"Was sicherer wird",safer:["🌐 Verbindungen: gefährliche Server sofort blockiert, verschlüsseltes DNS.","🏦 Bank: Mit eingeschalteten Bank-Benachrichtigungen erfahren Sie sofort von jeder Zahlung oder Anmeldung.","🔐 Konten: Zwei-Faktor-Bestätigung und Anmeldewarnungen.","📞 Anrufe: versteckte Umleitungen mit *#21# erkannt.","📱 Handy: unbekannte Profile, Apps und Geräte gefunden und entfernt."],
 safer_note:"Sentinela greift nie auf Ihre Konten oder Ihre Bank zu: Die Bank und jeder Dienst warnen Sie selbst. Nichts verlässt dieses Handy.",
 q:{ios:[
  ["Gibt es ein Profil oder eine Geräteverwaltung, die Sie nicht kennen?","Einstellungen › Allgemein › VPN und Geräteverwaltung («Sentinela DNS» ist Ihr Schutz — das ist normal).","Profil antippen › Profil entfernen. Bei einem Firmenhandy zuerst den Arbeitgeber fragen."],
  ["Gibt es ein unbekanntes Gerät in Ihrem Apple Account?","Einstellungen › [Ihr Name] › nach unten zur Geräteliste.","Gerät antippen › Vom Account entfernen. Dann das Apple-Passwort ändern."],
  ["Sieht jemand, der es nicht sollte, Ihren Standort oder geteilte Daten?","Einstellungen › Datenschutz & Sicherheit › Sicherheitsprüfung.","Teilen mit dieser Person beenden oder «Notfall-Reset» verwenden."],
  ["Gibt es Apps, an deren Installation Sie sich nicht erinnern?","Auf dem Home-Bildschirm ganz nach rechts wischen: App-Mediathek (A–Z-Liste).","App gedrückt halten › App löschen."],
  ["Wird das Handy heiß, leert Akku oder Daten ohne Grund, oder erscheint der grüne/orange Punkt ohne Kamera oder Mikro?","Einstellungen › Batterie und Einstellungen › Mobilfunk.","Sehen Sie, welche App am meisten verbraucht, und löschen Sie unbekannte. Wenn es anhält, machen Sie die Vollanalyse am Computer."],
  ["Wartet ein iOS-Update?","Einstellungen › Allgemein › Softwareupdate.","Sofort installieren: Updates schließen die Lücken, die Spione nutzen."],
  ["Ist die Zwei-Faktor-Authentifizierung Ihres Apple Accounts aus?","Einstellungen › [Ihr Name] › Anmeldung & Sicherheit.","Einschalten: Ohne Ihr Handy kommt niemand hinein."]],
 android:[
  ["Gibt es eine Geräteadministrator-App, die Sie nicht kennen?","Einstellungen › Sicherheit › Weitere Einstellungen › Apps zur Geräteverwaltung.","Deaktivieren und die App deinstallieren."],
  ["Hat eine unbekannte App Zugriff auf Bedienungshilfen?","Einstellungen › Bedienungshilfen › Installierte Apps.","Zugriff ausschalten und App deinstallieren: Das ist der häufigste Trick von Spionage-Apps."],
  ["Darf eine App unbekannte Apps installieren?","Einstellungen › Apps › Spezieller Zugriff › Unbekannte Apps installieren.","Für alle Apps ausschalten, die Sie nicht bewusst dafür nutzen."],
  ["Ist Play Protect aus oder zeigt Warnungen?","Play Store › Ihr Foto › Play Protect.","«Apps mit Play Protect scannen» einschalten und auf Scannen tippen."],
  ["Gibt es Apps, an deren Installation Sie sich nicht erinnern (manchmal ohne Symbol)?","Einstellungen › Apps › alle Apps anzeigen.","Deinstallieren."],
  ["Gibt es unbekannte Geräte in Ihrem Google-Konto?","Einstellungen › Google › Google-Konto verwalten › Sicherheit › Meine Geräte.","Auf diesem Gerät abmelden und das Passwort ändern."],
  ["Wartet ein Systemupdate?","Einstellungen › Softwareupdate (oder System › Update).","Sofort installieren: Updates schließen die Lücken, die Spione nutzen."]],
 acc:[
  ["Zeigt *#21# eine aktive Rufumleitung?","Code antippen: Das Handy zeigt den Status der Umleitungen.","##002# wählen, um alle Umleitungen zu löschen, und den Anbieter anrufen."],
  ["Sind die Benachrichtigungen Ihrer Banking-App (jede Zahlung und Anmeldung) aus?","Banking-App › Einstellungen › Benachrichtigungen / Warnungen.","Einschalten: Die Bank meldet sich sofort bei jeder Bewegung oder Anmeldung."],
  ["Ist die Verifizierung in zwei Schritten bei WhatsApp aus?","WhatsApp › Einstellungen › Account › Verifizierung in zwei Schritten.","Mit einer 6-stelligen PIN einschalten: verhindert, dass Ihr WhatsApp gestohlen wird."],
  ["Nutzen Sie dasselbe Passwort für mehrere Konten (E-Mail, Bank, soziale Netzwerke)?","Denken Sie an Ihre wichtigsten Konten.","Zuerst E-Mail- und Bankpasswort ändern; lassen Sie das Handy starke Passwörter vorschlagen."]]}},
it:{tab:"Check-up",h:"Check-up del telefono",p:"Rispondi guardando le impostazioni del telefono. Alla fine vedi cosa va bene e cosa correggere. Ci vogliono 5 minuti.",
 rt_h:"🛡️ Protezione in tempo reale",rt_p:"Blocca subito le connessioni del telefono verso server noti di spie, truffe e virus — in tutte le app, in Wi-Fi e con i dati mobili. Le richieste sono cifrate: la rete Wi-Fi in cui sei non può vedere né deviare i siti che visiti.",
 rt_btn:"Attiva la protezione",rt_ios:["Tocca «Attiva la protezione» e poi «Consenti».","Apri Impostazioni › «Profilo scaricato» (in alto) › Installa.","In Impostazioni › Generali › VPN e gestione dispositivi › DNS, scegli «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Se l'iPhone mostra «Scarica» invece di «Consenti»: tocca Scarica, apri l'app File › Download e tocca «sentinela-dns». Poi segui il passo 2.",
 rt_safari:"⚠️ La protezione si installa solo da Safari (non dentro l'app nella schermata Home, in Chrome o in Instagram/Facebook). Tocca «Copia link», apri Safari, incolla il link nella barra degli indirizzi e tocca Vai.",rt_copylink:"Copia link",rt_linkok:"Link copiato ✓ — ora apri Safari e incollalo",rt_official:"Alternativa: profilo ufficiale di Quad9",
 rt_and:["Apri Impostazioni › Connessioni (o «Rete e Internet») › Altre impostazioni › DNS privato.","Scegli «Nome host del provider DNS privato».","Incolla dns.quad9.net (pulsante sotto) e tocca Salva."],
 rt_copy:"Copia dns.quad9.net",rt_copied:"Copiato ✓",rt_done:"Ho attivato la protezione",
 rt_note:"Usa Quad9, un servizio di sicurezza gratuito e senza scopo di lucro (Svizzera) che non conserva il tuo IP. Blocca i server già noti come pericolosi; non vede dentro le app e non nasconde il tuo IP (non è una VPN di anonimato). Puoi toglierla quando vuoi.",
 ios:"iPhone",android:"Android",yes:"Sì",no:"No",where:"Dove guardare:",fix:"Cosa fare:",acc:"Account e banca",
 res_h:"Risultato",res_ok:"✅ Nessun segnale d'allarme in questi controlli.",res_bad:"⚠️ {n} punto/i da correggere:",res_wait:"Rispondi a tutte le domande per vedere il risultato ({a} di {b}).",
 res_note:"Nessun controllo è sicuro al 100%. Per cercare spyware veri (Pegasus, Predator), fai l'analisi completa sul computer.",reset:"Ricomincia",
 safer_h:"Cosa diventa più sicuro",safer:["🌐 Connessioni: server pericolosi bloccati subito, DNS cifrato.","🏦 Banca: con le notifiche della banca attive, sei avvisato subito di ogni pagamento o accesso.","🔐 Account: verifica in due passaggi e avvisi di accesso.","📞 Chiamate: deviazioni nascoste scoperte con *#21#.","📱 Telefono: profili, app e dispositivi sconosciuti trovati e rimossi."],
 safer_note:"Sentinela non entra mai nei tuoi account né nella tua banca: sono la banca e ogni servizio ad avvisarti. Niente esce da questo telefono.",
 q:{ios:[
  ["C'è un profilo o una gestione del dispositivo che non riconosci?","Impostazioni › Generali › VPN e gestione dispositivi («Sentinela DNS» è la tua protezione — è normale).","Tocca il profilo › Rimuovi profilo. Se è un telefono di lavoro, chiedi prima all'azienda."],
  ["C'è un dispositivo che non riconosci nel tuo account Apple?","Impostazioni › [il tuo nome] › scorri fino all'elenco dei dispositivi.","Tocca il dispositivo › Rimuovi dall'account. Poi cambia la password Apple."],
  ["Qualcuno che non dovrebbe vede la tua posizione o dati condivisi?","Impostazioni › Privacy e sicurezza › Controllo di sicurezza.","Smetti di condividere con quella persona o usa «Ripristino di emergenza»."],
  ["Ci sono app che non ricordi di aver installato?","Nella schermata Home scorri fino in fondo: Libreria app (elenco A–Z).","Tieni premuta l'app › Elimina app."],
  ["Il telefono si scalda, consuma batteria o dati senza motivo, o compare il pallino verde/arancione senza usare fotocamera o microfono?","Impostazioni › Batteria e Impostazioni › Dati cellulare.","Guarda quale app consuma di più ed elimina quelle che non conosci. Se continua, fai l'analisi completa sul computer."],
  ["C'è un aggiornamento di iOS in attesa?","Impostazioni › Generali › Aggiornamento software.","Installalo subito: chiude le falle usate dalle spie."],
  ["L'autenticazione a due fattori dell'account Apple è disattivata?","Impostazioni › [il tuo nome] › Accesso e sicurezza.","Attivala: senza il tuo telefono nessuno entra."]],
 android:[
  ["C'è un'app di amministrazione del dispositivo che non riconosci?","Impostazioni › Sicurezza › Altre impostazioni › App di amministrazione del dispositivo.","Disattivala e poi disinstalla l'app."],
  ["Un'app sconosciuta ha accesso all'Accessibilità?","Impostazioni › Accessibilità › App installate.","Togli l'accesso e disinstalla l'app: è il trucco più usato dalle app spia."],
  ["Qualche app può installare app sconosciute?","Impostazioni › App › Accesso speciale › Installa app sconosciute.","Disattiva per tutte quelle che non usi apposta per questo."],
  ["Play Protect è disattivato o mostra avvisi?","Play Store › la tua foto › Play Protect.","Attiva «Scansiona app con Play Protect» e tocca Scansiona."],
  ["Ci sono app che non ricordi di aver installato (a volte senza icona)?","Impostazioni › App › mostra tutte le app.","Disinstallale."],
  ["Ci sono dispositivi sconosciuti nel tuo account Google?","Impostazioni › Google › Gestisci il tuo account › Sicurezza › I tuoi dispositivi.","Esci da quel dispositivo e cambia la password."],
  ["C'è un aggiornamento di sistema in attesa?","Impostazioni › Aggiornamento software (o Sistema › Aggiornamento).","Installalo subito: chiude le falle usate dalle spie."]],
 acc:[
  ["Componendo *#21#, risulta attiva qualche deviazione di chiamata?","Tocca il codice: il telefono mostra lo stato delle deviazioni.","Componi ##002# per annullare tutte le deviazioni e chiama l'operatore."],
  ["Le notifiche dell'app della banca (ogni pagamento e accesso) sono disattivate?","App della banca › Impostazioni › Notifiche / Avvisi.","Attivale: la banca ti avvisa subito di ogni movimento o accesso."],
  ["WhatsApp non ha la verifica in due passaggi attiva?","WhatsApp › Impostazioni › Account › Verifica in due passaggi.","Attivala con un PIN di 6 cifre: impedisce che ti rubino WhatsApp."],
  ["Usi la stessa password su più account (e-mail, banca, social)?","Pensa ai tuoi account principali.","Cambia prima quella dell'e-mail e della banca; lascia che il telefono suggerisca password forti."]]}},
nl:{tab:"Check-up",h:"Telefoon-check-up",p:"Beantwoord de vragen terwijl je in de instellingen van je telefoon kijkt. Aan het eind zie je wat goed is en wat je moet oplossen. Duurt 5 minuten.",
 rt_h:"🛡️ Realtime bescherming",rt_p:"Blokkeert meteen de verbindingen van je telefoon met bekende spionage-, oplichtings- en virusservers — in alle apps, op wifi en mobiele data. De opvragingen zijn versleuteld: het wifi-netwerk waarop je zit kan de sites die je bezoekt niet zien of omleiden.",
 rt_btn:"Bescherming aanzetten",rt_ios:["Tik op «Bescherming aanzetten» en dan op «Sta toe».","Open Instellingen › «Profiel gedownload» (bovenaan) › Installeer.","Kies bij Instellingen › Algemeen › VPN en apparaatbeheer › DNS «Sentinela DNS (Quad9)»."],
 rt_ios_alt:"Toont je iPhone «Download» in plaats van «Sta toe»: tik op Download, open de app Bestanden › Downloads en tik op «sentinela-dns». Volg dan stap 2.",
 rt_safari:"⚠️ De bescherming kan alleen via Safari worden geïnstalleerd (niet in de app op het beginscherm, in Chrome of in Instagram/Facebook). Tik op «Link kopiëren», open Safari, plak de link in de adresbalk en tik op Ga.",rt_copylink:"Link kopiëren",rt_linkok:"Link gekopieerd ✓ — open nu Safari en plak hem",rt_official:"Alternatief: officieel Quad9-profiel",
 rt_and:["Open Instellingen › Verbindingen (of «Netwerk en internet») › Meer instellingen › Privé-DNS.","Kies «Hostnaam van privé-DNS-provider».","Plak dns.quad9.net (knop hieronder) en tik op Opslaan."],
 rt_copy:"dns.quad9.net kopiëren",rt_copied:"Gekopieerd ✓",rt_done:"Ik heb de bescherming aangezet",
 rt_note:"Gebruikt Quad9, een gratis beveiligingsdienst zonder winstoogmerk (Zwitserland) die je IP niet bewaart. Het blokkeert servers die al als gevaarlijk bekend zijn; het kijkt niet in apps en verbergt je IP niet (geen anonimiteits-VPN). Je kunt het altijd weer verwijderen.",
 ios:"iPhone",android:"Android",yes:"Ja",no:"Nee",where:"Waar kijken:",fix:"Wat te doen:",acc:"Accounts en bank",
 res_h:"Resultaat",res_ok:"✅ Geen alarmsignalen bij deze controles.",res_bad:"⚠️ {n} punt(en) om op te lossen:",res_wait:"Beantwoord alle vragen om het resultaat te zien ({a} van {b}).",
 res_note:"Geen enkele controle is 100% zeker. Om echte spyware (Pegasus, Predator) te zoeken, doe je de volledige scan op een computer.",reset:"Opnieuw beginnen",
 safer_h:"Wat veiliger wordt",safer:["🌐 Verbindingen: gevaarlijke servers meteen geblokkeerd, versleutelde DNS.","🏦 Bank: met de meldingen van je bank aan hoor je meteen van elke betaling of aanmelding.","🔐 Accounts: tweestapsverificatie en aanmeldwaarschuwingen.","📞 Oproepen: verborgen doorschakelingen ontdekt met *#21#.","📱 Telefoon: onbekende profielen, apps en apparaten gevonden en verwijderd."],
 safer_note:"Sentinela komt nooit in je accounts of je bank: de bank en elke dienst waarschuwen je zelf. Er verlaat niets deze telefoon.",
 q:{ios:[
  ["Is er een profiel of apparaatbeheer dat je niet herkent?","Instellingen › Algemeen › VPN en apparaatbeheer («Sentinela DNS» is je bescherming — dat is normaal).","Tik op het profiel › Verwijder profiel. Is het een werktelefoon, vraag het dan eerst aan je werkgever."],
  ["Staat er een onbekend apparaat in je Apple Account?","Instellingen › [je naam] › scrol naar de lijst met apparaten.","Tik op het apparaat › Verwijder uit account. Wijzig daarna je Apple-wachtwoord."],
  ["Ziet iemand die dat niet mag je locatie of gedeelde gegevens?","Instellingen › Privacy en beveiliging › Veiligheidscontrole.","Stop met delen met die persoon of gebruik «Noodherstel»."],
  ["Zijn er apps waarvan je niet meer weet dat je ze installeerde?","Veeg op het beginscherm helemaal naar het eind: Appbibliotheek (A–Z-lijst).","Houd de app ingedrukt › Verwijder app."],
  ["Wordt de telefoon warm, verbruikt hij batterij of data zonder reden, of verschijnt het groene/oranje bolletje zonder camera of microfoon?","Instellingen › Batterij en Instellingen › Mobiel netwerk.","Kijk welke app het meest verbruikt en verwijder onbekende apps. Blijft het zo, doe dan de volledige scan op een computer."],
  ["Staat er een iOS-update klaar?","Instellingen › Algemeen › Software-update.","Installeer hem meteen: updates dichten de gaten die spionnen gebruiken."],
  ["Staat tweestapsverificatie van je Apple Account uit?","Instellingen › [je naam] › Inloggen en beveiliging.","Zet het aan: zonder je telefoon komt niemand binnen."]],
 android:[
  ["Is er een apparaatbeheer-app die je niet herkent?","Instellingen › Beveiliging › Meer instellingen › Apps voor apparaatbeheer.","Zet hem uit en verwijder de app."],
  ["Heeft een onbekende app toegang tot Toegankelijkheid?","Instellingen › Toegankelijkheid › Geïnstalleerde apps.","Zet de toegang uit en verwijder de app: dit is de truc die spionage-apps het vaakst gebruiken."],
  ["Mag een app onbekende apps installeren?","Instellingen › Apps › Speciale toegang › Onbekende apps installeren.","Zet het uit voor alle apps die je daar niet bewust voor gebruikt."],
  ["Staat Play Protect uit of toont het waarschuwingen?","Play Store › je foto › Play Protect.","Zet «Apps scannen met Play Protect» aan en tik op Scannen."],
  ["Zijn er apps waarvan je niet meer weet dat je ze installeerde (soms zonder icoon)?","Instellingen › Apps › alle apps tonen.","Verwijder ze."],
  ["Staan er onbekende apparaten in je Google-account?","Instellingen › Google › Je Google-account beheren › Beveiliging › Je apparaten.","Log uit op dat apparaat en wijzig je wachtwoord."],
  ["Staat er een systeemupdate klaar?","Instellingen › Software-update (of Systeem › Update).","Installeer hem meteen: updates dichten de gaten die spionnen gebruiken."]],
 acc:[
  ["Toont *#21# een actieve doorschakeling?","Tik op de code: je telefoon toont de status van de doorschakelingen.","Bel ##002# om alle doorschakelingen te wissen en bel je provider."],
  ["Staan de meldingen van je bankapp (elke betaling en aanmelding) uit?","Bankapp › Instellingen › Meldingen / Waarschuwingen.","Zet ze aan: je bank laat het meteen weten bij elke beweging of aanmelding."],
  ["Staat tweestapsverificatie van WhatsApp uit?","WhatsApp › Instellingen › Account › Verificatie in twee stappen.","Zet het aan met een pincode van 6 cijfers: zo kan niemand je WhatsApp stelen."],
  ["Gebruik je hetzelfde wachtwoord voor meerdere accounts (e-mail, bank, sociale media)?","Denk aan je belangrijkste accounts.","Wijzig eerst je e-mail- en bankwachtwoord; laat je telefoon sterke wachtwoorden voorstellen."]]}}
};

const ck = k => (CK[lang] || CK.en)[k] ?? CK.en[k];
const IS_IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let plat = store.get("ckPlat", IS_IOS ? "ios" : "android");
const answers = store.get("ckAns", {});      // "ios:0" / "acc:2" → "y" | "n"

function seg(cur, opts, onPick) {
  const box = el("div", "seg");
  opts.forEach(([v, t]) => { const b = el("button", cur === v ? "on" : "", t); b.onclick = () => onPick(v); box.append(b); });
  return box;
}

function renderProtect() {
  const box = $("#rtBox"); box.textContent = "";
  const c = el("div", "card rt");
  c.append(el("h3", null, ck("rt_h")), el("p", null, ck("rt_p")));
  c.append(seg(plat, [["ios", ck("ios")], ["android", ck("android")]], v => { plat = v; store.set("ckPlat", v); renderAll(); }));
  const ol = el("ol", "rtsteps"); (plat === "ios" ? ck("rt_ios") : ck("rt_and")).forEach(t => ol.append(el("li", null, t)));
  if (plat === "ios") {
    const PROFILE = new URL("sentinela-dns.mobileconfig", location.href).href;
    const uaS = navigator.userAgent;
    const notSafari = /CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Line\//i.test(uaS);
    const homeApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    if (IS_IOS && (notSafari || homeApp)) {
      c.append(el("div", "warn", ck("rt_safari")));
      const b = el("button", "btn primary big", ck("rt_copylink"));
      b.onclick = () => copyText(PROFILE, b, ck("rt_linkok"), ck("rt_copylink"));
      c.append(b, el("p", "mut small", PROFILE.replace(/^https:\/\//, "")), ol);
    } else {
      const a = el("a", "btn primary big", ck("rt_btn")); a.href = PROFILE;
      c.append(a, ol, el("p", "mut small", ck("rt_ios_alt")));
    }
    const off = el("a", "small", ck("rt_official") + " ↗"); off.href = QUAD9_OFFICIAL; off.rel = "noopener noreferrer";
    const pp = el("p"); pp.append(off); c.append(pp);
  } else {
    c.append(ol);
    const b = el("button", "btn primary big", ck("rt_copy"));
    b.onclick = () => copyText(DNS_HOST, b, ck("rt_copied"), ck("rt_copy"));
    c.append(b);
  }
  const lab = el("label", "step"), cb = el("input"), sp = el("span", null, ck("rt_done"));
  cb.type = "checkbox"; cb.checked = !!store.get("rtOn_" + plat, false);
  cb.onchange = () => { store.set("rtOn_" + plat, cb.checked); };
  lab.append(cb, sp); c.append(lab, el("p", "mut small", ck("rt_note")));
  box.append(c);
}

function questions() {
  const Q = ck("q");
  return [...Q[plat].map((q, i) => [plat + ":" + i, q]), ...Q.acc.map((q, i) => ["acc:" + i, q])];
}

function renderQuestions() {
  const box = $("#ckList"); box.textContent = "";
  const Q = ck("q");
  const group = (title, list, key) => {
    box.append(el("h3", "ckg", title));
    list.forEach((q, i) => {
      const id = key + ":" + i, c = el("div", "card ckq" + (answers[id] === "y" ? " bad" : answers[id] === "n" ? " ok" : ""));
      const h = el("p", "qq"); h.append(withCodes(q[0])); c.append(h);
      const w = el("p", "mut small"); w.append(el("b", null, ck("where") + " "), withCodes(q[1])); c.append(w);
      c.append(seg(answers[id] || "", [["y", ck("yes")], ["n", ck("no")]], v => {
        answers[id] = v; store.set("ckAns", answers); renderQuestions(); renderResult();
      }));
      if (answers[id] === "y") { const f = el("p", "fixp"); f.append(el("b", null, ck("fix") + " "), withCodes(q[2])); c.append(f); }
      box.append(c);
    });
  };
  group(plat === "ios" ? "📱 " + ck("ios") : "🤖 " + ck("android"), Q[plat], plat);
  group("🏦 " + ck("acc"), Q.acc, "acc");
}

function renderResult() {
  const box = $("#ckRes"); box.textContent = "";
  const qs = questions(), answered = qs.filter(([id]) => answers[id]).length, bad = qs.filter(([id]) => answers[id] === "y");
  const c = el("div", "card res"); c.append(el("h3", null, ck("res_h")));
  if (answered < qs.length) c.append(el("p", "mut", ck("res_wait").replace("{a}", answered).replace("{b}", qs.length)));
  else if (!bad.length) c.append(el("p", "okt", ck("res_ok")));
  else {
    c.append(el("p", "badt", ck("res_bad").replace("{n}", bad.length)));
    const ul = el("ul"); bad.forEach(([, q]) => { const li = el("li"), b = el("b"); b.append(withCodes(q[0])); li.append(b, el("br"), withCodes(q[2])); ul.append(li); }); c.append(ul);
  }
  c.append(el("p", "mut small", ck("res_note")));
  const pc = el("a", "btn", "💻 " + u("tab_pc")); pc.href = "#pc"; pc.onclick = e => { e.preventDefault(); show("pc"); history.replaceState(null, "", "#pc"); };
  const rs = el("button", "btn", ck("reset"));
  rs.onclick = () => { questions().forEach(([id]) => delete answers[id]); store.set("ckAns", answers); renderAll(); };
  const row = el("div", "row"); row.append(pc, rs); c.append(row);
  box.append(c);

  const s = $("#safer"); s.textContent = "";
  const sc = el("div", "card"); sc.append(el("h3", null, ck("safer_h")));
  const ul = el("ul", "safer"); ck("safer").forEach(t => { const li = el("li"); li.append(withCodes(t)); ul.append(li); });
  sc.append(ul, el("p", "mut small", ck("safer_note"))); s.append(sc);
}

function renderAll() {
  $("#ckH").textContent = ck("h"); $("#ckP").textContent = ck("p");
  document.querySelectorAll('[data-ck]').forEach(e => { e.textContent = ck(e.dataset.ck); });
  renderProtect(); renderQuestions(); renderResult();
}
renderAll();
$("#lang").addEventListener("change", () => setTimeout(renderAll, 0));
