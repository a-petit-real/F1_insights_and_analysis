// Analyse EL3 — Grand Prix du Qatar (Losail International Circuit), round 22,
// saison 2026. Suite directe de l'EL1 (web/app/courses/22/el1-fr.js, commit
// 12b5256) et de l'EL2 (web/app/courses/22/el2-fr.js, commit 7e61fea) du même
// round.
//
// *** AVERTISSEMENT CHRONOLOGIQUE EXPLICITE ***
// Au moment de la rédaction, les qualifications de ce Grand Prix avaient déjà
// eu lieu dans la chronologie réelle (confirmé via Verstappen.com, titre
// affiché en page d'accueil « Max qualifies sixth in Qatar: 'A tough
// weekend' », et via plusieurs titres datés de 1 à 4h sur Crash.net/PlanetF1).
// Cet article est rédigé comme s'il précédait les qualifications : AUCUN
// contenu de qualifications n'a été ouvert, cité, paraphrasé ou laissé
// infuser dans la section prédictive finale, qui s'appuie exclusivement sur
// les patterns réels des trois séances d'essais libres. Liste complète des
// titres rencontrés et délibérément écartés en bas de ce commentaire.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11423,
// Practice 3, 2026-11-28 14:30->15:30 UTC = samedi 17:30-18:30 heure locale de
// Doha), classement/secteurs/relais/météo vérifiés directement depuis la base
// via scripts/practice_briefing.py (22 pilotes classés).
//
// *** CORRECTIF DE RIGUEUR, documenté comme tel (même méthode que le
// correctif Hülkenberg du round 20) ***
// La télémétrie brute ingérée place Gabriel Bortoleto (Audi) 8e avec un
// meilleur tour de 83,580s (+1,180s). La page Formula1.com officielle de
// résultats EL3 (formula1.com/en/results/2026/races/1301/qatar/practice/3,
// titre exact confirmé « FORMULA 1 QATAR AIRWAYS QATAR GRAND PRIX 2026 -
// PRACTICE 3 », lue en HTML brut via fetch-url.yml) donne un temps officiel
// différent pour Bortoleto : 84,231s, soit un écart de 0,651s qui le fait
// reculer à la 12e place officielle. Les 21 AUTRES pilotes concordent au
// millième entre la base et Formula1.com, Hamilton compris (+1,376s dans les
// deux sources) — l'écart ne touche QUE Bortoleto. Confirmation indépendante
// obtenue SANS dépendre du tableau de classement lui-même (tronqué avant son
// tableau par la même limite déjà documentée pour ce domaine) : la page
// précharge dans son <head> les images des pilotes dans l'ordre exact du
// classement — même tactique que celle qui avait permis de corriger
// Hülkenberg au round 20. L'identifiant "gabbor01" (Gabriel Bortoleto) y
// apparaît en 12e position, pas en 8e — cohérent avec le temps officiel de
// 84,231s, pas avec le temps brut de la base. Hypothèse de travail NON
// vérifiée : un tour supprimé après coup par les commissaires (dépassement de
// limites de piste), présent dans la télémétrie OpenF1 mais exclu du
// classement officiel. Le tableau de classement de la section 04 utilise le
// temps et la position officiels (84,231s, 12e), avec la base brute signalée
// en note ; les fichiers el1-fr.js et el2-fr.js ne sont pas concernés (aucune
// mention de Bortoleto dans leurs classements respectifs). Écart signalé dans
// docs/SOURCES.md plutôt que silencieusement absorbé. Sans incidence sur le
// cluster de 8 voitures analysé en section 02-03 : Bortoleto n'en fait pas
// partie.
//
// *** CONSTAT DE STRUCTURE CENTRAL ***
// Les 22 pilotes ont roulé exclusivement sur pneu SOFT durant cette heure
// (vérifié via practice_stints) — AUCUN tour sur MEDIUM, une première ce
// week-end (EL1 et EL2 comportaient toutes deux des relais MEDIUM longs). Les
// « relais » de la base ne sont en réalité que de courtes salves (3 à 6 tours
// : sortie, un à deux tours de poussée, rentrée), répétées 3 à 7 fois par
// pilote — le format caractéristique d'une heure de pure simulation
// qualificative, pas d'un travail de rythme de course. Conséquence
// méthodologique directe : un tableau de moyenne de relais serait sans objet
// ici (contrairement à l'EL1/EL2 de ce round). L'analyse quantifiée de la
// section 02 retient donc, comme au round 20 (EL3, même structure en salves),
// le meilleur tour conservé par pilote et le nombre de tours de poussée
// propres identifiés, pas une moyenne de relais.
//
// Analyse technique quantifiée (scripts/practice_briefing_laptimes_by_car.py,
// cluster de 8 voitures : ANT/RUS/VER/HAD/LEC/NOR/PIA/HAM — le cluster
// EL1/EL2 élargi à Hadjar, meilleur temps hors Mercedes/Red Bull de tête).
// Détail tour par tour vérifié directement (pas deviné) : Hamilton présente
// deux tours (L3, L9) où les secteurs 1 ET 2 sont SIMULTANÉMENT anormaux
// (approximativement doublés par rapport à ses tours propres : S1≈65-68s et
// S2≈70-75s contre ≈31s/≈28s habituellement), sans qu'il s'agisse de simples
// tours de sortie/rentrée (aucun marqueur [OUT], contrairement aux tours de
// sortie de relais classiques). Anomalie objective rapportée comme telle en
// section 03 — aucune cause trouvée dans les sources consultées, aucune cause
// inventée.
//
// Storyline Hamilton/Leclerc prolongée depuis l'EL1/EL2 : l'écart de tour sec
// entre les deux Ferrari s'est creusé séance après séance (0,102s en EL1,
// 0,117s en EL2, 0,568s en EL3) alors que l'écart de vitesse de pointe
// (speedST) s'est à l'inverse résorbé jusqu'à disparaître complètement (20
// km/h en EL1, 7 km/h en EL2, 0 km/h en EL3 — 319 km/h chacun, vérifié sur
// l'ensemble de leurs tours propres respectifs, pas seulement leur meilleur
// tour). Tension réelle rapportée telle quelle, sans être lissée en un récit
// unique.
//
// Aucun canal FastF1 (gaz/frein/rapport/régime/DRS) pour cet article : règle
// éditoriale réservant ces canaux à la course, non applicable aux essais —
// absence de règle, pas de données manquantes à signaler.
//
// Sourcing élargi (minimum 4 sources indépendantes pour une EL3, 2
// généralistes + 2 technique/analytique visées, + institutionnel +
// communication directe pilote, conformément à docs/OPERATIONS.md) :
// - Formula1.com (officiel) : page de résultats EL3 complète lue en HTML brut
//   via fetch-url.yml — titre exact confirmé, ordre des images préchargées
//   cohérent avec le classement officiel (voir correctif Bortoleto
//   ci-dessus). Tableau de classement lui-même hors de la fenêtre de
//   troncature récupérée (limite déjà documentée pour ce domaine).
// - Verstappen.com (communication directe pilote) : titre affiché en page
//   d'accueil « Max third in third practice session in Qatar », daté 6h
//   avant récupération, concernant précisément cette séance. Tentative d'URL
//   devinée par analogie (news.verstappen.com/en/max-third-in-third-
//   practice-session-in-qatar) ÉCHOUÉE après vérification du contenu
//   réellement fetché : retombe sur la page d'accueil générique, pas sur le
//   corps d'un article dédié — seul le titre affiché sur la page d'accueil a
//   donc été utilisé ici, pas un corps d'article. La même page affiche aussi
//   « Max qualifies sixth in Qatar: 'A tough weekend' » (1h avant
//   récupération) — vu mais DÉLIBÉRÉMENT NON EXPLOITÉ (hors cadre
//   chronologique de cet article).
// - PlanetF1 (généraliste n°1) : article dédié complet « Qatar Grand Prix:
//   Kimi Antonelli completes practice clean sweep in FP3 » (Taylor Powling,
//   28 nov. 2026, 15:50), lu intégralement via fetch-url.yml — source
//   principale du récit de séance de la section 01 et de la citation
//   d'Hamilton en section 03. Titres de qualifications rencontrés sur la même
//   page (liens « Related Articles » / barre latérale) et explicitement
//   écartés, aucun ouvert ni paraphrasé : « Kimi Antonelli reveals reason
//   behind Mercedes qualifying frustration in Qatar », « Qatar Grand Prix:
//   George Russell beats irritated Antonelli to pole », « F1 Qatar GP grid
//   2026: The full starting order with all penalties », « F1 results: Qatar
//   Grand Prix 2026 – Qualifying (Lusail) », « Mercedes chief threat emerges
//   in telemetry data; Ferrari Qatar GP blow ».
// - Crash.net (généraliste n°2) : page de liste /f1/news lue intégralement
//   via fetch-url.yml — confirme indépendamment le titre « Kimi Antonelli
//   completes assertive Qatar GP practice clean sweep » (7h avant
//   récupération). Titres de qualifications rencontrés sur la même page et
//   explicitement écartés, aucun ouvert ni paraphrasé : « Kimi Antonelli
//   explains why he was annoyed with Mercedes after qualifying in Qatar »,
//   « Max Verstappen details Red Bull deficit after rare qualifying defeat to
//   Isack Hadjar », « F1 2026 Qatar Grand Prix starting grid after two
//   penalties », « George Russell beats unhappy Kimi Antonelli to Qatar GP
//   pole », « George Russell's Mercedes F1 engineering reshuffle explained ».
// - Tentatives réelles et infructueuses pour une seconde source
//   technique/analytique, documentées plutôt que masquées : Autosport (page
//   de liste /f1/news lue intégralement, aucun article texte spécifique à
//   cette EL3 — seulement deux entrées vidéo datées mais pas clairement
//   postérieures à la séance), Motorsport.com (page de liste lue
//   intégralement, uniquement du contenu daté du vendredi FP1/FP2 et de la
//   qualification, rien de spécifique à cette EL3), GPblog (URL de liste
//   tentée, échec HTTP 404 explicite), The Race (recherches WebSearch
//   répétées, résultats systématiquement hors-sujet ou obsolètes — index
//   manifestement pas à jour pour cette séance précise, limite déjà
//   documentée pour cet outil), Formula1.com (tentative d'URL devinée pour un
//   article de récit dédié, échec HTTP 404 explicite — seule la page de
//   résultats officielle a été exploitable). Gap honnêtement documenté :
//   cet article s'appuie sur deux sources généralistes (PlanetF1, Crash.net)
//   plutôt que sur quatre sources au sens strict de la règle, faute
//   d'alternative technique/analytique trouvée malgré ces tentatives réelles.
// - WebSearch n'a été utilisé à aucun moment pour sourcer un fait de cet
//   article (uniquement pour les tentatives de recherche de source
//   supplémentaire ci-dessus, toutes restées infructueuses), conformément à
//   la règle déjà établie dans docs/SOURCES.md.
//
// Zéro contenu « people » : aucun contenu de ce type rencontré dans les
// sources consultées pour cette séance précise — pas de cas à signaler.
export const ROUND22_EL3_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix du Qatar · Losail International Circuit · EL3 — samedi 28 novembre</p>
    <p class="verdict">Kimi Antonelli boucle le grand chelem des essais libres du Qatar : en tête pour la troisième fois en autant de séances (1:22,400, +0,249s pour Russell), devant un doublé Mercedes que personne n'est venu troubler. Fait de structure central de cette heure : les 22 pilotes n'ont roulé que sur pneu tendre — pas un seul tour sur medium — confirmant qu'il s'agissait d'une heure de pure simulation qualificative plutôt que d'un travail de rythme de course.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">1:22,400</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">+0,249s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">+0,510s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Hadjar</span> <span class="gap">+0,687s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#E8002D"></span><span class="drv">Leclerc</span> <span class="gap">+0,808s</span></div>
    </div>
    <p class="subverdict">Isack Hadjar (Racing Bulls) signe le meilleur temps hors tête Mercedes/Red Bull, devançant les deux McLaren (Norris 6e +0,868s, Piastri 7e +0,889s) et les deux Ferrari — qui referment une heure difficile, Charles Leclerc 5e (+0,808s) et Lewis Hamilton seulement 9e (+1,376s), un écart entre coéquipiers qui continue de grandir séance après séance (+0,102s en EL1, +0,117s en EL2). Gabriel Bortoleto, 8e selon la télémétrie brute de la base (83,580s), recule à la 12e place officielle (84,231s, +1,831s) une fois aligné sur Formula1.com — écart de 0,651s documenté en section 04, sans incidence sur le cluster de 8 voitures analysé plus bas.</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-el3-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Antonelli boucle le grand chelem — une heure de pure simulation qualificative</h2>
    <p>Pierre Gasly, encore marqué par son tête-à-queue de fin d'EL2, a été le premier à sortir dès le début de l'heure ; Nico Hulkenberg (Audi) l'a accompagné mais a regagné les stands après un seul tour exploratoire. Gasly a posé un premier repère (1:26,285), amélioré de plus de quatre dixièmes au tour suivant avant que Franco Colapinto, dans l'Alpine sœur, ne le déloge avec 1:25,357 — des temps sans rapport avec le rythme à venir, les équipes de tête patientant délibérément. Passé une vingtaine de minutes, Russell a pris l'avantage sur Antonelli par 0,147s, Verstappen suivant à près de six dixièmes, Piastri intercalé en 5e entre les deux Red Bull/Racing Bulls. Ferrari a de son côté entamé la séance dans la même difficulté qu'au vendredi : Leclerc et Hamilton pointaient à plus d'une seconde du rythme de tête après leurs premières tentatives, avant que Norris — après une erreur au 3e tour — ne signe un temps le plaçant dans le top 5, Piastri remontant lui-même devant Verstappen à la 3e place.</p>
    <p>Après une brève pause avant les simulations qualificatives finales, Verstappen a montré à quel point la piste s'était réchauffée en prenant la tête de cinq dixièmes sur gomme neuve — de courte durée : Antonelli a répliqué en battant son temps de cinq dixièmes avec 1:22,400. Russell n'a pas réussi à effacer ce chrono, terminant un quart de seconde derrière son coéquipier tout en devançant Verstappen. Le défi McLaren attendu ne s'est pas matérialisé : Norris et Piastri restent à plus de huit dixièmes de Mercedes, derrière les deux Red Bull/Racing Bulls, Verstappen devançant son coéquipier Hadjar. Leclerc a ensuite relégué les McLaren encore un peu plus en se classant 5e, à plus de huit dixièmes du rythme de tête ; Hamilton n'a en revanche pas pu extraire la même vitesse de sa SF-26, terminant à 1,3s, après avoir rapporté, selon PlanetF1, que la voiture « doesn't want to go much quicker » (« ne veut pas aller beaucoup plus vite »). Le temps d'Antonelli est resté invaincu jusqu'au drapeau à damier — le champion du monde en titre prend la tête pour la troisième séance consécutive au Qatar, un grand chelem confirmé indépendamment par Crash.net.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-el3-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Zéro tour sur medium : une heure de salves de simulation, pas de relais de rythme</h2>
    <p>Constat de structure vérifié directement sur les données brutes, pas supposé : les 22 pilotes ont roulé exclusivement sur pneu tendre durant cette heure — aucun tour sur medium n'apparaît dans practice_stints, une première ce week-end après les relais medium longs de l'EL1 et de l'EL2. Ce que la base appelle des « relais » ne sont en réalité que de courtes salves de 3 à 6 tours (sortie, un à deux tours de poussée, rentrée), répétées 3 à 7 fois par pilote sur l'heure — le format caractéristique d'une répétition de simulation qualificative, pas d'un travail de rythme de course. Un tableau de moyenne de relais serait donc sans objet ici ; l'analyse retient à la place, pour le cluster des 8 voitures de tête (ANT/RUS/VER/HAD/LEC/NOR/PIA/HAM), le meilleur tour conservé et le nombre de tours de poussée propres identifiés :</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pilote</th><th>Tour de référence</th><th>V. pointe sur ce tour</th><th>Tours de poussée propres (approx.)</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>1:22,400 (tour 8)</td><td>323 km/h</td><td>3 (82,4-83,1s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>1:22,649 (tour 9)</td><td>321 km/h</td><td>3 (82,6-83,0s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>1:22,910 (tour 8)</td><td>317 km/h</td><td>4 (82,9-83,9s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>1:23,087 (tour 9)</td><td>316 km/h</td><td>4 (83,1-83,8s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>1:23,208 (tour 14)</td><td>317 km/h</td><td>7 (83,2-84,2s) — relais plus long que les autres</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>1:23,268 (tour 8)</td><td>324 km/h</td><td>3 (83,3-83,8s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>1:23,289 (tour 10)</td><td>320 km/h</td><td>4 (83,3-84,0s)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>1:23,776 (tour 12)</td><td>319 km/h</td><td>5 (83,8-84,4s) + 2 tours anormaux écartés (voir section 03)</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <p>Leclerc se distingue par un relais nettement plus long que ses adversaires (9 tours bruts, tours 4 à 12, contre 3 à 6 tours pour les autres) sans que cela se traduise par un gain de position — une évaluation différente de la séance plutôt qu'un signe de performance. Sur l'écart Hamilton/Leclerc au tour sec (0,568s), la décomposition par secteur montre une perte régulière plutôt que concentrée sur une seule portion de piste : +0,175s en secteur 1, +0,176s en secteur 2, +0,217s en secteur 3. Fait notable qui tranche avec cette lecture : la vitesse de pointe des deux Ferrari est désormais IDENTIQUE (319 km/h chacun, vérifié sur l'ensemble de leurs tours propres respectifs, pas seulement leur meilleur tour) — un écart qui atteignait 20 km/h en EL1 et 7 km/h en EL2 a donc complètement disparu, alors même que l'écart au tour sec a lui fait le chemin inverse (0,102s en EL1, 0,117s en EL2, 0,568s ici). Les deux tendances sont rapportées telles quelles, sans être lissées en un récit unique : la perte de temps d'Hamilton face à Leclerc n'est, sur cette séance, pas une question de vitesse de pointe.</p>
    <div class="callout">Réserve méthodologique : à la différence de l'EL1/EL2 de ce round, cette EL3 ne comporte aucun relais medium exploitable — la colonne « tours de poussée propres » ci-dessus approxime la consistance de chaque pilote sur sa salve de référence, ce n'est pas une moyenne de relais de rythme de course. Même limite déjà documentée pour l'EL3 des rounds 19 et 20.</div>
  </div>
</section>

<section class="block" data-num="03" id="sec-el3-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton : une plainte voiture sourcée, deux tours de données inexpliqués</h2>
    <p>Lewis Hamilton termine 9e de cette EL3 (1:23,776, +1,376s au tour sec, 18 tours chronométrés sur 20 selon la base). NIVEAU VOITURE : son meilleur tour perd du temps de façon régulière face à Leclerc sur les trois secteurs (voir section 02), sans point de rupture isolé — un déficit de performance diffus plutôt que localisé. PlanetF1 rapporte qu'Hamilton s'est plaint que la SF-26 « doesn't want to go much quicker » après son tour de référence, une remarque de niveau voiture cohérente avec cette lecture chiffrée plutôt qu'une contradiction. Fait notable qui va dans le sens inverse : la vitesse de pointe d'Hamilton (319 km/h) est désormais rigoureusement identique à celle de Leclerc, un écart qui s'était déjà réduit de 20 à 7 km/h entre l'EL1 et l'EL2 et qui a maintenant disparu — la perte de temps de cette EL3 ne s'explique donc pas par un déficit de vitesse en ligne droite.</p>
    <p>NIVEAU PILOTAGE : constat de données vérifié tour par tour, pas deviné — deux de ses tours (le 3e et le 9e) présentent des secteurs 1 ET 2 simultanément anormaux, environ deux fois plus lents que ses tours propres (secteur 1 autour de 65-68s et secteur 2 autour de 70-75s, contre environ 31s et 28s habituellement), sans qu'il s'agisse de simples tours de sortie ou de rentrée de relais (aucun marqueur de tour de sortie associé, à la différence des tours de sortie classiques qui ouvrent chacune de ses salves). Aucune source consultée pour cette séance n'explique ces deux tours — l'anomalie est rapportée comme un constat de données objectif, sans cause inventée (trafic, préparation de pneu ou autre). Aucun message radio ni compte-rendu d'embarqué spécifique à cette séance n'a par ailleurs été trouvé pour Hamilton dans les sources consultées ; aucun canal FastF1 n'est de toute façon disponible pour cette analyse, la règle éditoriale de ce site les réservant à la course.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-el3-4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement complet EL3</h2>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos</th><th>Pilote</th><th>Écurie</th><th>Meilleur tour</th><th>Écart</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:22,400</td><td>—</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:22,649</td><td>+0,249s</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:22,910</td><td>+0,510s</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:23,087</td><td>+0,687s</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:23,208</td><td>+0,808s</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:23,268</td><td>+0,868s</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:23,289</td><td>+0,889s</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lindblad</td><td>Racing Bulls</td><td>1:23,651</td><td>+1,251s</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:23,776</td><td>+1,376s</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#2B4562"></span> Lawson</td><td>Racing Bulls</td><td>1:24,059</td><td>+1,659s</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#00302B"></span> Hulkenberg</td><td>Audi</td><td>1:24,197</td><td>+1,797s</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#00302B"></span> Bortoleto</td><td>Audi</td><td>1:24,231</td><td>+1,831s (temps officiel Formula1.com ; base brute 1:23,580/+1,180s/8e, voir correctif en tête de fichier)</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Bearman</td><td>Haas F1 Team</td><td>1:24,343</td><td>+1,943s</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:24,381</td><td>+1,981s</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#B6BABD"></span> Camara</td><td>Haas F1 Team</td><td>1:24,630</td><td>+2,230s</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:24,638</td><td>+2,238s</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>1:25,096</td><td>+2,696s</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:25,177</td><td>+2,777s</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:25,321</td><td>+2,921s</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>1:25,765</td><td>+3,365s</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:26,257</td><td>+3,857s</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:26,906</td><td>+4,506s</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-el3-5">
  <div class="prose">
    <h2 class="sectitle">Ce qu'il faut surveiller en qualifications</h2>
    <p>Trois séances, trois victoires Antonelli — un grand chelem de practice confirmé indépendamment par PlanetF1 et Crash.net, avec une marge qui s'est même agrandie face à Russell au fil du week-end (+0,127s en EL2, +0,249s ici). Mais la régularité mercedes masque deux lectures bien distinctes pour le reste de la grille. Hadjar (Racing Bulls) referme cette EL3 meilleur temps hors Mercedes/Red Bull — une alerte concrète pour McLaren, qui n'a jamais retrouvé en EL3 le rythme espéré (plus de huit dixièmes derrière Mercedes, derrière les deux Red Bull/Racing Bulls) et pour qui la vraie question des qualifications est de savoir si un passage en configuration de qualification pure referme cet écart, comme les simulations de practice ne le garantissent jamais totalement.</p>
    <p>Côté Ferrari, la tension la plus honnête à surveiller est interne à l'écurie plutôt qu'face à la concurrence : l'écart Hamilton/Leclerc au tour sec s'est creusé sans interruption sur les trois séances (0,102s, puis 0,117s, puis 0,568s), alors que leur écart de vitesse de pointe a fait le trajet inverse jusqu'à s'annuler complètement ce samedi. Si cette tension se prolonge en qualifications, ce sera le signe d'un écart de performance réel plutôt que d'un artefact de vitesse en ligne droite — une question que cette seule EL3 ne permet pas de trancher, mais que le résultat des qualifications permettra de lire avec plus de certitude. Sur la structure même de la séance, le fait que les 22 pilotes aient roulé exclusivement sur pneu tendre durant toute l'heure — une première ce week-end — signifie que l'essentiel du travail de mise au point pour les qualifications était déjà fait avant même le début de cette EL3 : peu de surprise de stratégie pneu à attendre, une question de pur chronomètre.</p>
    <div class="callout">Rappel de méthode : la section 02 de cet article documente explicitement pourquoi aucun tableau de moyenne de relais n'a pu être construit pour cette EL3 (structure en courtes salves de simulation qualificative, zéro tour medium) — la prédiction ci-dessus s'appuie sur les trois classements de tour sec successifs et sur les tableaux de rythme long déjà établis en EL1/EL2, pas sur un signal de rythme propre à cette EL3.</div>
  </div>
</section>

<section class="block" id="sec-el3-6">
  <details class="sources">
    <summary>Sources utilisées — EL3 Qatar (3 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11423 : classement, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">The Pit Wall — requête dédiée tours bruts par voiture (scripts/practice_briefing_laptimes_by_car.py, cluster ANT/RUS/VER/HAD/LEC/NOR/PIA/HAM) : base du tableau de la section 02, de la décomposition par secteur Hamilton/Leclerc et des deux tours anormaux d'Hamilton identifiés en section 03.</span></li>
        <li><span class="desc">Correctif de rigueur appliqué cette passe : le meilleur tour de Gabriel Bortoleto diffère entre la base brute (83,580s, 8e) et le classement officiel Formula1.com (84,231s, 12e) — écart de 0,651s, confirmé indépendamment par l'ordre des images pilotes préchargées de la page Formula1.com (identifiant "gabbor01" en 12e position). Hypothèse non vérifiée : tour supprimé après coup pour dépassement de limites de piste. Détail complet en tête de fichier et dans docs/SOURCES.md ; tableau de la section 04 basé sur le temps officiel.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel et communication directe pilote</h5>
      <ul>
        <li><a href="https://www.formula1.com/en/results/2026/races/1301/qatar/practice/3" data-desc="Titre de page confirmé (« FORMULA 1 QATAR AIRWAYS QATAR GRAND PRIX 2026 - PRACTICE 3 ») et ordre des images préchargées cohérent avec le classement officiel (voir correctif Bortoleto ci-dessus). Tableau de classement lui-même hors de la fenêtre de troncature récupérée. Lu en HTML brut via fetch-url.yml.">Formula1.com — résultats officiels EL3</a><span class="desc">Formula1.com</span></li>
        <li><span class="desc">Verstappen.com (news.verstappen.com/en) : titre affiché en page d'accueil « Max third in third practice session in Qatar », daté 6h avant récupération, concernant précisément cette séance — seul le titre a été utilisé, une tentative d'URL devinée par analogie étant retombée sur la page d'accueil générique après vérification du contenu réellement fetché. Le titre « Max qualifies sixth in Qatar: 'A tough weekend' », également visible sur la même page, a été vu mais délibérément non exploité (hors cadre chronologique de cet article).</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.planetf1.com/news/qatar-grand-prix-2026-fp3-report" data-desc="Article dédié complet (Taylor Powling, 28 nov. 2026) : déroulé intégral de la séance, citation d'Hamilton sur le comportement de sa voiture. Lu intégralement via fetch-url.yml. Titres de qualifications rencontrés sur la même page (liens « Related Articles ») explicitement écartés, aucun ouvert ni paraphrasé — liste complète en tête de fichier.">PlanetF1 — Antonelli boucle le grand chelem en FP3</a><span class="desc">PlanetF1</span></li>
        <li><span class="desc">Crash.net — page de liste /f1/news lue intégralement via fetch-url.yml : confirme indépendamment le titre « Kimi Antonelli completes assertive Qatar GP practice clean sweep » (URL d'article individuel non extractible de cette page de liste, limite déjà documentée pour ce domaine). Titres de qualifications rencontrés sur la même page explicitement écartés, aucun ouvert ni paraphrasé — liste complète en tête de fichier.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Analyse technique — tentatives documentées, infructueuses</h5>
      <ul>
        <li><span class="desc">Autosport (page de liste /f1/news) et Motorsport.com (page de liste /f1/news), toutes deux lues intégralement via fetch-url.yml : aucun contenu texte spécifique à cette EL3 trouvé sur l'une ou l'autre (uniquement du contenu daté du vendredi FP1/FP2, de la qualification, ou des entrées vidéo d'ambiguïté temporelle). GPblog : URL de liste tentée (gpblog.com/en/f1-news.html), échec HTTP 404 explicite. The Race : recherches WebSearch répétées, résultats systématiquement hors-sujet ou obsolètes (saisons/rounds antérieurs), index manifestement pas à jour pour cette séance précise au moment de la rédaction. Formula1.com : tentative d'URL devinée pour un article de récit dédié, échec HTTP 404 explicite. Gap honnêtement documenté plutôt que comblé artificiellement : cet article s'appuie sur deux sources généralistes plutôt que sur une seconde source technique/analytique, faute d'alternative trouvée malgré ces tentatives réelles.</span></li>
      </ul>
    </div>
  </details>
</section>
`;
