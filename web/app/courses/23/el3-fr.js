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
// en entier avant rédaction) — PASSE DE CORRECTION (quelques heures après la
// publication initiale au commit 427cf02, qualifications du même week-end en
// cours) : le shortfall initial (2 sources généralistes, zéro
// technique/analytique) est résolu ci-dessous. La cause du shortfall initial
// est désormais claire : la première passe s'appuyait sur une recherche par
// mots-clés (WebSearch), dont l'indexation accuse un retard sur la
// publication sportive du jour même ; cette seconde passe interroge
// directement les pages d'accueil/listings des sites visés via fetch-url.yml
// (mode raw pour en extraire les liens réels), ce qui contourne ce retard
// d'indexation et retrouve du contenu bien réel et déjà en ligne au moment de
// la première passe.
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
// - The Race (technique/analytique n°1, catégorie confirmée dans
//   docs/SOURCES.md) : deux articles lus intégralement via fetch-url.yml.
//   « What happened in final F1 practice session of 2026 » (Jack Cozens, 05
//   déc. 2026) — compte-rendu dédié de cette EL3 précise, confirme
//   l'intégralité du classement et apporte un détail inédit sur le
//   tête-à-queue de Russell (toute la puissance électrique délivrée d'un coup
//   à l'apex) repris en section 01. « What's left Mercedes and Ferrari
//   adrift of McLaren and Red Bull » (Jon Noble, 04 déc. 2026, veille de
//   cette EL3) — analyse technique de fond sur les difficultés
//   Mercedes/Ferrari observées le vendredi, avec citations directes de
//   responsables techniques (Bradley Lord/Mercedes, Pierre Wache/Red Bull,
//   Randy Singh/McLaren) et de Pirelli (Simone Berra) sur le graining ; datée
//   de la veille de cette EL3 mais directement explicative du motif
//   structurel qui s'y confirme (Ferrari/Mercedes hors du top 6), reprise en
//   section 05.
// - Autosport (technique/analytique n°2, catégorie confirmée dans
//   docs/SOURCES.md) : « F1 Abu Dhabi GP: Norris gives McLaren advantage by
//   topping final practice » (Ronald Vording, 05 déc. 2026 11h39), lu
//   intégralement via fetch-url.yml — compte-rendu dédié de cette EL3
//   précise, confirme l'absence de dégâts sur la voiture de Russell après le
//   tête-à-queue et détaille la chronologie de la séance (Antonelli référence
//   initiale à 1:26,463 sur medium après plus de 15 minutes sans activité en
//   piste, Hadjar devançant Antonelli de deux dixièmes avant l'intervention
//   de Verstappen).
// - RacingNews365 (généraliste n°3, catégorie confirmée dans
//   docs/SOURCES.md) : deux articles lus intégralement via fetch-url.yml.
//   « 2026 F1 Abu Dhabi Grand Prix - Free Practice 3 results » (Jake Nichol,
//   05 déc. 2026 12h32) — apporte un commentaire direct d'Hamilton absent des
//   deux sources généralistes consultées lors de la première passe (le
//   pilote « bemused » d'accuser un tel écart malgré un tour qu'il jugeait
//   lui-même solide), repris en section 03 pour combler le trou de niveau
//   pilotage signalé lors de la première passe. « Lando Norris fastest again
//   as Max Verstappen issues 'never ever' complaint » (Nick Golding, 05 déc.
//   2026 12h33) — confirme la plainte radio de Verstappen avec une citation
//   plus précise (la voiture qui ne tourne « never ever ») et ajoute un
//   détail institutionnel : Mercedes dit avoir identifié le pic de puissance
//   du tête-à-queue de Russell dans sa propre télémétrie.
// - Tentatives réelles mais toujours infructueuses lors de cette seconde
//   passe, documentées plutôt que masquées : Motorsport.com (page de liste F1
//   interrogée en mode raw, 266 liens extraits, aucun ne pointant vers un
//   article lié à Abu Dhabi — rendu probablement dépendant du JavaScript
//   côté client pour le fil d'articles) ; RaceFans.net (article dédié bel et
//   bien identifié par son titre et sa date sur la page d'accueil — « Norris
//   leads Russell in uneventful final practice session at Yas Marina », 05
//   déc. 2026 — mais fetch direct de l'article refusé par le site, HTTP 403 ;
//   gap signalé plutôt que cité sans lecture du corps du texte, conformément
//   à la règle du projet de ne jamais citer un contenu non effectivement lu).
//   F1Technical.net, Motorsport Magazine et JA on F1 non retestés lors de
//   cette seconde passe : le seuil des 2 sources technique/analytique était
//   déjà atteint via The Race et Autosport, nouvelle recherche jugée non
//   nécessaire plutôt qu'omise par oubli.
// - Communication directe pilote : message radio de Max Verstappen rapporté
//   par GrandPrix247 pendant la séance (plainte sur l'équilibre de la
//   voiture, sous-virage médian, la voiture qui « ne tourne pas »), repris
//   ici comme transcription/paraphrase de radio d'équipe et non comme une
//   citation média ordinaire — signalé explicitement comme tel, et désormais
//   corroboré par deux sources additionnelles (Autosport, RacingNews365) qui
//   rapportent la même plainte avec des formulations légèrement différentes
//   mais convergentes. Tentative dédiée de recherche d'un article
//   Verstappen.com (news.verstappen.com) ou d'un autre canal propre à un
//   pilote pour cette séance précise : infructueuse, le site de Verstappen
//   n'affiche au moment de la recherche que des articles datés de la
//   précédente édition (2025) du même Grand Prix — gap signalé plutôt que
//   comblé par un contenu hors-sujet.
// - Pirelli (institutionnel) : information de stratégie pneus (Soft/Medium
//   recommandés pour la course, Hard testé le vendredi pour évaluer la
//   viabilité d'un arrêt unique) reprise de GrandPrix247, qui cite l'analyse
//   Pirelli sans lien direct vers pirelli.com — attribution faite à
//   GrandPrix247 plutôt qu'à une lecture directe du site Pirelli, pour ne pas
//   sur-attribuer la source. Complété lors de cette seconde passe par une
//   citation directe du chef ingénieur Pirelli Simone Berra sur le niveau de
//   graining (« light to moderate », sous contrôle), rapportée par The Race —
//   attribution faite à The Race, qui a recueilli la citation en conférence
//   de presse, pas à une lecture directe de pirelli.com.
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
// ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'avait
// été trouvé dans les deux sources consultées lors de la première passe
// (PlanetF1, GrandPrix247) ni dans les tentatives de recherche dédiées —
// signalé explicitement plutôt qu'improvisé. Trou partiellement comblé lors
// de la seconde passe : RacingNews365 (Jake Nichol) rapporte qu'Hamilton
// s'est dit « bemused » (perplexe) d'accuser un tel écart (+0,463s) alors
// qu'il jugeait lui-même avoir produit un tour solide — une réaction du
// pilote, pas un message radio ni un compte-rendu d'embarqué à proprement
// parler, donc une donnée de niveau pilotage plus ténue que celle visée,
// signalée comme telle plutôt que présentée comme équivalente à une
// transcription radio. La décomposition par secteur ci-dessus reste la
// donnée de niveau pilotage la plus précise disponible pour cette séance ;
// aucun canal FastF1 n'est de toute façon applicable aux essais.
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
    <p>Après plus de 15 minutes sans la moindre activité en piste, Antonelli a posé la première référence de la séance (1:26,463 sur medium), devant Russell à moins d'un dixième — ni McLaren ni Ferrari n'étaient alors en mesure de suivre ce rythme, selon Autosport. Hadjar a ensuite grappillé deux dixièmes sur Antonelli, avant que Verstappen, sorti tardivement sur pneu tendre, ne prenne la tête dès sa première tentative chronométrée. Russell a ensuite connu un tête-à-queue en sortie du dernier virage, drapeau jaune à la clé — sans toucher personne, malgré un évitement serré d'une Cadillac. Les versions convergent sur la cause : toute la puissance électrique du groupe propulseur délivrée d'un coup à l'apex, selon GrandPrix247, Autosport et The Race, un pic que Mercedes dit avoir identifié dans sa propre télémétrie selon RacingNews365. Dans le dernier quart d'heure, l'ensemble du peloton parti en medium est passé au tendre pour les simulations qualificatives : Norris a repris l'avantage avec 1:24,902, devant Russell, Piastri, Antonelli et Hadjar à dix minutes du drapeau. Verstappen, seulement 4e après son second relais, s'est alors plaint par radio d'un équilibre dégradé — sous-virage médian, voiture qui, selon RacingNews365, ne tourne « never ever » (littéralement « jamais, absolument jamais ») — sans que des réglages tentés dans la foulée n'améliorent sensiblement la situation, selon GrandPrix247. La séance s'est conclue par des essais de départ, expliquant les tours nettement plus lents affichés par plusieurs pilotes de tête dans les tout derniers tours de la base de données.</p>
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
    <p>Lecture inverse sur le seul segment directement comparable entre les deux Ferrari cette séance : leur relais medium d'ouverture (même composé, fenêtre de tours équivalente). Moyenne des tours propres retenus après filtre 103% : 1:27,364 pour Leclerc (2 tours gardés) contre 1:27,593 pour Hamilton (2 tours gardés) — Leclerc plus rapide de 0,229s/tour en rythme medium frais, un résultat opposé à la hiérarchie du tour sec rapportée ci-dessus. Les deux lectures sont rapportées telles quelles plutôt que forcées dans un récit unique : sur cette séance, Hamilton a l'avantage au tour sec, Leclerc au rythme medium frais. NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'avait été trouvé dans les deux sources consultées lors de la première passe (PlanetF1, GrandPrix247), ni dans une tentative de recherche dédiée sur un éventuel article Verstappen.com ou canal propre à un pilote — signalé explicitement plutôt qu'improvisé. RacingNews365 apporte, lors d'une seconde passe de recherche, une réaction directe du pilote qui comble partiellement ce trou : Hamilton s'est dit perplexe (« bemused ») d'accuser 0,463s alors qu'il jugeait lui-même avoir produit un tour solide — une réaction rapportée par un journaliste, pas une transcription radio, donc une donnée plus ténue que celle visée, signalée comme telle. La décomposition par secteur ci-dessus reste la donnée de niveau pilotage la plus précise disponible ; aucun canal FastF1 n'est de toute façon applicable aux essais.</p>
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
    <p>Séance globalement propre malgré deux incidents sans conséquence sportive directe : le tête-à-queue de Russell en sortie de dernier virage (pic de puissance signalé par radio, aucun contact) et un rapprochement entre Liam Lawson et Sergio Perez évité de peu, selon GrandPrix247. Arvid Lindblad a signalé un problème de freinage sur sa Racing Bulls dès le début de l'heure, dans un week-end déjà marqué par des soucis de moteur et de boîte sur les deux voitures de l'écurie. Pirelli, cité par GrandPrix247, recommande les gommes tendre et medium pour la course — un ou deux arrêts selon la stratégie — tout en notant que plusieurs écuries ont testé la gomme dure le vendredi pour évaluer la viabilité d'un arrêt unique. Le chef ingénieur Pirelli Simone Berra a précisé, cité par The Race, que le niveau de graining reste « light to moderate » (léger à modéré) et sous contrôle, nettement inférieur à celui rencontré le week-end précédent au Qatar — une « limitation secondaire », pas le principal facteur de dégradation attendu pour la course, la dégradation thermique devant être le vrai sujet de gestion de course.</p>
    <p>The Race (Jon Noble) apporte, dans une analyse publiée la veille de cette EL3 mais directement éclairante sur le motif qui s'y confirme, une explication technique au déficit Ferrari/Mercedes : chez Mercedes, le directeur adjoint Bradley Lord évoque un écart soudain de 0,5 à 0,75s par rapport à la domination du week-end précédent au Qatar, « quelque chose d'indépendant de [la] différence de spécification » entre les deux monoplaces de l'écurie qui reste à élucider ; Russell et Antonelli ont tous deux souffert de sous-virage et de surchauffe du train arrière, une combinaison délicate. Chez Ferrari, l'écurie avait sacrifié une partie de ses EL1 à des essais liés à 2027 (évaluation de la voiture sans son aileron d'échappement, concept interdit l'an prochain), et n'a ensuite jamais vraiment retrouvé son rythme sur le week-end — Hamilton, cité par The Race après l'EL2 du vendredi, décrivait déjà un équilibre « snappy, oversteering » (survirage nerveux et imprévisible) difficile à mettre dans la bonne fenêtre de fonctionnement des pneus. Côté Red Bull, le directeur technique Pierre Wache se dit « plus heureux qu'au Qatar » mais reconnaît encore des limites de sous-virage en dernier secteur et en relais long ; McLaren, par la voix de son directeur de course adjoint Randy Singh, juge la hiérarchie plus resserrée qu'elle ne le paraît sur le papier, les changements de réglages pouvant encore faire la différence samedi.</p>
  </div>
</section>

<section class="block" id="sec-el3-6">
  <div class="prose">
    <h2 class="sectitle">Ce qu'il faut surveiller en qualifications</h2>
    <p>Trois séances, trois équipes différentes en tête : Verstappen en EL1, Norris en EL2 et en EL3 — deux victoires sur trois pour McLaren, et dans les deux séances les plus représentatives des conditions de qualifications (fin d'après-midi/nuit tombante plutôt que le plein jour de l'EL1). L'analyse de rythme citée par GrandPrix247 va dans le même sens sans trancher totalement : Red Bull garderait un léger avantage au tour sec (une dixième devant McLaren, Mercedes encore une dixième plus loin), mais McLaren et Red Bull seraient quasiment à égalité en rythme de course (0,02s d'écart) — deux lectures qui coexistent plutôt qu'une hiérarchie nette. Le signal le plus concret de cette EL3 va cependant à l'encontre de la pole théorique de Red Bull : la plainte radio de Verstappen sur l'équilibre de sa voiture (sous-virage médian, voiture qui « ne tourne pas »), non résolue par les réglages tentés en fin de séance selon GrandPrix247, après une EL1 où il avait pourtant dominé. Nuance apportée par The Race : sur les relais longs du vendredi, Verstappen restait en fait légèrement devant Norris (1:29,510 contre 1:29,690, tous deux sur gomme tendre) — la plainte radio de cette EL3 porte donc sur le tour sec et le ressenti d'équilibre, pas sur un effondrement du rythme de course mesuré la veille.</p>
    <p>Côté Ferrari, le signal est désormais répété plutôt qu'isolé : après un EL1 où Hamilton et Leclerc pointaient respectivement 3e et 2e, à moins de 0,3s de la référence, les deux Ferrari referment l'EL2 ET l'EL3 hors du top 6, à chaque fois autour d'une demi-seconde du meilleur temps (+0,463s/+0,570s cette fois). Selon l'analyse de rythme citée par GrandPrix247, Ferrari accuserait plus de trois dixièmes de retard en rythme de course également — un déficit qui ne se limite donc pas à la seule mise au point qualificative. À l'intérieur même de l'écurie, la hiérarchie Hamilton/Leclerc s'est inversée séance après séance sans se stabiliser : Leclerc devant en EL1, Hamilton devant au tour sec en EL2 et en EL3 — mais Leclerc plus rapide sur le seul segment de relais medium directement comparable cette EL3 (section 03). Georges Russell, enfin, mérite d'être suivi à part : 2e de cette EL3 malgré un tête-à-queue en cours de séance, et crédité par la même analyse de rythme d'un déficit de seulement 0,04s à McLaren en rythme de course — la trajectoire la plus nettement ascendante du week-end pour Mercedes.</p>
    <div class="callout">Rappel de méthode : cette prédiction s'appuie sur les trois classements de tour sec de l'EL1/EL2/EL3, sur le message radio de Verstappen rapporté par GrandPrix247 et sur le paragraphe d'analyse de rythme de la même source — pas sur un tableau de moyenne de relais dédié à cette EL3, dont la section 02 documente pourquoi il n'a pas pu être construit pour le groupe de tête.</div>
  </div>
</section>

<section class="block" id="sec-el3-7">
  <details class="sources">
    <summary>Sources utilisées — EL3 Abu Dhabi (7 liens externes + base de données technique) — mis à jour lors d'une seconde passe de sourcing</summary>
    <div class="srcgroup">
      <h5>Note sur cette mise à jour</h5>
      <ul>
        <li><span class="desc">Version publiée initialement avec seulement 2 sources (PlanetF1, GrandPrix247, toutes deux généralistes) et zéro source technique/analytique, sous le seuil minimal du projet malgré des tentatives réelles (Autosport, Motorsport.com, The Race, RaceFans.net, F1Technical.net, Motorsport Magazine interrogés par mots-clés via WebSearch). Quelques heures plus tard, une seconde passe interrogeant directement les pages d'accueil des sites visés (plutôt que par mots-clés) a retrouvé du contenu bien réel publié dès le matin du 5 décembre — l'indexation de recherche accusait un simple retard sur la publication sportive du jour même, pas une absence de couverture. Quatre sources supplémentaires ajoutées ci-dessous (The Race, Autosport, RacingNews365), portant le total à 5 sites / 7 articles et comblant à la fois le seuil des 4 sources et celui des 2 technique/analytique.</span></li>
      </ul>
    </div>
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
        <li><span class="desc">Pirelli : recommandation Soft/Medium pour la course et test de la gomme dure le vendredi (via GrandPrix247, pas de lecture directe de pirelli.com), complétée par une citation directe du chef ingénieur Simone Berra sur le niveau de graining (« light to moderate », sous contrôle), rapportée par The Race.</span></li>
        <li><span class="desc">Max Verstappen (communication directe, radio d'équipe) : plainte sur l'équilibre de la voiture (sous-virage médian) après son second relais qualificatif. Rapportée par GrandPrix247 (« the car doesn't turn ») et corroborée par Autosport et RacingNews365 (citation plus précise : « never ever » turning) — convergence de trois sources indépendantes sur le même message radio, reprise ici comme transcription/paraphrase et non comme une citation média ordinaire. Tentative dédiée de recherche d'un article Verstappen.com pour cette séance précise : toujours infructueuse lors des deux passes (site affichant uniquement du contenu daté de l'édition 2025 du même Grand Prix).</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.planetf1.com/news/f1-results-abu-dhabi-grand-prix-2026-fp3" data-desc="Article dédié complet (Jamie Woodhouse, 05 déc. 2026 11h37) : tableau officiel complet des 22 pilotes, base du correctif Gasly/Sainz. Lu intégralement via fetch-url.yml.">PlanetF1 — résultats complets EL3</a><span class="desc">PlanetF1</span></li>
        <li><a href="https://www.grandprix247.com/formula-1-news/abu-dhabi-grand-prix-fp3-advantage-lando-norris-as-max-verstappen-hits-trouble" data-desc="Article dédié complet (Jad Mallak, samedi 05 déc. 2026 12h30) : déroulé minute par minute de la séance, message radio de Verstappen, tête-à-queue de Russell, paragraphe d'analyse de rythme qualification/course par écurie. Lu intégralement via fetch-url.yml. ⚠️ Média tenu par un seul éditeur selon docs/SOURCES.md — utilisé ici uniquement pour des faits de séance vérifiables.">GrandPrix247 — Norris devant, Verstappen en difficulté</a><span class="desc">GrandPrix247</span></li>
        <li><a href="https://racingnews365.com/2026-f1-abu-dhabi-grand-prix-free-practice-3-results" data-desc="Article dédié (Jake Nichol, 05 déc. 2026 12h32) : résultats de l'EL3 et réaction directe d'Hamilton (« bemused » par son écart malgré un tour qu'il jugeait solide), reprise en section 03. Lu intégralement via fetch-url.yml.">RacingNews365 — résultats EL3</a><span class="desc">RacingNews365</span></li>
        <li><a href="https://racingnews365.com/lando-norris-fastest-again-as-max-verstappen-issues-never-ever-complaint" data-desc="Article dédié (Nick Golding, 05 déc. 2026 12h33) : déroulé de la séance, citation précise de la plainte radio de Verstappen (« never ever » turning), et confirmation par Mercedes du pic de puissance du tête-à-queue de Russell dans sa propre télémétrie. Lu intégralement via fetch-url.yml.">RacingNews365 — plainte « never ever » de Verstappen</a><span class="desc">RacingNews365</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Technique/Analytique</h5>
      <ul>
        <li><a href="https://www.the-race.com/formula-1/f1-2026-abu-dhabi-gp-final-practice-norris-mclaren-fastest/" data-desc="Article dédié (Jack Cozens, 05 déc. 2026) : compte-rendu complet de cette EL3, classement intégral, détail du tête-à-queue de Russell (pic de puissance à l'apex) et de la plainte radio de Verstappen. Lu intégralement via fetch-url.yml.">The Race — compte-rendu de l'EL3</a><span class="desc">The Race</span></li>
        <li><a href="https://www.the-race.com/formula-1/f1-abu-dhabi-gp-mercedes-ferrari-adrift-mclaren-red-bull-practice/" data-desc="Analyse technique (Jon Noble, 04 déc. 2026, veille de cette EL3) : explication du déficit Mercedes/Ferrari (balance/sous-virage/surchauffe pneu arrière chez Mercedes, essais 2027 sans aileron d'échappement ayant coûté du temps de mise au point chez Ferrari), citations directes de Bradley Lord (Mercedes), Pierre Wache (Red Bull), Randy Singh (McLaren) et Simone Berra (Pirelli). Datée de la veille mais directement explicative du motif structurel confirmé en EL3 ; reprise en section 05. Lu intégralement via fetch-url.yml.">The Race — pourquoi Mercedes et Ferrari sont distancés</a><span class="desc">The Race</span></li>
        <li><a href="https://www.autosport.com/f1/news/f1-abu-dhabi-gp-norris-gives-mclaren-advantage-by-topping-final-practice/10880639/" data-desc="Article dédié (Ronald Vording, 05 déc. 2026 11h39) : compte-rendu complet de cette EL3, confirme l'absence de dégâts sur la voiture de Russell après son tête-à-queue, détaille la chronologie (référence initiale d'Antonelli, intervention de Hadjar puis de Verstappen). Lu intégralement via fetch-url.yml.">Autosport — compte-rendu de l'EL3</a><span class="desc">Autosport</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Tentatives documentées, toujours infructueuses lors de cette seconde passe</h5>
      <ul>
        <li><span class="desc">Motorsport.com : page de liste F1 interrogée directement en mode raw (266 liens extraits), aucun ne pointant vers un article lié à Abu Dhabi — rendu probablement dépendant du JavaScript côté client pour le fil d'articles, pas une absence de couverture confirmée.</span></li>
        <li><span class="desc">RaceFans.net (classé « généraliste avec profondeur analytique » dans docs/SOURCES.md) : article dédié identifié par son titre et sa date sur la page d'accueil (« Norris leads Russell in uneventful final practice session at Yas Marina », 05 déc. 2026) — site bien à jour, donc — mais fetch direct de l'article refusé par le site (HTTP 403). Gap signalé plutôt que cité sans avoir lu le corps du texte, conformément à la règle du projet de ne jamais citer un contenu non effectivement lu.</span></li>
        <li><span class="desc">F1Technical.net, Motorsport Magazine et JA on F1 : non retestés lors de cette seconde passe — le seuil des 2 sources technique/analytique était déjà atteint via The Race et Autosport, nouvelle recherche jugée non nécessaire plutôt qu'omise par oubli.</span></li>
      </ul>
    </div>
  </details>
</section>
`;
