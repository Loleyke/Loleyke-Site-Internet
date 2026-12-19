(()=>{
const dict={
"Prix calculés sur un Sadida niveau 180 avec 500 PP, sans exo.":["Prices calculated for a level 180 Sadida with 500 PP and no exos.","Precios calculados para un Sadida de nivel 180 con 500 PP y sin exos."],
"Prix calculés sur un Sadida avec Dofus Ocre, Ébène, Tacheté, Pourpre et Turquoise, 2 exos PM et 1 exo PA.":["Prices calculated for a Sadida with Ochre, Ebony, Spotted, Crimson and Turquoise Dofus, two MP exos and one AP exo.","Precios calculados para un Sadida con Dofus Ocre, Ébano, Salpicado, Púrpura y Turquesa, dos exos de PM y uno de PA."],
"Masque Vaudou":["Voodoo Mask","Máscara Bodú"],
"Dofus Ébène":["Ebony Dofus","Dofus Ébano"],
"Kralamansion":["Kralomansion","Kralamansion"],
"Annolamour":["Head Band","Anilamar"],
"Dofus Tacheté":["Black-Spotted Dofus","Dofus Salpicado"],
"Kralano":["Kringlove","Kralanillo"],
"Dofus Ocre":["Ochre Dofus","Dofus Ocre"],
"Pas de Cape du Minotot PA":["No AP Minotot Cloak","Sin exo PA en la Capa del Minotot"],
"PA":["AP","PA"],
"PM":["MP","PM"],
"Craqueleur":["Crackler","Crujidor"],
"Forgeron":["Smiths","Herreros"],
"Bwork":["Bwork","Bwork"],
"Scarafeuille":["Scaraleaf","Escarahojas"],
"Abraknyde · salle 2":["Abraknyd · room 2","Abráknido · sala 2"],
"Meulou":["Moowolf","Maxilubo"],
"Dofus Retro · Monocompte":["Dofus Retro · Single-account","Dofus Retro · Monocuenta"],
"Dofus Retro et ses illustrations appartiennent à Ankama Games.":["Dofus Retro and its artwork belong to Ankama Games.","Dofus Retro y sus ilustraciones pertenecen a Ankama Games."],
"Nécessite un parchotage force + intelligence pour le Xiko.":["Requires strength and intelligence scrolling for the Hammer O'In.","Requiere pergaminos de fuerza e inteligencia para el Martillo Xiko."],
"Nécessite un parchotage force pour le Xiko.":["Requires strength scrolling for the Hammer O'In.","Requiere pergaminos de fuerza para el Martillo Xiko."],
"Version budget du stuff full sous-bois avec 5 PM. Remplacer le Xiko quand tu as le Vaudou PM.":["Budget version of the full Undergrowth build with 5 MP. Replace the Hammer O'In once you have an MP Voodoo Mask.","Versión económica del equipamiento completo de sotobosque con 5 PM. Sustituye el Martillo Xiko cuando tengas la Máscara Bodú con exo PM."],
"Stuff de farm final, ne faites pas attention aux dofus.":["Final farming build. Please ignore the Dofus shown.","Equipamiento final de farmeo. No prestes atención a los Dofus mostrados."],
"Stuff joué actuellement sur ma Sadida. Version 10/6 : 520 PP et 104 DO pour maximiser la PP.":["My current Sadida build. 10 AP / 6 MP, 520 PP and 104 damage to maximize prospecting.","Equipamiento actual de mi Sadida. 10 PA / 6 PM, 520 PP y 104 daños para maximizar la prospección."],
"FAQ":["FAQ","Preguntas"],
"Liens utiles":["Useful links","Enlaces útiles"],
"Stuffs":["Builds","Equipamientos"],
"Tierlist farm":["Farming tier list","Clasificación de farmeo"],
"Changer de mode":["Change mode","Cambiar modo"],
"Non optimisé":["Not optimized","Sin optimizar"],
"Optimisé":["Optimized","Optimizado"],
"Prix mis à jour le":["Prices updated on","Precios actualizados el"],
"kamas / heure":["kamas / hour","kamas / hora"],
"Niveau minimum":["Minimum level","Nivel mínimo"],
"Détail":["Details","Detalles"],
"Guide":["Guide","Guía"],
"NOTE":["NOTE","NOTA"],
"Accès rapide aux ressources utiles pour ton aventure sur Boune.":["Quick access to useful resources for your adventure on Boune.","Acceso rápido a recursos útiles para tu aventura en Boune."],
"Équipement":["Equipment","Equipamiento"],
"Créer et consulter des stuffs.":["Create and view builds.","Crea y consulta equipamientos."],
"Outils Dofus Rétro":["Dofus Retro tools","Herramientas de Dofus Retro"],
"Calculer le brisage et la rentabilité des runes, items, clés et consommables, ainsi que les quantités de ressources pour tes crafts.":["Calculate crushing profits for runes, items, keys and consumables, and the resources needed for crafting.","Calcula la rentabilidad de runas, objetos, llaves y consumibles, y los recursos necesarios para fabricar."],
"Boune · cartes":["Boune · cards","Boune · cartas"],
"Prix des paquets de cartes et des cartes de boss, mis à jour par le créateur — à prendre avec des pincettes.":["Card pack and boss card prices updated by the site owner. Treat them as estimates.","Precios de paquetes y cartas de jefes actualizados por el creador. Tómalos como estimaciones."],
"Questions fréquentes":["Frequently asked questions","Preguntas frecuentes"],
"Quel ordre de priorité sur les items pour mon sadida ?":["What item priority should I follow for my Sadida?","¿Qué prioridad de objetos debo seguir para mi Sadida?"],
"Un jet à 9 dommages suffit pour commencer. Si ton budget le permet, vise un jet plus élevé.":["A 9-damage roll is enough to start. Aim higher if your budget allows.","Para empezar basta con 9 daños. Si tienes más kamas, busca una tirada mejor."],
"Uniquement si tu farmes le Meulou.":["Only if you farm Moowolf.","Solo si farmeas al Maxilubo."],
"7 à 9 % dommages finaux.":["7–9% final damage.","Del 7 al 9 % de daños finales."],
"Pas de Cape du Minotot PA":["No AP Minotot Cloak","Sin exo PA en la Capa del Minotot"],
"Le Sadida n’a pas besoin de PA supplémentaires. Privilégie les 6 PM, la prospection et les dommages fixes.":["Sadida does not need extra AP. Prioritize 6 MP, prospecting and flat damage.","El Sadida no necesita PA adicionales. Prioriza 6 PM, prospección y daños fijos."],
"Pourquoi je ne donne pas les crafts ?":["Why don't I provide crafting recipes?","¿Por qué no doy las recetas?"],
"Les prix des runes changent très souvent. Je préfère que tu prennes l’habitude de vérifier toi-même quels objets sont rentables à fabriquer et à briser. Avec":["Rune prices change very often. I prefer you to get used to checking which items are profitable to craft and crush. With","Los precios de las runas cambian muy a menudo. Prefiero que te acostumbres a comprobar qué objetos conviene fabricar y romper. Con"],
", tu peux facilement comparer le coût des crafts et le prix des runes obtenues.":[", you can easily compare crafting costs and rune prices.",", puedes comparar fácilmente el coste de fabricación y el precio de las runas."],
"Quelles stats en Sadi ? / Quand est-ce que je restat en Sadi ?":["What stats for Sadida? / When should I reset my stats?","¿Qué características para Sadida? / ¿Cuándo reinicio mis puntos?"],
"300 force, 300 chance, le reste en intelligence (21 points).":["300 strength, 300 chance, and the rest in intelligence (21 points).","300 en fuerza, 300 en suerte y el resto en inteligencia (21 puntos)."],
"On peut restat au niveau 179, on a quasiment tous les meilleurs objets disponibles (panoplie Sous-bois, Anneau Blitéré, Bracelet Ventré, etc.) donc investir en sagesse n'est plus spécialement intéressant.":["You can reset at level 179. Almost all the best items are available then, so investing in wisdom is no longer particularly useful.","Puedes reiniciar al nivel 179. Para entonces ya tienes disponibles casi todos los mejores objetos, así que invertir en sabiduría deja de ser especialmente interesante."],
"Cra ou Sadida":["Cra or Sadida","Ocra o Sadida"],
"Je trouve personnellement que le Cra est inférieur au Sadida sur monocompte pour du farming pur,":["Personally, I think Cra is weaker than Sadida for pure farming on a single-account server.","Personalmente, creo que el Ocra es inferior al Sadida para farmear en un servidor monocuenta."],
"la classe est bien sur serveur multicompte car son manque de prospection peut être compensé par des Enutrofs qui vont s'occuper de la partie drop, et le crâ du DPS,":["The class works well on multi-account servers because Enutrofs can make up for its lack of prospecting and handle drops while the Cra deals damage.","La clase funciona bien en multicuenta porque los Anutrofs compensan su falta de prospección y se ocupan del botín mientras el Ocra hace daño."],
"sur monocompte les classes doivent être beaucoup plus polyvalente et le sadida permet d'avoir un bon équilibre entre vitesse de clear, prospection et tranquilité sur le farm":["On single-account servers classes need more versatility. Sadida balances clear speed, prospecting and relaxed farming.","En monocuenta las clases deben ser más versátiles. El Sadida equilibra velocidad, prospección y comodidad al farmear."],
"Quel stuff minimum pour farm le Meulou ?":["What is the minimum build for farming Moowolf?","¿Qué equipamiento mínimo necesito para farmear al Maxilubo?"],
"Je conseille minimum d'avoir 2 exos PM et d'avoir un Dofus Ébène au grand minimum. Si vous n'avez pas ces items, vous allez être trop lents et d'autres spots seront beaucoup plus intéressants.":["I recommend at least two MP exos and an Ebony Dofus. Without them you will be too slow and other spots will be more worthwhile.","Recomiendo al menos dos exos de PM y un Dofus Ébano. Sin ellos serás demasiado lento y otros lugares serán más rentables."],
"Rentabilité variable selon les bots ou le temps de lancer les combats si beaucoup de joueurs":["Profit varies with bots and the time needed to start fights when the dungeon is crowded.","La rentabilidad varía según los bots y la espera para iniciar combates cuando hay muchos jugadores en la mazmorra."],
"Vendre brut, aucun craft. Sous le niveau 148 : cape de classe à la place des bottes.":["Sell resources as they are. Below level 148, use the class cloak instead of the boots.","Vende los recursos sin fabricar. Antes del nivel 148, usa la capa de clase en lugar de las botas."],
"Stacker les parchemins par 100 et fabriquer les clés.":["Stack scrolls in batches of 100 and craft Bworker keys.","Reúne pergaminos en lotes de 100 y fabrica las llaves."],
"Chasseur, 5 PM, 500 PP, 10 PA pour les groupes multiples et poison recommandé.":["Need Hunter, 5 MP and 500 PP, need 10 AP for Manifold Bramble and poisons on the same turn","Necesitas Cazador, 5 PM y 500 PP, necesitas 10 PA para usar Zarzas Múltiples y venenos en el mismo turno."],
"Chasseur, 5 PM, 500 PP, 10 PA pour les groupes multiples, poison et dégâts recommandés.":["Need Hunter, 5 MP and 500 PP, need 10 AP for Manifold Bramble and poisons on the same turn","Necesitas Cazador, 5 PM y 500 PP, necesitas 10 PA para usar Zarzas Múltiples y venenos en el mismo turno."],
"Nécessite d’être Bontarien pour utiliser le prisme.":["Requires Bonta alignment to use the prism.","Requiere alineamiento bontariano para usar el prisma."],
"6 PM nécessaires (2 exos PM), 500 PP+, chasseur et Ébène si possible.":["Requires 6 MP (2 MP exos), 500+ PP, Hunter and an Ebony Dofus if possible.","Necesitas 6 PM (2 exos de PM), 500+ PP, Cazador y un Dofus Ébano si es posible."],
"6 PM nécessaires, 500 PP+, chasseur et Ébène si possible.":["Requires 6 MP, 500+ PP, Hunter and an Ebony Dofus if possible.","Necesitas 6 PM, 500+ PP, Cazador y un Dofus Ébano si es posible."]
};
let lang='fr';try{lang=document.cookie.match(/(?:^|; )loleyke_language=(fr|en|es)/)?.[1]||localStorage.getItem('loleyke_language')||'fr'}catch{}
if(!['fr','en','es'].includes(lang))lang='fr';
const originals=new WeakMap();
function translate(root=document.body){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 for(const n of nodes){if(/^(SCRIPT|STYLE|OPTION)$/.test(n.parentElement?.tagName))continue;let current=n.nodeValue;let original=originals.get(n);if(original===undefined){original=current;originals.set(n,original)}let trimmed=original.trim();let replacement=dict[trimmed]?.[lang==='en'?0:1];if(lang!=='fr' && replacement===undefined){
 const i=lang==='en'?0:1;
 if(/^Niveau minimum /.test(trimmed))replacement=trimmed.replace('Niveau minimum ',['Minimum level ','Nivel mínimo '][i]);
 else if(lang==='en' && /^(PA|PM) \d+/.test(trimmed))replacement=trimmed.replace(/^PA /,'AP ').replace(/^PM /,'MP ');
 else if(/^Niveau /.test(trimmed))replacement=trimmed.replace('Niveau ',['Level ','Nivel '][i]);
 else if(/^\d+ résultats?$/.test(trimmed))replacement=trimmed.replace(/résultats?/,['results','resultados'][i]);
 else if(trimmed==='Sadida · optimisé')replacement=['Sadida · optimized','Sadida · optimizado'][i];
 else if(trimmed==='Sadida · non optimisé')replacement=['Sadida · not optimized','Sadida · sin optimizar'][i];
 }
 if(lang!=='fr' && /^\d{2} [\p{L}.]+ \d{4}$/u.test(trimmed)){
 const months={'janv.':['Jan','ene'],'févr.':['Feb','feb'],'mars':['Mar','mar'],'avr.':['Apr','abr'],'mai':['May','may'],'juin':['Jun','jun'],'juil.':['Jul','jul'],'août':['Aug','ago'],'sept.':['Sep','sept'],'oct.':['Oct','oct'],'nov.':['Nov','nov'],'déc.':['Dec','dic']};
 const [day,month,year]=trimmed.split(' ');if(months[month])replacement=day+' '+months[month][lang==='en'?0:1]+' '+year;
 }
 if(lang==='fr')replacement=trimmed;if(replacement!==undefined)n.nodeValue=original.replace(trimmed,replacement)}
 const itemNames={"1016": ["The Treemu", "El Abramú"], "1076": ["Lars Amulet", "Amuleto del Bandido"], "1108": ["Dreggon Amulet", "Amuleto del Dragohuevo"], "1111": ["Minotot Necklace", "Collar del Minotot"], "1118": ["Ancestral Torc", "Torque Ancestral"], "1133": ["Royal Pippin Amublop", "Amublop Reineta Real"], "1142": ["Kralomansion", "Kralamansion"], "2069": ["Arcadia Bow", "Arco Hadia"], "5009": ["Robber Daggers", "Dagas del Bandido"], "6008": ["Kralove Cutting Sword", "Cortadora de kralamares"], "6014": ["Tyse Pick", "Pico"], "7057": ["Hammer O'In", "Martillo Xiko"], "9012": ["Ring of Satisfaction", "Anillo de Satisfacción"], "9045": ["Ringtree", "Anibra"], "9047": ["Gelano", "Gelanillo"], "9052": ["Loopine's Ring", "Anillo de Lúpin"], "9072": ["Prespic Ring", "Anillo del prespic"], "9077": ["Gangster Ring", "Anillo del Bandido"], "9100": ["Tofu Ring", "Anillo del tofu"], "9113": ["Moowolf Ring", "Anillo del maxilubo"], "9114": ["Dreggon Ring", "Anillo del Dragohuevo"], "9116": ["Minotot Bracelet", "Pulsera del Minotot"], "9138": ["Mopy King Sovereign Seal", "Soberano sello del Rey Stropajo"], "9142": ["Kringlove", "Kralanillo"], "9145": ["Head Band", "Anilamar"], "9154": ["Royal Pippin Blop Ring", "Blopanillo Reineta Real"], "9158": ["Pot-Bellied Bracelet", "Brazalete Destripador"], "9159": ["Nose Ring", "Anillo Bliterado"], "10012": ["Adelus", "El Adelus"], "10014": ["Trembling Dodu Belt", "Cinturón del Temblador Regordete"], "10015": ["Event Belt", "Cinturón de los Vientos"], "10071": ["Prespic Belt", "Cinturón del prespic"], "10072": ["Robber Belt", "Cinturón del Bandido"], "10104": ["Dreggon Belt", "Cinturón del Dragohuevo"], "10112": ["Ancestral Treechelt", "Abratura Ancestral"], "10134": ["Slice of Undergrowth", "Rodaja de sotobosque"], "10170": ["Feathered Belt", "Cinturón de plumas"], "11028": ["Sewer Warden Boots", "Botas del Guardián de las Alcantarillas"], "11030": ["Royal Gobboots", "Jalabotas Reales"], "11038": ["Satisfaction Boots", "Botas de Satisfacción"], "11086": ["Dreggon Boots", "Botas del Dragohuevo"], "11096": ["Ancestral Shin Guards", "Protege Tibia Ancestral"], "11115": ["Ta Boots", "Botines de sotobosque"], "11164": ["Ghouloshes", "Las Grobuchas"], "16059": ["Korko Kousto", "Korko Kusko"], "16081": ["Prespwig", "Sombrero del prespic"], "16125": ["Koalak Headgear", "Sombrero del koalak"], "16128": ["Helmetofu", "Kaskofu"], "16172": ["Doro L. Blak", "Doro le Black"], "16174": ["Ancestral Treechelmet", "Abracaska Ancestral"], "16199": ["Thierry Voodoo Mask", "Máscara Bodú Thierry"], "16200": ["Jav Voodoo Mask", "Máscara Bodú Jav"], "17009": ["Elya Wood's Cloak", "Capa de Elya Wood"], "17049": ["Vegicape", "Vegacapa"], "17075": ["Prespic Cloak", "Capa de prespic"], "17097": ["Tofu Cloak", "Capa del tofu"], "17115": ["Dreggon Cape", "Capa de Dragohuevo"], "17116": ["Minotot Cloak", "Capa del Minotot"], "17126": ["Ancestral Treecape", "Abrakapa Ancestral"], "17175": ["Ilyzawing Cape", "Capa Ilyzala"], "18017": ["Atooin", "Tortuga"], "18061": ["Sting", "Otazo"], "19051": ["Canni Blade", "Hacha de Lamelas"], "23001": ["Crimson Dofus", "Dofus Púrpura"], "23003": ["Turquoise Dofus", "Dofus Turquesa"], "23006": ["Cawwot Dofus", "Dofus Zanahowia"], "23007": ["Ebony Dofus", "Dofus Ébano"], "23008": ["Black-Spotted Dofus", "Dofus Salpicado"], "23010": ["Kaliptus Dofus", "Dofus Kalipto"], "23012": ["Ochre Dofus", "Dofus Ocre"], "97030": ["Turquoise Dragoturkey", "Dragopavo turquesa"]};
 document.querySelectorAll('.preview-slot.filled').forEach(slot=>{
   const img=slot.querySelector('img[src*="/items/"]'),title=slot.querySelector('.item-tooltip strong');
   const id=img?.getAttribute('src')?.match(/items\/(\d+)-/)?.[1];
   if(!title||!itemNames[id])return;
   if(!title.dataset.originalName)title.dataset.originalName=title.textContent;
   title.textContent=lang==='fr'?title.dataset.originalName:itemNames[id][lang==='en'?0:1];
   slot.querySelectorAll('.jet-line span').forEach(line=>{
     if(!line.dataset.originalStat)line.dataset.originalStat=line.textContent;
     let stat=line.dataset.originalStat;
     if(lang!=='fr'){
       stat=stat.replace(/^Renvoi\s+(.+?)\s+dommages$/i,(_,amount)=>(lang==='en'?'Reflects ':'Reenvío ')+amount+(lang==='en'?' Damage':' daños'));
       const terms=[
       [/Rés\. Neutre/gi,['Neutral Res.','Res. neutral']],[/Rés\. Terre/gi,['Earth Res.','Res. tierra']],
       [/Rés\. Feu/gi,['Fire Res.','Res. fuego']],[/Rés\. Eau/gi,['Water Res.','Res. agua']],
       [/Rés\. Air/gi,['Air Res.','Res. aire']],[/Dommages finaux/gi,['Final damage','Daños finales']],
       [/Dommages subis/gi,['Damage taken','Daños recibidos']],[/Vitalité/gi,['Vitality','Vitalidad']],
       [/Sagesse/gi,['Wisdom','Sabiduría']],[/Force/gi,['Strength','Fuerza']],
       [/Intelligence/gi,['Intelligence','Inteligencia']],[/Chance/gi,['Chance','Suerte']],
       [/Agilité/gi,['Agility','Agilidad']],[/Prospection/gi,['Prospecting','Prospección']],
       [/Initiative/gi,['Initiative','Iniciativa']],[/Critique/gi,['Critical','Crítico']],
       [/Dommages/gi,['Damage','Daños']],[/Résistance/gi,['Resistance','Resistencia']],
       [/Invocations?/gi,['Summons','Invocaciones']],[/Soins?/gi,['Heals','Curas']],[/Piège/gi,['Trap','Trampa']],[/Renvoi à dommages/gi,['Damage reflected','Reenvío de daños']],[/Dégât/gi,['Damage','Daño']],[/Vol Eau/gi,['Water steal','Robo de agua']],[/Vol Terre/gi,['Earth steal','Robo de tierra']],[/Vol Or/gi,['Kamas stolen','Robo de kamas']],
       [/\bPA\b/g,['AP','PA']],[/\bPM\b/g,['MP','PM']],[/\bPO\b/g,['Range','Alcance']],
       [/\sà\s/g,[' to ',' a ']]
       ];
       for(const [pattern,words] of terms)stat=stat.replace(pattern,words[lang==='en'?0:1]);
     }
     if(line.textContent!==stat)line.textContent=stat;
   });
 });
 const attributeTranslations={
  'Ouvrir le stuff sur DofusBook':['Open the build on DofusBook','Abrir el equipamiento en DofusBook'],
  'Ouvrir le tableur de détail':['Open the detailed spreadsheet','Abrir la hoja de cálculo detallada'],
  'Ouvrir le guide vidéo':['Open the video guide','Abrir la guía en vídeo']
 };
 document.querySelectorAll('[title],[aria-label]').forEach(element=>{
  for(const attr of ['title','aria-label']){
   const key='original'+(attr==='title'?'Title':'Aria');
   const value=element.getAttribute(attr);if(!value)continue;
   if(!element.dataset[key])element.dataset[key]=value;
   const source=element.dataset[key],translation=attributeTranslations[source];
   if(translation)element.setAttribute(attr,lang==='fr'?source:translation[lang==='en'?0:1]);
   else if(/^Ouvrir .+ sur DofusBook$/.test(source)){
    const label=source.slice(7,-14).replace(/^Niveau /,lang==='en'?'Level ':lang==='es'?'Nivel ':'Niveau ');
    element.setAttribute(attr,lang==='fr'?source:(lang==='en'?'Open '+label+' on DofusBook':'Abrir '+label+' en DofusBook'));
   }
  }
 });
 document.querySelectorAll('.preview-slot:not(.filled)').forEach(slot=>{
   if(!slot.dataset.originalSlot)slot.dataset.originalSlot=slot.dataset.slot;
   const names={'Bouclier':['Shield','Escudo'],'Arme':['Weapon','Arma'],'Anneau':['Ring','Anillo'],'Ceinture':['Belt','Cinturón'],'Bottes':['Boots','Botas'],'Coiffe':['Headgear','Sombrero'],'Amulette':['Amulet','Amuleto'],'Cape':['Cloak','Capa'],'Familier':['Pet','Mascota']};
   const original=slot.dataset.originalSlot;
   const label=lang==='fr'?original:(names[original]?.[lang==='en'?0:1]||original);
   slot.dataset.slot=label;slot.setAttribute('aria-label',label);
 });
 document.querySelectorAll('a[href*="d-bk.net/"]').forEach(a=>{
  const original=a.dataset.originalBuildUrl||a.getAttribute('href');
  a.dataset.originalBuildUrl=original;
  a.href=original.replace(/(d-bk\.net\/)(?:fr|en|es)(\/r\/)/,'$1'+lang+'$2');
 });
 const themes={fr:['Obsidienne','Braise','Beige · rétro'],en:['Obsidian','Ember','Beige · retro'],es:['Obsidiana','Brasa','Beige · retro']};
 document.querySelectorAll('#theme option').forEach((option,i)=>{option.textContent=themes[lang][i]});
 document.querySelector('#theme').setAttribute('aria-label',lang==='fr'?'Thème du site':lang==='en'?'Site theme':'Tema del sitio');
 document.documentElement.lang=lang;
 const search=document.querySelector('#search');if(search)search.placeholder=lang==='fr'?'Rechercher une zone, une note…':lang==='en'?'Search an area or note…':'Buscar una zona o nota…';
}
let pending=false;const obs=new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{obs.disconnect();translate();obs.observe(document.body,{childList:true,subtree:true});pending=false})});
const pickers=document.querySelectorAll('[data-language]');
function updateLanguageButtons(){pickers.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===lang)))}
pickers.forEach(button=>button.addEventListener('click',()=>{lang=button.dataset.language;try{localStorage.setItem('loleyke_language',lang);document.cookie='loleyke_language='+lang+'; Max-Age=31536000; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}catch{}obs.disconnect();translate();updateLanguageButtons();obs.observe(document.body,{childList:true,subtree:true})}));updateLanguageButtons();translate();obs.observe(document.body,{childList:true,subtree:true});
})();
