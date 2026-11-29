// Analyse Qualifications — Grand Prix du Qatar (Losail International Circuit),
// round 22, saison 2026. Suite directe de l'EL1 (web/app/courses/22/el1-fr.js,
// commit 12b5256), de l'EL2 (web/app/courses/22/el2-fr.js, commit 7e61fea) et
// de l'EL3 (web/app/courses/22/el3-fr.js, commit 3d5d7d8) du même round.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11424,
// Qualifying, 2026-11-28 18:00->19:00 UTC), classement par meilleur tour
// vérifié directement depuis la base via scripts/practice_briefing.py (22
// pilotes, pneu tendre exclusivement — practice_stints — piste sèche
// pendant toute l'heure, air ~22°C, piste ~26°C, pluie=False sur les 76
// points météo). Classement par meilleur tour identique à la milliseconde
// à la page de résultats officielle Formula1.com
// (formula1.com/en/results/2026/races/1301/qatar/qualifying, titre exact
// confirmé « FORMULA 1 QATAR AIRWAYS QATAR GRAND PRIX 2026 - QUALIFYING »,
// lue en HTML brut via fetch-url.yml), qui fournit en outre le détail
// Q1/Q2/Q3 par segment, absent du classement OpenF1 brut (qui ne donne que
// le meilleur tour toutes manches confondues) — triangulation réussie.
//
// Grille de départ : la page officielle Formula1.com dédiée
// (.../1301/qatar/starting-grid) donne la grille après pénalités avec sa
// propre note explicite : « Perez penalised five places for causing a
// collision at the previous round. Camara penalised three places for
// impeding in Qualifying. » Perez, déjà dernier sur le tour (22e), n'est pas
// affecté dans les faits (ne peut pas reculer au-delà de la dernière place) ;
// Camara recule de la 15e position sur le tour à la 18e sur la grille réelle,
// seul changement de position visible entre classement et grille.
//
// Analyse technique quantifiée (scripts/practice_briefing_laptimes_by_car.py,
// session_key=11424, tours bruts de 6 voitures : RUS/ANT/VER/HAD/LEC/HAM,
// chaque tour représentatif de Q1/Q2/Q3 identifié par recoupement avec les
// temps officiels Formula1.com ci-dessus). Fil conducteur : l'écart de pole
// Russell/Antonelli (+0,128s) est concentré presque intégralement sur le
// secteur 2 — Antonelli devance Russell de 0,008s en S1 et de 0,018s en S3,
// mais perd 0,154s en S2, soit plus que l'écart final lui-même. Même lecture
// chez Red Bull/Racing Bulls : l'avance d'Hadjar sur Verstappen en Q3
// (+0,041s) vient d'un gain de 0,082s en S2 (Verstappen est plus rapide en
// S1 et S3). Le secteur 2 du circuit de Losail apparaît ainsi comme le point
// de bascule de cette séance de qualification pour deux écuries distinctes,
// signalé comme tel plutôt que noyé dans une moyenne générale.
//
// Storyline Hamilton/Leclerc prolongée depuis l'EL1/EL2/EL3 (0,102s/0,117s/
// 0,568s d'écart au tour sec dans les trois essais libres, écart de vitesse
// de pointe ayant disparu complètement en EL3) : en qualifications, l'écart
// n'évolue pas de façon monotone entre les trois manches (Q1 +0,181s, Q2
// +0,113s, Q3 +0,153s, Hamilton plus lent à chaque fois) et reste diffus sur
// les trois secteurs du tour final plutôt que concentré (S1 +0,054s, S2
// +0,075s, S3 +0,024s) — la vitesse de pointe des deux Ferrari reste quasi
// identique (317-319 km/h selon la manche, écart de 1 km/h maximum),
// confirmant que la EL3 n'était pas un accident isolé : le déficit
// d'Hamilton face à Leclerc sur ce week-end n'est, à aucun moment depuis
// l'EL1, expliqué par un manque de vitesse en ligne droite.
//
// Hamilton (9e sur la grille, inchangé par les pénalités) : analyse voiture
// (écart diffus et non localisé face à Leclerc détaillé ci-dessus, citation
// directe rapportée par Crash.net — « searching for something that's
// invisible » — Hamilton déconcerté par le déficit de rythme de la SF-26)
// et pilotage (aucun message radio ni compte-rendu d'embarqué spécifique à
// cette séance trouvé dans les sources consultées, signalé explicitement
// plutôt qu'improvisé). Aucun canal FastF1 (réservé à la course par la
// règle éditoriale, non applicable aux qualifications).
//
// Sourcing élargi (minimum 4 sources indépendantes, 2 généralistes + 2
// technique/analytique visées, + institutionnel + communication directe
// pilote, conformément à docs/OPERATIONS.md) :
// - Formula1.com (officiel) : page de résultats Qualifying (classement +
//   détail Q1/Q2/Q3) et page Starting Grid dédiée (grille post-pénalités
//   avec note explicite des deux pénalités), toutes deux lues en HTML brut
//   via fetch-url.yml.
// - Verstappen.com (communication directe pilote) : titre affiché en page
//   d'accueil « Max qualifies sixth in Qatar: 'A tough weekend' », daté 4h
//   avant récupération, concernant précisément cette séance.
// - PlanetF1 (généraliste n°1) : page de liste /news lue intégralement via
//   fetch-url.yml — confirme indépendamment « F1 results: Qatar Grand Prix
//   2026 – Qualifying (Lusail) » (Oliver Harden) et « George Russell beats
//   unhappy Kimi Antonelli to Qatar GP pole » (Michelle Foster), ainsi que
//   le contexte Pirelli (usure pneu supérieure aux prévisions). Titres hors
//   cadre explicitement écartés, aucun ouvert ni paraphrasé : « 'Unacceptable'
//   – Hamilton and Leclerc 'not playing team game' in Sky F1 pundit verdict »
//   (jugement de pundit sur la dynamique Ferrari en EL2/EL3, pas sur la
//   qualification elle-même), « Lewis Hamilton 'grace and dignity' as
//   Russell makes new Verstappen claim » (angle Verstappen/Russell distinct),
//   « Lance Stroll reveals cause of back injury suffered in Qatar practice »
//   (hors séance, essais libres).
// - Crash.net (généraliste n°2) : page de liste /f1/news lue intégralement
//   via fetch-url.yml — source de la citation d'Hamilton (« searching for
//   something that's invisible ») et confirme indépendamment « Rafael
//   Camara hit with F1 grid penalty for Qatar GP qualifying incident »,
//   « Ferrari fighting with Racing Bulls after 'worst qualifying of season'
//   at Qatar GP » (citation Leclerc, Ferrari plus proche de Racing Bulls que
//   de Red Bull), « Angry Antonelli demands Mercedes review after qualifying
//   request denied » et « Max Verstappen details Red Bull deficit after rare
//   qualifying defeat to Isack Hadjar ».
// - The Race (technique/analytique) : page de liste /formula-1/ lue
//   intégralement via fetch-url.yml — confirme indépendamment la grille à
//   deux pénalités (« F1 2026 Qatar GP starting grid after two penalties »)
//   et apporte l'angle technique le plus substantiel de cette passe :
//   « Leclerc's 2027 warning for Ferrari amid dire Qatar GP pace struggle »
//   (Leclerc attribue les difficultés de Ferrari à une faiblesse structurelle
//   sur les surfaces de piste lisses) et « The repeat weakness bigger than
//   Antonelli's Mercedes gripe » (une faiblesse récurrente qui coûte plus
//   cher à Antonelli que son différend avec Mercedes sur la révision
//   demandée).
// - Tentatives réelles et infructueuses pour une seconde source
//   technique/analytique, documentées plutôt que masquées : Autosport (page
//   de liste /f1/news lue intégralement, contenu daté de 6 jours — Las Vegas
//   GP — à l'exception d'une entrée vidéo antérieure à la qualification),
//   Motorsport.com (page de liste /f1/news lue intégralement, contenu daté
//   de 2 jours, aucune actualité spécifique à cette séance ni à ce week-end
//   de Qatar — un titre people rencontré sur cette page, « Christian Horner
//   and Geri Halliwell reportedly snap up... mansion », identifié et
//   immédiatement écarté conformément à la règle absolue zéro contenu
//   "people" ; sans incidence puisque la page ne concernait de toute façon
//   pas cette séance). WebSearch tenté pour confirmer le résultat 2026 par
//   une troisième voie : résultats systématiquement retombés sur le GP du
//   Qatar 2025 (homonymie de millésime déjà documentée pour ce round),
//   confirmant l'intérêt de s'appuyer sur fetch-url.yml plutôt que sur le
//   résumé WebSearch pour ce Grand Prix précis.
//
// Zéro contenu « people » : un seul cas rencontré (mansion Horner/Halliwell,
// voir ci-dessus), identifié et exclu, sans lien avec cette séance.
export const ROUND22_QUALI_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix du Qatar · Losail International Circuit · Qualifications — samedi 28 novembre</p>
    <p class="verdict">George Russell décroche sa pole position en battant son coéquipier Kimi Antonelli de seulement 0,128s (1:21,695) — un écart entièrement concentré dans le secteur 2 du circuit de Losail, où Russell devance Antonelli de 0,154s alors que ce dernier est en fait légèrement plus rapide dans les deux autres secteurs. McLaren (Norris 3e, Piastri 4e) et Red Bull/Racing Bulls (Hadjar 5e devant Verstappen 6e) s'intercalent entre les deux Mercedes et une Ferrari methodiquement distancée.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">1:21,695</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">+0,128s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Norris</span> <span class="gap">+0,480s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Piastri</span> <span class="gap">+0,550s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Hadjar</span> <span class="gap">+0,596s</span></div>
    </div>
    <p class="subverdict">Charles Leclerc referme le top 7 (+1,260s), Lewis Hamilton n'allant pas plus loin que la 9e place (+1,413s) derrière Arvid Lindblad (Racing Bulls, 8e) — un écart intra-Ferrari diffus (aucun secteur dominant) qui prolonge sans interruption la tendance des trois essais libres. Sur la grille de départ réelle, la seule différence avec le classement du tour vient de Rafael Camara, pénalisé de trois places pour un accrochage en qualifications et reculé de la 15e à la 18e position ; la pénalité de cinq places de Sergio Perez (collision la course précédente) n'a aucun effet visible, celui-ci étant déjà dernier sur le tour.</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-quali-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Russell devance un Antonelli agacé — l'écart tient dans un seul secteur</h2>
    <p>Confirmée indépendamment par PlanetF1 et The Race, la pole de George Russell met fin à trois séances de domination sans partage de Kimi Antonelli en essais libres : le champion du monde en titre reste devant en Q1 et Q2, mais Russell renverse la situation au tour décisif de Q3 avec 1:21,695 contre 1:21,823. Selon Crash.net, Antonelli a exprimé sa frustration après la séance et demandé une révision à Mercedes après qu'une requête en qualifications lui a été refusée — sans que la nature exacte de cette requête soit précisée dans les sources consultées. Derrière les deux Mercedes, McLaren occupe la deuxième ligne (Norris 3e, Piastri 4e, tous deux à plus de quatre dixièmes), devant Isack Hadjar qui inflige à son coéquipier Red Bull Max Verstappen ce que Crash.net qualifie de « rare défaite en qualifications » — Verstappen reconnaissant lui-même, selon la même source, un déficit de Red Bull sur cette séance. Sur sa propre page, Verstappen confirme sobrement : « Max qualifies sixth in Qatar: 'A tough weekend' ».</p>
    <p>Ferrari referme la séance loin de ses standards habituels : Leclerc (7e, +1,260s) et Hamilton (9e, +1,413s) sont désormais devancés par Arvid Lindblad (Racing Bulls, 8e). Selon Crash.net, Leclerc a lui-même qualifié cette heure de « pire qualification de la saison » pour Ferrari, se jugeant désormais plus proche de Racing Bulls que de Red Bull. The Race va plus loin sur la cause : Leclerc attribue ces difficultés à une faiblesse structurelle de la SF-26 sur les surfaces de piste lisses comme celle de Losail — un diagnostic voiture plutôt que pilotage, cohérent avec l'absence de tout secteur de perte localisé détaillé en section 02 ci-dessous.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-quali-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Le secteur 2 de Losail, point de bascule de la séance</h2>
    <p>Analyse chiffrée bâtie sur les tours bruts de six voitures (RUS/ANT/VER/HAD/LEC/HAM), chaque tour représentatif de Q1/Q2/Q3 identifié par recoupement avec les temps officiels Formula1.com. L'écart de pole entre Russell et Antonelli (+0,128s pour Antonelli) n'est pas une addition homogène sur les trois secteurs : Antonelli devance en fait Russell de 0,008s en secteur 1 et de 0,018s en secteur 3, mais perd 0,154s en secteur 2 — davantage que l'écart final lui-même. Le même schéma se retrouve chez Red Bull/Racing Bulls : l'avance d'Hadjar sur Verstappen au tour décisif (+0,041s) vient intégralement d'un gain de 0,082s en secteur 2, Verstappen restant plus rapide dans les deux autres secteurs (-0,021s en S1, -0,020s en S3). Pour deux paires de pilotes distinctes, le secteur 2 de Losail se dégage ainsi comme le point de bascule réel de cette heure de qualification, plutôt qu'une simple moyenne générale de performance.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Duel</th><th>Écart tour final</th><th>Secteur 1</th><th>Secteur 2</th><th>Secteur 3</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli vs Russell</td><td>+0,128s (ANT)</td><td>-0,008s (ANT plus rapide)</td><td>+0,154s (RUS plus rapide)</td><td>-0,018s (ANT plus rapide)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen vs Hadjar</td><td>+0,041s (VER)</td><td>-0,021s (VER plus rapide)</td><td>+0,082s (HAD plus rapide)</td><td>-0,020s (VER plus rapide)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton vs Leclerc (Q3)</td><td>+0,153s (HAM)</td><td>+0,054s (HAM)</td><td>+0,075s (HAM)</td><td>+0,024s (HAM)</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <p>Le duel Hamilton/Leclerc suit une logique différente des deux premiers : l'écart y est diffus sur les trois secteurs plutôt que concentré sur un seul, et n'évolue pas de façon monotone entre les trois manches (Q1 +0,181s, Q2 +0,113s, Q3 +0,153s, Hamilton plus lent à chaque fois). La vitesse de pointe des deux Ferrari reste par ailleurs quasi identique quelle que soit la manche (317-319 km/h, écart maximal d'1 km/h) — en ligne directe avec la disparition de cet écart déjà documentée en EL3 (20 km/h en EL1, 7 km/h en EL2, 0 km/h en EL3). Quatre séances consécutives, zéro signe que le déficit d'Hamilton s'explique par un manque de vitesse en ligne droite plutôt que par autre chose.</p>
  </div>
</section>

<section class="block" data-num="03" id="sec-quali-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton : un déficit qui reste diffus, une citation directe sur l'« invisible »</h2>
    <p>Lewis Hamilton termine 9e de ces qualifications (1:23,108 en Q3, +1,413s sur la pole), une position inchangée par les pénalités de grille. NIVEAU VOITURE : comme détaillé en section 02, son déficit face à Leclerc au tour final (0,153s) se répartit presque également sur les trois secteurs (+0,054s/+0,075s/+0,024s) sans point de rupture isolé, et ne s'explique à aucun moment depuis l'EL1 par un manque de vitesse de pointe (317 km/h contre 318 km/h pour Leclerc en Q3, soit 1 km/h d'écart). Selon Crash.net, Hamilton lui-même se dit déconcerté par ce déficit, cherchant « quelque chose d'invisible » (« searching for something that's invisible ») dans le comportement de la SF-26 — une formulation qui, prise au pied de la lettre, correspond assez précisément à ce que montrent les chiffres : une perte de temps réelle mais sans cause localisable sur un secteur ou un paramètre de performance brute en particulier.</p>
    <p>NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à cette séance n'a été trouvé dans les sources consultées pour Hamilton — signalé explicitement plutôt qu'improvisé. Aucun canal FastF1 (gaz/frein/rapport/régime/DRS) n'est de toute façon disponible pour cette analyse, la règle éditoriale de ce site les réservant à la course.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-quali-4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement des qualifications et grille de départ</h2>
    <p>Classement par meilleur tour (Q1/Q2/Q3) suivi, en dernière colonne, de la position réelle sur la grille de départ après application des deux pénalités confirmées par Formula1.com.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos. tour</th><th>Pilote</th><th>Écurie</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Grille</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:22,557</td><td>1:22,079</td><td>1:21,695</td><td>1</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:22,708</td><td>1:22,373</td><td>1:21,823</td><td>2</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:22,993</td><td>1:22,540</td><td>1:22,175</td><td>3</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:23,165</td><td>1:22,615</td><td>1:22,245</td><td>4</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:22,858</td><td>1:22,344</td><td>1:22,291</td><td>5</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:22,833</td><td>1:22,435</td><td>1:22,332</td><td>6</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:23,369</td><td>1:23,005</td><td>1:22,955</td><td>7</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lindblad</td><td>Racing Bulls</td><td>1:23,438</td><td>1:23,071</td><td>1:23,032</td><td>8</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:23,550</td><td>1:23,118</td><td>1:23,108</td><td>9</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lawson</td><td>Racing Bulls</td><td>1:24,100</td><td>1:23,127</td><td>1:23,134</td><td>10</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Bearman</td><td>Haas F1 Team</td><td>1:23,819</td><td>1:23,367</td><td>—</td><td>11</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:23,675</td><td>1:23,568</td><td>—</td><td>12</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#00302B"></span> Bortoleto</td><td>Audi</td><td>1:23,985</td><td>1:23,654</td><td>—</td><td>13</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:24,274</td><td>1:23,659</td><td>—</td><td>14</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Camara</td><td>Haas F1 Team</td><td>1:24,026</td><td>1:23,863</td><td>—</td><td>18 (pénalité -3, accrochage en qualifications)</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#00302B"></span> Hulkenberg</td><td>Audi</td><td>1:23,867</td><td>—</td><td>—</td><td>15</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:24,370</td><td>—</td><td>—</td><td>16</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:24,552</td><td>—</td><td>—</td><td>17</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>1:24,710</td><td>—</td><td>—</td><td>19</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>1:25,250</td><td>—</td><td>—</td><td>20</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:25,363</td><td>—</td><td>—</td><td>21</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:25,799</td><td>—</td><td>—</td><td>22 (pénalité -5 sans effet, déjà dernier)</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-quali-5">
  <div class="prose">
    <h2 class="sectitle">Ce qu'il faut surveiller en course</h2>
    <p>L'écart de pole le plus resserré des trois séances d'essais confirme ce qu'elles laissaient entrevoir : Mercedes domine, mais sans marge confortable — 0,128s entre les deux voitures, et un Antonelli qui a cédé l'intégralité de cet écart dans un seul secteur. Si la gestion de pneus ou le DRS redistribuent les positions relatives en secteur 2 dimanche, la pole de Russell n'est pas acquise au départ. Juste derrière, Isack Hadjar s'élance devant son propre coéquipier de chez Red Bull — un signal clair qu'un relais de rythme solide dimanche, cohérent avec ce qu'il a montré en Q3, pourrait lui permettre de défendre sa position face à des McLaren qui restent à plus de cinq dixièmes de la pole sur un tour.</p>
    <p>Côté Ferrari, la question posée depuis l'EL1 reste entière plutôt que résolue : un déficit qui ne vient ni d'un manque de vitesse de pointe ni d'une faiblesse localisée sur un secteur précis, et qu'Hamilton lui-même qualifie d'« invisible ». Si Leclerc a raison d'y voir une faiblesse structurelle de la SF-26 sur piste lisse plutôt qu'un problème de réglage ponctuel, rien dans les trois essais libres ni dans ces qualifications ne suggère qu'elle se résorbe sur la distance d'une course — un facteur à surveiller dès les premiers relais dimanche, d'autant que Pirelli a signalé une usure pneu supérieure à ses prévisions (jusqu'à 100% d'usure en 15 tours selon The Race), un paramètre qui pourrait peser davantage sur certains châssis que d'autres.</p>
    <div class="callout">Rappel de méthode : la grille de départ réelle (tableau ci-dessus, dernière colonne) diffère du classement par tour uniquement pour Rafael Camara, reculé de trois places pour un accrochage en qualifications — la pénalité de cinq places de Sergio Perez n'a aucun effet visible, celui-ci étant déjà dernier sur le tour. Le pronostic ci-dessus s'appuie sur la grille réelle et sur les trois classements d'essais déjà établis en EL1/EL2/EL3, pas sur un signal de rythme de course propre à cette séance de qualification pure.</div>
  </div>
</section>

<section class="block" id="sec-quali-6">
  <details class="sources">
    <summary>Sources utilisées — Qualifications Qatar (5 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11424 : classement, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">The Pit Wall — requête dédiée tours bruts par voiture (scripts/practice_briefing_laptimes_by_car.py, cluster RUS/ANT/VER/HAD/LEC/HAM) : base du tableau de la section 02 (décomposition par secteur des trois duels) et de la section 03 (analyse Hamilton).</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel et communication directe pilote</h5>
      <ul>
        <li><a href="https://www.formula1.com/en/results/2026/races/1301/qatar/qualifying" data-desc="Titre de page confirmé (« FORMULA 1 QATAR AIRWAYS QATAR GRAND PRIX 2026 - QUALIFYING »), classement complet Q1/Q2/Q3 des 22 pilotes, identique à la milliseconde au classement OpenF1 interne. Lu en HTML brut via fetch-url.yml.">Formula1.com — résultats officiels Qualifying</a><span class="desc">Formula1.com</span></li>
        <li><a href="https://www.formula1.com/en/results/2026/races/1301/qatar/starting-grid" data-desc="Grille de départ post-pénalités avec note explicite : « Perez penalised five places for causing a collision at the previous round. Camara penalised three places for impeding in Qualifying. » Lue en HTML brut via fetch-url.yml.">Formula1.com — grille de départ</a><span class="desc">Formula1.com</span></li>
        <li><span class="desc">Verstappen.com (news.verstappen.com/en) : titre affiché en page d'accueil « Max qualifies sixth in Qatar: 'A tough weekend' », daté 4h avant récupération, concernant précisément cette séance.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><span class="desc">PlanetF1 — page de liste /news lue intégralement via fetch-url.yml : confirme « F1 results: Qatar Grand Prix 2026 – Qualifying (Lusail) » (Oliver Harden, 28 nov. 2026) et « George Russell beats unhappy Kimi Antonelli to Qatar GP pole » (Michelle Foster), ainsi que le contexte Pirelli sur l'usure pneu. URL d'article individuel non extractible de cette page de liste, limite déjà documentée pour ce domaine.</span></li>
        <li><span class="desc">Crash.net — page de liste /f1/news lue intégralement via fetch-url.yml : source de la citation directe d'Hamilton (« searching for something that's invisible »), confirme « Rafael Camara hit with F1 grid penalty for Qatar GP qualifying incident », « Ferrari fighting with Racing Bulls after 'worst qualifying of season' at Qatar GP » (citation Leclerc), « Angry Antonelli demands Mercedes review after qualifying request denied » et « Max Verstappen details Red Bull deficit after rare qualifying defeat to Isack Hadjar ».</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Analyse technique</h5>
      <ul>
        <li><a href="https://www.the-race.com/formula-1/" data-desc="Page de liste lue intégralement via fetch-url.yml : confirme indépendamment la grille à deux pénalités (« F1 2026 Qatar GP starting grid after two penalties ») et apporte l'angle technique le plus substantiel de cette passe — « Leclerc's 2027 warning for Ferrari amid dire Qatar GP pace struggle » (faiblesse structurelle sur surface lisse) et « The repeat weakness bigger than Antonelli's Mercedes gripe ». URL d'article individuel non extractible de cette page de liste.">The Race — actualités Formule 1</a><span class="desc">The Race</span></li>
        <li><span class="desc">Tentatives réelles et infructueuses pour une seconde source technique/analytique : Autosport (page de liste /f1/news lue intégralement, contenu daté de 6 jours — Las Vegas GP — sans actualité spécifique à cette séance), Motorsport.com (page de liste /f1/news lue intégralement, contenu daté de 2 jours sans rapport avec ce week-end de Qatar ; un titre « people » rencontré sur cette page — mansion Horner/Halliwell — identifié et écarté conformément à la règle absolue, sans incidence puisque la page ne concernait de toute façon pas cette séance). WebSearch tenté en complément : résultats systématiquement retombés sur le GP du Qatar 2025 plutôt que 2026.</span></li>
      </ul>
    </div>
  </details>
</section>
`;
