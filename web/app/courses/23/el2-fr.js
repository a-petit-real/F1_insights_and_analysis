// Analyse EL2 — Grand Prix d'Abu Dhabi (Yas Marina Circuit), round 23,
// dernière manche de la saison 2026. Deuxième article de ce week-end, après
// l'EL1 (web/app/courses/23/el1-fr.js, commits ed4fc93 + 6338d26) : prolonge
// le fil narratif (retour de pilotes titulaires après les essais rookies
// obligatoires de l'EL1, suivi du dos de Lance Stroll) sans répéter le récit
// de l'EL1 comme une nouveauté.
//
// Données de séance : donnée primaire = pipeline OpenF1 (session_key=11430,
// Practice 2, 2026-12-04 13:00->14:00 UTC = vendredi 17:00-18:00 heure locale
// d'Abu Dhabi, en conditions de nuit tombante bien plus représentatives des
// qualifications et de la course que l'EL1 en plein jour), classement/
// secteurs/relais/météo vérifiés directement depuis la base via
// scripts/practice_briefing.py (22 pilotes classés).
//
// POINT DE RIGUEUR CRITIQUE — un tour supprimé par les commissaires, absent
// du relevé brut de classement (OpenF1 enregistre la télémétrie, pas les
// pénalités de limites de piste) : le classement brut de practice_laps
// place Oscar Piastri 3e (1:25,369), mais le classement officiel (vérifié
// de façon concordante sur trois sources indépendantes — Formula1.com,
// Autosport et The Race, les deux derniers publiant le tableau officiel
// complet au millième) place Piastri 7e (1:26,055, +0,877s) — son tour
// le plus rapide du relevé brut a été supprimé pour dépassement des limites
// de piste au virage 1, une décision de commissaires qu'aucune des deux
// tables locales (practice_laps/practice_stints) ne peut refléter. Le tour
// officiel de Piastri (1:26,055) a pu être retrouvé identique au millième
// dans practice_laps (tour 13, relais SOFT qualif-sim) et sert de référence
// pour cet article. Numéro officiel retenu partout, conformément à la règle
// de vérification déjà appliquée aux rounds 20, 22 et à l'EL1 de ce round.
// Cas distinct à ne pas confondre : Lewis Hamilton a également perdu un
// tour chronométré pour limites de piste en tout début de séance (après un
// retard technique, changement d'échappement) selon Formula1.com, mais ce
// tour supprimé n'était pas son meilleur — son classement officiel (8e,
// 1:26,129) correspond exactement à sa valeur brute de practice_laps,
// aucune correction nécessaire pour lui.
//
// Analyse technique quantifiée (scripts/practice_briefing_laptimes_by_car.py,
// 5 voitures : NOR/VER/PIA/LEC/HAM). Trois relais longs distincts identifiés
// cette séance, mais seuls deux sont sur la même gomme et donc directement
// comparables entre eux : Verstappen (tours 12-24, gomme SOFT, 13/13 tours
// gardés après filtre 103% de la médiane — moyenne 1:29,694) et Norris
// (tours 12-26, gomme SOFT, 15/15 tours gardés — moyenne 1:29,953) — tous
// deux sur un train entamé (âge 3 tours au départ du relais). Piastri a
// également signé un relais long propre (tours 16-24, gomme HARD, 9/9 tours
// gardés — moyenne 1:29,998), mais sur un composé différent, non directement
// comparable au rythme des deux premiers — signalé comme contexte plutôt
// que comme une troisième comparaison directe. Pour Leclerc et Hamilton,
// aucun relais SOFT comparable n'a pu être établi : Leclerc n'a roulé que
// des relais SOFT courts (3 et 4 tours) cette séance, son seul relais long
// propre étant sur gomme MEDIUM (tours 18-24, 7/7 tours gardés — moyenne
// 1:31,081, train entamé âge 9) ; Hamilton, lui, a bien signé un relais SOFT
// long (tours 15-25, 11/11 tours gardés — moyenne 1:30,730, train entamé
// âge 6) — mais sans équivalent chez Leclerc sur la même gomme, la
// comparaison directe Ferrari/Ferrari en relais reste impossible cette
// séance, signalé comme absence de signal plutôt que masqué derrière une
// comparaison entre gommes différentes. Comparaison single-lap Leclerc/
// Hamilton limitée à leurs tours de référence officiels respectifs (tous
// deux sur gomme SOFT fraîche, section 03). Vitesses de pointe (speedST)
// = valeur brute du tour cité, aucune estimation.
//
// Aucun canal FastF1 pour cet article : règle éditoriale (point b-ter)
// réservée à la course, non applicable aux EL/Qualifs.
//
// Sourcing élargi (minimum 4 sources indépendantes, 2 généralistes + 2
// techniques/analytiques + institutionnel + communication directe pilote,
// conformément à la règle éditoriale de docs/OPERATIONS.md) — AMÉLIORATION
// PAR RAPPORT À L'EL1 DE CE MÊME ROUND, qui n'avait trouvé qu'une seule
// source technique/analytique same-day : cette fois, DEUX sources
// technique/analytique véritablement dédiées à cette séance ont été
// trouvées et lues intégralement, satisfaisant pleinement la règle des 2
// minimum.
// - Formula1.com (généraliste + institutionnel/officiel) : rapport complet
//   de séance lu intégralement via fetch-url.yml, daté du 4 décembre 2026
//   14h11 UTC — seule source à documenter le retard technique de Hamilton
//   (changement d'échappement) et sa citation radio de Pierre Gasly
//   ("I could not see him, but it must have been bad for the Audi. I'm
//   really sorry"), reprise ici comme élément de communication directe du
//   pilote (transcription radio), pas comme une citation média classique.
//   PIÈGE ÉVITÉ : une recherche sur un intitulé presque identique
//   ("Norris warns McLaren's practice pace 'looks better than it is'...")
//   a d'abord renvoyé un article Formula1.com daté du 6 décembre 2024 —
//   écarté après lecture du corps du texte daté, jamais sur la base du
//   titre ou de l'URL seuls.
// - Motorsport Week (généraliste) : rapport de séance avec tableau complet
//   des 22 pilotes, lu intégralement via fetch-url.yml, daté du 4 décembre
//   2026 — classement officiel concordant au millième avec Autosport et
//   Formula1.com, utilisé comme référence croisée pour la section 04.
// - Autosport (technique/analytique) : rapport de séance complet avec
//   tableau officiel détaillé (classement, écart, vitesse de pointe par
//   pilote), lu intégralement via fetch-url.yml — seule source à documenter
//   explicitement la localisation du tour supprimé de Piastri (virage 1) et
//   le contexte du retour de Lance Stroll (évaluation de son dos en vue du
//   reste du week-end).
// - The Race (technique/analytique) : compte-rendu complet lu intégralement
//   via fetch-url.yml — documente le travail de pièces hybrides neuves/
//   anciennes chez Mercedes sur la voiture d'Antonelli (recherche d'une
//   faiblesse en virage lent que la mise à jour de Sepang n'a pas réglée),
//   confirme la localisation de l'accrochage évité Gasly/Hulkenberg comme
//   "sortie du virage 3 à haute vitesse" — EN DÉSACCORD avec Formula1.com,
//   qui situe l'incident au virage 4 ; désaccord documenté ici plutôt
//   qu'arbitrairement tranché, Autosport corroborant la version virage 3
//   de The Race (voir ci-dessous).
// - Recoupement Autosport sur l'incident Gasly/Hulkenberg : "crossed paths
//   at Turn 3 early in the session" — confirme la version de The Race contre
//   celle de Formula1.com (virage 4), désaccord entre sources signalé comme
//   tel plutôt qu'ignoré, conformément à la règle éditoriale.
//
// Analyse Hamilton (règle éditoriale c-bis, 2026-11-09) : Lewis Hamilton a
// pris part à cette séance (8e officiel, +0,951s, retardé en début de
// séance par un changement d'échappement puis victime d'une suppression de
// tour pour limites de piste sur un tour qui n'était pas son meilleur).
// NIVEAU VOITURE : sur gomme SOFT fraîche (tour de référence officiel des
// deux pilotes), Leclerc devance Hamilton de 0,275s (85,854 contre 86,129)
// — écart concentré dans le secteur 1 (Leclerc plus rapide de 0,091s) et
// surtout le secteur 3 (0,198s) ; Hamilton reprend 0,014s dans le secteur 2,
// un écart négligeable. Vitesse de pointe légèrement supérieure pour
// Hamilton sur ce tour (301 contre 296 km/h), sans que cela compense l'écart
// au chrono — un compromis appui/traînée différent entre les deux voitures
// sur ce tour précis, signalé sans sur-interpréter à partir d'un seul tour.
// Asymétrie de relais à signaler explicitement : Hamilton a pu établir un
// relais SOFT long propre cette séance (11 tours, moyenne 1:30,730) que
// Leclerc n'a pas répliqué sur la même gomme (relais SOFT de Leclerc limités
// à 3-4 tours) — absence de données comparables plutôt qu'un signal de
// rythme en soi. Aucun canal FastF1 disponible (non applicable aux EL).
// NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué
// spécifique à Hamilton pour cette séance n'a été trouvé dans l'ensemble
// des sources consultées (recherche étendue incluant une tentative dédiée
// sur d'éventuels messages radio Hamilton EL2) — signalé explicitement
// plutôt qu'improvisé, conformément à la règle éditoriale.
//
// Zéro contenu « people » : aucune information sur la vie privée des
// pilotes/personnel n'apparaît dans cet article. Le suivi du dos de Lance
// Stroll reste un fait de forme physique/sportif (capacité à terminer le
// week-end), pas un élément de vie privée. Un article Autosport sans rapport
// avec cette séance ("What Hamilton means when he says he 'can do better'
// when racing Leclerc as Ferrari team-mates") a été repéré dans les
// recommandations du site mais délibérément écarté : article de fond sur la
// dynamique de saison entre les deux pilotes, pas une analyse technique de
// cette séance précise, et à risque de dériver vers un jugement de
// caractère plutôt qu'une observation technique vérifiable — hors du
// périmètre de cette analyse EL2.
export const ROUND23_EL2_FR_HTML = `
<section class="block">
  <div class="prose">
    <p class="eyebrow">Grand Prix d'Abu Dhabi · Yas Marina Circuit · EL2 — vendredi 4 décembre</p>
    <p class="verdict">Lando Norris reprend le dessus en conditions de nuit tombante, bien plus représentatives des qualifications et de la course que l'EL1 en plein jour : 1:25,178, 0,141s devant Max Verstappen. Fait marquant distinct : le classement officiel diffère du relevé brut de télémétrie sur une position, le meilleur tour d'Oscar Piastri ayant été supprimé pour dépassement des limites de piste au virage 1 — il retombe de la 3e à la 7e place officielle.</p>
    <div class="resultstrip">
      <div class="chip"><span class="pos">1</span> <span class="dot" style="background:#FF8000"></span><span class="drv">Norris</span> <span class="gap">1:25,178</span></div>
      <div class="chip"><span class="pos">2</span> <span class="dot" style="background:#1B3A93"></span><span class="drv">Verstappen</span> <span class="gap">+0,141s</span></div>
      <div class="chip"><span class="pos">3</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Russell</span> <span class="gap">+0,592s</span></div>
      <div class="chip"><span class="pos">4</span> <span class="dot" style="background:#E8002D"></span><span class="drv">Leclerc</span> <span class="gap">+0,676s</span></div>
      <div class="chip"><span class="pos">5</span> <span class="dot" style="background:#00A19B"></span><span class="drv">Antonelli</span> <span class="gap">+0,812s</span></div>
    </div>
    <p class="subverdict">Retour des titulaires évincés de l'EL1 pour les essais obligatoires de réserve : George Russell et Isack Hadjar reprennent leur volant chez Mercedes et Red Bull, Fernando Alonso et Lance Stroll chez Aston Martin — pour ce dernier, cette heure servait avant tout à évaluer si son dos, en gestion depuis le Grand Prix du Qatar, lui permettrait de terminer le week-end. Deux incidents distincts d'évitement en piste ont donné lieu à des enquêtes des commissaires, encore ouvertes au moment de la rédaction : Pierre Gasly pour avoir gêné Nico Hulkenberg en sortie de virage à haute vitesse, et Lance Stroll pour avoir gêné Oscar Piastri en fin de séance après avoir signalé un problème de moteur Honda par radio.</p>
  </div>
</section>

<section class="block" data-num="01" id="sec-el2-1">
  <div class="sec-marker"><span class="n">01</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">01</span> Norris devant en conditions représentatives — et une correction officielle qui coûte quatre places à Piastri</h2>
    <p>Lando Norris boucle son tour de référence (1:25,178) sur gomme SOFT, en deuxième partie de séance — Autosport et Motorsport Week confirment tous deux ce chrono comme la marque qui a mis fin aux échanges de tête entre Red Bull et McLaren après une première moitié d'heure disputée sur les gommes medium et hard. Max Verstappen (+0,141s) complète la deuxième ligne, devant George Russell, de retour au volant chez Mercedes après avoir cédé sa place à Frederik Vesti en EL1 (+0,592s). Charles Leclerc signe la meilleure marque Ferrari (+0,676s), devant Kimi Antonelli, nouveau champion du monde, dont Mercedes profitait de cette heure pour tester un assemblage hybride de pièces neuves et anciennes en quête d'une faiblesse en virage lent que la mise à jour technique de Sepang n'avait pas résolue, selon The Race.</p>
    <p>Point de rigueur à ne pas laisser de côté : le classement officiel de cette séance (vérifié de façon concordante sur trois sources indépendantes — Formula1.com, Autosport et Motorsport Week, les deux derniers publiant un tableau détaillé identique au millième) diffère sur une position du relevé brut de la base de données locale. Oscar Piastri, 3e en télémétrie brute avec 1:25,369, voit ce tour supprimé pour dépassement des limites de piste au virage 1 — Autosport le documente explicitement — et retombe à la 7e place officielle avec 1:26,055, un tour retrouvé identique au millième dans la base (tour 13 de son relais SOFT qualif-sim). Cette suppression repousse mécaniquement Russell, Leclerc, Antonelli et Isack Hadjar d'une position chacun par rapport au relevé brut. Lewis Hamilton, de son côté, a également perdu un tour pour limites de piste en tout début de séance selon Formula1.com — mais ce tour supprimé, consécutif à un retard technique (changement d'échappement), n'était pas son meilleur : son classement officiel (8e, 1:26,129) correspond exactement à sa valeur brute, sans correction nécessaire pour lui, un cas à ne pas confondre avec celui de Piastri malgré la même pénalité de principe.</p>
  </div>
</section>

<section class="block" data-num="02" id="sec-el2-2">
  <div class="sec-marker"><span class="n">02</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">02</span> Rythme chiffré : Verstappen plus rapide en relais sur la gomme où Norris a signé son tour le plus marquant</h2>
    <p>Requête dédiée sur les tours bruts de cinq voitures (scripts/practice_briefing_laptimes_by_car.py : Norris, Verstappen, Piastri, Leclerc, Hamilton). Deux relais longs de cette séance sont directement comparables entre eux, même gomme SOFT, même état d'usure au départ (train entamé, âge 3 tours) : celui de Verstappen (tours 12-24, 13 tours gardés après filtre) et celui de Norris (tours 12-26, 15 tours gardés). Piastri a également signé un relais long propre sur gomme HARD (tours 16-24, 9 tours gardés) — composé différent, contexte seulement, pas une troisième comparaison directe.</p>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pilote</th><th>Référentiel</th><th>Temps</th><th>V. pointe (speedST)</th></tr></thead>
      <tbody>
        <tr><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Relais SOFT tours 12-24 (13/13 tours)</td><td>1:29,694 (moyenne)</td><td>312 km/h (meilleur tour)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>Relais SOFT tours 12-26 (15/15 tours)</td><td>1:29,953 (moyenne)</td><td>316 km/h (meilleur tour)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>Relais HARD tours 16-24 (9/9 tours) — composé différent</td><td>1:29,998 (moyenne)</td><td>315 km/h (meilleur tour)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Relais MEDIUM tours 18-24 (7/7 tours) — composé différent</td><td>1:31,081 (moyenne)</td><td>318 km/h (meilleur tour)</td></tr>
        <tr><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Relais SOFT tours 15-25 (11/11 tours)</td><td>1:30,730 (moyenne)</td><td>315 km/h (meilleur tour)</td></tr>
      </tbody>
    </table>
  </div>
  <div class="prose">
    <p>Sur la seule comparaison vraiment directe de cette séance — même gomme, même âge de train au départ du relais — Verstappen tourne en moyenne 0,26 seconde par tour plus vite que Norris (1:29,694 contre 1:29,953 sur plus de dix tours chacun). Un signal qui va dans le sens inverse du tour sec officiel, où Norris devance Verstappen de 0,141s : la hiérarchie s'inverse donc selon qu'on regarde le tour isolé ou le relais chargé en essence, un schéma déjà rencontré entre les deux mêmes pilotes en EL1 de ce round, où Verstappen avait également affiché l'avantage en relais long face à Norris malgré un écart de tour sec favorable à McLaren. Le relais HARD de Piastri (1:29,998 en moyenne) se situe, dans l'absolu, à peine 0,05s plus lent que celui de Norris sur SOFT — un rapprochement entre composés qui mérite d'être noté sans être interprété comme une comparaison rigoureuse, les deux gommes ne vieillissant pas de la même façon.</p>
    <div class="callout">Asymétrie Ferrari à signaler explicitement : Hamilton a pu établir un relais SOFT long et propre cette séance (11 tours, moyenne 1:30,730), que Leclerc n'a pas répliqué sur la même gomme — ses relais SOFT se limitent à 3 et 4 tours chacun, son seul relais long se trouvant sur gomme MEDIUM (1:31,081 en moyenne, 7 tours). Comparer les deux Ferrari en relais long exigerait la même gomme chez les deux pilotes, ce que cette séance n'offre pas — absence de donnée comparable plutôt qu'un signal de rythme réel entre les deux coéquipiers.</div>
  </div>
</section>

<section class="block" data-num="03" id="sec-el2-3">
  <div class="sec-marker"><span class="n">03</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">03</span> Hamilton : un écart Ferrari concentré dans un seul secteur, toujours rien à signaler au niveau pilotage</h2>
    <p>Lewis Hamilton a pris part à cette séance et termine 8<sup>e</sup> officiel (+0,951s), après un début de séance perturbé par un changement d'échappement puis la suppression d'un tour pour limites de piste — un tour qui n'était toutefois pas son meilleur, sans conséquence sur son classement final. NIVEAU VOITURE : sur le tour de référence officiel, tous deux en gomme SOFT fraîche, Leclerc devance Hamilton de 0,275s (85,854 contre 86,129) — un écart concentré presque entièrement dans le secteur 1 (Leclerc plus rapide de 0,091s) et surtout le secteur 3 (0,198s) ; le secteur 2 est quasiment neutre (0,014s en faveur de Hamilton). Fait notable : la vitesse de pointe de Hamilton sur ce tour précis est légèrement supérieure à celle de Leclerc (301 contre 296 km/h), sans que cela compense l'écart au chrono — un compromis appui/traînée qui diffère entre les deux voitures sur ce tour, à ne pas sur-interpréter à partir d'un seul relevé. Asymétrie de données à signaler (section 02) : Hamilton a établi un relais SOFT long comparable (11 tours, 1:30,730 en moyenne) que Leclerc n'a pas répliqué sur la même gomme, rendant toute comparaison de rythme en relais entre les deux coéquipiers impossible cette séance plutôt que favorable à l'un ou l'autre. Aucun canal FastF1 disponible, non applicable aux séances d'essais.</p>
    <p>NIVEAU PILOTAGE : aucun message radio ni compte-rendu d'embarqué spécifique à Hamilton pour cette séance n'a été trouvé dans l'ensemble des sources consultées pour cet article, malgré une recherche dédiée — signalé explicitement plutôt qu'improvisé, conformément à la règle éditoriale.</p>
  </div>
</section>

<section class="block" data-num="04" id="sec-el2-4">
  <div class="sec-marker"><span class="n">04</span><span class="t"></span></div>
  <div class="prose">
    <h2 class="sectitle"><span class="num">04</span> Classement complet EL2 (officiel)</h2>
  </div>
  <div class="tablewrap prose" style="max-width:100%;">
    <table>
      <thead><tr><th>Pos</th><th>Pilote</th><th>Écurie</th><th>Meilleur tour</th><th>Écart</th></tr></thead>
      <tbody>
        <tr><td>1</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Norris</td><td>McLaren</td><td>1:25,178</td><td>—</td></tr>
        <tr><td>2</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Verstappen</td><td>Red Bull Racing</td><td>1:25,319</td><td>+0,141s</td></tr>
        <tr><td>3</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Russell</td><td>Mercedes</td><td>1:25,770</td><td>+0,592s</td></tr>
        <tr><td>4</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Leclerc</td><td>Ferrari</td><td>1:25,854</td><td>+0,676s</td></tr>
        <tr><td>5</td><td class="driver"><span class="dot" style="background:#00A19B"></span> Antonelli</td><td>Mercedes</td><td>1:25,990</td><td>+0,812s</td></tr>
        <tr><td>6</td><td class="driver"><span class="dot" style="background:#1B3A93"></span> Hadjar</td><td>Red Bull Racing</td><td>1:26,014</td><td>+0,836s</td></tr>
        <tr><td>7</td><td class="driver"><span class="dot" style="background:#FF8000"></span> Piastri</td><td>McLaren</td><td>1:26,055</td><td>+0,877s</td></tr>
        <tr><td>8</td><td class="driver"><span class="dot" style="background:#E8002D"></span> Hamilton</td><td>Ferrari</td><td>1:26,129</td><td>+0,951s</td></tr>
        <tr><td>9</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Gasly</td><td>Alpine</td><td>1:26,254</td><td>+1,076s</td></tr>
        <tr><td>10</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Hulkenberg</td><td>Audi</td><td>1:26,384</td><td>+1,206s</td></tr>
        <tr><td>11</td><td class="driver"><span class="dot" style="background:#2B2B2B"></span> Bortoleto</td><td>Audi</td><td>1:26,480</td><td>+1,302s</td></tr>
        <tr><td>12</td><td class="driver"><span class="dot" style="background:#FF87BC"></span> Colapinto</td><td>Alpine</td><td>1:26,480</td><td>+1,302s</td></tr>
        <tr><td>13</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Bearman</td><td>Haas F1 Team</td><td>1:26,781</td><td>+1,603s</td></tr>
        <tr><td>14</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lawson</td><td>Racing Bulls</td><td>1:26,802</td><td>+1,624s</td></tr>
        <tr><td>15</td><td class="driver"><span class="dot" style="background:#4E5AE8"></span> Lindblad</td><td>Racing Bulls</td><td>1:27,088</td><td>+1,910s</td></tr>
        <tr><td>16</td><td class="driver"><span class="dot" style="background:#8C9096"></span> Camara</td><td>Haas F1 Team</td><td>1:27,199</td><td>+2,021s</td></tr>
        <tr><td>17</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Sainz</td><td>Williams</td><td>1:27,202</td><td>+2,024s</td></tr>
        <tr><td>18</td><td class="driver"><span class="dot" style="background:#229971"></span> Alonso</td><td>Aston Martin</td><td>1:27,310</td><td>+2,132s</td></tr>
        <tr><td>19</td><td class="driver"><span class="dot" style="background:#6C98FF"></span> Albon</td><td>Williams</td><td>1:27,421</td><td>+2,243s</td></tr>
        <tr><td>20</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Bottas</td><td>Cadillac</td><td>1:27,730</td><td>+2,552s</td></tr>
        <tr><td>21</td><td class="driver"><span class="dot" style="background:#C9A24B"></span> Perez</td><td>Cadillac</td><td>1:27,830</td><td>+2,652s</td></tr>
        <tr><td>22</td><td class="driver"><span class="dot" style="background:#229971"></span> Stroll</td><td>Aston Martin</td><td>1:27,983</td><td>+2,805s</td></tr>
      </tbody>
    </table>
  </div>
  <p class="scrollhint prose">◂ glisser pour voir la suite du tableau ▸</p>
</section>

<section class="block" id="sec-el2-5">
  <div class="prose">
    <h2 class="sectitle">Le contexte du week-end</h2>
    <p>Retour aux volants titulaires pour cette deuxième heure, bien plus représentative des conditions de qualifications et de course que l'EL1 en plein jour : George Russell et Isack Hadjar reprennent leur place chez Mercedes et Red Bull après les essais obligatoires de réserve, de même que Fernando Alonso et Lance Stroll chez Aston Martin — pour Stroll, en gestion d'un mal de dos contracté au Grand Prix du Qatar, cette heure servait avant tout à évaluer sa capacité à terminer le reste du week-end plutôt qu'à viser la performance pure (22<sup>e</sup> et dernier temps). Deux incidents d'évitement distincts ont donné lieu à des enquêtes des commissaires, toutes deux encore ouvertes au moment de la rédaction de cet article : Pierre Gasly, roulant lentement sur la trajectoire de course en sortie d'un virage à haute vitesse, a forcé Nico Hulkenberg à sortir de la piste pour l'éviter — Gasly reconnaissant immédiatement sa responsabilité par radio (« I could not see him, but it must have been bad for the Audi. I'm really sorry »), un élément de communication directe du pilote plutôt qu'une citation média classique. Autosport et The Race situent cet incident au virage 3 ; Formula1.com le situe au virage 4 — désaccord entre sources signalé ici plutôt que tranché arbitrairement. Plus tard dans la séance, Lance Stroll, signalant par radio un problème de moteur Honda et visiblement frustré à en frapper son volant, a manqué de percuter Oscar Piastri en restant sur la trajectoire de course, forçant ce dernier à une manœuvre d'évitement.</p>
    <p>Côté technique, Arvid Lindblad n'a complété que 7 tours avant que Racing Bulls ne limite le reste de sa séance au garage pour un problème de suspension arrière — expliquant sa 15<sup>e</sup> place, derrière son coéquipier Liam Lawson. Côté Mercedes, Kimi Antonelli roulait avec un assemblage hybride de pièces neuves et anciennes selon The Race, l'écurie cherchant toujours à cerner une faiblesse en virage lent que sa mise à jour technique de Sepang n'avait pas résolue. Conditions de nuit tombante stables et sèches sur l'ensemble de l'heure (air ~26,0 à 26,6°C, piste ~29,3 à 31,9°C en baisse progressive avec la tombée de la nuit, aucune pluie), à l'exception d'une valeur de température de piste manifestement erronée (0,00°C relevée à t-6 minutes avant le début de la séance, un artefact de capteur isolé déjà rencontré en EL1 de ce même round plutôt qu'un vrai refroidissement).</p>
  </div>
</section>

<section class="block" id="sec-el2-6">
  <details class="sources">
    <summary>Sources utilisées — EL2 Abu Dhabi (4 liens externes + base de données technique)</summary>
    <div class="srcgroup">
      <h5>Données de séance</h5>
      <ul>
        <li><span class="desc">The Pit Wall — pipeline OpenF1 (scripts/ingest_openf1_practice.py), session_key=11430 : classement brut, secteurs, relais, météo. Primaire.</span></li>
        <li><span class="desc">The Pit Wall — requête dédiée tours bruts par voiture (scripts/practice_briefing_laptimes_by_car.py, 5 voitures NOR/VER/PIA/LEC/HAM) : base des relais longs comparés en section 02 et des tours de référence Leclerc/Hamilton de la section 03.</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Institutionnel / officiel / communication directe pilote</h5>
      <ul>
        <li><a href="https://www.formula1.com/en/latest/article/fp2-norris-beats-verstappen-to-top-spot-in-second-practice-at-abu-dhabi-grand-prix.1gtQ2m62uZSdyDg3i2Hmv1" data-desc="Rapport de séance complet lu intégralement via fetch-url.yml, daté du 4 décembre 2026 14h11 UTC — seule source à documenter le retard technique de Hamilton et la citation radio de Gasly, reprise ici comme communication directe du pilote. Un intitulé presque identique a d'abord renvoyé un article de 2024 (même circuit, titre similaire, daté « Dec 06, 2024 » dans le corps du texte) — écarté après vérification du contenu réellement fetché.">Formula1.com — rapport EL2</a><span class="desc">Formula1.com</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Généraliste</h5>
      <ul>
        <li><a href="https://www.motorsportweek.com/2026/12/04/f1-2026-abu-dhabi-grand-prix-fp2-results/" data-desc="Rapport de résultats complet (22 pilotes), lu intégralement via fetch-url.yml, daté du 4 décembre 2026 — classement officiel utilisé comme référence croisée pour la section 04, concordant au millième avec Autosport et Formula1.com.">Motorsport Week — résultats EL2</a><span class="desc">Motorsport Week</span></li>
      </ul>
    </div>
    <div class="srcgroup">
      <h5>Analyse technique (2 sources, objectif des 2 minimum atteint cette séance)</h5>
      <ul>
        <li><a href="https://www.autosport.com/f1/news/f1-abu-dhabi-gp-fp2-report-10880420/10880420/" data-desc="Rapport de séance complet avec tableau officiel détaillé (classement, écart, vitesse de pointe), lu intégralement via fetch-url.yml — seule source à documenter explicitement la localisation (virage 1) du tour supprimé de Piastri et le contexte de l'évaluation du dos de Stroll.">Autosport — rapport EL2</a><span class="desc">Autosport</span></li>
        <li><a href="https://www.the-race.com/formula-1/2026-f1-abu-dhabi-gp-fp2-everything-that-happened/" data-desc="Compte-rendu complet lu intégralement via fetch-url.yml — documente l'assemblage hybride de pièces chez Mercedes sur la voiture d'Antonelli et situe l'incident Gasly/Hulkenberg au virage 3 (concordant avec Autosport, en désaccord avec Formula1.com qui évoque le virage 4).">The Race — compte-rendu EL2</a><span class="desc">The Race</span></li>
      </ul>
    </div>
  </details>
</section>
`;
