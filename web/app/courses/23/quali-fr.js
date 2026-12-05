// Analyse Qualifications — Grand Prix d'Abu Dhabi (Yas Marina Circuit), round
// 23, finale de la saison 2026. Suite directe de l'EL1
// (web/app/courses/23/el1-fr.js, commits ed4fc93 + 6338d26), de l'EL2
// (web/app/courses/23/el2-fr.js, commit f2621f2) et de l'EL3
// (web/app/courses/23/el3-fr.js, commits 427cf02 + eb5dc48) du même round.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11432,
// Qualifying, 2026-12-05 14:00->15:00 UTC = samedi 18:00-19:00 heure locale
// d'Abu Dhabi, sous éclairage artificiel), classement par meilleur tour
// vérifié directement depuis la base via scripts/practice_briefing.py (22
// pilotes, pneu tendre exclusivement). Triangulé avec trois sources média
// indépendantes (PlanetF1, Autosport, GrandPrix247) — WebSearch n'avait,
// comme pour l'EL1/EL3 de ce round, pas encore indexé la publication du jour
// même ; les articles ont été retrouvés par fetch-url.yml directement sur
// les pages d'accueil des sites visés plutôt que par mots-clés.
//
// POINT DE RIGUEUR — divergences entre le classement brut « meilleur tour
// toutes manches confondues » (ce que calcule practice_briefing.py pour une
// séance OpenF1 unique) et le classement officiel par segment Q1/Q2/Q3 :
// - Arvid Lindblad (brut 1:24,713 — devancerait Verstappen — officiel
//   1:24,966/9e) et Liam Lawson (brut 1:25,053 — officiel 1:25,219/10e) :
//   leur tour le plus rapide de toute la séance a été réalisé en Q1 ou Q2,
//   plus rapide que leur meilleur tour en Q3 — mais le règlement F1 ne
//   retient, pour la position sur la grille d'un pilote qui atteint une
//   manche donnée, que son meilleur temps DANS cette dernière manche
//   atteinte, jamais son meilleur temps toutes manches confondues. Le
//   script practice_briefing.py traite une « Qualifying » OpenF1 comme une
//   séance unique à un seul meilleur tour, ce qui est correct pour les
//   pilotes éliminés en Q1/Q2 (leur tour le plus rapide de la séance est
//   alors forcément leur tour de la dernière manche atteinte) mais incorrect
//   pour les dix pilotes de Q3 si leur tour de Q1/Q2 s'avère plus rapide que
//   leur tour de Q3 — ce qui est le cas ici pour Lindblad et Lawson, deux
//   Racing Bulls sans enjeu de pole, les seules à présenter cet écart parmi
//   les dix qualifiés pour Q3. Temps et position officiels (confirmés à la
//   milliseconde par PlanetF1 ET Autosport, deux sources indépendantes)
//   retenus dans le tableau de la section 04 ; valeur brute signalée en
//   note. Positions 1 à 8 strictement identiques entre base brute et
//   classement officiel (aucun des huit premiers n'a amélioré en Q1/Q2 un
//   temps supérieur à son meilleur tour de Q3).
// - Gabriel Bortoleto (brut 1:25,476, plus rapide que Bearman et Sainz —
//   officiel 16e, dernier des six éliminés en Q2) : cas distinct, documenté
//   en section 03/05 et en note de sourcing — panne mécanique (différentiel
//   selon The Race, fuite hydraulique selon GrandPrix247, les deux sources
//   divergeant sur la cause technique précise) ayant mis fin à sa séance
//   avant la fin du second relais de Q2. GrandPrix247 rapporte qu'il
//   « n'a pas posé de temps » lors de ce relais final, tandis que The Race
//   cite Bortoleto lui-même affirmant que le tour en cours au moment de la
//   panne était cinq dixièmes plus rapide que son temps retenu. Les sources
//   consultées ne permettent pas de déterminer avec certitude si le temps de
//   1:25,476 présent dans la base correspond au tour officiellement retenu
//   pour son classement Q2 ou à un tour antérieur non comptabilisé pour une
//   raison non confirmée dans les sources — position et logique du
//   classement (dernier des six éliminés en Q2, indépendamment du temps)
//   retenues telles que rapportées par trois sources concordantes (PlanetF1,
//   Autosport, GrandPrix247).
// - Les 19 autres pilotes (positions 1-8, 11-15, 17-22) concordent entre
//   base brute et sources officielles.
//
// Analyse technique quantifiée : tour de pole décomposé virage par virage
// (Hadjar contre Verstappen) selon The Race, seule source à fournir ce
// niveau de détail — écarts cumulés précis à chaque repère du tour, cf.
// section 02. Tableau de classement Q3 (temps/écarts/vitesse moyenne au
// tour) directement repris de la table officielle Autosport, qui fournit en
// plus la vitesse moyenne (km/h) pour chacun des dix qualifiés — donnée
// absente de la base OpenF1 locale pour cette séance et donc entièrement
// attribuée à Autosport plutôt que présentée comme un chiffre interne.
//
// Analyse Hamilton (règle éditoriale c-bis, 2026-11-09) : Lewis Hamilton a
// pris part à cette séance (6e officiel, 1:24,225, +0,269s). NIVEAU
// VOITURE : devance Leclerc de 0,165s sur le tour décisif de Q3 (1:24,225
// contre 1:24,390) — écart cohérent avec les meilleurs secteurs individuels
// de chacun relevés dans la base (informatifs, pas nécessairement sur le
// même tour : Hamilton devant sur les trois secteurs, S1 -0,106s, S2
// -0,106s, S3 -0,005s) et avec la vitesse moyenne au tour officielle
// Autosport (225,723 km/h contre 225,282 km/h pour Leclerc, Hamilton plus
// rapide de 0,441 km/h). Thème récurrent du week-end (manque de puissance
// moteur Ferrari, déjà documenté en EL1-EL3) prolongé par une citation
// directe d'Hamilton via Autosport sur ses propres limites face aux
// écuries plus puissantes dimanche. NIVEAU PILOTAGE : citation directe
// d'Hamilton rapportée par Autosport après la séance — « I ran out of
// battery at the last corner, which lost me over a tenth » — un détail
// d'exécution précis, localisé (dernier virage) et chiffré (plus d'un
// dixième), mais qui reste une déclaration d'après-séance plutôt qu'une
// transcription radio en direct ou un compte-rendu d'embarqué détaillé,
// signalé comme tel plutôt que présenté comme équivalent. Aucun
// message radio ni compte-rendu d'embarqué dédié trouvé au-delà de cette
// citation. Aucun canal FastF1 (réservé à la course par la règle éditoriale,
// non applicable aux qualifications).
//
// Sourcing (minimum 4 sources indépendantes visées, 2 généralistes + 2
// technique/analytique, + institutionnel + communication directe pilote,
// conformément à docs/OPERATIONS.md et docs/SOURCES.md lus en entier avant
// rédaction) :
// - PlanetF1 (généraliste n°1, catégorie confirmée dans docs/SOURCES.md) :
//   « Isack Hadjar stuns F1 rivals with sensational first career pole in Abu
//   Dhabi » (Michelle Foster, 05 déc. 2026, 15h14), lu intégralement via
//   fetch-url.yml — déroulé complet Q1/Q2/Q3, classement officiel du top
//   10, confirmation des pilotes éliminés par manche.
// - GrandPrix247 (généraliste n°2, catégorie confirmée dans docs/SOURCES.md,
//   ⚠️ média tenu par un seul éditeur, utilisé ici uniquement pour des faits
//   de séance vérifiables) : deux articles lus intégralement via
//   fetch-url.yml. « Abu Dhabi Grand Prix Qualifying: Isack Hadjar, welcome
//   to the pole position club » (Jad Mallak, 05 déc. 2026, 16h00) —
//   déroulé minute par minute le plus détaillé des trois manches, citations
//   directes de Hadjar/Antonelli/Russell en conférence de presse, confirme
//   le classement Q2 complet. « Isack Hadjar on claiming Abu Dhabi Grand
//   Prix pole: I feel I definitely made a step » (05 déc. 2026, 19h02) —
//   citations étendues de Hadjar, Verstappen et du directeur d'écurie
//   Laurent Mekies.
// - Autosport (technique/analytique n°1, catégorie confirmée dans
//   docs/SOURCES.md) : trois articles lus intégralement via fetch-url.yml.
//   « F1 Abu Dhabi GP: Hadjar stuns with maiden pole ahead of Antonelli »
//   (Filip Cleeren, 05 déc. 2026, 15h39) — tableau de classement Q3 complet
//   avec vitesse moyenne au tour, déroulé des trois manches, confirme les
//   positions 11 à 22. « McLaren explains pace swing after Abu Dhabi GP
//   qualifying deficit » (Jake Boxall-Legge, 05 déc. 2026, 17h59) — analyse
//   technique approfondie avec citations directes de Norris, Piastri et du
//   directeur d'écurie Andrea Stella (données GPS, gestion moteur/carburant),
//   base de la section 02. « Hamilton on Hadjar's Abu Dhabi GP pole: Red
//   Bull no longer 'destroying' young drivers without Marko » (Filip
//   Cleeren/Stuart Codling, 05 déc. 2026, 16h22) — citations directes
//   d'Hamilton sur sa propre séance (batterie en fin de tour, puissance
//   moteur), base de la section 03.
// - The Race (technique/analytique n°2, catégorie confirmée dans
//   docs/SOURCES.md) : deux articles lus intégralement via fetch-url.yml.
//   « The key details behind Hadjar's Verstappen-beating Abu Dhabi pole lap »
//   (Josh Suttill/Edd Straw/Jon Noble, 05 déc. 2026) — décomposition
//   virage par virage du tour de pole, citations techniques directes de
//   Hadjar et Verstappen, base de la section 02. « Winners and losers from
//   F1 2026 Abu Dhabi Grand Prix qualifying » (Josh Suttill/Ben
//   Anderson/Samarth Kanal, 05 déc. 2026) — citations directes de
//   Verstappen, Russell, Norris, Piastri, Bortoleto, Lindblad, Lawson et
//   Camara, base des sections 03 et 05.
// - Communication directe pilote : citations de Hadjar, Verstappen,
//   Antonelli, Russell, Norris, Piastri, Hamilton, Bortoleto, Lindblad,
//   Lawson et Camara reprises ci-dessus sont toutes des déclarations
//   directes des pilotes recueillies en conférence de presse ou en
//   interview d'après-séance par les médias cités, et non des commentaires
//   de journalistes — signalé explicitement comme tel. Tentative dédiée de
//   fetch direct du site officiel Red Bull Racing (redbullracing.com/news)
//   comme source institutionnelle complémentaire : échec technique (délai
//   dépassé), non remplacée par une autre tentative, signalé comme tel
//   plutôt que masqué.
// - Institutionnel : déclaration du directeur d'écurie Red Bull Laurent
//   Mekies (via GrandPrix247) et du directeur d'écurie McLaren Andrea Stella
//   (via Autosport) comptent comme prises de parole officielles d'écurie,
//   en l'absence d'accès direct aux sites institutionnels pour cette passe.
//
// Zéro contenu « people » : aucune information de ce type rencontrée dans
// les sources consultées pour cette séance précise — pas de cas à signaler.
export const ROUND23_QUALI_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix d'Abu Dhabi · Yas Marina Circuit · Qualifications — samedi 5 décembre</p>
    <p class="verdict">Isack Hadjar décroche la première pole position de sa carrière en Formule 1 — et la première pole non-Verstappen chez Red Bull depuis Sergio Perez à Miami en 2023 — en dominant les trois manches de qualification avec un tour en 1:23,956. Kimi Antonelli, champion du monde en titre, suit à seulement 0,117s devant son coéquipier Mercedes George Russell ; Max Verstappen, pourtant dans la même monoplace que Hadjar, n'est que 4e à 0,208s.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Hadjar</span> <span class="gap">1:23,956</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">+0,117s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">+0,204s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">+0,208s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Piastri</span> <span class="gap">+0,266s</span></div>
    </div>
    <p class="subverdict">Lewis Hamilton signe la meilleure qualification de Ferrari sur ce week-end (6e, +0,269s), devant son coéquipier Charles Leclerc (8e, +0,434s) — l'écart s'inverse ainsi une nouvelle fois par rapport à l'EL3 de la veille. McLaren, favori annoncé après deux victoires en essais libres sur trois, s'effondre à la 5e (Piastri) et 7e place (Norris) : « nous avons flatté nos propres attentes », reconnaît Norris. Abu Dhabi n'avait jamais produit de pole position inédite avant ce samedi.</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-quali-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Hadjar devant à chaque manche, Verstappen sans réponse</h2>
    <p>Sous les projecteurs de Yas Marina (29°C au sol, 25°C dans l'air, conditions sèches), Hadjar prend d'emblée l'ascendant : première référence de Q1 devant Verstappen, puis benchmark de Q2 en 1:24,110 (0,061s devant Verstappen malgré deux secteurs violets pour ce dernier), puis pole provisoire de Q3 dès son premier relais avec 1:23,956. Ni lui ni Verstappen n'amélioreront sur leur second relais de Q3 — Hadjar y verra même son temps supprimé pour dépassement des limites de piste au virage 1, sans conséquence puisque son premier tour reste imbattu. Aucun des rivaux de Red Bull/McLaren n'approchera ce chrono : Antonelli s'empare de la 2e place sur son ultime tentative, la dernière de la journée, devant Russell qui admet avoir « verrouillé » en cherchant un gain supplémentaire en secteur 1 après avoir pourtant signé un temps violet à cet endroit. Verstappen, de son côté, n'aura jamais de réponse : « sur mon côté du garage, encore une fois, ça n'a pas fonctionné — un peu comme au Qatar », reconnaît-il, évoquant un déficit d'appui en milieu de virage qui dure « depuis le week-end dernier ».</p>
    <p>Le directeur d'écurie Red Bull Laurent Mekies ne retient que la performance de Hadjar : « il a été premier en Q1, premier en Q2, et a fini par la mettre en pole en Q3 — une performance très solide. Rien ne semblait lui faire perdre de la vitesse aujourd'hui, avec ou sans aspiration, il était le plus rapide. » Hadjar lui-même relie cette progression à son retour après une blessure au poignet qui lui a coûté trois Grands Prix après la pause estivale : « j'étais très affamé sur ce canapé à regarder les autres rouler. Depuis les courses américaines, je dirais que j'ai fait un autre pas. Ce n'est pas que j'ai appris à conduire — c'est le travail en dehors de la piste, les émotions, être calme, qui m'a vraiment aidé. » Même Verstappen, peu enclin à l'éloge envers ses coéquipiers par le passé, salue la performance : « le premier est toujours spécial. Il était en feu en qualifications aujourd'hui. »</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-quali-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Où Hadjar a battu Verstappen — et pourquoi McLaren s'est effondré</h2>
    <p>Décomposition virage par virage du tour de pole, selon The Race — seule source à fournir ce niveau de détail. Jusqu'au virage 4, l'écart reste marginal : Hadjar mène de seulement 0,018s après le virage 1 (où il explique avoir été « extrêmement proche » de dépasser les limites de piste), puis de 0,030s à l'approche du complexe 6/7. C'est précisément à cet endroit, un enchaînement lent, qu'il prend une avance nette de 0,129s : « j'ai eu beaucoup de difficulté à faire tourner la voiture pendant la séance et j'étais agressif sur mes freins, migrant vers l'arrière un peu tôt — mais ici, c'était parfait », explique Hadjar. Verstappen reprend un dixième au virage 9 et passe devant dans l'enchaînement 10-12, mais perd à nouveau du temps en sortie, Hadjar reprenant l'avantage dans les virages 13 et 14 — ce dernier pris au ras du mur où Nicholas Latifi s'était accidenté en 2021 — puis au virage 16 final, où Hadjar freine sept mètres plus tard que Verstappen malgré un pneu arrière gauche « qui hurlait », selon ses propres mots. Verstappen, lui, concède un léger survirage en sortie du dernier virage et résume : « tu ne peux pas équilibrer la voiture. En tout cas pas de mon côté du garage. Le dernier secteur, il faut vraiment avoir un équilibre parfait pour aller vite. »</p>
    <p>Chez McLaren, le retournement de situation après deux victoires en essais libres (EL2 et EL3) a une explication chiffrée plutôt qu'anecdotique. Le directeur d'écurie Andrea Stella, citant les données GPS de l'écurie, pointe un tour droit de Mercedes anormalement lent en EL2 du vendredi — signe que l'écurie allemande « expérimentait beaucoup » sans montrer son vrai potentiel : « ils perdaient du temps en ligne droite, ce qui n'arrive jamais. Nous savions donc qu'il pouvait y avoir une différence dans l'utilisation du moteur. » Stella chiffre précisément l'écart constaté en qualifications : « environ un demi-seconde en Q1, deux à trois dixièmes en Q2 et en Q3 » face à Hadjar, qu'il juge avoir eu « la voiture la plus rapide » à chaque manche. Norris abonde dans le même sens plutôt que d'y voir un hasard : « nous avons amélioré la voiture, mais les autres ont amélioré beaucoup plus. Cela montre qu'ils économisaient probablement davantage le moteur et le carburant. Je dirais que nous nous sommes un peu flattés nous-mêmes, et tout le monde l'a cru. » Piastri confirme une « vérité de Q1 » révélatrice : « nous étions sixième et huitième après les premiers tours. » L'écart final de McLaren face à Hadjar s'élève à 0,266s (Piastri) et 0,353s (Norris) — loin des standards de domination affichés en essais libres.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos</th><th>Pilote</th><th>Écurie</th><th>Temps Q3</th><th>Écart</th><th>V. moyenne au tour</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:23,956</td><td>—</td><td>226,447 km/h</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:24,073</td><td>+0,117s</td><td>226,132 km/h</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:24,160</td><td>+0,204s</td><td>225,898 km/h</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:24,164</td><td>+0,208s</td><td>225,887 km/h</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:24,222</td><td>+0,266s</td><td>225,731 km/h</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:24,225</td><td>+0,269s</td><td>225,723 km/h</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:24,309</td><td>+0,353s</td><td>225,499 km/h</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:24,390</td><td>+0,434s</td><td>225,282 km/h</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lindblad</td><td>Racing Bulls</td><td>1:24,966</td><td>+1,010s</td><td>223,755 km/h</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lawson</td><td>Racing Bulls</td><td>1:25,219</td><td>+1,263s</td><td>223,091 km/h</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <div class="callout">Table Q3 reprise intégralement d'Autosport (temps, écarts et vitesse moyenne au tour) — donnée non disponible dans la base OpenF1 locale pour cette séance. Rappel de rigueur : Lindblad et Lawson ont chacun réalisé un tour plus rapide que ce temps de Q3 ailleurs dans la séance (Q1 ou Q2), mais seul leur meilleur tour DANS leur dernière manche compte pour le classement officiel — détail complet en tête de fichier.</div>
  </div>
</section>

<section class="block" data-num="03" id="sec-quali-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton devant Leclerc — et du Racing Bulls au Audi, une mécanique qui tranche</h2>
    <p>Lewis Hamilton signe la meilleure qualification de Ferrari sur ce week-end : 6e, 1:24,225, à seulement 0,003s de Piastri. NIVEAU VOITURE : il devance Leclerc de 0,165s sur le tour décisif (1:24,390 pour le Monégasque), un écart cohérent avec les meilleurs secteurs individuels relevés dans la base (informatifs, pas nécessairement sur le même tour : Hamilton devant sur les trois secteurs, S1 -0,106s, S2 -0,106s, S3 -0,005s) et avec la vitesse moyenne au tour officielle d'Autosport (225,723 km/h contre 225,282 km/h, Hamilton plus rapide de 0,441 km/h). Interrogé après la séance, Hamilton se dit satisfait du rebond de Ferrari après des essais libres plus inquiétants : « nous avons fait de bons changements pendant la nuit et la voiture allait beaucoup mieux en EL3. Mes tours de qualification étaient excellents, vraiment très bons. » Le thème récurrent du week-end — le déficit de puissance moteur Ferrari, documenté depuis l'EL1 — ressurgit dans sa propre explication des qualifications et dans sa projection pour la course : « avec un peu plus de puissance, nous aurions pu être dans le top 3 [...] je ne sais pas si nous pourrons les dépasser en ligne droite. » NIVEAU PILOTAGE : Hamilton situe lui-même la perte de temps la plus précise de son tour de qualification au tout dernier virage — « j'ai manqué de batterie au dernier virage, ce qui m'a coûté plus d'un dixième » — une déclaration directe, localisée et chiffrée, mais qui reste une citation d'après-séance plutôt qu'une transcription radio en direct ou un compte-rendu d'embarqué détaillé, signalée comme telle plutôt que présentée comme équivalente. Aucune autre source d'embarqué ou de radio spécifique à Hamilton n'a été trouvée pour cette séance ; aucun canal FastF1 n'est de toute façon applicable aux qualifications.</p>
    <p>Dans le bas du tableau, la mécanique a autant pesé que le chronomètre. Chez Racing Bulls, le redressement est spectaculaire : Lindblad qualifie sa séance de « meilleure qualification » de 2026, devançant son coéquipier Lawson d'un quart de seconde après des EL2/EL3 perturbées par un problème de boîte et un changement d'aileron arrière (14 tours seulement en EL3 contre 22 pour Lawson). « Je pense avoir pris suffisamment d'ascendant sur lui pour un samedi », glisse Lindblad — sans pouvoir dire s'il transformera cet avantage en points dimanche, lui qui reste sur six week-ends sans marquer. Chez Audi, l'histoire est inverse : Gabriel Bortoleto, qui occupait une trajectoire de tour cinq dixièmes plus rapide que son temps retenu au moment où sa monoplace s'est arrêtée en bord de piste (panne de différentiel selon The Race, fuite hydraulique selon GrandPrix247, les deux sources ne s'accordant pas sur la cause technique précise), est classé 16e et dernier des éliminés en Q2. « Si le tour avait été mauvais, ça m'irait, mais le tour était cinq dixièmes plus rapide jusqu'à ce moment-là. C'est pour ça que je suis frustré », confie-t-il à The Race, ajoutant que ce type d'incident « définit en partie » sa saison : « on vole à chaque fois et on a toujours ces petits problèmes qui nous coûtent cher. » Son coéquipier Hulkenberg se qualifie 12e — une position cruciale dans la lutte Audi/Haas pour la 7e place au championnat constructeurs, qu'Audi doit désormais emporter en grande partie dimanche.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-quali-4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement complet et grille de départ</h2>
    <p>Classement par meilleur tour officiel (confirmé à la milliseconde par PlanetF1 et Autosport pour le top 10, par le déroulé GrandPrix247 pour les positions 11 à 22). Aucune pénalité de grille signalée dans les sources consultées pour cette séance : la grille de départ de dimanche est donc identique à ce classement.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos</th><th>Pilote</th><th>Écurie</th><th>Temps</th><th>Écart</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:23,956</td><td>—</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:24,073</td><td>+0,117s</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:24,160</td><td>+0,204s</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:24,164</td><td>+0,208s</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:24,222</td><td>+0,266s</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:24,225</td><td>+0,269s</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:24,309</td><td>+0,353s</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:24,390</td><td>+0,434s</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lindblad</td><td>Racing Bulls</td><td>1:24,966</td><td>+1,010s (officiel Q3 ; meilleur tour toutes manches 1:24,713, voir correctif en tête de fichier)</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lawson</td><td>Racing Bulls</td><td>1:25,219</td><td>+1,263s (officiel Q3 ; meilleur tour toutes manches 1:25,053, voir correctif en tête de fichier)</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:25,169</td><td>+1,213s</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Hulkenberg</td><td>Audi</td><td>1:25,196</td><td>+1,240s</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:25,320</td><td>+1,364s</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Bearman</td><td>Haas F1 Team</td><td>1:25,548</td><td>+1,592s</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:25,801</td><td>+1,845s</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Bortoleto</td><td>Audi</td><td>1:25,476</td><td>+1,520s sur ce tour ; classé dernier des éliminés en Q2 malgré ce temps, panne mécanique en fin de relais, voir correctif en tête de fichier</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:26,102</td><td>+2,146s</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Camara</td><td>Haas F1 Team</td><td>1:26,458</td><td>+2,502s (tour suivant un premier temps supprimé pour limites de piste au virage 1)</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>1:26,513</td><td>+2,557s</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>1:26,810</td><td>+2,854s</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:26,851</td><td>+2,895s</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:26,994</td><td>+3,038s</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-quali-5">
  <div class="prose">
    <h2 class="sectitle">Le contexte du week-end</h2>
    <p>Enjeux de championnat constructeurs en toile de fond pour plusieurs écuries ce dimanche. Red Bull et McLaren se disputent la 3e place : avec Hadjar en pole et Verstappen 4e, Red Bull a placé ses deux voitures devant les deux McLaren — un résultat que l'écurie pourrait être tentée de verrouiller par des consignes d'équipe, comme elle l'a fait à plusieurs reprises cette saison selon The Race, Red Bull n'ayant besoin que de surpasser McLaren dimanche pour sécuriser la 3e place. Plus bas dans la grille, Audi et Haas se disputent la 7e place : la panne de Bortoleto (16e au lieu d'une position de Q3 selon son propre ressenti) complique nettement les plans d'Audi, qui doit désormais compter sur Hulkenberg (12e) et sur des largages de points chez les frontrunners pour revenir sur Haas. Côté Haas, Rafael Camara (18e) vit l'inverse de son coéquipier Bearman (14e) : premier temps supprimé pour sortie de piste au virage 1, bosses au sol dans le second relais, un pneu pas assez chargé en essence pour un ultime essai — « je m'attendais à aller en Q2 pour aider un peu dans la lutte avec les Audi. Je n'étais pas vraiment là ce week-end », reconnaît le rookie.</p>
    <p>Mercedes, en net progrès depuis des essais libres plus laborieux (3e équipe apparente le vendredi, Antonelli composant avec ce que The Race qualifie de « monstre de Frankenstein » de pièces neuves et anciennes), signe une 2e/3e place qui vaut autant pour le résultat du week-end que pour les données engrangées en vue de 2027. Verstappen, de son côté, en est à sa deuxième défaite consécutive face à un coéquipier en qualifications (après le Qatar la semaine précédente) — une série qu'il n'avait pas connue depuis que Daniel Ricciardo l'avait battu à Abu Dhabi même, en 2018.</p>
  </div>
</section>

<section class="block" id="sec-quali-6">
  <div class="prose">
    <h2 class="sectitle">Ce qu'il faut surveiller en course</h2>
    <p>Le signal le plus concret pour dimanche ne vient pas du classement mais d'un historique : selon The Race, Hadjar n'a jamais fini devant Verstappen en course cette saison lorsque les deux ont vu le drapeau à damier, malgré cinq départs déjà pris devant lui — y compris Norris, qui note que « Isack a souvent été meilleur en qualifications, mais galère beaucoup en course ». La question posée dimanche n'est donc pas seulement de savoir si Hadjar peut gagner, mais s'il peut seulement conserver sa pole face à un coéquipier qui, en 1315 jours, n'a jamais été devancé par un autre pilote Red Bull à l'arrivée d'un Grand Prix. Les deux Mercedes intercalées entre les Red Bull (Antonelli 2e, Russell 3e, Verstappen 4e) ajoutent une variable supplémentaire : Red Bull devra composer avec cet obstacle avant même de pouvoir envisager des consignes d'équipe en faveur de Hadjar, dans un contexte où la seule obligation affichée par Verstappen reste de « finir devant les McLaren ».</p>
    <p>Côté McLaren, l'explication chiffrée de Stella (écart grandissant de Q1 à Q3, moteur/carburant économisés par les rivaux) ne annonce rien de bon pour la course si Red Bull et Mercedes ont effectivement gardé de la marge mécanique en réserve plutôt que montré leur plafond réel. Côté Ferrari, la meilleure qualification du week-end pour Hamilton (6e) ne change rien au thème de fond documenté depuis l'EL1 : un déficit de puissance moteur que ni lui ni Leclerc ne peuvent corriger par le pilotage, et qui s'annonce comme le facteur numéro un pour juger si la Scuderia peut se mêler à la lutte Red Bull/Mercedes/McLaren en ligne droite dimanche — Hamilton lui-même résumant sobrement son plan de course : « je vais juste tout donner, j'ai rien à perdre. » Enfin, la bataille Audi/Haas pour la 7e place des constructeurs, déjà fragilisée par la panne de Bortoleto, se jouera probablement sur les largages de points en fin de course plutôt que sur le rythme pur des deux équipes, aucune des deux n'étant partie en position de force sur la grille.</p>
    <div class="callout">Rappel de méthode : ce pronostic s'appuie sur le classement de qualification ci-dessus (identique à la grille de départ, aucune pénalité signalée), sur les trois classements d'essais déjà établis en EL1/EL2/EL3 de ce round, et sur les citations directes et statistiques d'historique rapportées par The Race, Autosport et GrandPrix247 — pas sur un relevé de rythme de course propre à cette séance de qualification pure.</div>
  </div>
</section>

<section class="block" id="sec-quali-7">
  <details class="sources">
    <summary>Sources utilisées — Qualifications Abu Dhabi (7 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11432 : classement par meilleur tour, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">Correctif de rigueur appliqué cette passe : le classement officiel par segment Q1/Q2/Q3 diffère du classement brut « meilleur tour toutes manches confondues » pour Arvid Lindblad et Liam Lawson (tour le plus rapide de la séance réalisé en Q1/Q2, non retenu par le règlement F1 pour un pilote qualifié en Q3, où seul le meilleur tour DANS cette dernière manche compte) et pour Gabriel Bortoleto (classé dernier des éliminés de Q2 malgré un temps plus rapide que deux autres pilotes, panne mécanique en fin de relais). Détail complet en tête de fichier ; tableau de la section 04 basé sur les temps et positions officiels confirmés par les sources ci-dessous.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel et communication directe pilote</h5>
      <ul>
        <li><span class="desc">Laurent Mekies, directeur d'écurie Red Bull Racing (via GrandPrix247) et Andrea Stella, directeur d'écurie McLaren (via Autosport) : prises de parole officielles d'écurie. Tentative dédiée de fetch direct du site officiel Red Bull Racing (redbullracing.com/news) comme source institutionnelle complémentaire : échec technique (délai dépassé), non remplacée, signalé comme tel plutôt que masqué.</span></li>
        <li><span class="desc">Communication directe pilote (déclarations recueillies en conférence de presse ou interview d'après-séance, reprises par les médias cités, jamais de citation de journaliste) : Isack Hadjar, Max Verstappen, Kimi Antonelli, George Russell, Lando Norris, Oscar Piastri, Lewis Hamilton, Gabriel Bortoleto, Arvid Lindblad, Liam Lawson et Rafael Camara — détail par section ci-dessus.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.planetf1.com/news/abu-dhabi-grand-prix-2026-qualifying-report" data-desc="Article dédié (Michelle Foster, 05 déc. 2026 15h14) : déroulé complet Q1/Q2/Q3, classement officiel du top 10, confirmation des pilotes éliminés par manche. Lu intégralement via fetch-url.yml.">PlanetF1 — compte-rendu des qualifications</a><span class="desc">PlanetF1</span></li>
        <li><a href="https://www.grandprix247.com/formula-1-news/abu-dhabi-grand-prix-qualifying-isack-hadjar-welcome-to-the-pole-position-club" data-desc="Article dédié (Jad Mallak, 05 déc. 2026 16h00) : déroulé minute par minute des trois manches, citations directes de Hadjar/Antonelli/Russell, classement Q2 complet. Lu intégralement via fetch-url.yml. ⚠️ Média tenu par un seul éditeur selon docs/SOURCES.md — utilisé ici uniquement pour des faits de séance vérifiables.">GrandPrix247 — Hadjar, bienvenue au club de la pole</a><span class="desc">GrandPrix247</span></li>
        <li><a href="https://www.grandprix247.com/grand-prix-f1-weekend-news/isack-hadjar-on-claiming-abu-dhabi-grand-prix-pole-i-feel-i-definitely-made-a-step" data-desc="Article dédié (05 déc. 2026 19h02) : citations étendues de Hadjar, Verstappen et du directeur d'écurie Laurent Mekies. Lu intégralement via fetch-url.yml.">GrandPrix247 — Hadjar sur sa pole : « j'ai fait un pas »</a><span class="desc">GrandPrix247</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Technique/Analytique</h5>
      <ul>
        <li><a href="https://www.autosport.com/f1/news/f1-abu-dhabi-gp-qualifying-report/10880692/" data-desc="Article dédié (Filip Cleeren, 05 déc. 2026 15h39) : tableau de classement Q3 complet avec vitesse moyenne au tour, déroulé des trois manches, confirme les positions 11 à 22. Lu intégralement via fetch-url.yml.">Autosport — compte-rendu des qualifications</a><span class="desc">Autosport</span></li>
        <li><a href="https://www.autosport.com/f1/news/mclaren-explains-pace-swing-after-abu-dhabi-gp-qualifying-deficit/10880826/" data-desc="Article dédié (Jake Boxall-Legge, 05 déc. 2026 17h59) : analyse technique approfondie avec citations directes de Norris, Piastri et du directeur d'écurie Andrea Stella (données GPS, gestion moteur/carburant). Lu intégralement via fetch-url.yml.">Autosport — McLaren explique son revirement de rythme</a><span class="desc">Autosport</span></li>
        <li><a href="https://www.autosport.com/f1/news/hamilton-on-hadjars-abu-dhabi-gp-pole-red-bull-no-longer-destroying-young-drivers-without-marko-/10880765/" data-desc="Article dédié (Filip Cleeren/Stuart Codling, 05 déc. 2026 16h22) : citations directes d'Hamilton sur sa propre séance (batterie en fin de tour, puissance moteur). Lu intégralement via fetch-url.yml.">Autosport — Hamilton réagit à la pole de Hadjar</a><span class="desc">Autosport</span></li>
        <li><a href="https://www.the-race.com/formula-1/the-key-details-behind-hadjars-verstappen-beating-abu-dhabi-pole-lap/" data-desc="Analyse technique (Josh Suttill/Edd Straw/Jon Noble, 05 déc. 2026) : décomposition virage par virage du tour de pole, citations techniques directes de Hadjar et Verstappen. Lu intégralement via fetch-url.yml.">The Race — les détails clés du tour de pole de Hadjar</a><span class="desc">The Race</span></li>
        <li><a href="https://www.the-race.com/formula-1/f1-2026-abu-dhabi-gp-qualifying-winners-losers/" data-desc="Analyse (Josh Suttill/Ben Anderson/Samarth Kanal, 05 déc. 2026) : citations directes de Verstappen, Russell, Norris, Piastri, Bortoleto, Lindblad, Lawson et Camara. Lu intégralement via fetch-url.yml.">The Race — gagnants et perdants des qualifications</a><span class="desc">The Race</span></li>
      </ul>
    </div>
  </details>
</section>
`;
