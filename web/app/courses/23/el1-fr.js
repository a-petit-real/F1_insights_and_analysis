// Analyse EL1 — Grand Prix d'Abu Dhabi (Yas Marina Circuit), round 23,
// dernière manche de la saison 2026. PREMIER article de ce week-end (aucune
// analyse EL/Quali/pré-analyse antérieure pour ce round) : pas d'historique
// narratif à prolonger, tout part de cette séance.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11429,
// Practice 1, 2026-12-04 09:30->10:30 UTC = vendredi 13:30-14:30 heure locale
// d'Abu Dhabi), classement/secteurs/relais/météo vérifiés directement depuis
// la base via scripts/practice_briefing.py (22 pilotes classés).
//
// POINT DE RIGUEUR CRITIQUE — deux tours supprimés par les commissaires,
// absents de la base brute (OpenF1 enregistre la télémétrie, pas les
// pénalités de limites de piste) : le classement brut de practice_laps place
// Norris 2e (1:26,494) et Lawson 13e (1:27,464), mais le classement officiel
// (vérifié de façon concordante sur deux sources indépendantes, Autosport et
// PlanetF1, toutes deux lues intégralement via fetch-url.yml) place Norris
// 8e (1:27,057, +0,676s) et Lawson 16e (1:27,751, +1,370s) — leurs tours
// chronométrés les plus rapides ont été supprimés pour dépassement des
// limites de piste, une décision de commissaires qu'aucune des deux tables
// locales (practice_laps/practice_stints) ne peut refléter. Numéro officiel
// retenu dans tout cet article plutôt que le numéro brut, conformément à la
// règle de vérification déjà appliquée aux rounds 20 (Hülkenberg) et 22
// (Bortoleto) — le second tour de Norris (1:27,057, au tour 14 de la base,
// confirmé identique au centième) a pu être retrouvé dans practice_laps et
// sert de base aux comparaisons chiffrées de la section 02.
//
// Analyse technique quantifiée (scripts/practice_briefing_laptimes_by_car.py,
// 4 voitures : VER/NOR/LEC/HAM). Comparaison en deux temps : (1) un relais
// long à haut régime d'essence en fin de séance, sur gomme MEDIUM, existe
// pour Verstappen (tours 16-25, relais final, 7/7 tours gardés après filtre
// 103% de la médiane — moyenne 1:30,730) ET pour Norris (tours 16-26, même
// relais final, 7/7 tours gardés après exclusion d'un tour clairement hors
// norme au tour 18 — moyenne 1:31,060) : les deux seuls pilotes de cette
// comparaison à avoir enchaîné un relais propre assez long pour un calcul
// fiable, sur la même gomme. (2) Pour Leclerc et Hamilton, aucun relais
// HARD ou SOFT de cette séance n'a offert plus de deux tours propres
// consécutifs (trafic/tours de mise en température quasi systématiques dans
// chaque relais) — comparaison limitée au meilleur tour propre par gomme
// (HARD et SOFT), échantillon court signalé comme tel plutôt que masqué
// derrière une moyenne de relais qui n'existe pas réellement dans les
// données. Vitesses de pointe (speedST) = valeur brute du tour cité, aucune
// estimation.
//
// Aucun canal FastF1 (gaz/frein/rapport/régime/DRS) pour cet article : la
// règle éditoriale (point b-ter) les réserve à la course, pas aux EL/Qualifs
// — non applicable ici, pas une absence de données à signaler comme un
// manque.
//
// Sourcing élargi (minimum 4 sources indépendantes, 2 généralistes + de
// l'analyse technique + institutionnel + communication directe pilote,
// conformément à la règle éditoriale de docs/OPERATIONS.md) :
// - PlanetF1 (généraliste n°1) et Motorsport Week (généraliste n°2) :
//   rapports de séance complets lus intégralement via fetch-url.yml, tous
//   deux datés du 4 décembre 2026, classement complet concordant au
//   millième entre eux.
// - Autosport (technique/analytique) : rapport de séance lu intégralement,
//   seule source à documenter la citation radio de Verstappen qualifiant le
//   comportement de sa voiture en virages rapides de « disaster », ainsi
//   que la suppression du tour de Norris pour limites de piste.
// - GPblog (généraliste n°3, compte-rendu "as it happened" détaillé) :
//   chronologie complète de la séance lue intégralement, confirme la plainte
//   de Verstappen sur la direction assistée et la liste complète des
//   remplaçants.
// - Formula1.com (officiel/institutionnel) : titre d'actualité confirmé en
//   page d'accueil (« Verstappen tops FP1 in Abu Dhabi from Leclerc and
//   Hamilton ») — PIÈGE ÉVITÉ : une recherche sur un intitulé presque
//   identique a d'abord renvoyé un article Formula1.com de 2021 (même
//   circuit, même type de titre, année totalement différente — « Dec 10,
//   2021 » explicitement daté dans le corps du texte) qui a été lu puis
//   écarté après vérification du contenu réellement fetché plutôt que du
//   titre ou de l'URL.
// - Ferrari.com (institutionnel + communication directe pilote) : page
//   d'accueil F1 du site officiel de l'écurie lue intégralement via
//   fetch-url.yml, confirme trois titres publiés par l'écurie elle-même
//   autour de ce Grand Prix — « Free practice 1: Charles second, Lewis
//   third » (résultat de cette séance précise) et deux citations distinctes
//   de bilan de saison, « Lewis on 2026: We've made a huge step this year »
//   et « Charles: A demanding season, but we responded well ». Seuls les
//   titres de ces deux dernières pages ont pu être récupérés (contenu
//   complet non accessible depuis la page d'accueil) — signalé honnêtement
//   plutôt que masqué, et ces deux citations sont explicitement de bilan de
//   saison, pas des réactions à cette séance précise, pour ne pas les faire
//   passer pour autre chose qu'elles ne sont.
//
// Tentative explicitement infructueuse (recherche étendue sur l'ensemble des
// sites "Technique/Analytique" listés dans docs/SOURCES.md, pour satisfaire
// la règle des 2 sources techniques minimum) : Motorsport.com, The Race,
// RaceFans.net, JA on F1 et Motorsport Magazine n'ont chacun renvoyé que du
// contenu de la vraie saison 2025 (classements, noms d'écuries incompatibles
// avec la grille 2026) ou aucun résultat du tout — écartés conformément à la
// règle de vérification du contenu réellement fetché, jamais du titre ou de
// l'URL seuls. Aucune analyse technique dédiée distincte d'un compte-rendu de
// séance n'a pu être trouvée publiée aussi peu de temps (quelques heures)
// après la fin de la séance — signalé honnêtement, avec Autosport comme
// seule source technique/analytique disponible pour cet article, plutôt que
// comblé par une deuxième source de façade ou une citation fabriquée.
//
// Analyse Hamilton (règle éditoriale c-bis, 2026-11-09) : Lewis Hamilton a
// pris part à cette séance (3e officiel, +0,292s). NIVEAU VOITURE : sur
// gomme SOFT (tour de référence des deux pilotes), Leclerc devance Hamilton
// de 0,038s (86,673 contre 86,635) — écart concentré entièrement dans le
// secteur 1 (Leclerc plus rapide de 0,100s) et, à un degré moindre, le
// secteur 2 (0,030s) ; Hamilton reprend 0,092s dans le secteur 3. Sur gomme
// HARD, l'écart s'inverse sur le meilleur tour propre disponible : Hamilton
// plus rapide de 0,086s (87,564 contre 87,650) — mais ces deux échantillons
// HARD comme SOFT reposent sur un seul tour propre identifiable par
// composé pour chacun des deux pilotes, signalé explicitement comme une
// limite plutôt que lissé en une tendance générale. Aucun relais long propre
// comparable n'a pu être établi pour la paire Ferrari cette séance,
// contrairement à Verstappen et Norris (section 02) — absence de signal
// documentée plutôt que masquée. Vitesses de pointe quasi identiques sur les
// tours SOFT de référence (304 Leclerc, 301 Hamilton). Aucun canal FastF1
// pour cette séance (non applicable aux EL, voir plus haut). NIVEAU
// PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à
// Hamilton pour cette séance n'a été trouvé dans l'ensemble des sources
// consultées — signalé explicitement plutôt qu'improvisé, conformément à la
// règle éditoriale. Les titres Ferrari.com évoqués dans le sourcing
// ci-dessus sont des bilans de saison généraux, pas des réactions à cette
// séance, et ne sont donc pas réutilisés comme matière pour cette section.
//
// Zéro contenu « people » : aucune information sur la vie privée des
// pilotes n'apparaît dans cet article — la mention du mal de dos de Lance
// Stroll (raison sportive de son remplacement en EL1, reprise par Autosport
// et GPblog) et celle de la panne hydraulique chez Haas restent des faits de
// piste/forme physique, pas des éléments de vie privée.
export const ROUND23_EL1_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix d'Abu Dhabi · Yas Marina Circuit · EL1 — vendredi 4 décembre</p>
    <p class="verdict">Max Verstappen prend le meilleur temps de cette dernière EL1 de la saison (1:26,381) sans même chausser la gomme la plus tendre — les deux Ferrari, elles sur softs, ne font pas mieux que 2e et 3e. Fait marquant distinct : le classement officiel diffère du relevé brut de télémétrie sur deux positions, les meilleurs tours de Lando Norris et Liam Lawson ayant été supprimés pour dépassement des limites de piste.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">1:26,381</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#E8002D"></span><span class="drv">Leclerc</span> <span class="gap">+0,254s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#E8002D"></span><span class="drv">Hamilton</span> <span class="gap">+0,292s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Piastri</span> <span class="gap">+0,326s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Iwasa</span> <span class="gap">+0,342s</span></div>
    </div>
    <p class="subverdict">Dernier week-end de la saison 2026 à Yas Marina, au format standard (pas de Sprint). Plateau largement remanié pour les essais obligatoires de pilotes de réserve : Ayumu Iwasa pour Isack Hadjar et Frederik Vesti pour George Russell chez Red Bull/Mercedes, Jak Crawford et Stoffel Vandoorne pour les deux titulaires d'Aston Martin — Vandoorne remplaçant Lance Stroll, en gestion d'un mal de dos contracté au Qatar mais attendu dès l'EL2 selon Autosport et GPblog. Météo stable et sèche sur toute l'heure (air ~28,3°C, piste ~37-38°C, aucune pluie), à l'exception d'une valeur de température de piste manifestement erronée (0,00°C relevée à t+50 min, un artefact de capteur isolé plutôt qu'un vrai refroidissement, signalé ici plutôt que lissé).</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-el1-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Verstappen devant sans les softs — et un classement officiel à deux corrections près du relevé brut</h2>
    <p>Max Verstappen boucle son tour de référence (1:26,381) au 11<sup>e</sup> tour de la séance, sur gomme MEDIUM — Autosport et Motorsport Week notent tous deux explicitement que Red Bull a choisi de garder ses softs en réserve pour plus tard dans le week-end, sans que cela change l'ordre en tête. Les deux Ferrari, elles sur la gomme la plus tendre, ne font pas mieux : Charles Leclerc 2<sup>e</sup> (+0,254s), Lewis Hamilton 3<sup>e</sup> (+0,292s, 0,038s derrière son coéquipier). Oscar Piastri complète le top 4 pour McLaren (+0,326s), devant Ayumu Iwasa — remplaçant d'Isack Hadjar chez Red Bull et déjà cité par Motorsport Week comme « le plus rapide des pilotes de réserve » cette séance (+0,342s, également sur MEDIUM).</p>
    <p>Sur le radio de son stand, Verstappen s'est plaint à deux reprises durant l'heure : d'abord d'une sensation inhabituelle dans la direction assistée (rapporté par GPblog), puis, plus tard dans la séance, du comportement de sa monoplace dans les virages rapides, qu'il qualifie de « disaster » — une citation radio rapportée par Autosport, en contraste direct avec le temps qu'il signe dans le même temps. Une plainte sur la voiture qui coexiste avec la pole provisoire de cette heure, sans que les deux faits se contredisent nécessairement : une voiture jugée délicate par son pilote peut rester la plus rapide du plateau dans l'absolu.</p>
    <p>Point de rigueur à ne pas laisser de côté : le classement officiel de cette séance (vérifié de façon concordante sur deux sources indépendantes, Autosport et PlanetF1) diffère sur deux positions du relevé brut de la base de données locale. Lando Norris, 2<sup>e</sup> en télémétrie brute avec 1:26,494, voit ce tour supprimé pour dépassement des limites de piste — Autosport le documente explicitement — et retombe à la 8<sup>e</sup> place officielle avec 1:27,057. Liam Lawson connaît la même mésaventure, de la 13<sup>e</sup> position brute (1:27,464) à la 16<sup>e</sup> officielle (1:27,751). Aucune des deux tables locales (practice_laps, practice_stints) ne peut refléter une pénalité de commissaires — une limite de la donnée OpenF1 déjà rencontrée sur ce site (rounds 20 et 22) plutôt qu'une anomalie propre à cette séance. Classement officiel retenu pour l'ensemble de cet article.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-el1-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Rythme chiffré : le seul vrai relais long de la séance confirme l'avance Red Bull sur McLaren</h2>
    <p>Requête dédiée sur les tours bruts de quatre voitures (scripts/practice_briefing_laptimes_by_car.py : Verstappen, Norris, Leclerc, Hamilton). Un seul relais de cette séance s'est révélé assez long et assez propre pour un calcul de moyenne fiable : le relais final MEDIUM à haut régime d'essence, couru à la fois par Verstappen (tours 16-25, 7 tours gardés après filtre) et par Norris (tours 16-26, 7 tours gardés après exclusion d'un tour isolé nettement hors norme au tour 18). Pour Leclerc et Hamilton, aucun relais de la séance n'a offert plus de deux tours propres consécutifs — trafic quasi systématique en début de chaque relais — la comparaison Ferrari se limite donc au meilleur tour propre par composé, un échantillon court signalé comme tel plutôt que masqué.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pilote</th><th>Référentiel</th><th>Temps</th><th>V. pointe (speedST)</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Relais MEDIUM tours 16-25 (7/7 tours)</td><td>1:30,730 (moyenne)</td><td>309 km/h (meilleur tour)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>Relais MEDIUM tours 16-26 (7/7 tours)</td><td>1:31,060 (moyenne)</td><td>302 km/h (tour officiel)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Meilleur tour propre — HARD</td><td>1:27,650 (1 tour)</td><td>303 km/h</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Meilleur tour propre — HARD</td><td>1:27,564 (1 tour)</td><td>303 km/h</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Meilleur tour propre — SOFT (tour officiel)</td><td>1:26,635 (1 tour)</td><td>304 km/h</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Meilleur tour propre — SOFT (tour officiel)</td><td>1:26,673 (1 tour)</td><td>301 km/h</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <p>Deux lectures distinctes. D'abord, sur le seul relais long réellement comparable de la séance, Verstappen tourne en moyenne 0,33 seconde par tour plus vite que Norris (1:30,730 contre 1:31,060 sur sept tours chacun) — un écart de rythme de relais qui va dans le même sens que l'écart du tour sec officiel (0,676s), mais d'une ampleur bien moindre une fois le fuel et le pneu stabilisés, cohérent avec un tour sec de Norris obtenu sur une gomme plus tendre (SOFT officiellement classé, contre MEDIUM pour Verstappen) que ne reflète pas la comparaison en relais, où les deux pilotes roulent sur la même gomme. Ensuite, sur le plan du seul tour propre disponible, Red Bull et Ferrari se tiennent en réalité très près : Verstappen (86,381, MEDIUM) ne devance Leclerc (86,635, SOFT) que de 0,254s dans l'absolu, un écart de composé différent qui complique toute lecture simple du rythme pur. Les deux Ferrari se tiennent elles-mêmes dans un mouchoir serré sur chaque composé commun (0,086s en faveur de Hamilton sur HARD, 0,038s en faveur de Leclerc sur SOFT) — section 03 pour le détail secteur par secteur.</p>
    <div class="callout">Réserve méthodologique explicite : les quatre valeurs Leclerc/Hamilton de ce tableau reposent chacune sur un seul tour propre identifiable par composé, pas sur une moyenne de relais — moins robuste statistiquement que les sept tours disponibles pour Verstappen et Norris, mais c'est la seule donnée que cette séance offre pour comparer les deux Ferrari gomme par gomme.</div>
  </div>
</section>

<section class="block" data-num="03" id="sec-el1-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton : un écart Ferrari qui s'inverse selon le composé, rien à signaler au niveau pilotage pour cette séance</h2>
    <p>Lewis Hamilton a pris part à cette séance et termine 3<sup>e</sup> officiel (+0,292s). NIVEAU VOITURE : sur le tour de référence officiel, en gomme SOFT, Leclerc devance Hamilton de 0,038s (86,635 contre 86,673) — un écart entièrement concentré dans le secteur 1 (Leclerc plus rapide de 0,100s) et, à un degré moindre, le secteur 2 (0,030s) ; Hamilton reprend 0,092s dans le secteur 3, suffisant pour ramener l'écart final sous les quatre centièmes. Sur gomme HARD, en revanche, c'est Hamilton qui fait la meilleure marque disponible, de 0,086s (87,564 contre 87,650) — un écart qui s'inverse donc selon le composé plutôt que de pointer dans une seule direction. Vitesses de pointe quasi identiques sur HARD (303 km/h chacun) et proches sur SOFT (304 Leclerc, 301 Hamilton). Ces quatre chiffres reposent chacun sur un seul tour propre par pilote et par composé (section 02) — aucun relais long comparable n'a pu être établi pour la paire Ferrari cette séance, contrairement à Verstappen et Norris, une absence de signal documentée plutôt que masquée derrière une extrapolation. Aucun canal FastF1 (gaz/frein/rapport/régime/DRS) n'est de toute façon disponible pour cette analyse : la règle éditoriale de ce site les réserve à la course, pas aux séances d'essais — non applicable ici plutôt qu'un manque à déplorer.</p>
    <p>NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'a été trouvé dans l'ensemble des sources consultées pour cet article — signalé explicitement plutôt qu'improvisé, conformément à la règle éditoriale. Le site officiel de Ferrari publie, en toile de fond de ce week-end, deux citations de bilan de la saison 2026 — Hamilton estimant que l'écurie a « fait un grand pas cette année », Leclerc décrivant « une saison exigeante, mais nous avons bien répondu » — mais ces deux titres sont des bilans généraux de saison, pas des réactions à cette séance précise, et ne sont donc pas utilisés ici comme matière d'analyse de cette EL1.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-el1-4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement complet EL1 (officiel)</h2>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos</th><th>Pilote</th><th>Écurie</th><th>Meilleur tour</th><th>Écart</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:26,381</td><td>—</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:26,635</td><td>+0,254s</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:26,673</td><td>+0,292s</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:26,707</td><td>+0,326s</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Iwasa</td><td>Red Bull Racing</td><td>1:26,723</td><td>+0,342s</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:26,727</td><td>+0,346s</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Vesti</td><td>Mercedes</td><td>1:27,023</td><td>+0,642s</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:27,057</td><td>+0,676s</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Bearman</td><td>Haas F1 Team</td><td>1:27,240</td><td>+0,859s</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:27,283</td><td>+0,902s</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:27,356</td><td>+0,975s</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lindblad</td><td>Racing Bulls</td><td>1:27,380</td><td>+0,999s</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Bortoleto</td><td>Audi</td><td>1:27,499</td><td>+1,118s</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Hulkenberg</td><td>Audi</td><td>1:27,536</td><td>+1,155s</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:27,583</td><td>+1,202s</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lawson</td><td>Racing Bulls</td><td>1:27,751</td><td>+1,370s</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:28,092</td><td>+1,711s</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Camara</td><td>Haas F1 Team</td><td>1:28,109</td><td>+1,728s</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:28,741</td><td>+2,360s</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#229971"></span> Vandoorne</td><td>Aston Martin</td><td>1:28,764</td><td>+2,383s</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#229971"></span> Crawford</td><td>Aston Martin</td><td>1:29,242</td><td>+2,861s</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:31,402</td><td>+5,021s</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-el1-5">
  <div class="prose">
    <h2 class="sectitle">Le contexte du week-end</h2>
    <p>Quatre remplacements de titulaires pour cette première heure du dernier week-end de la saison : Ayumu Iwasa pour Isack Hadjar et Frederik Vesti pour George Russell (essais obligatoires de pilotes de réserve), ainsi que, chez Aston Martin, Jak Crawford et Stoffel Vandoorne pour les deux titulaires — Vandoorne remplaçant Lance Stroll, en gestion d'un mal de dos contracté au Grand Prix du Qatar la semaine précédente mais attendu de retour dès l'EL2 selon Autosport et GPblog. Côté incidents techniques, Haas signale une fuite de fluide ayant limité le roulage de Rafael Camara (18<sup>e</sup>) sans conséquence au-delà de cette séance, et Cadillac confirme un problème non précisé sur la voiture de Valtteri Bottas, dernier du classement (+5,021s) — l'écurie doit le résoudre avant l'EL2. Pierre Gasly disputera ce week-end son 200<sup>e</sup> Grand Prix, un jalon relevé par Motorsport Week.</p>
    <p>Météo stable et sèche sur l'ensemble de l'heure : air oscillant entre 27,9°C et 28,5°C, température de piste comprise entre 36,4°C et 38,8°C hors une valeur isolée de 0,00°C relevée à t+50 minutes — un artefact de capteur ponctuel plutôt qu'un vrai refroidissement brutal de la piste, signalé ici comme tel. Aucune pluie sur l'ensemble de la séance, humidité en légère hausse progressive de 52% à 57% à mesure que l'heure avance. Cette EL1 se déroulant en plein jour, loin des conditions nocturnes de la qualification et de la course, sa représentativité pour le reste du week-end reste limitée — un point que Motorsport Week relève explicitement.</p>
  </div>
</section>

<section class="block" id="sec-el1-6">
  <details class="sources">
    <summary>Sources utilisées — EL1 Abu Dhabi (6 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11429 : classement brut, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">The Pit Wall — requête dédiée tours bruts par voiture (scripts/practice_briefing_laptimes_by_car.py, 4 voitures VER/NOR/LEC/HAM) : base du relais long VER/NOR et des meilleurs tours propres Leclerc/Hamilton de la section 02.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel / communication directe pilote</h5>
      <ul>
        <li><a href="https://www.formula1.com/en/latest" data-desc="Titre d'actualité confirmé en page d'accueil : « Verstappen tops FP1 in Abu Dhabi from Leclerc and Hamilton ». Lu intégralement via fetch-url.yml. Une URL de rapport devinée sur un intitulé presque identique a d'abord renvoyé un article de 2021 (même circuit, titre similaire, daté « Dec 10, 2021 » dans le corps du texte) — écarté après vérification du contenu réellement fetché.">Formula1.com — actualités</a><span class="desc">Formula1.com</span></li>
        <li><a href="https://www.ferrari.com/en-EN/formula1" data-desc="Page d'accueil F1 du site officiel de l'écurie, lue intégralement via fetch-url.yml : confirme le résultat de cette séance (« Free practice 1: Charles second, Lewis third ») et deux citations de bilan de saison des deux pilotes, explicitement signalées comme telles plutôt que comme réactions à cette séance.">Ferrari.com — actualités F1</a><span class="desc">Ferrari.com</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.planetf1.com/news/f1-results-abu-dhabi-grand-prix-2026-fp1" data-desc="Rapport de résultats complet (22 pilotes), lu intégralement via fetch-url.yml — classement officiel utilisé comme référence pour les sections 01 et 04, concordant avec Autosport.">PlanetF1 — résultats EL1</a><span class="desc">PlanetF1</span></li>
        <li><a href="https://www.motorsportweek.com/2026/12/04/max-verstappen-f1-abu-dhabi-gp-fp1-fastest/" data-desc="Rapport de séance complet, lu intégralement via fetch-url.yml — liste complète des remplaçants, jalon des 200 Grands Prix de Gasly, réserve sur la représentativité d'une séance disputée en plein jour.">Motorsport Week — rapport EL1</a><span class="desc">Motorsport Week</span></li>
        <li><a href="https://www.gpblog.com/en/breaking-news/max-verstappen-dominates-abu-dhabi-gp-fp1-on-final-friday-of-2026-season" data-desc="Compte-rendu « as it happened » complet, lu intégralement via fetch-url.yml — chronologie de la séance, plainte de Verstappen sur la direction assistée, liste des remplaçants.">GPblog — compte-rendu EL1</a><span class="desc">GPblog</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Analyse technique</h5>
      <ul>
        <li><a href="https://autosport.com/f1/news/f1-abu-dhabi-gp-fp1-report-10880338/10880338" data-desc="Rapport de séance complet, lu intégralement via fetch-url.yml — seule source à documenter explicitement la citation radio de Verstappen (« disaster » en virages rapides) et la suppression du tour de Norris pour limites de piste, avec classement détaillé par pilote.">Autosport — rapport EL1</a><span class="desc">Autosport</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Tentatives explicitement infructueuses</h5>
      <ul>
        <li><span class="desc">Recherche étendue à l'ensemble des sites "Technique/Analytique" de docs/SOURCES.md pour tenter de satisfaire la règle des 2 sources techniques minimum : Motorsport.com, The Race, RaceFans.net, JA on F1 et Motorsport Magazine — chacun n'a renvoyé que du contenu de la vraie saison 2025 (classements/écuries incompatibles avec la grille 2026) ou aucun résultat exploitable, écartés conformément à la règle de vérification du contenu réellement fetché. Aucune analyse technique dédiée distincte d'un compte-rendu de séance n'a pu être trouvée publiée aussi peu de temps (quelques heures) après la fin de la séance — signalé honnêtement : Autosport reste la seule source technique/analytique disponible pour cet article plutôt qu'une deuxième source de façade.</span></li>
      </ul>
    </div>
  </details>
</section>
`;
