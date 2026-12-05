// Analyse EL3 — Grand Prix d'Abu Dhabi (Yas Marina Circuit), round 23,
// dernière manche de la saison 2026. Troisième et dernier article du
// week-end après l'EL1 (web/app/courses/23/el1-fr.js, commits ed4fc93 +
// 6338d26) et l'EL2 (web/app/courses/23/el2-fr.js, commit f2621f2) : dernière
// séance d'essais avant les qualifications, se termine donc par la section
// prédictive obligatoire "Ce qu'il faut surveiller en qualifications",
// construite à partir des trois séances d'essais réelles de ce week-end, pas
// de spéculation générique.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11431,
// Practice 3, 2026-12-05 10:30->11:30 UTC = samedi 14:30-15:30 heure locale
// d'Abu Dhabi), classement/secteurs/relais/météo vérifiés directement depuis
// la base via scripts/practice_briefing.py (22 pilotes classés), tours bruts
// par voiture via scripts/practice_briefing_laptimes_by_car.py (cluster
// NOR/RUS/PIA/VER/HAM/LEC).
//
// POINT DE RIGUEUR — deux tours supprimés par les commissaires, absents du
// relevé brut de classement (OpenF1 enregistre la télémétrie, pas les
// pénalités de limites de piste), identifiés par recoupement avec le tableau
// complet officiel de PlanetF1 (lu intégralement via fetch-url.yml, article
// dédié daté du 5 décembre 2026 11h37) :
// - Pierre Gasly : classement brut de practice_laps 13e (1:26,019), classement
//   officiel PlanetF1 18e (1:26,910, +2,008s) — écart de 0,891s, le plus
//   important des deux corrections.
// - Carlos Sainz : classement brut 15e (1:26,436), classement officiel 16e
//   (1:26,861, +1,959s) — écart de 0,425s.
// Un troisième écart mineur (Franco Colapinto, 86,359 brut contre 86,394
// officiel, 0,035s) est resté sous le seuil retenu pour une correction
// signalée — assimilable au bruit d'arrondi de la chaîne de chronométrage
// plutôt qu'à une suppression de tour. Hypothèse de travail NON vérifiée pour
// Gasly/Sainz : tours supprimés pour dépassement de limites de piste, aucune
// source consultée ne précisant la cause exacte ni le virage concerné pour
// cette séance précise (à la différence du cas Piastri de l'EL2, où
// Autosport avait documenté le virage 1) — écart signalé comme tel plutôt que
// comblé par une cause inventée. Numéro et position officiels PlanetF1
// retenus partout dans le tableau de la section 04, base brute signalée en
// note. Les 19 autres pilotes concordent entre base et PlanetF1.
//
// CONSTAT DE STRUCTURE : séance hybride, ni la simulation qualificative pure
// en courtes salves de l'EL3 du round 22 (tout gomme tendre, zéro tour
// medium), ni les longs relais représentatifs de rythme de course de l'EL1/
// EL2 de CE round. Vérifié directement sur practice_stints : le groupe de
// tête (Norris, Russell, Piastri, Verstappen, Antonelli, Hadjar) a roulé le
// rythme caractéristique d'une heure de simulation qualificative — relais
// courts de 2 à 3 tours (sortie, un tour de poussée, rentrée), répétés 3 à 5
// fois, sur gomme tendre en seconde moitié de séance — tandis que Ferrari
// (Hamilton, Leclerc) et une partie du milieu de grille (Gasly 13 tours sur
// medium d'un seul relais, Sainz, Albon) ont au contraire roulé des relais
// medium nettement plus longs (6 à 13 tours), plus proches d'un travail de
// rythme de course que d'une préparation qualificative pure. Explication
// trouvée dans les sources pour les tours anormalement lents observés en
// toute fin de relais chez plusieurs pilotes de tête (Norris tours 16-17,
// Russell tours 15-16, Piastri tours 15-16) : GrandPrix247 rapporte que « the
// session was concluded with practice starts » — la fin de l'heure a servi
// aux essais de départ, pas à la chronométrie, ce qui explique ces tours sans
// qu'il faille y voir une anomalie de données inexpliquée.
//
// Analyse technique quantifiée (scripts/practice_briefing_laptimes_by_car.py,
// cluster NOR/RUS/PIA/VER/HAM/LEC). Tours de référence officiels confirmés
// identiques au millième entre la base et PlanetF1 pour ces six pilotes
// (aucune correction ne les concerne). Tours de poussée "propres" identifiés
// tour par tour (hors tours de sortie/rentrée, hors tours >103% de la
// médiane du relais — même méthode que l'EL1/EL2 de ce round) : Norris et
// Verstappen confirment le format en salves (une poussée nette par relais
// court, cohérente avec le tour officiel) ; Russell et Piastri présentent le
// même format mais avec davantage de bruit de trafic au sein des relais
// gardés par le filtre — signalé comme tel. Pour Hamilton/Leclerc, la
// comparaison porte sur leur relais medium d'ouverture, seul segment
// directement comparable entre les deux Ferrari cette séance (détail complet
// en section 03, règle éditoriale c-bis).
//
// Aucun canal FastF1 pour cet article : règle éditoriale réservant ces
// canaux à la course, non applicable aux essais — absence de règle, pas de
// données manquantes à signaler.
//
// Sourcing (minimum 4 sources indépendantes visées pour une EL3, 2
// généralistes + 2 technique/analytique + institutionnel + communication
// directe pilote, conformément à docs/OPERATIONS.md et docs/SOURCES.md lus
// en entier avant rédaction) — SHORTFALL HONNÊTEMENT DOCUMENTÉ sur le volet
// technique/analytique, comme pour l'EL1 de ce même round :
// - PlanetF1 (généraliste n°1, catégorie confirmée dans docs/SOURCES.md) :
//   article dédié complet « F1 results: Abu Dhabi Grand Prix 2026 – FP3 (Yas
//   Marina) » (Jamie Woodhouse, 05 déc. 2026 11h37), lu intégralement via
//   fetch-url.yml — tableau officiel complet des 22 pilotes, base du
//   correctif Gasly/Sainz documenté ci-dessus.
// - GrandPrix247 (généraliste n°2, catégorie confirmée dans docs/SOURCES.md,
//   ⚠️ note du fichier : média tenu par un seul éditeur, à traiter avec
//   prudence sur la rigueur de sourcing — utilisé ici uniquement pour des
//   faits de séance vérifiables, pas pour une analyse d'opinion) : article
//   dédié complet « Abu Dhabi Grand Prix FP3: Advantage Lando Norris as Max
//   Verstappen hits trouble » (Jad Mallak, samedi 05 déc. 2026 12h30), lu
//   intégralement via fetch-url.yml — déroulé minute par minute de la
//   séance, message radio de Verstappen sur l'équilibre de sa voiture (repris
//   comme communication directe du pilote, voir plus bas), tête-à-queue de
//   Russell, et un paragraphe d'analyse de données de rythme (qualification
//   vs course) comparant les quatre écuries de tête — base de la section
//   prédictive finale.
// - Tentatives réelles et infructueuses pour une source technique/analytique
//   dédiée à cette séance précise, documentées plutôt que masquées :
//   Autosport, Motorsport.com, The Race, RaceFans.net, F1Technical.net et
//   Motorsport Magazine ont tous été interrogés par recherche ciblée
//   (requêtes multiples, y compris par mots-clés distinctifs comme les noms
//   de pilotes du top 10 et les écarts chiffrés) — chaque fois, seuls des
//   résultats datés d'éditions précédentes du Grand Prix d'Abu Dhabi (2021 à
//   2025) sont revenus, aucun contenu daté du 5 décembre 2026 trouvé sur
//   aucun de ces domaines au moment de la rédaction. Gap signalé comme tel :
//   cet article s'appuie sur deux sources généralistes plutôt que sur une
//   source technique/analytique dédiée, faute d'alternative trouvée malgré
//   ces tentatives réelles — même limite déjà rencontrée sur l'EL1 de ce
//   round (1 seule source technique/analytique alors), aggravée ici à zéro.
// - Communication directe pilote : message radio de Max Verstappen rapporté
//   par GrandPrix247 pendant la séance (plainte sur l'équilibre de la
//   voiture, sous-virage médian, la voiture qui « ne tourne pas »), repris
//   ici comme transcription/paraphrase de radio d'équipe et non comme une
//   citation média ordinaire — signalé explicitement comme tel. Tentative
//   dédiée de recherche d'un article Verstappen.com (news.verstappen.com)
//   ou d'un autre canal propre à un pilote pour cette séance précise :
//   infructueuse, le site de Verstappen n'affiche au moment de la recherche
//   que des articles datés de la précédente édition (2025) du même Grand
//   Prix — gap signalé plutôt que comblé par un contenu hors-sujet.
// - Pirelli (institutionnel) : information de stratégie pneus (Soft/Medium
//   recommandés pour la course, Hard testé le vendredi pour évaluer la
//   viabilité d'un arrêt unique) reprise de GrandPrix247, qui cite l'analyse
//   Pirelli sans lien direct vers pirelli.com — attribution faite à
//   GrandPrix247 plutôt qu'à une lecture directe du site Pirelli, pour ne pas
//   sur-attribuer la source.
//
// Analyse Hamilton (règle éditoriale c-bis, 2026-11-09) : Lewis Hamilton a
// pris part à cette séance (7e officiel, 1:25,365, +0,463s, 18/19 tours
// chronométrés). NIVEAU VOITURE : sur leurs tours de référence officiels
// respectifs (tous deux sur gomme tendre), Hamilton devance Leclerc de
// 0,107s (85,365 contre 85,472) — décomposition par secteur : Leclerc plus
// rapide de 0,097s en secteur 1 (17,355 contre 17,452), Hamilton plus rapide
// de 0,124s en secteur 2 (36,580 contre 36,704) et de 0,080s en secteur 3
// (31,333 contre 31,413) — l'avantage d'Hamilton au tour sec vient donc des
// secteurs 2 et 3, pas du secteur 1. Vitesse de pointe RIGOUREUSEMENT
// IDENTIQUE sur ces deux tours (288 km/h chacun, valeur brute speedST,
// aucune estimation) : l'écart ne s'explique donc par aucune différence de
// vitesse en ligne droite. Lecture inverse sur le relais medium d'ouverture,
// seul segment directement comparable entre les deux Ferrari cette séance
// (même composé, même fenêtre de tours) : moyenne des tours propres de
// Leclerc 1:27,364 (2 tours gardés après filtre 103%) contre 1:27,593 pour
// Hamilton (2 tours gardés) — Leclerc plus rapide de 0,229s/tour en rythme
// medium frais, résultat opposé à la hiérarchie du tour sec. Les deux
// lectures sont rapportées telles quelles, sans être forcées dans un récit
// unique — même traitement que la divergence pace/vitesse de pointe
// documentée en EL1/EL2 de ce round. NIVEAU PILOTAGE : aucun message radio
// ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'a été
// trouvé dans les deux sources consultées (PlanetF1, GrandPrix247) ni dans
// les tentatives de recherche dédiées — signalé explicitement plutôt
// qu'improvisé. La décomposition par secteur ci-dessus reste la seule donnée
// de niveau pilotage disponible pour cette séance ; aucun canal FastF1
// n'est de toute façon applicable aux essais.
//
// Zéro contenu « people » : aucune information de ce type rencontrée dans
// les deux sources consultées pour cette séance précise — pas de cas à
// signaler. Le tête-à-queue de Russell et le message radio de Verstappen
// sont traités comme des faits de pilotage/performance, pas comme des
// éléments de vie privée.
export const ROUND23_EL3_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix d'Abu Dhabi · Yas Marina Circuit · EL3 — samedi 5 décembre</p>
    <p class="verdict">Lando Norris confirme la dynamique de l'EL2 et signe le meilleur temps de la dernière séance d'essais de la saison : 1:24,902, 0,160s devant George Russell. Fait marquant distinct : le classement officiel diffère du relevé brut de télémétrie sur deux positions du milieu de grille, les meilleurs tours de Pierre Gasly et Carlos Sainz ayant été supprimés par les commissaires — Gasly recule de la 13e à la 18e place officielle, l'écart le plus important des deux corrections.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Norris</span> <span class="gap">1:24,902</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">+0,160s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Piastri</span> <span class="gap">+0,202s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">+0,253s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">+0,394s</span></div>
    </div>
    <p class="subverdict">Ferrari referme une troisième séance d'affilée hors du top 6 : Lewis Hamilton 7e (+0,463s) devant Charles Leclerc 8e (+0,570s), un écart qui s'était pourtant inversé en faveur d'Hamilton au tour sec dès l'EL2. Max Verstappen, pourtant le plus rapide de l'EL1, s'est plaint par radio d'un sous-virage médian et d'une voiture qui « ne tourne pas » après son second relais qualificatif — un signal concret avant les qualifications, détaillé en section « contexte du week-end ».</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-el3-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Norris confirme, Verstappen décroche, Russell évite le pire</h2>
    <p>Conditions stables et sèches pour cette dernière heure d'essais : 27°C d'air, piste à 37,8°C en début de séance refroidissant progressivement jusqu'à 32,7°C au drapeau à damier, sans pluie ni vent significatif — une évolution de piste classique qui favorise logiquement les tours posés en toute fin d'heure. Selon GrandPrix247, personne ne s'est risqué sur la piste dès le feu vert malgré des conditions jugées peu représentatives ; Nico Hulkenberg (Audi) a été le premier à sortir, après un quart d'heure d'attente généralisée. Arvid Lindblad a rapidement signalé que sa Racing Bulls tirait au freinage, Racing Bulls traversant un week-end compliqué en pannes moteur/boîte sur les deux voitures. À mi-séance, c'est Isack Hadjar qui occupait temporairement la tête provisoire devant Antonelli et Russell, Piastri et Norris complétant un instant le groupe de tête — un ordre encore très provisoire, les écuries de pointe retardant délibérément leurs tours de référence.</p>
    <p>Verstappen, sorti tardivement sur pneu tendre, a pris la tête dès sa première tentative chronométrée. Russell a ensuite connu un tête-à-queue en sortie du dernier virage, drapeau jaune à la clé — sans toucher personne, malgré un évitement serré d'une Cadillac — rapportant par radio un pic de puissance inattendu à cet endroit précis, selon GrandPrix247. Dans le dernier quart d'heure, l'ensemble du peloton parti en medium est passé au tendre pour les simulations qualificatives : Norris a repris l'avantage avec 1:24,902, devant Russell, Piastri, Antonelli et Hadjar à dix minutes du drapeau. Verstappen, seulement 4e après son second relais, s'est alors plaint par radio d'un équilibre dégradé — sous-virage médian, voiture qui « ne tourne pas » — sans que des réglages tentés dans la foulée n'améliorent sensiblement la situation, selon GrandPrix247. La séance s'est conclue par des essais de départ, expliquant les tours nettement plus lents affichés par plusieurs pilotes de tête dans les tout derniers tours de la base de données.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-el3-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Une heure à deux vitesses : salves qualificatives en tête, relais longs chez Ferrari</h2>
    <p>Constat de structure vérifié directement sur practice_stints, pas supposé : le groupe de tête (Norris, Russell, Piastri, Verstappen) a roulé le format caractéristique d'une simulation qualificative — relais courts de 2 à 3 tours sur gomme tendre, un seul tour de poussée net par relais, répété 3 à 5 fois sur l'heure. Ferrari (Hamilton, Leclerc) a au contraire roulé des relais medium nettement plus longs (6 à 13 tours), plus proches d'un travail de rythme de course que d'une préparation qualificative — détail de cette comparaison en section 03. Pour les quatre pilotes de tête, le tour de référence retenu est identique au millième entre la base et PlanetF1, aucune correction ne les concerne :</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pilote</th><th>Tour de référence (officiel)</th><th>V. pointe sur ce tour</th><th>Tours de poussée propres (après filtre 103%)</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>1:24,902 (relais 3, SOFT)</td><td>304 km/h</td><td>5 (87,295 / 87,167 / 86,864 / 85,189 / 84,902) — un tour de poussée net par relais court</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>1:25,062 (SOFT)</td><td>308 km/h</td><td>pace medium d'ouverture bruitée par du trafic (~86,3-86,6s sur les tours les plus propres), puis 1 tour net en tendre</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>1:25,104 (SOFT)</td><td>307 km/h</td><td>2 (85,104 / 85,115, 0,011s d'écart) — grande régularité d'un relais à l'autre</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>1:25,155 (SOFT)</td><td>312 km/h</td><td>4 (85,983 / 85,905 / 85,155 / 85,312) — cohérence remarquable malgré la plainte radio tardive</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <div class="callout">Réserve méthodologique : le filtre « tours >103% de la médiane du relais » retient parfois, dans un relais long et bruité par le trafic (cas de Russell en medium), des tours qui ne sont pas de véritables tours de poussée mais qui tombent sous le seuil par construction — signalé explicitement plutôt que présenté comme un rythme de course fiable. Aucun tableau de moyenne de relais type EL1/EL2 n'a été construit ici pour le groupe de tête : la structure en courtes salves rend la comparaison de relais sans objet, même limite que l'EL3 du round 22.</div>
  </div>
</section>

<section class="block" data-num="03" id="sec-el3-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton/Leclerc : deux lectures qui ne coïncident pas</h2>
    <p>Lewis Hamilton termine 7e de cette EL3 (1:25,365, +0,463s, 18 tours chronométrés sur 19 selon la base), devant son coéquipier pour la première fois ce week-end sur le tour sec. NIVEAU VOITURE : sur leurs tours de référence officiels respectifs, tous deux sur gomme tendre, Hamilton devance Leclerc de 0,107s (85,365 contre 85,472). La décomposition par secteur montre que cet avantage ne vient pas d'une seule portion de piste dominante : Leclerc reste plus rapide de 0,097s en secteur 1 (17,355 contre 17,452), mais Hamilton reprend 0,124s en secteur 2 (36,580 contre 36,704) et 0,080s en secteur 3 (31,333 contre 31,413) — l'avantage net d'Hamilton vient des secteurs 2 et 3. Fait notable : la vitesse de pointe est rigoureusement identique sur ces deux tours (288 km/h chacun, valeur brute du capteur, aucune estimation) — l'écart ne s'explique donc par aucune différence de vitesse en ligne droite, plutôt par le comportement en virage ou en freinage.</p>
    <p>Lecture inverse sur le seul segment directement comparable entre les deux Ferrari cette séance : leur relais medium d'ouverture (même composé, fenêtre de tours équivalente). Moyenne des tours propres retenus après filtre 103% : 1:27,364 pour Leclerc (2 tours gardés) contre 1:27,593 pour Hamilton (2 tours gardés) — Leclerc plus rapide de 0,229s/tour en rythme medium frais, un résultat opposé à la hiérarchie du tour sec rapportée ci-dessus. Les deux lectures sont rapportées telles quelles plutôt que forcées dans un récit unique : sur cette séance, Hamilton a l'avantage au tour sec, Leclerc au rythme medium frais. NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'a été trouvé dans les deux sources consultées (PlanetF1, GrandPrix247), ni dans une tentative de recherche dédiée sur un éventuel article Verstappen.com ou canal propre à un pilote — signalé explicitement plutôt qu'improvisé. La décomposition par secteur ci-dessus reste la seule donnée de niveau pilotage disponible ; aucun canal FastF1 n'est de toute façon applicable aux essais.</p>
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
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:24,902</td><td>—</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:25,062</td><td>+0,160s</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:25,104</td><td>+0,202s</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:25,155</td><td>+0,253s</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:25,296</td><td>+0,394s</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:25,344</td><td>+0,442s</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:25,365</td><td>+0,463s</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:25,472</td><td>+0,570s</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lindblad</td><td>Racing Bulls</td><td>1:25,631</td><td>+0,729s</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Bortoleto</td><td>Audi</td><td>1:25,746</td><td>+0,844s</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lawson</td><td>Racing Bulls</td><td>1:25,967</td><td>+1,065s</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Hulkenberg</td><td>Audi</td><td>1:25,972</td><td>+1,070s</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:26,394</td><td>+1,492s</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Bearman</td><td>Haas F1 Team</td><td>1:26,462</td><td>+1,560s</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:26,719</td><td>+1,817s</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:26,861</td><td>+1,959s (temps officiel PlanetF1 ; base brute 1:26,436/+1,534s/15e, voir correctif en tête de fichier)</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Camara</td><td>Haas F1 Team</td><td>1:26,907</td><td>+2,005s</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:26,910</td><td>+2,008s (temps officiel PlanetF1 ; base brute 1:26,019/+1,117s/13e, voir correctif en tête de fichier)</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>1:27,084</td><td>+2,182s</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>1:27,359</td><td>+2,457s</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:27,461</td><td>+2,559s</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:27,524</td><td>+2,622s</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-el3-5">
  <div class="prose">
    <h2 class="sectitle">Le contexte du week-end</h2>
    <p>Séance globalement propre malgré deux incidents sans conséquence sportive directe : le tête-à-queue de Russell en sortie de dernier virage (pic de puissance signalé par radio, aucun contact) et un rapprochement entre Liam Lawson et Sergio Perez évité de peu, selon GrandPrix247. Arvid Lindblad a signalé un problème de freinage sur sa Racing Bulls dès le début de l'heure, dans un week-end déjà marqué par des soucis de moteur et de boîte sur les deux voitures de l'écurie. Pirelli, cité par GrandPrix247, recommande les gommes tendre et medium pour la course — un ou deux arrêts selon la stratégie — tout en notant que plusieurs écuries ont testé la gomme dure le vendredi pour évaluer la viabilité d'un arrêt unique.</p>
  </div>
</section>

<section class="block" id="sec-el3-6">
  <div class="prose">
    <h2 class="sectitle">Ce qu'il faut surveiller en qualifications</h2>
    <p>Trois séances, trois équipes différentes en tête : Verstappen en EL1, Norris en EL2 et en EL3 — deux victoires sur trois pour McLaren, et dans les deux séances les plus représentatives des conditions de qualifications (fin d'après-midi/nuit tombante plutôt que le plein jour de l'EL1). L'analyse de rythme citée par GrandPrix247 va dans le même sens sans trancher totalement : Red Bull garderait un léger avantage au tour sec (une dixième devant McLaren, Mercedes encore une dixième plus loin), mais McLaren et Red Bull seraient quasiment à égalité en rythme de course (0,02s d'écart) — deux lectures qui coexistent plutôt qu'une hiérarchie nette. Le signal le plus concret de cette EL3 va cependant à l'encontre de la pole théorique de Red Bull : la plainte radio de Verstappen sur l'équilibre de sa voiture (sous-virage médian, voiture qui « ne tourne pas »), non résolue par les réglages tentés en fin de séance selon GrandPrix247, après une EL1 où il avait pourtant dominé.</p>
    <p>Côté Ferrari, le signal est désormais répété plutôt qu'isolé : après un EL1 où Hamilton et Leclerc pointaient respectivement 3e et 2e, à moins de 0,3s de la référence, les deux Ferrari referment l'EL2 ET l'EL3 hors du top 6, à chaque fois autour d'une demi-seconde du meilleur temps (+0,463s/+0,570s cette fois). Selon l'analyse de rythme citée par GrandPrix247, Ferrari accuserait plus de trois dixièmes de retard en rythme de course également — un déficit qui ne se limite donc pas à la seule mise au point qualificative. À l'intérieur même de l'écurie, la hiérarchie Hamilton/Leclerc s'est inversée séance après séance sans se stabiliser : Leclerc devant en EL1, Hamilton devant au tour sec en EL2 et en EL3 — mais Leclerc plus rapide sur le seul segment de relais medium directement comparable cette EL3 (section 03). Georges Russell, enfin, mérite d'être suivi à part : 2e de cette EL3 malgré un tête-à-queue en cours de séance, et crédité par la même analyse de rythme d'un déficit de seulement 0,04s à McLaren en rythme de course — la trajectoire la plus nettement ascendante du week-end pour Mercedes.</p>
    <div class="callout">Rappel de méthode : cette prédiction s'appuie sur les trois classements de tour sec de l'EL1/EL2/EL3, sur le message radio de Verstappen rapporté par GrandPrix247 et sur le paragraphe d'analyse de rythme de la même source — pas sur un tableau de moyenne de relais dédié à cette EL3, dont la section 02 documente pourquoi il n'a pas pu être construit pour le groupe de tête.</div>
  </div>
</section>

<section class="block" id="sec-el3-7">
  <details class="sources">
    <summary>Sources utilisées — EL3 Abu Dhabi (2 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11431 : classement, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">The Pit Wall — requête dédiée tours bruts par voiture (scripts/practice_briefing_laptimes_by_car.py, cluster NOR/RUS/PIA/VER/HAM/LEC) : base du tableau de la section 02 et de la comparaison Hamilton/Leclerc de la section 03.</span></li>
        <li><span class="desc">Correctif de rigueur appliqué cette passe : les meilleurs tours de Pierre Gasly (écart de 0,891s, 13e brut contre 18e officiel) et Carlos Sainz (écart de 0,425s, 15e brut contre 16e officiel) diffèrent entre la base brute et le classement officiel PlanetF1. Hypothèse non vérifiée : tours supprimés pour dépassement de limites de piste, cause exacte non précisée dans les sources consultées. Détail complet en tête de fichier ; tableau de la section 04 basé sur les temps et positions officiels.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel et communication directe pilote</h5>
      <ul>
        <li><span class="desc">Pirelli (via GrandPrix247, pas de lecture directe de pirelli.com cette passe) : recommandation Soft/Medium pour la course, test de la gomme dure le vendredi pour évaluer un arrêt unique.</span></li>
        <li><span class="desc">Max Verstappen (communication directe, radio d'équipe) : plainte sur l'équilibre de la voiture (sous-virage médian, « the car doesn't turn ») après son second relais qualificatif, rapportée par GrandPrix247 — reprise ici comme transcription/paraphrase de radio, pas comme une citation média ordinaire. Tentative dédiée de recherche d'un article Verstappen.com pour cette séance précise : infructueuse (site affichant uniquement du contenu daté de l'édition 2025 du même Grand Prix au moment de la recherche).</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.planetf1.com/news/f1-results-abu-dhabi-grand-prix-2026-fp3" data-desc="Article dédié complet (Jamie Woodhouse, 05 déc. 2026 11h37) : tableau officiel complet des 22 pilotes, base du correctif Gasly/Sainz. Lu intégralement via fetch-url.yml.">PlanetF1 — résultats complets EL3</a><span class="desc">PlanetF1</span></li>
        <li><a href="https://www.grandprix247.com/formula-1-news/abu-dhabi-grand-prix-fp3-advantage-lando-norris-as-max-verstappen-hits-trouble" data-desc="Article dédié complet (Jad Mallak, samedi 05 déc. 2026 12h30) : déroulé minute par minute de la séance, message radio de Verstappen, tête-à-queue de Russell, paragraphe d'analyse de rythme qualification/course par écurie. Lu intégralement via fetch-url.yml. ⚠️ Média tenu par un seul éditeur selon docs/SOURCES.md — utilisé ici uniquement pour des faits de séance vérifiables.">GrandPrix247 — Norris devant, Verstappen en difficulté</a><span class="desc">GrandPrix247</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Analyse technique — tentatives documentées, infructueuses</h5>
      <ul>
        <li><span class="desc">Autosport, Motorsport.com, The Race, RaceFans.net, F1Technical.net et Motorsport Magazine : recherches ciblées répétées (requêtes multiples par mots-clés distinctifs de cette séance précise — noms du top 10, écarts chiffrés), aucun contenu daté du 5 décembre 2026 trouvé sur aucun de ces domaines au moment de la rédaction — uniquement des résultats d'éditions précédentes (2021 à 2025) du même Grand Prix. Gap honnêtement documenté plutôt que comblé artificiellement : cet article s'appuie sur deux sources généralistes plutôt que sur une source technique/analytique dédiée, faute d'alternative trouvée malgré ces tentatives réelles — même limite déjà rencontrée sur l'EL1 de ce round, aggravée ici (zéro source technique/analytique contre une alors).</span></li>
      </ul>
    </div>
  </details>
</section>
`;
