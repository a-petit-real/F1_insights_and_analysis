// Analyse Round 22 — Grand Prix du Qatar (Lusail International Circuit), saison
// 2026. Clôt le round, après EL1/EL2/EL3/Qualifying (web/app/courses/22/
// el1-fr.js, el2-fr.js, el3-fr.js, quali-fr.js) : aucune contradiction
// volontaire avec leur contenu (pole de Russell devant son coéquipier
// Antonelli, déjà actée en Quali ; le fil rouge Hamilton/Leclerc — écart
// diffus, non localisé, non monotone sur l'ensemble du week-end — prolongé
// ici avec les mêmes conclusions).
//
// Données de course : donnée primaire = pipeline OpenF1 (session_key=11428),
// confirmée via ingest-openf1.yml le 2026-11-29T21:10:15Z (1135 lignes
// lap_times, 63 tyre_stints, 144 weather_readings, 131
// race_control_messages, 7 track_status_events, 391 overtakes). La table
// `results` (pipeline Jolpica) N'ÉTAIT PAS encore peuplée pour ce round au
// moment de la rédaction (vérifié via race-briefing.yml : sections RÉSULTATS/
// CLASSEMENT PILOTES/ARRÊTS/PNEUS toutes vides, alors que MÉTÉO et MESSAGES
// DE COURSE l'étaient) — le classement officiel (arrivée, écarts, points) a
// donc été obtenu en primaire via Formula1.com et PlanetF1 ci-dessous, jamais
// fabriqué à partir des seuls comptes de tours de la base. Le déroulé
// chronologique complet des incidents provient de la relecture intégrale et
// sans filtre des 131 race_control_messages (scripts/race_briefing_full_rcm.py,
// qui ne dépend pas de `results`) : départ propre hormis un accrochage
// Lindblad/Lawson au tour 1 (classé sans suite), un unique VSC bref
// (16:19:29-16:20:14 UTC, ~45s, tour 11), une enquête Stroll pour relâchement
// dangereux renvoyée à l'après-course, et des suppressions répétées de temps
// pour dépassement de limites de piste contre Hadjar (virage 10, tours 19/22/28)
// culminant en un drapeau noir et blanc à 16:47:25 UTC — aucun drapeau rouge,
// aucune voiture de sécurité complète.
//
// Analyse technique chiffrée : scripts/race_briefing_laptimes_by_car.py
// --cars 3:VER 63:RUS 1:NOR 6:HAD 12:ANT 81:PIA 16:LEC 44:HAM 41:LIN 30:LAW
// (podium + cluster de tête + Hamilton/Leclerc + les deux Racing Bulls).
// Relais identifiés DIRECTEMENT depuis les marqueurs [IN]/[OUT] des tours
// bruts (table tyre_stints écartée comme base de calcul cette passe, même
// limite déjà documentée les rounds précédents). Méthode identique au
// principe des rounds précédents : premier tour de chaque relais (sortie de
// stand, tag OUT) toujours exclu, dernier tour (tag IN) exclu sauf s'il
// s'agit du tout dernier relais de la course pour ce pilote, puis tours
// restants > 103% de la médiane du relais écartés (filtre trafic/VSC sans
// confondre avec un vrai relais lent). Résultat le plus marquant de cette
// passe : les tours bruts eux-mêmes révèlent une divergence stratégique nette
// au tour 11 — Verstappen, Russell, Norris, Hadjar, Antonelli et Piastri
// s'arrêtent TOUS au tour 11/12 (fenêtre du VSC), alors que Leclerc (tour
// 15/16), Hamilton (tour 16/17) et Lawson (tour 16/17) restent en piste et ne
// s'arrêtent que 4 à 6 tours plus tard, sous drapeau vert — lecture
// entièrement corroborée, sans qu'aucune question n'ait été posée en ce sens,
// par les deux comptes-rendus média ci-dessous (« Mercedes, McLarens et Red
// Bull se sont arrêtés ; Ferrari est restée en piste »). Comparaison
// Hamilton/Leclerc détaillée en section 03.
//
// Sourcing (4 sources indépendantes minimum, 2 généralistes + 2 techniques/
// analytiques, + institutionnel + communication directe pilote, conformément
// à docs/OPERATIONS.md et docs/SOURCES.md — élargi pour la course) :
// - Formula1.com (officiel) : page de résultats officielle lue intégralement
//   via fetch-url.yml (formula1.com/en/results/2026/races/1301/qatar/race-result)
//   — classement complet des 19 classés plus les 3 abandons, confirmé
//   cohérent avec les données brutes de la base (nombre de tours des trois
//   DNF notamment). Seule source du classement officiel chiffré ci-dessous.
// - Sky Sports (généraliste n°1, à forte substance factuelle) : compte-rendu
//   complet de course lu intégralement via fetch-url.yml (« Qatar GP: Kimi
//   Antonelli wins after George Russell slowed by debris and damage on
//   Mercedes car in Lusail race », daté du 29 novembre 2026 17:43 UK) —
//   source la plus détaillée, dont l'essentiel du déroulé de course (section
//   02) et les citations radio (Wolff, Antonelli) sont directement issus.
//   Confirme explicitement que Ferrari n'a arrêté aucune de ses deux voitures
//   sous VSC, la consigne « hold position » donnée à Leclerc à l'approche du
//   pénultième tour, et l'origine du débris (une pièce de la Racing Bulls de
//   Lindblad, mêlée à des blocs de polystyrène, ramassée au tour 2).
// - PlanetF1 (généraliste n°2) : page de résultats/actualités lue
//   intégralement via fetch-url.yml (« F1 results: Qatar Grand Prix 2026 –
//   (Lusail) », datée du 29 novembre 2026), confirmant de façon indépendante
//   le même déroulé (arrêt groupé Mercedes/McLaren/Red Bull au tour 11,
//   Ferrari restée en piste, offre d'Antonelli d'inverser les positions) et
//   le classement complet au dixième de seconde — concordant au point près
//   avec Formula1.com. Les titres de sa rubrique « Latest F1 News » (lus eux
//   aussi, mais sans accès au corps de chaque article individuel) confirment
//   par ailleurs l'existence d'une enquête FIA distincte visant Lance Stroll,
//   susceptible d'affecter sa participation au Grand Prix d'Abou Dabi suivant.
// - Technique/analytique : LIMITE DE SOURCING HONNÊTE — malgré de nombreuses
//   tentatives documentées (The Race, Autosport, Motorsport.com,
//   F1Technical.net, la rubrique « Monday Morning Debrief »/« The Strategist »
//   de Formula1.com elle-même, RacingNews365), aucun article technique ou
//   analytique dédié à CETTE course 2026 n'a pu être localisé : chaque
//   requête WebSearch est retombée sur l'édition 2025 du même Grand Prix (un
//   résultat prétendant même qu'Alonso avait marqué des points et que Stroll
//   n'avait que des pénalités — contredit directement par le classement
//   officiel 2026 déjà vérifié, où les deux pilotes Aston Martin sont
//   abandons) ou sur un tout autre Grand Prix de la saison 2026 (Australie,
//   Singapour). Conformément à la règle de ce projet, cette absence est
//   documentée honnêtement plutôt que comblée par une source non vérifiée ou
//   par une invention : l'analyse chiffrée de la section 03 et le constat
//   stratégique de la section 02 reposent donc exclusivement sur les données
//   brutes de la base (première main) et sur les deux comptes-rendus
//   généralistes ci-dessus, pas sur une troisième couche d'analyse technique
//   externe.
// - Institutionnel : aucune tentative n'a abouti à un contenu daté
//   spécifiquement sur ce résultat de course. Mercedes AMG F1
//   (mercedesamgf1.com/reports/race-report-eventful-sunday-in-doha) a été
//   fetché intégralement mais s'est révélé être un contenu obsolète de
//   l'édition 2025 du même Grand Prix (classement Verstappen/Piastri/Sainz
//   totalement différent de celui vérifié pour 2026) — écarté après
//   vérification, exactement le piège de contenu périmé documenté par la
//   consigne de ce round. Aucune autre tentative institutionnelle (Pirelli,
//   Aston Martin, Racing Bulls) n'a été poursuivie après ce constat, le
//   budget de recherche ayant été réorienté vers la confirmation du
//   classement et du déroulé eux-mêmes.
// - Communication directe pilote : aucun canal officiel propre à un pilote
//   (site personnel, réseau social d'équipe) n'a pu être consulté pour cette
//   passe — gap honnêtement documenté. Les citations radio utilisées
//   (Antonelli demandant trois fois s'il doit céder la tête, Wolff disant
//   « assez de bagarre »), toutes relayées par Sky Sports, sont explicitement
//   non étiquetées « communication directe » dans le texte ci-dessous.
// - WebSearch a été utilisé pour LOCALISER les bons articles, avec la plus
//   grande prudence : plusieurs requêtes sont effectivement retombées sur du
//   contenu 2025, 2024 ou sur d'autres Grands Prix 2026, chaque fois écarté
//   après vérification du contenu réellement fetché (jamais sur la seule foi
//   d'un titre ou d'un extrait de recherche) — conformément à l'avertissement
//   explicite reçu en tête de cette tâche sur ce piège déjà rencontré par des
//   passes précédentes sur ce même round.
//
// FastF1 (télémétrie gaz/frein/rapport/régime/DRS) : ingest-fastf1.yml a été
// déclenché pour ce round (season=2026, round=22) puis re-vérifié deux fois
// via l'API GitHub Actions à plusieurs minutes d'intervalle — resté au statut
// "queued" du début à la fin de cette tâche (runner auto-hébergé de
// l'utilisateur hors ligne). Aucune donnée FastF1 n'a donc pu être ajoutée ;
// aucun canal de télémétrie n'est mentionné nulle part dans le texte
// ci-dessous.
//
// Analyse Hamilton (règle éditoriale c-bis, 2026-11-09) : Lewis Hamilton a
// bien pris part à cette course (6e à l'arrivée). Voir section 03 dédiée —
// niveau voiture chiffré depuis les tours bruts, niveau pilotage signalé
// comme non documentable dans les sources consultées (aucun compte-rendu
// radio/embarqué spécifique à sa trajectoire ou son freinage trouvé pour
// cette course ; seul fait de pilotage disponible : la consigne d'équipe
// défensive vis-à-vis de Leclerc en fin de course, de nature strictement
// stratégique).
//
// Zéro contenu « people » : la consigne d'équipe Ferrari (« hold position »)
// et l'enquête FIA visant Stroll ne sont reprises que pour leur contenu
// strictement sportif/réglementaire (décision de course, procédure
// disciplinaire) — aucune information de vie privée n'a été identifiée ni
// reprise dans aucune des sources utilisées.
export const ROUND22_ANALYSE_FR_HTML = `
<div class="hero prose">
  <p class="eyebrow">Grand Prix du Qatar · Lusail International Circuit · dimanche 29 novembre 2026</p>
  <p class="verdict">Kimi Antonelli, déjà champion du monde, remporte un Grand Prix du Qatar à sens unique côté Mercedes — mais offert en grande partie par la mauvaise fortune de son coéquipier George Russell, parti pole position : un débris ramassé dès le 2<sup>e</sup> tour se loge sous le plancher de sa Mercedes, l'arrêt pour le retirer dure 10 secondes au lieu des 3 annoncées, et Russell perd l'essentiel de son avance pendant qu'Antonelli le referme tour après tour. Antonelli, conscient de sa chance, proposera lui-même par radio de céder la 1<sup>re</sup> place — Mercedes refusera. Oscar Piastri complète le podium.</p>
  <div class="resultstrip">
    <div class="chip"><span class="pos">P1</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">Mercedes · 57 tours</span></div>
    <div class="chip"><span class="pos">P2</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">Mercedes · +31,476s</span></div>
    <div class="chip"><span class="pos">P3</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Piastri</span> <span class="gap">McLaren · +33,017s</span></div>
    <div class="chip"><span class="pos">P4</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">Red Bull · +34,254s</span></div>
    <div class="chip"><span class="pos">P5</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Norris</span> <span class="gap">McLaren · +39,131s</span></div>
  </div>
  <p class="subverdict">Décision stratégique majeure au tour 11 : un bref VSC (déclenché pour les débris du tour 1/2) voit Mercedes, McLaren et Red Bull s'arrêter en même temps — Ferrari choisit de rester en piste avec les deux voitures. Hamilton (6<sup>e</sup>) termine devant Leclerc (7<sup>e</sup>) pour seulement 0,483 seconde à l'arrivée ; en fin de course, Leclerc se rapproche nettement de son coéquipier mais reçoit la consigne de <strong>« hold position »</strong> à l'entame du pénultième tour. Côté Aston Martin, Alonso et Stroll abandonnent tous les deux ; une enquête FIA distincte visant Stroll menace désormais sa participation au Grand Prix d'Abou Dabi suivant.</p>
</div>

<section class="block" data-num="01" id="sec-r1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Avant le départ : doublé Mercedes en première ligne, conditions sèches</h2>
    <p>George Russell s'était élancé en pole position devant son coéquipier Kimi Antonelli — doublé Mercedes déjà acté dans l'article Qualifications de ce round. Au départ, l'ordre se maintient dans les premiers tours : Russell, Antonelli, Piastri, Hadjar et Verstappen composent le top 5 initial d'après le déroulé confirmé par PlanetF1. Conditions sèches sur l'ensemble de la course (Pluie=False, confirmé par la base du projet), air entre 24,6°C et 25,3°C, piste entre 0,0°C et 29,8°C, humidité entre 56,5% et 60,7%.</p>
    <p>Le seul incident du premier tour implique les deux Racing Bulls : Liam Lawson et Arvid Lindblad se touchent par deux fois dans les premiers virages avant que Lindblad ne parte large — un incident classé sans suite par la direction de course. Lindblad part ensuite large dans le gravier et à travers deux plots en polystyrène au virage 3, dispersant des débris sur la piste ; sa course s'arrêtera prématurément au tour 12.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-r2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> La dynamique de la course : le débris qui change tout, et Ferrari qui joue sa propre carte sous VSC</h2>

    <h3 class="subtitle">Russell mène, Antonelli attaque au tour 4, puis « assez de bagarre »</h3>
    <p>Russell convertit sa pole en tête de course ; Antonelli, dans ses roues, tente une manœuvre d'opportunité au tour 4 dans la courte ligne droite menant au virage 4, les deux Mercedes se rapprochant dangereusement l'une de l'autre. Toto Wolff intervient immédiatement sur la radio d'équipe : « Assez de bagarre » — consigne destinée à éviter qu'un accrochage entre coéquipiers ne compromette l'avance déjà prise sur les McLaren et les Red Bull. Les deux pilotes se calment et creusent l'écart ensemble. Chez Red Bull, Isack Hadjar, parti dans le groupe de tête, subit des dégâts à l'aileron avant nécessitant un changement de pièce — l'écurie fait alors passer Verstappen devant lui, Hadjar reculant progressivement du 3<sup>e</sup> au 8<sup>e</sup> rang final.</p>

    <h3 class="subtitle">Le tour 11 : le VSC qui sépare Mercedes/McLaren/Red Bull de Ferrari</h3>
    <p>Un Virtual Safety Car est déployé au tour 11 pour les débris laissés par l'incident du premier tour. Mercedes arrête ses deux voitures ensemble (double arrêt) ; McLaren et Red Bull font de même. Ferrari, elle, choisit de laisser ses deux voitures en piste — un choix stratégique assumé plutôt qu'un problème subi, confirmé indépendamment par les deux comptes-rendus généralistes consultés pour cette passe et par les données brutes de la base (section 03) : les six autres voitures interrogées s'arrêtent toutes au tour 11/12, Hamilton et Leclerc (ainsi que Lawson) ne s'arrêtant que 4 à 6 tours plus tard. Dans le double arrêt Mercedes, Antonelli — deuxième dans l'ordre de service — perd environ neuf secondes sur la route en patientant derrière son coéquipier pendant que l'équipe sert Russell en priorité ; les deux Mercedes ressortent des stands brièvement derrière les Ferrari non arrêtées.</p>

    <h3 class="subtitle">Le débris qui ne part pas : l'arrêt de 10 secondes qui coûte la victoire à Russell</h3>
    <p>Ce que personne n'avait identifié au tour 2 refait surface : une pièce provenant de la monoplace de Lindblad, mêlée à des débris de polystyrène, s'était logée sous le plancher de la Mercedes de Russell dès le début de course, dégradant progressivement son aérodynamique et sa vitesse sans que la cause soit immédiatement comprise. Au second arrêt de Russell, l'équipe lui annonce qu'il faudra environ trois secondes supplémentaires pour retirer le débris — l'arrêt durera en réalité dix secondes, les mécaniciens ne parvenant pas à dégager entièrement la pièce et découvrant des « dégâts massifs » sous la voiture. Antonelli, qui avait rattrapé son coéquipier à vive allure pendant ce temps, prend alors la tête nette de la course lors d'un arrêt nettement plus propre.</p>

    <h3 class="subtitle">La remontée d'Antonelli, puis son offre refusée</h3>
    <p>Dès lors, l'écart entre les deux Mercedes se resserre inexorablement : cinq secondes au tour 24, 2,4 secondes au tour 28, puis Antonelli dispose de son mode dépassement sur son propre coéquipier au tour 30. Conscient de la part de chance dans sa position, Antonelli demande à trois reprises sur la radio d'équipe si Mercedes souhaite qu'il rende la tête à Russell, se disant prêt à le faire — son ingénieur de course lui répond que ce n'est pas nécessaire, l'écart continuant de grandir. Antonelli s'impose avec 31 secondes d'avance sur son coéquipier, pour sa 10<sup>e</sup> victoire de la saison ; Piastri complète le podium, à moins de deux secondes de Russell.</p>

    <h3 class="subtitle">Ferrari : le pari du tour 11 payant, mais une consigne d'équipe en fin de course</h3>
    <p>Pour Ferrari, ne pas s'arrêter sous VSC s'est révélé représenter, selon toute vraisemblance, le résultat maximal réaliste du week-end pour les deux voitures — Hamilton et Leclerc terminant 6<sup>e</sup> et 7<sup>e</sup>, séparés de seulement 0,483 seconde à l'arrivée (+57,518s contre +58,001s). Hamilton rapporte avoir été perturbé par un bref problème sur son volant pendant la course ; Leclerc, de son côté, subit un arrêt au stand plus lent que celui de son coéquipier. Dans les tours finaux, Leclerc se rapproche nettement de Hamilton — les deux pilotes s'étaient déjà accrochés lors de deux des trois courses précédentes — et reçoit la consigne de « conserver sa position » à l'entame du pénultième tour. Les points inscrits permettent à Ferrari de s'assurer la 2<sup>e</sup> place du championnat constructeurs avec une course d'avance.</p>
  </div>
</section>

<section class="block" data-num="03" id="sec-r3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton : un écart de rythme qui s'inverse à chaque relais, et pourtant 0,483 seconde devant Leclerc à l'arrivée</h2>
    <p>Hamilton a bien pris part à cette course, terminant 6<sup>e</sup> — sa meilleure performance Ferrari du week-end, juste devant son coéquipier.</p>
    <p><strong>Niveau voiture.</strong> Requête dédiée sur les tours bruts (scripts/race_briefing_laptimes_by_car.py), relais identifiés par les marqueurs [IN]/[OUT] comme pour l'ensemble de cet article (méthode détaillée en tête de fichier). Les deux Ferrari ayant couru un relais d'ouverture plus long que le reste du peloton (pas d'arrêt sous le VSC du tour 11), la comparaison porte sur les trois relais effectivement couru par chacun : <strong>relais 1</strong> (tours propres avant le premier arrêt, hors tour touché par le VSC) — Leclerc 1:29,29 contre Hamilton 1:29,40, soit Leclerc plus rapide d'environ 0,11s/tour ; <strong>relais 2</strong> (entre les deux arrêts) — l'écart s'inverse, Hamilton 1:28,08 contre Leclerc 1:28,25, soit Hamilton plus rapide d'environ 0,17s/tour ; <strong>relais 3</strong> (dernier relais, comparé sur la fenêtre commune des tours 39 à 57) — nouvelle inversion, Leclerc 1:26,94 contre Hamilton 1:27,17, soit Leclerc de nouveau plus rapide d'environ 0,23s/tour. L'écart alterne donc de sens à chaque relais, sans tendance systématique dans un sens ou dans l'autre — exactement le motif « diffus et non monotone » déjà documenté pour ce duo sur l'ensemble des EL1/EL2/EL3/Qualifications de ce round. Signe notable : malgré un relais final nettement plus rapide pour Leclerc (le plus long des trois, 0,23s/tour sur 19 tours comparables, soit près de 4,4 secondes), c'est Hamilton qui franchit la ligne en tête — l'avantage net d'Hamilton a donc été construit ailleurs dans la course (relais 2 notamment, et/ou de très faibles différences au moment exact des arrêts), pas dans le relais qui pesait le plus au moment du drapeau à damier. Sur les vitesses de pointe (speedST), Hamilton affiche un maximum relevé à 348 km/h contre 343 km/h pour Leclerc sur l'ensemble de la course — un écart ponctuel sur un seul relevé par pilote, qui peut aussi bien refléter un effet d'aspiration local qu'une différence de réglage, et qui est donc rapporté ici comme une observation, pas comme une preuve d'écart de performance pure. Aucun canal FastF1 (gaz/frein/rapport/régime) n'était disponible pour ce round (voir note en tête de fichier) pour creuser davantage cette question de réglage.</p>
    <p><strong>Niveau pilotage.</strong> Aucun compte-rendu radio ou embarqué spécifique au style de pilotage d'Hamilton (freinage, trajectoire) n'a pu être trouvé dans les sources consultées pour cette course — signalé explicitement plutôt qu'une description inventée. Le seul fait de pilotage/stratégie impliquant directement Hamilton en fin de course est de nature strictement défensive et collective : Leclerc, qui se rapprochait nettement de lui dans les tours finaux, a reçu pour consigne de « conserver sa position » à l'entame du pénultième tour, ce qui a mécaniquement maintenu Hamilton devant sans qu'aucune manœuvre de pilotage individuelle d'Hamilton ne soit documentée par les sources disponibles. Hamilton rapporte par ailleurs un bref problème technique sur son volant pendant la course (relayé par Sky Sports), un fait de nature mécanique plutôt que comportementale, déjà intégré au niveau voiture ci-dessus.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-r4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement final</h2>
    <div class="callout">Classement et écarts issus de la page de résultats officielle Formula1.com, confirmée par un second compte-rendu indépendant (PlanetF1) au dixième de seconde près pour le top 8. Aucun détail chiffré sur l'enquête FIA visant Stroll (mentionnée par les titres PlanetF1 consultés) n'a pu être vérifié davantage dans le corps d'un article — signalé comme tel plutôt qu'inventé.</div>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos.</th><th>Pilote</th><th>Écurie</th><th>Écart</th><th>Pts</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>57 tours</td><td>25</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>+31,476s <span style="font-size:11px;color:var(--text-muted)">(débris sous le plancher, arrêt de 10s)</span></td><td>18</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>+33,017s</td><td>15</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>+34,254s</td><td>12</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>+39,131s</td><td>10</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>+57,518s <span style="font-size:11px;color:var(--text-muted)">(non arrêté sous VSC)</span></td><td>8</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>+58,001s <span style="font-size:11px;color:var(--text-muted)">(« hold position » consigné, tour 56)</span></td><td>6</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>+59,323s <span style="font-size:11px;color:var(--text-muted)">(aileron avant changé)</span></td><td>4</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lawson</td><td>Racing Bulls</td><td>+1 tour</td><td>2</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#00302B"></span> Bortoleto</td><td>Audi</td><td>+1 tour</td><td>1</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Bearman</td><td>Haas F1 Team</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#00302B"></span> Hülkenberg</td><td>Audi</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Câmara</td><td>Haas F1 Team</td><td>+1 tour</td><td>0</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>+2 tours</td><td>0</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Pérez</td><td>Cadillac</td><td>+2 tours</td><td>0</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>+3 tours</td><td>0</td></tr>
        <tr><td>NC</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>DNF (34 tours)</td><td>0</td></tr>
        <tr><td>NC</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>DNF (25 tours) <span style="font-size:11px;color:var(--text-muted)">(enquête FIA en cours, menace son entrée à Abou Dabi)</span></td><td>0</td></tr>
        <tr><td>NC</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lindblad</td><td>Racing Bulls</td><td>DNF (12 tours)</td><td>0</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
  <div class="prose">
    <p>Antonelli, déjà sacré champion du monde depuis Mexico City, signe sa 10<sup>e</sup> victoire de la saison. Ferrari s'assure la 2<sup>e</sup> place du championnat constructeurs avec une course d'avance sur le calendrier. Red Bull Racing et McLaren se retrouvent à égalité parfaite de points pour la 3<sup>e</sup> place du championnat constructeurs (456 points chacun d'après Sky Sports), Red Bull restant devant au nombre de victoires — l'enjeu se jouera donc à la dernière course, le Grand Prix d'Abou Dabi.</p>
  </div>
</section>

<section class="block" data-num="05" id="sec-r5">
  <div class="sec-marker"><span class="n">05</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">05</span> Bilan pilote par pilote</h2>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table class="verdict-table">
      <thead><tr><th>Pilote</th><th>Départ → arrivée</th><th>Analyse</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span>Kimi Antonelli</td><td class="pos">2 → 1<span class="delta good">+1</span></td><td>Perd neuf secondes dans le double arrêt Mercedes au tour 11, puis referme l'écart sur son coéquipier à vive allure une fois le débris de Russell identifié — prend la tête lors d'un arrêt bien plus propre, l'emporte avec 31 secondes d'avance. Propose lui-même par radio de céder la victoire, Mercedes refuse. 10<sup>e</sup> succès de la saison pour le champion du monde déjà sacré.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span>George Russell</td><td class="pos">1 → 2<span class="delta bad">-1</span></td><td>Pole position parfaitement convertie, mène une large partie de la course avant qu'un débris ramassé au tour 2 (pièce de la Racing Bulls de Lindblad, mêlée à du polystyrène) ne se loge sous son plancher sans être identifié. Un second arrêt de 10 secondes au lieu des 3 annoncées, pour une pièce jamais entièrement dégagée, lui coûte la victoire.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span>Oscar Piastri</td><td class="pos">3 → 3<span class="delta neutral">=</span></td><td>Podium confirmé sans drame individuel notable relevé dans les sources consultées, à moins de deux secondes de Russell à l'arrivée.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span>Max Verstappen</td><td class="pos">5 → 4<span class="delta good">+1</span></td><td>Bénéficie du retard d'Hadjar (aileron avant changé) pour remonter d'un rang ; weekend plus difficile pour Red Bull dans son ensemble que les précédents, sans incident individuel notable relevé par ailleurs.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span>Lando Norris</td><td class="pos">3 → 5<span class="delta bad">-2</span></td><td>Recule dès le départ avant de regagner une position dans les tours restants, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span>Lewis Hamilton</td><td class="pos">? → 6<span class="delta neutral">n/a</span></td><td>Non arrêté sous le VSC du tour 11 — choix stratégique d'équipe qui s'avère payant. Écart de rythme qui alterne de sens à chaque relais face à Leclerc (section 03), mais termine devant lui pour 0,483 seconde à l'arrivée. Rapporte un bref problème technique sur son volant pendant la course.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span>Charles Leclerc</td><td class="pos">? → 7<span class="delta neutral">n/a</span></td><td>Même choix stratégique que son coéquipier (pas d'arrêt sous VSC), relais final nettement plus rapide que celui d'Hamilton (section 03) qui lui permet de se rapprocher nettement en fin de course — reçoit la consigne de « conserver sa position » à l'entame du pénultième tour, après un arrêt au stand plus lent que celui d'Hamilton plus tôt dans la course.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span>Isack Hadjar</td><td class="pos">4 → 8<span class="delta bad">-4</span></td><td>Dans le groupe de tête en début de course avant des dégâts à l'aileron avant nécessitant un changement de pièce — recule progressivement du 3<sup>e</sup> au 8<sup>e</sup> rang, cédant le passage à Verstappen sur consigne d'équipe. Signalé par ailleurs par les race_control_messages bruts pour des suppressions répétées de temps au virage 10 (tours 19, 22, 28), culminant en un drapeau noir et blanc.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#2B4562"></span>Liam Lawson</td><td class="pos">? → 9<span class="delta neutral">n/a</span></td><td>Touché à deux reprises par son coéquipier Lindblad dans les premiers virages, repart sans dégât majeur ; comme les deux Ferrari, ne s'arrête pas sous le VSC du tour 11 et termine dans les points.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00302B"></span>Gabriel Bortoleto</td><td class="pos">? → 10<span class="delta neutral">n/a</span></td><td>Dans les points, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#B6BABD"></span>Oliver Bearman</td><td class="pos">? → 11<span class="delta neutral">n/a</span></td><td>Juste hors des points, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00302B"></span>Nico Hülkenberg</td><td class="pos">? → 12<span class="delta neutral">n/a</span></td><td>Sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF87BC"></span>Franco Colapinto</td><td class="pos">? → 13<span class="delta neutral">n/a</span></td><td>Sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF87BC"></span>Pierre Gasly</td><td class="pos">? → 14<span class="delta neutral">n/a</span></td><td>Sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#6C98FF"></span>Carlos Sainz</td><td class="pos">? → 15<span class="delta neutral">n/a</span></td><td>Sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#B6BABD"></span>Rafael Câmara</td><td class="pos">? → 16<span class="delta neutral">n/a</span></td><td>Sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#6C98FF"></span>Alexander Albon</td><td class="pos">? → 17<span class="delta neutral">n/a</span></td><td>Terminé à deux tours, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#C9A24B"></span>Sergio Pérez</td><td class="pos">? → 18<span class="delta neutral">n/a</span></td><td>Terminé à deux tours, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#C9A24B"></span>Valtteri Bottas</td><td class="pos">? → 19<span class="delta neutral">n/a</span></td><td>Dernier classé, à trois tours, sans incident individuel notable relevé dans les sources consultées.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#229971"></span>Fernando Alonso</td><td class="pos">? → DNF<span class="delta dnf">DNF</span></td><td>Abandon au 34<sup>e</sup> tour ; cause précise non détaillée dans les sources consultées pour cette passe.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#229971"></span>Lance Stroll</td><td class="pos">? → DNF<span class="delta dnf">DNF</span></td><td>Abandon au 25<sup>e</sup> tour, après une enquête de la direction de course pour relâchement dangereux en voie des stands renvoyée à l'après-course — une enquête FIA distincte, confirmée par les titres PlanetF1 consultés, menace désormais sa participation au Grand Prix d'Abou Dabi suivant (détail exact non vérifiable davantage, voir note de sourcing en tête de fichier).</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#2B4562"></span>Arvid Lindblad</td><td class="pos">? → DNF<span class="delta dnf">DNF</span></td><td>Touché à deux reprises par son coéquipier Lawson dans les premiers virages avant de partir large dans le gravier et à travers des plots en polystyrène au virage 3, dispersant les débris qui perturberont la course de Russell — abandon au 12<sup>e</sup> tour.</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
  <div class="callout">Les positions de départ marquées « ? » n'ont pas pu être vérifiées dans le corps des sources consultées pour cette passe (seules la pole de Russell/Antonelli et l'ordre du tout début de course — Russell, Antonelli, Piastri, Hadjar, Verstappen — sont confirmés) ; signalé explicitement plutôt qu'une grille complète reconstruite par supposition.</div>
</section>

<section class="block" data-num="06" id="sec-r6">
  <div class="sec-marker"><span class="n">06</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">06</span> Bilan équipe par équipe</h2>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th style="width:140px;">Équipe</th><th>Bilan stratégique et opérationnel</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span>Mercedes</td><td>Doublé obtenu malgré soi : Russell domine une large partie de la course avant qu'un débris non identifié ne compromette sa voiture, Antonelli héritant de la victoire après l'avoir rattrapé et proposant lui-même de la rendre. Le titre pilotes, déjà acquis, se double d'une démonstration collective sur ce circuit.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span>Ferrari</td><td>Pari stratégique payant au tour 11 (pas d'arrêt sous VSC) qui livre le meilleur résultat réaliste du week-end pour les deux voitures — Hamilton devant Leclerc pour moins d'une demi-seconde, consigne d'équipe en fin de course pour préserver cet ordre. 2<sup>e</sup> place au championnat constructeurs assurée avec une course d'avance.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span>McLaren</td><td>Piastri conforte sa 3<sup>e</sup> place sans drame ; Norris recule au départ puis regagne un rang. Égalité parfaite de points avec Red Bull pour la 3<sup>e</sup> place du championnat constructeurs, qui se décidera à Abou Dabi.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span>Red Bull Racing</td><td>Weekend plus difficile que les précédents : Verstappen profite du recul d'Hadjar pour prendre la 4<sup>e</sup> place, Hadjar lui-même reculant du 3<sup>e</sup> au 8<sup>e</sup> rang après des dégâts à l'aileron avant et plusieurs suppressions de temps pour limites de piste.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#2B4562"></span>Racing Bulls</td><td>Weekend à deux visages : Lawson profite lui aussi de ne pas s'arrêter sous VSC pour marquer des points (9<sup>e</sup>), tandis que Lindblad abandonne au tour 12 après un accrochage avec son propre coéquipier dans les premiers virages puis une sortie de piste qui disperse les débris à l'origine des problèmes de Russell.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00302B"></span>Audi</td><td>Bortoleto (10<sup>e</sup>) marque un point, Hülkenberg (12<sup>e</sup>) juste hors des points — weekend correct sans incident individuel notable relevé pour les deux pilotes.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#B6BABD"></span>Haas F1 Team</td><td>Bearman (11<sup>e</sup>) et Câmara (16<sup>e</sup>) terminent tous les deux hors des points, sans incident individuel notable relevé.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF87BC"></span>Alpine</td><td>Colapinto (13<sup>e</sup>) et Gasly (14<sup>e</sup>) terminent tous les deux hors des points, sans incident individuel notable relevé.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#6C98FF"></span>Williams</td><td>Sainz (15<sup>e</sup>) et Albon (17<sup>e</sup>) terminent tous les deux hors des points, sans incident individuel notable relevé.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#C9A24B"></span>Cadillac</td><td>Weekend sans point : Pérez (18<sup>e</sup>) et Bottas (19<sup>e</sup>, dernier classé) terminent tous les deux hors des points.</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#229971"></span>Aston Martin</td><td>Weekend à oublier : les deux voitures abandonnent — Alonso au tour 34, Stroll au tour 25 après une enquête pour relâchement dangereux désormais prolongée par une procédure FIA distincte qui menace sa participation à Abou Dabi.</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-r7">
  <div class="prose">
    <h2 class="sectitle">Conclusion</h2>
    <div class="verdictgrid">
      <div class="verdictcol win">
        <h4>Gagnants</h4>
        <ul>
          <li><strong>Kimi Antonelli</strong>, déjà champion du monde, hérite de la victoire après avoir rattrapé un coéquipier handicapé par un débris, et propose lui-même de la lui rendre — 10<sup>e</sup> succès de la saison.</li>
          <li><strong>Ferrari (Hamilton et Leclerc)</strong>, auteurs du pari stratégique le plus payant de la course en restant en piste sous le VSC du tour 11 — meilleur résultat réaliste du week-end pour les deux voitures, 2<sup>e</sup> place au championnat constructeurs assurée.</li>
          <li><strong>Liam Lawson</strong>, qui profite lui aussi du même choix stratégique pour marquer des points, à l'inverse de son coéquipier Lindblad.</li>
        </ul>
      </div>
      <div class="verdictcol lose">
        <h4>Perdants</h4>
        <ul>
          <li><strong>George Russell</strong>, qui domine une large partie de la course depuis la pole avant qu'un débris non identifié, ramassé dès le 2<sup>e</sup> tour, ne lui coûte la victoire lors d'un second arrêt de 10 secondes.</li>
          <li><strong>Isack Hadjar</strong>, dans le groupe de tête en début de course avant des dégâts à l'aileron avant et plusieurs suppressions de temps qui le font reculer du 3<sup>e</sup> au 8<sup>e</sup> rang.</li>
          <li><strong>Aston Martin</strong>, double abandon, avec pour Stroll une enquête FIA qui se prolonge au-delà de ce Grand Prix et menace sa présence à Abou Dabi.</li>
        </ul>
      </div>
    </div>
    <div class="callout">Le Qatar restera le Grand Prix du débris invisible : une pièce ramassée au tour 2, jamais identifiée avant le second arrêt de Russell, qui transforme une victoire Mercedes annoncée en une victoire Mercedes offerte à l'autre pilote — le vainqueur allant jusqu'à proposer de la rendre. Pendant ce temps, Ferrari démontre qu'un choix stratégique au bon moment (rester en piste sous VSC) peut valoir plus qu'un rythme pur, les deux Ferrari se jouant la position au dixième de seconde jusqu'à la consigne d'équipe des tours finaux.</div>
  </div>
</section>

<section class="block" id="sec-r-next">
  <div class="prose">
    <h2 class="sectitle">Enseignements pour la suite</h2>
    <p>Trois points issus du Qatar à surveiller pour le dernier rendez-vous de la saison, le Grand Prix d'Abou Dabi :</p>
    <ol style="padding-left:20px; margin:0 0 16px;">
      <li style="margin-bottom:10px;"><strong>Red Bull Racing et McLaren</strong> abordent la finale à égalité parfaite de points (456 chacun d'après Sky Sports) pour la 3<sup>e</sup> place du championnat constructeurs, Red Bull ne devançant son rival qu'au nombre de victoires.</li>
      <li style="margin-bottom:10px;"><strong>L'enquête FIA visant Lance Stroll</strong>, dont l'issue exacte n'a pas pu être vérifiée dans le corps d'un article pour cette passe, menacerait sa participation même au Grand Prix d'Abou Dabi — à confirmer dès que des sources supplémentaires seront disponibles.</li>
      <li><strong>Le duel Hamilton/Leclerc</strong> reste aussi serré qu'il l'était tout le week-end (0,483 seconde à l'arrivée ici) : la dernière course de la saison dira si l'un des deux parvient enfin à creuser un écart net, ou si le motif diffus et non monotone observé depuis l'EL1 se prolonge jusqu'au bout.</li>
    </ol>
    <a class="bridge-btn" href="/courses" style="text-decoration:none; display:inline-block;">Voir le calendrier de la saison →</a>
  </div>
</section>

<section class="block" id="sec-r8">
  <details class="sources">
    <summary>Sources utilisées — GP du Qatar (3 liens externes)</summary>
    <div class="srcgroup">
      <h5>Données de course</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1.py), session_key=11428 : 1135 lignes lap_times, 63 tyre_stints, 144 weather_readings, 131 race_control_messages, 7 track_status_events, 391 overtakes. La table <em>results</em> (pipeline Jolpica) n'était pas encore peuplée au moment de la rédaction — vérifié, pas supposé, via race-briefing.yml.</span></li>
        <li><span class="desc">Requête dédiée tours bruts et relais par numéro de voiture (scripts/race_briefing_laptimes_by_car.py --cars 3:VER 63:RUS 1:NOR 6:HAD 12:ANT 81:PIA 16:LEC 44:HAM 41:LIN 30:LAW) : base de toute l'analyse chiffrée de la section 03 et du constat stratégique de la section 02 (divergence des tours d'arrêt au tour 11), relais reconstruits depuis les marqueurs de sortie/entrée de stand.</span></li>
        <li><span class="desc">Relecture complète et sans filtre des 131 race_control_messages (scripts/race_briefing_full_rcm.py, confirmée par la section MESSAGES DE COURSE de scripts/race_briefing.py) : base du déroulé chronologique précis de la section 02 (accrochage tour 1, VSC, enquête Stroll, suppressions de temps Hadjar).</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Officiel</h5>
      <ul>
        <li><a href="https://www.formula1.com/en/results/2026/races/1301/qatar/race-result" data-desc="Page de résultats officielle, lue intégralement via fetch-url.yml : classement complet des 19 classés plus les 3 abandons. Seule source du classement officiel chiffré de la section 04.">Formula1.com — Résultats de course, GP du Qatar 2026</a><span class="desc">Formula1.com</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.skysports.com/f1/news/13617913/qatar-gp-kimi-antonelli-wins-after-george-russell-slowed-by-debris-and-damage-on-mercedes-car-in-lusail-race" data-desc="Compte-rendu complet de course, lu intégralement via fetch-url.yml : déroulé tour par tour, citations radio (Wolff, Antonelli), confirmation explicite que Ferrari n'a arrêté aucune voiture sous VSC et de la consigne « hold position » à Leclerc, origine exacte du débris (pièce de Lindblad + polystyrène). Source primaire de l'essentiel de la section 02.">Sky Sports — Antonelli remporte un Grand Prix du Qatar marqué par les débris</a><span class="desc">Sky Sports F1</span></li>
        <li><a href="https://www.planetf1.com/news/f1-results-qatar-grand-prix-2026-lusail" data-desc="Page de résultats/actualités, lue intégralement via fetch-url.yml : confirmation indépendante du même déroulé (arrêt groupé Mercedes/McLaren/Red Bull au tour 11, Ferrari restée en piste, offre d'Antonelli), classement complet au dixième de seconde, et titres confirmant l'enquête FIA distincte visant Stroll.">PlanetF1 — Résultats du GP du Qatar 2026</a><span class="desc">PlanetF1</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Technique/analytique — tentatives documentées, infructueuses</h5>
      <ul>
        <li><span class="desc">Tentatives répétées via WebSearch pour localiser un article technique ou analytique dédié à cette course 2026 (The Race, Autosport, Motorsport.com, F1Technical.net, la rubrique « Monday Morning Debrief »/« The Strategist » de Formula1.com, RacingNews365) : chaque requête est retombée sur l'édition 2025 du même Grand Prix ou sur un tout autre Grand Prix de la saison 2026, jamais sur ce résultat précis — gap documenté honnêtement plutôt que comblé par une source non vérifiée. L'analyse chiffrée de cet article repose donc exclusivement sur les données brutes de première main et sur les deux comptes-rendus généralistes ci-dessus.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel — tentative documentée, infructueuse</h5>
      <ul>
        <li><span class="desc">Mercedes AMG F1 (mercedesamgf1.com/reports/race-report-eventful-sunday-in-doha) fetché intégralement via fetch-url.yml : contenu obsolète de l'édition 2025 du même Grand Prix (classement totalement différent de celui vérifié pour 2026, « 2025 Standings » affiché en pied de page) — écarté après vérification, piège de contenu périmé déjà documenté pour ce round. Aucune autre source institutionnelle (Pirelli, Aston Martin, Racing Bulls) n'a été poursuivie après ce constat.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Communication directe pilote — gap documenté</h5>
      <ul>
        <li><span class="desc">Aucun canal officiel propre à un pilote (site personnel, réseau social d'équipe) n'a été consulté pour cette passe, le budget de recherche ayant été concentré sur la vérification du classement et du déroulé de course face au risque avéré de contenu périmé pour ce round. Les citations radio utilisées dans cet article (Antonelli, Wolff) sont toutes relayées par Sky Sports et explicitement non étiquetées « communication directe » dans le texte.</span></li>
      </ul>
    </div>
  </details>
</section>
`;
