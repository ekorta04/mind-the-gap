/* ==========================================================================
   MIND THE GAP · CONTENIDO AMPLIADO
   Se carga después de data.js y añade contenido a BANK.
   Aquí van las mejoras de cada iteración (más fácil de revisar que data.js).
   ========================================================================== */

/* ---------- Work English: project management & industrial maintenance ---------- */
BANK.work = [
  {t:"to touch base", m:"to make brief contact to update each other", d:["to start a project from zero","to visit a construction site","to reduce the budget"], ex:"Let's touch base on Thursday once the inspection report is in."},
  {t:"to chase (someone) up", m:"to remind someone to do what they promised", d:["to dismiss someone","to promote someone quickly","to argue with a supplier"], ex:"Could you chase up the supplier about the replacement valves?"},
  {t:"a bottleneck", m:"a point where work slows everything down", d:["a broken pipe","a type of contract","an extra payment"], ex:"Approvals from head office have become the real bottleneck."},
  {t:"lead time", m:"time between ordering something and receiving it", d:["the time a meeting lasts","the hours a manager works","the deadline for a tender"], ex:"The lead time on that compressor is twelve weeks, so order it now."},
  {t:"scope creep", m:"gradual, uncontrolled growth of a project's requirements", d:["a delay caused by weather","a reduction in staff","a safety incident"], ex:"Every 'small extra' from the client is scope creep unless we price it."},
  {t:"a change order", m:"a formal, priced change to the agreed work", d:["a new employee contract","an urgent purchase","a complaint form"], ex:"We'll need a change order before we install the extra detectors."},
  {t:"to sign off (on) something", m:"to give formal approval", d:["to cancel something","to leave a job","to delay a payment"], ex:"The client has signed off on the maintenance plan for next year."},
  {t:"planned shutdown", m:"a scheduled stop of a plant for maintenance", d:["an unexpected power cut","a strike","a closing-down sale"], ex:"All compressor overhauls are scheduled for the August planned shutdown."},
  {t:"downtime", m:"time when equipment is not working", d:["a quiet period at the weekend","a lunch break","a fall in share prices"], ex:"Our goal is to cut unplanned downtime by a third."},
  {t:"preventive maintenance", m:"routine work done before anything fails", d:["repairs after a breakdown","cleaning the offices","buying new machines"], ex:"Preventive maintenance is cheaper than a weekend call-out."},
  {t:"a call-out", m:"a visit by a technician to fix an urgent fault", d:["a public announcement","a job advert","a formal warning"], ex:"We had three call-outs last night for the same fire panel."},
  {t:"a snag list", m:"a list of small defects still to be fixed", d:["a list of suppliers","a shopping list for tools","a list of overdue invoices"], ex:"We can't hand over the building until the snag list is closed out."},
  {t:"to close out", m:"to finish completely, including the paperwork", d:["to lock a building","to refuse an offer","to sack a contractor"], ex:"Let's close out the remaining actions before the audit."},
  {t:"a site walk", m:"an inspection tour of a site with others", d:["a strike outside the office","a fitness challenge","a route for deliveries"], ex:"I've arranged a site walk with the client at nine."},
  {t:"permit to work", m:"written authorisation for hazardous work", d:["a residence permit","a parking licence","a building licence"], ex:"Nobody touches the switchgear without a permit to work."},
  {t:"lockout/tagout (LOTO)", m:"isolating energy sources before maintenance", d:["locking the office at night","tagging photos on social media","a lunch rota"], ex:"Apply lockout/tagout before opening the panel."},
  {t:"a near miss", m:"an incident that could have caused harm but didn't", d:["a missed deadline","a lost tender","a small accident"], ex:"Please report every near miss — that's how we prevent the real ones."},
  {t:"to flag (something) up", m:"to draw attention to a possible problem", d:["to celebrate","to hide something","to approve a budget"], ex:"I just wanted to flag up a possible clash with the electrical team."},
  {t:"to be on track", m:"to progress as planned", d:["to be travelling by train","to be late","to be on holiday"], ex:"Despite the delay, we're still on track for handover in May."},
  {t:"to fall behind (schedule)", m:"to make less progress than planned", d:["to win a contract","to stay in the office","to lose money"], ex:"We fell behind schedule when the cabling arrived damaged."},
  {t:"to get the go-ahead", m:"to receive permission to start", d:["to be dismissed","to receive a fine","to lose a client"], ex:"Once we get the go-ahead, we can mobilise within a week."},
  {t:"a handover", m:"formally passing work or a site to someone else", d:["a tip for a waiter","a bribe","a refund"], ex:"The handover pack includes all as-built drawings and test certificates."},
  {t:"as-built drawings", m:"drawings showing how something was actually installed", d:["sketches for a tender","architectural renderings","drafts not yet approved"], ex:"Please update the as-built drawings before commissioning."},
  {t:"commissioning", m:"testing a new installation to prove it works", d:["paying a sales commission","hiring staff","ordering materials"], ex:"Commissioning of the sprinkler system is booked for next week."},
  {t:"to be up to code", m:"to comply with current regulations", d:["to be programmed correctly","to be expensive","to be well designed"], ex:"Half the emergency lighting isn't up to code."},
  {t:"a ballpark figure", m:"a rough estimate", d:["the final price","a sports budget","a bonus"], ex:"Can you give me a ballpark figure for replacing the chillers?"},
  {t:"to go over budget", m:"to spend more than planned", d:["to save money","to get a new budget","to cancel a project"], ex:"We went over budget on labour because of overtime."},
  {t:"a stakeholder", m:"someone affected by or interested in a project", d:["a shareholder only","a site worker","a competitor"], ex:"Keep the facilities team in the loop — they're a key stakeholder."},
  {t:"to keep (someone) in the loop", m:"to keep someone informed", d:["to exclude someone","to give someone extra work","to train someone"], ex:"Please keep me in the loop on the insurance inspection."},
  {t:"to escalate (an issue)", m:"to pass a problem to a higher level", d:["to solve a problem alone","to ignore an issue","to climb stairs"], ex:"If the supplier doesn't respond by Friday, I'll escalate it."},
  {t:"a root cause", m:"the underlying reason why something happened", d:["the first symptom","the person responsible","the main cost"], ex:"Replacing the fuse is a quick fix; we still need the root cause."},
  {t:"a quick fix", m:"a fast but temporary solution", d:["a permanent repair","a broken tool","a cheap supplier"], ex:"Taping the duct is a quick fix, not a solution."},
  {t:"to troubleshoot", m:"to find and fix the cause of a fault", d:["to cause trouble","to fire a gun","to plan a project"], ex:"The technician is troubleshooting the compressor's pressure drop."},
  {t:"a service level agreement (SLA)", m:"a contract defining response times and standards", d:["a salary agreement","a sales target","a lease"], ex:"Under the SLA, we must respond to critical faults within four hours."},
  {t:"liquidated damages", m:"a pre-agreed penalty for late completion", d:["damaged stock sold cheaply","insurance payouts","water damage"], ex:"Every week of delay triggers liquidated damages under the contract."},
  {t:"a tender", m:"a formal offer to do work at a stated price", d:["a soft piece of meat","a delivery van","a bank loan"], ex:"We submitted our tender for the hospital maintenance contract."},
  {t:"to subcontract", m:"to pay another company to do part of the work", d:["to break a contract","to sign a contract twice","to lower a contract value"], ex:"We subcontract the fire suppression testing to a specialist."},
  {t:"to have a lot on one's plate", m:"to be very busy", d:["to eat too much","to have a big office","to be rich"], ex:"I know you've got a lot on your plate, but this one's urgent."},
  {t:"to circle back", m:"to return to a topic later", d:["to drive round a roundabout","to repeat a mistake","to leave early"], ex:"Let's circle back to the budget once we have the quotes."},
  {t:"a heads-up", m:"advance warning", d:["a promotion","a type of helmet","a quick meeting"], ex:"Just a heads-up: the fire alarm test is at ten tomorrow."}
];

/* ---------- More idioms & phrasal verbs (meetings, opinion, British usage) ---------- */
BANK.idioms = BANK.idioms.concat([
  {t:"to play it by ear", m:"to decide as things develop", d:["to learn music","to listen carefully","to follow strict rules"], ex:"We don't know when the parts will arrive, so let's play it by ear."},
  {t:"to bite the bullet", m:"to accept something unpleasant and do it", d:["to make a hasty decision","to get angry","to be lucky"], ex:"We'll have to bite the bullet and replace the whole system."},
  {t:"a can of worms", m:"a situation that creates many new problems", d:["a fishing trip","a cheap meal","a messy desk"], ex:"Reopening the contract would open a can of worms."},
  {t:"to throw someone under the bus", m:"to blame someone else to protect yourself", d:["to help someone in trouble","to fire someone politely","to give someone a lift"], ex:"He threw the subcontractor under the bus in front of the client."},
  {t:"in the pipeline", m:"being planned or developed", d:["blocked","finished","in the water supply"], ex:"We've got two new contracts in the pipeline."},
  {t:"to go the extra mile", m:"to make more effort than expected", d:["to travel further","to work less","to take a long holiday"], ex:"The night shift really went the extra mile to restore power."},
  {t:"to put out fires", m:"to deal with urgent problems constantly", d:["to work as a firefighter","to save energy","to calm someone down"], ex:"I spent the whole week putting out fires instead of planning."},
  {t:"a steep learning curve", m:"a lot to learn very quickly", d:["a difficult hill","a falling price","a slow career"], ex:"Starting as a project manager is a steep learning curve."},
  {t:"to hit the ground running", m:"to start something quickly and effectively", d:["to fall over","to start slowly","to run a marathon"], ex:"With your plant experience, you'll hit the ground running."},
  {t:"to keep someone posted", m:"to keep someone updated", d:["to send someone letters","to give someone a job","to keep someone waiting"], ex:"I'll keep you posted on the inspection."},
  {t:"to be swamped", m:"to have too much work", d:["to be flooded with water","to be relaxed","to be fired"], ex:"Sorry for the late reply — I've been swamped this week."},
  {t:"to take something on board", m:"to accept and consider an idea or suggestion", d:["to load a ship","to reject an idea","to hire someone"], ex:"Thanks for the feedback — I'll take it on board."},
  {t:"to sit on the fence", m:"to avoid choosing a side", d:["to rest outside","to watch a match","to be undecided about a job"], ex:"You can't sit on the fence forever; we need a recommendation."},
  {t:"spot on", m:"exactly right", d:["slightly wrong","dirty","late"], ex:"Your estimate was spot on — eleven days exactly."},
  {t:"a cock-up", m:"a stupid mistake (informal British)", d:["a celebration","a promotion","a small bird"], ex:"There was a cock-up with the delivery address."}
]);

/* ---------- Spelling: work vocabulary ---------- */
BANK.spell = BANK.spell.concat([
  {w:"maintenance", s:"The maintenance contract is renewed every year.", tip:"main-TEN-ance: not 'maintainance'."},
  {w:"commissioning", s:"Commissioning starts once the cables are tested.", tip:"Double m, double s."},
  {w:"compressor", s:"The compressor tripped twice last night.", tip:"Double s, ends in -or."},
  {w:"sprinkler", s:"The sprinkler heads must be checked annually.", tip:"sprink-LER."},
  {w:"schedule", s:"We're two days behind schedule.", tip:"sch-, like 'school' (British: SHED-yool)."},
  {w:"liaise", s:"I'll liaise with the client's facilities team.", tip:"Two i's: li-AISE."},
  {w:"inspector", s:"The fire inspector arrives at nine.", tip:"-or, not -er."},
  {w:"guarantee", s:"The pump is still under guarantee.", tip:"gu-A-ran-tee."},
  {w:"occurrence", s:"Power cuts are a rare occurrence here.", tip:"Double c, double r, -ence."},
  {w:"procurement", s:"Procurement approved the purchase order.", tip:"pro-CURE-ment."},
  {w:"subcontractor", s:"The subcontractor is responsible for testing.", tip:"sub + contract + or."},
  {w:"acknowledgement", s:"Please send an acknowledgement of receipt.", tip:"British: keep the 'e' after 'g'."},
  {w:"licence", s:"Do you have a valid licence for this work?", tip:"Noun 'licence', verb 'license' (British)."},
  {w:"programme", s:"The training programme lasts six weeks.", tip:"British: programme (but computer 'program')."},
  {w:"centre", s:"The data centre needs a new cooling system.", tip:"British: -re."},
  {w:"organisation", s:"Our organisation employs 3,000 technicians.", tip:"British spelling uses -s- (also -z- accepted)."},
  {w:"budget", s:"We're still within budget.", tip:"bud-GET: d before g."},
  {w:"feasible", s:"A two-week deadline isn't feasible.", tip:"-ible, not -able."},
  {w:"privilege", s:"It's a privilege to lead this team.", tip:"No 'd': privi-LEGE."},
  {w:"questionnaire", s:"Please fill in the safety questionnaire.", tip:"Double n, ends -aire."}
]);

/* ---------- Reading: more articles on the learner's interests ---------- */
BANK.reading = BANK.reading.concat([
 {id:"r-predictive", topic:"Engineering", title:"Listening to Machines Before They Break", mins:4,
  body:`For most of the twentieth century, industrial maintenance followed a simple rule: fix it when it breaks, or replace it on a fixed date whether it needs it or not. Both approaches are expensive. The first leads to unplanned downtime, emergency call-outs and, occasionally, dangerous failures. The second means throwing away components that might have run perfectly well for years.

Predictive maintenance promises a third way. Instead of guessing, engineers monitor the condition of equipment continuously. Vibration sensors pick up the tiny changes that occur when a bearing begins to wear. Thermal cameras reveal electrical connections that are running hotter than they should. In compressed-air systems, ultrasonic detectors can locate leaks that are inaudible to the human ear — leaks which, across a large factory, can quietly waste a significant share of the energy bill.

The data is only useful, however, if someone acts on it. Many organisations have invested heavily in sensors and dashboards, only to discover that nobody has the time, or the authority, to respond to the alerts. A warning that a pump is likely to fail within three weeks is worthless if ordering a replacement takes six. In other words, the real challenge is rarely technical; it is organisational.

Successful teams therefore start small. Rather than wiring up an entire plant, they choose a handful of critical assets — the ones whose failure would halt production or compromise safety — and build a reliable process around them: who reviews the data, what thresholds trigger action, and how quickly spare parts can be obtained. Only once that routine is working do they scale up.

There is a human dimension, too. Experienced technicians often resent being told what to do by an algorithm, particularly when their instincts have served them well for decades. The most effective managers involve them from the outset, treating the sensors as a tool that sharpens their judgement rather than one that replaces it. After all, the best early-warning system on many sites is still a veteran who notices that a motor "doesn't sound right".`,
  gloss:{"downtime":"tiempo de inactividad","bearing":"rodamiento","inaudible":"inaudible","dashboards":"paneles de control","thresholds":"umbrales","halt":"detener","resent":"tomarse a mal, molestar","from the outset":"desde el principio","sharpens":"afina, mejora","veteran":"veterano"},
  q:[
   {q:"What is the main problem with replacing parts on a fixed date?", o:["It causes dangerous failures","Parts that still work are thrown away","It requires too many sensors","It is illegal in many countries"], a:1},
   {q:"According to the writer, the biggest obstacle to predictive maintenance is…", o:["the cost of sensors","organisational, not technical","the lack of data","the accuracy of algorithms"], a:1},
   {q:"How do successful teams usually begin?", o:["By monitoring the whole plant at once","By focusing on a few critical assets","By replacing experienced technicians","By buying more spare parts"], a:1},
   {q:"What does the final paragraph suggest?", o:["Algorithms are better than people","Technicians should be ignored","Human experience remains valuable alongside technology","Sensors are too noisy to be useful"], a:2}
  ]},
 {id:"r-f1-pitwall", topic:"Sport", title:"The Engineers Who Win Races From the Pit Wall", mins:4,
  body:`When a Formula One driver crosses the line first, the cameras focus on the helmet, the champagne and the podium. Yet many races are decided not on the track but on the pit wall, by engineers staring at screens and making split-second decisions with incomplete information.

Take the humble pit stop. A modern team can change four tyres in little more than two seconds, but the real question is not how fast to stop, but when. Stop too early and the driver may run out of grip before the end of the race; stop too late and a rival who pitted earlier may emerge ahead on fresher tyres — a manoeuvre known as the undercut. Strategists run thousands of simulations before the weekend, yet a single safety car can render all of them obsolete in an instant.

What makes the job so demanding is that every decision is a trade-off between competing risks. Data on tyre wear, fuel load, weather radar and rivals' lap times flows in continuously, and the strategist must weigh it against the driver's own feedback, which is often blunt and occasionally contradictory. A driver shouting that the tyres are "gone" may be right, or may simply be frustrated after a slow lap.

Crucially, the best teams accept that they will sometimes get it wrong. After every race, decisions are reviewed without assigning blame: what did we know at the time, what did we assume, and what would we do differently? This culture of honest debriefing is one reason why lessons from Formula One are increasingly borrowed by hospitals, airlines and engineering firms.

For anyone managing complex projects, the parallels are striking. Plans are essential, but no plan survives first contact with reality. What matters is having good information, clear roles, and the confidence to change course quickly when circumstances demand it.`,
  gloss:{"pit wall":"muro de boxes","split-second":"en una fracción de segundo","grip":"agarre","emerge":"salir, aparecer","undercut":"undercut (adelantar parando antes)","render obsolete":"dejar obsoleto","trade-off":"compromiso, equilibrio entre opciones","blunt":"directo, brusco","debriefing":"análisis posterior","striking":"llamativo"},
  q:[
   {q:"According to the article, the key decision about pit stops is…", o:["how quickly to change tyres","when to stop","which driver stops first","how much fuel to add"], a:1},
   {q:"What is 'the undercut'?", o:["Stopping later to save tyres","Overtaking a rival by pitting earlier on fresher tyres","A shortcut on the track","A penalty for unsafe release"], a:1},
   {q:"Why is the driver's feedback not always reliable?", o:["Drivers cannot see the tyres","The radio often fails","Emotion can colour what they say","Drivers are not allowed to give opinions"], a:2},
   {q:"What lesson does the writer draw for project managers?", o:["Avoid making plans","Always trust the data over people","Be ready to adapt the plan using good information","Copy hospitals and airlines"], a:2}
  ]},
 {id:"r-megaproject", topic:"Project management", title:"What a Railway Under London Teaches About Megaprojects", mins:5,
  body:`When London's Elizabeth line finally opened in 2022, passengers were struck by its spacious stations and quiet, air-conditioned trains. Few of them would have guessed that the project had been one of the most troubled in recent British history: more than three years late and several billion pounds over its original budget.

The tunnelling itself was a triumph. Giant boring machines carved more than forty kilometres of new tunnels beneath one of the most crowded cities on Earth, threading between Tube lines, sewers and foundations, sometimes with only a metre or so to spare. The problems came later, and they were far less visible. Integrating the signalling software with three different train-control systems proved fiendishly complex, and testing took far longer than anyone had planned.

Investigations afterwards pointed to a familiar pattern. Leadership had been reluctant to report bad news, partly because a fixed opening date had become a matter of public prestige. Progress was measured by how much had been built rather than by how much had been tested and handed over. As a result, the schedule looked healthy until very late, when it suddenly collapsed.

Several lessons have since been taken on board by the industry. Systems integration must be planned from the start rather than treated as the final step. Contingency should be realistic, not decorative. And perhaps most importantly, organisations need a culture in which raising a problem early is rewarded, not punished.

None of this diminishes what was achieved. The line now carries more than 250 million journeys a year and has reshaped how people move across the capital. But for project managers, its story is a reminder that the hardest part of a megaproject is often not the engineering. It is telling the truth about where you really are.`,
  gloss:{"troubled":"problemático","boring machines":"tuneladoras","threading":"abriéndose paso","to spare":"de margen","fiendishly":"endiabladamente","reluctant":"reacio","prestige":"prestigio","handed over":"entregado","contingency":"contingencia, margen","decorative":"decorativo, de adorno"},
  q:[
   {q:"Which part of the project does the writer describe as a success?", o:["The signalling","The tunnelling","The testing","The budget"], a:1},
   {q:"Why did the schedule look healthy until late on?", o:["Progress was measured by construction rather than testing and handover","The software was finished early","Passengers were happy","The budget was increased"], a:0},
   {q:"What does 'contingency should be realistic, not decorative' mean?", o:["Margins should be large enough to actually absorb problems","Projects should look attractive","Budgets should be secret","Designs should be simple"], a:0},
   {q:"What is the writer's main point?", o:["The Elizabeth line was a failure","Megaprojects should be avoided","Honest reporting is as important as engineering","Tunnelling is the hardest part of any project"], a:2}
  ]}
]);

/* ---------- Listening: more scripts on work situations ---------- */
BANK.listening = BANK.listening.concat([
 {id:"l-sitewalk", topic:"Project management", title:"Site walk: the fire panel faults", lines:[
  ["A","Morning. Thanks for coming down at such short notice. I'll be honest, we're not happy with how many false alarms we've had this month."],
  ["B","Completely understood. We've had a look at the logs, and most of them trace back to two detectors in the loading bay."],
  ["A","The loading bay? Why there?"],
  ["B","It's the diesel fumes from the forklifts. Those are optical smoke detectors, and they're picking up the exhaust. The fix is to swap them for heat detectors in that zone."],
  ["A","Right. And is that covered under the maintenance contract, or is it an extra?"],
  ["B","Strictly speaking, it's a design change, so it would need a small change order. But I'll get you a quote by Wednesday, and we can do the swap during the planned shutdown so there's no disruption."],
  ["A","That works. Just make sure the insurers are kept in the loop — they'll want the paperwork."]],
  q:[
   {q:"What is the client unhappy about?", o:["The price of the contract","Repeated false alarms","A late delivery","A safety accident"], a:1},
   {q:"What is causing the problem?", o:["Old wiring","Diesel fumes from forklifts","Dust from building work","A software bug"], a:1},
   {q:"What solution does the contractor propose?", o:["Moving the loading bay","Replacing the detectors with heat detectors","Switching the alarm off","Buying electric forklifts"], a:1},
   {q:"When will the work be done?", o:["Today","On Wednesday","During the planned shutdown","Next year"], a:2}],
  dict:["Most of them trace back to two detectors in the loading bay.","Strictly speaking, it's a design change, so it would need a small change order."]},
 {id:"l-supplier", topic:"Business & finance", title:"Phone call: the compressor is late", lines:[
  ["A","Hi, it's Alex from the maintenance team. I'm calling about the compressor we ordered — it was due last Friday."],
  ["B","Ah, yes. I'm really sorry about that. Our manufacturer has had a problem with one of the motor components, and the whole batch has been held back."],
  ["A","I see. The thing is, we've got a backup unit running at the moment, and if that one goes, the whole production line stops. Can you give me a realistic date?"],
  ["B","I can't promise anything before the twentieth, I'm afraid. What I can do is send you a rental unit in the meantime, free of charge."],
  ["A","That would help a lot. Could you put that in writing, including the delivery date for the rental?"],
  ["B","Of course. I'll email you this afternoon and copy in your purchasing manager."],
  ["A","Great, thanks. I'll hold you to that."]],
  q:[
   {q:"Why is the compressor late?", o:["It was sent to the wrong address","There is a problem with a motor component","The order was never placed","The invoice wasn't paid"], a:1},
   {q:"Why is the delay a serious risk?", o:["The backup unit is running and could fail","The client wants a refund","The warranty has expired","The factory is closing"], a:0},
   {q:"What does the supplier offer?", o:["A discount","A free rental unit","A different model","A refund"], a:1},
   {q:"What does 'I'll hold you to that' mean?", o:["I'll wait on the line","I expect you to keep your promise","I'll call you back","I don't believe you"], a:1}],
  dict:["The whole batch has been held back.","Could you put that in writing, including the delivery date?"]},
 {id:"l-pitwall", topic:"Sport", title:"Team radio: to pit or not to pit", lines:[
  ["A","Box this lap, box this lap. We're going for the undercut on car sixteen."],
  ["B","Are you sure? The tyres still feel decent. I could do another three or four laps."],
  ["A","Understood, but the gap is two point one seconds and we think the new tyres are worth at least a second a lap. If we wait, we lose the position."],
  ["B","Copy. What about the rain? It's spitting in sector two."],
  ["A","Radar shows it should clear in ten minutes. We'll stay on slicks. Push hard on the out-lap, that's where we win it."],
  ["B","Okay, boxing."]],
  q:[
   {q:"What does the engineer want the driver to do?", o:["Slow down","Come into the pits this lap","Overtake car sixteen on track","Change to wet tyres"], a:1},
   {q:"How does the driver feel about the tyres?", o:["They're completely worn","They still feel reasonably good","They're too cold","They've got a puncture"], a:1},
   {q:"What does the radar suggest?", o:["Heavy rain is coming","The rain will stop soon","The race will be stopped","It's dry everywhere"], a:1},
   {q:"Why is the out-lap important?", o:["It's where the position can be gained","It's the last lap","Overtaking is banned","The car has more fuel"], a:0}],
  dict:["We're going for the undercut on car sixteen.","Push hard on the out-lap, that's where we win it."]}
]);

/* ---------- Writing: work tasks ---------- */
BANK.writing = BANK.writing.concat([
 {id:"w-email-shutdown", type:"Formal email", level:"C1", words:"180–220", prompt:"You are the project manager for a maintenance contractor. Write an email to a client's facilities manager explaining that the annual electrical inspection requires a four-hour power shutdown next month. Explain why it is necessary, propose two possible dates, describe how disruption will be minimised and ask for confirmation."},
 {id:"w-report-incident", type:"Report", level:"C1", words:"220–260", prompt:"A near miss occurred on one of your sites when a technician started work on a compressed-air line that had not been isolated. Write a report for your operations director describing what happened, the root causes, the immediate actions taken and your recommendations to prevent it from happening again."},
 {id:"w-proposal-predictive", type:"Proposal", level:"C2", words:"280–320", prompt:"Your company is considering introducing predictive maintenance for its biggest client. Write a proposal for senior management outlining the potential benefits, the main risks and costs, and a phased plan for a pilot project."}
]);

/* ---------- Speaking ---------- */
BANK.speak = {
  // Shadowing: listen, repeat, compare. Natural meeting & site English.
  shadow:[
    {s:"Could you bear with me for a moment while I pull up the figures?", f:"bear with me · pull up"},
    {s:"I'd like to push back a little on that, if I may.", f:"push back · if I may"},
    {s:"Just to recap, we've agreed to bring the inspection forward to Tuesday.", f:"recap · bring forward"},
    {s:"To be fair, the delay wasn't entirely down to the supplier.", f:"to be fair · down to"},
    {s:"We're looking at roughly three weeks, give or take.", f:"give or take"},
    {s:"I'll get back to you by the end of the day with a firm answer.", f:"get back to you"},
    {s:"That's a fair point, but I'm not entirely convinced it'll work on site.", f:"fair point · not entirely convinced"},
    {s:"Could we park that for now and come back to it at the end?", f:"park that"},
    {s:"Sorry, I didn't quite catch that. Could you say it again?", f:"didn't quite catch that"},
    {s:"The thing is, we can't afford another unplanned shutdown this quarter.", f:"the thing is"},
    {s:"If it's alright with everyone, I'll take the lead on this one.", f:"take the lead"},
    {s:"With hindsight, we should have flagged it much earlier.", f:"with hindsight · flagged"},
    {s:"It's not ideal, but it's the best option we've got.", f:"not ideal"},
    {s:"Let me play devil's advocate for a second.", f:"devil's advocate"},
    {s:"We'll need to have a word with the fire safety officer before we go ahead.", f:"have a word · go ahead"},
    {s:"I'm afraid that's non-negotiable from a safety point of view.", f:"non-negotiable"},
    {s:"Thanks for bearing with us — we're nearly there.", f:"nearly there"},
    {s:"In a nutshell, the compressor is undersized for the new line.", f:"in a nutshell"},
    {s:"It's a bit of a grey area, so let's check the contract.", f:"grey area"},
    {s:"Whereabouts in the building is the main distribution board?", f:"whereabouts"},
    {s:"I reckon we could have it up and running by Thursday.", f:"I reckon · up and running"},
    {s:"Could you walk me through what happened on Friday night?", f:"walk me through"},
    {s:"That rings a bell — wasn't it the same fault last winter?", f:"rings a bell"},
    {s:"I'd rather over-communicate than leave the client in the dark.", f:"in the dark"}
  ],
  // Open speaking: Cambridge-style and work scenarios (answer 60–90 s).
  prompts:[
    {id:"sp-intro", part:"Interview", level:"C1", q:"Tell me about your job. What do you enjoy most about it, and what do you find challenging?"},
    {id:"sp-delay", part:"Work scenario", level:"C1", q:"A client is angry because a repair is two weeks late. Explain the reason for the delay, apologise without blaming anyone, and propose a solution."},
    {id:"sp-standup", part:"Work scenario", level:"C1", q:"Give a two-minute update at a Monday meeting: what your team did last week, what's planned this week, and one risk you want to flag."},
    {id:"sp-remote", part:"Long turn", level:"C1", q:"Some people say engineers and project managers can work perfectly well from home. To what extent do you agree?"},
    {id:"sp-f1", part:"Long turn", level:"C1", q:"What can business learn from elite sport, such as Formula One or football? Give concrete examples."},
    {id:"sp-safety", part:"Work scenario", level:"C1", q:"Explain to a new technician why permits to work and lockout/tagout are essential, and what could happen if they are skipped."},
    {id:"sp-abroad", part:"Discussion", level:"C2", q:"Would you consider working abroad? Discuss the professional and personal advantages and drawbacks."},
    {id:"sp-ai", part:"Discussion", level:"C2", q:"How do you think artificial intelligence will change maintenance and project management over the next ten years?"},
    {id:"sp-money", part:"Discussion", level:"C1", q:"Is it better to save and invest from a young age, or to enjoy your money while you are young? Justify your view."},
    {id:"sp-failure", part:"Interview", level:"C1", q:"Describe a project or task that didn't go to plan. What happened, and what did you learn?"},
    {id:"sp-negotiate", part:"Work scenario", level:"C2", q:"A client asks for extra work 'for free' that is outside the contract. Politely refuse, explain why, and offer an alternative."},
    {id:"sp-interview", part:"Interview", level:"C2", q:"Job interview: why should we hire you as a project manager for our European operations?"}
  ]
};

/* ---------- More real British audio & video (links) ---------- */
BANK.links = BANK.links.concat([
  {t:"BBC Radio 4 — The Bottom Line", d:"Business leaders discuss real management problems. Excellent for meeting English.", u:"https://www.bbc.co.uk/programmes/b006sz6t"},
  {t:"Institution of Mechanical Engineers — podcasts & videos", d:"British engineers talking about real projects.", u:"https://www.imeche.org/news"},
  {t:"F1 TV / Formula 1 on YouTube", d:"Team radio and technical analysis — British commentators at native speed.", u:"https://www.youtube.com/@Formula1"}
]);

/* ---------- Sources & further reading ----------
   Los artículos son textos originales escritos para la app (no copiados).
   Aquí están las fuentes de los datos que citan, para comprobarlos o leer más. */
BANK.sources = {
  "r-bridge":[
    {t:"Newland (2003), 'Pedestrian excitation of bridges — recent results', Univ. of Cambridge (PDF)", u:"https://iiav.org/ijav/content/volumes/8_2003_710551272264886/vol_1/385_firstpage_196081286806609.pdf"},
    {t:"ENR — New explanation for London's wobbling Millennium Bridge", u:"https://enr.com/articles/53233-new-explanation-given-for-londons-wobbling-millennium-bridge-after-two-decades"},
    {t:"Wikipedia — Millennium Bridge, London (overview and references)", u:"https://en.wikipedia.org/wiki/Millennium_Bridge,_London"}],
  "r-planning":[
    {t:"PMI — Planning for the planning fallacy (Kahneman & Tversky 1979; Flyvbjerg)", u:"https://www.pmi.org/learning/library/planning-fallacy-causes-solutions-project-expectations-6374"},
    {t:"Cranfield — Reference class forecasting: promises, problems and a research agenda (PDF)", u:"https://dspace.lib.cranfield.ac.uk/server/api/core/bitstreams/076d9c29-659d-4bfd-9b1b-e0019ea9ad20/content"},
    {t:"Klein, G. (2007) 'Performing a Project Premortem', Harvard Business Review 85(9) — via Wikipedia", u:"https://www.Wikipedia.org/wiki/Premortem"},
    {t:"Hofstadter's Law: D. Hofstadter, Gödel, Escher, Bach (1979) — book"}],
  "r-habits":[
    {t:"Gollwitzer, P. M. (1999) 'Implementation intentions: Strong effects of simple plans', American Psychologist 54(7) (PDF, Univ. of Konstanz)", u:"https://www.socmot.uni-konstanz.de/sites/default/files/99_Gollwitzer_Implementation_Intentions.pdf"}],
  "r-compound":[
    {t:"Quote Investigator — 'The eighth wonder of the world is compound interest' (not Einstein)", u:"https://quoteinvestigator.com/2019/09/09/interest/"},
    {t:"GOV.UK — Individual Savings Accounts (ISAs)", u:"https://www.gov.uk/individual-savings-accounts"},
    {t:"The £33,000 and £200,000 figures: own calculation (£200/month, 6% a year compounded monthly)"}],
  "r-data-football":[
    {t:"Stats Perform (Opta) — Expected Goals (xG) explained", u:"https://www.statsperform.com/resource/expected-goals-xg/"},
    {t:"FBref — xG explained (Opta model)", u:"https://aws.fbref.com/en/expected-goals-model-explained"}],
  "r-predictive":[
    {t:"U.S. Department of Energy data on compressed-air leaks (20–30% of output), summarised by Reliable Media", u:"https://reliamag.com/topics/guides/compressed-air-leak-statistics"},
    {t:"Carbon Trust compressed air report (FMLink)", u:"https://www.fmlink.com/carbon-trust-compressed-air-report-shows-how-businesses-can-save-money-from-thin-air/"},
    {t:"Atlas Copco — Why you need a compressed air leak test", u:"https://www.atlascopco.com/en-ae/compressors/air-compressor-blog/why-you-need-a-compressed-air-leak-test"}],
  "r-f1-pitwall":[
    {t:"Guinness World Records — Fastest Formula One pit stop (McLaren, 1.80 s, 2023)", u:"https://guinnessworldrecords.com/world-records/108666-fastest-formula-one-pit-stop"},
    {t:"Formula1.com — Jolyon Palmer's analysis: the art of undercutting", u:"https://www.formula1.com/en/latest/article/jolyon-palmers-analysis-singapore-and-the-art-of-undercutting.1NgVyVsZnHTDEA9wi0s5lW"},
    {t:"F1Technical — How do teams define race strategies?", u:"https://www.f1technical.net/news/25828"}],
  "r-megaproject":[
    {t:"National Audit Office (2021) — Crossrail: a progress update (summary, PDF)", u:"https://www.nao.org.uk/wp-content/uploads/2021/07/Crossrail-a-progress-update-Summary.pdf"},
    {t:"Office of Rail and Road — Elizabeth line: 257.4 million journeys in 2025/26", u:"https://www.orr.gov.uk/search-news/orr-says-most-journeys-made-great-britains-rail-network-1920"},
    {t:"TfL — The Elizabeth line reaches 500 million passenger journeys", u:"https://tfl-newsroom.prgloo.com/news/the-transformational-elizabeth-line-reaches-500-million-passenger-journeys-making-it-the-single-busiest-railway-service-in-the-uk"}]
};

/* ---------- Phrasal verbs (choose the right one for the gap) ---------- */
BANK.pv = [
  {s:"We had to ___ the meeting until the client confirmed the dates.", o:["put off","put up","put out","put across"], a:0, why:"put off = postpone."},
  {s:"Could you ___ the figures before we send the report?", o:["go over","go off","go by","go about"], a:0, why:"go over = check carefully."},
  {s:"The supplier ___ at the last minute, so we had to find another one.", o:["backed out","backed up","backed down","backed off"], a:0, why:"back out = withdraw from an agreement."},
  {s:"I'll ___ the details with the client and let you know.", o:["sort out","sort through","sort of","sort in"], a:0, why:"sort out = arrange or resolve."},
  {s:"The compressor ___ in the middle of the night shift.", o:["broke down","broke up","broke off","broke in"], a:0, why:"break down = stop working (machines)."},
  {s:"We've ___ spare filters, so I've placed an urgent order.", o:["run out of","run into","run over","run through"], a:0, why:"run out of = have none left."},
  {s:"Can you ___ for me at the site meeting tomorrow?", o:["stand in","stand out","stand by","stand up"], a:0, why:"stand in for = replace someone temporarily."},
  {s:"Let's ___ the main risks before we sign anything.", o:["point out","point to","point at","point up"], a:0, why:"point out = draw attention to."},
  {s:"The inspection ___ several faults in the emergency lighting.", o:["turned up","turned down","turned over","turned in"], a:0, why:"turn up = be found, appear (also 'arrive')."},
  {s:"She ___ a brilliant idea to reduce downtime.", o:["came up with","came across","came down with","came round to"], a:0, why:"come up with = think of (an idea, plan)."},
  {s:"I ___ an old manual while I was clearing the office.", o:["came across","came up with","came about","came along"], a:0, why:"come across = find by chance."},
  {s:"We can't ___ safety checks just because we're behind schedule.", o:["cut back on","cut in","cut off","cut out"], a:0, why:"cut back on = reduce."},
  {s:"The client ___ our offer because it was over budget.", o:["turned down","turned up","turned off","turned out"], a:0, why:"turn down = reject."},
  {s:"It ___ that the fault was in the control panel, not the pump.", o:["turned out","turned up","turned over","turned into"], a:0, why:"it turned out that = it was discovered that."},
  {s:"I need to ___ my emails after the holiday.", o:["catch up on","catch on","catch out","catch at"], a:0, why:"catch up on = do something you've fallen behind with."},
  {s:"Please ___ the form and return it by Friday.", o:["fill in","fill up","fill out with","fill on"], a:0, why:"fill in (BrE) / fill out (AmE) a form."},
  {s:"Don't ___ — the supplier will call back soon.", o:["give up","give in","give away","give off"], a:0, why:"give up = stop trying."},
  {s:"Our manager ___ the new procedure at Monday's briefing.", o:["brought up","brought about","brought off","brought round"], a:0, why:"bring up = mention, raise a topic."},
  {s:"The delay was ___ a shortage of microchips.", o:["down to","up to","out to","off to"], a:0, why:"be down to = be caused by (BrE)."},
  {s:"It's ___ you whether we go with the cheaper option.", o:["up to","down to","on to","in to"], a:0, why:"be up to someone = their decision."},
  {s:"We need to ___ the root cause before we replace anything.", o:["figure out","figure on","figure in","figure up"], a:0, why:"figure out = understand, work out."},
  {s:"The new rules ___ next month, so update the procedures now.", o:["come into force","come into play","come into view","come into being"], a:0, why:"come into force = become legally valid."},
  {s:"Can we ___ the inspection to Tuesday? Thursday is too late.", o:["bring forward","bring back","bring in","bring on"], a:0, why:"bring forward = move to an earlier date."},
  {s:"Make sure you ___ the old parts properly — some contain oil.", o:["get rid of","get round to","get on with","get over"], a:0, why:"get rid of = dispose of."},
  {s:"I finally ___ updating the risk register.", o:["got round to","got rid of","got away with","got over"], a:0, why:"get round to = finally do something postponed."},
  {s:"Let's ___ the budget line by line.", o:["go through","go over to","go off","go along"], a:0, why:"go through = examine in detail."},
  {s:"He ___ the project when the previous manager left.", o:["took over","took up","took on","took in"], a:0, why:"take over = assume control."},
  {s:"We can't ___ any more work until the new technicians start.", o:["take on","take over","take off","take in"], a:0, why:"take on = accept work or responsibility; also hire."},
  {s:"The alarm keeps ___ for no reason.", o:["going off","going out","going down","going on"], a:0, why:"go off = (alarm) start ringing."},
  {s:"I'll ___ you ___ on the new software tomorrow.", o:["fill … in","fill … up","fill … out","fill … over"], a:0, why:"fill someone in = give them the information they're missing."},
  {s:"Profits have ___ since we automated the line.", o:["picked up","picked out","picked on","picked off"], a:0, why:"pick up = improve."},
  {s:"Can you ___ the latest version of the drawings?", o:["send over","send off","send up","send back for"], a:0, why:"send over = send to someone (informal)."},
  {s:"We've ___ a problem with the new access-control system.", o:["run into","run out","run over","run down"], a:0, why:"run into = encounter (a problem)."},
  {s:"The client wants us to ___ the costs for each phase.", o:["break down","break up","break through","break out"], a:0, why:"break down = divide into parts and explain."},
  {s:"I can't ___ that noise — what is it?", o:["make out","make up","make for","make off"], a:0, why:"make out = manage to hear/see/understand."},
  {s:"We should ___ the new technician — it's his first week.", o:["look out for","look up to","look down on","look into"], a:0, why:"look out for = take care of, protect."},
  {s:"Health and safety are ___ the complaint about the scaffolding.", o:["looking into","looking out","looking up","looking over to"], a:0, why:"look into = investigate."},
  {s:"I really ___ my old boss — she taught me everything.", o:["look up to","look down on","look after","look forward"], a:0, why:"look up to = admire, respect."},
  {s:"Sales ___ off after the summer, as usual.", o:["tailed","tailored","tapered up","tied"], a:0, why:"tail off = gradually decrease."}
];

/* ---------- Grammar in a flash (choose the correct form) ---------- */
BANK.gram = [
  {s:"If I ___ about the leak earlier, I would have called you.", o:["had known","knew","would know","have known"], a:0, why:"Third conditional: if + past perfect, would have + pp."},
  {s:"Not only ___ late, but he also forgot the drawings.", o:["did he arrive","he arrived","he did arrive","arrived he"], a:0, why:"Inversion after 'Not only' at the start: auxiliary + subject."},
  {s:"By the time we arrive, the technicians ___ the panel.", o:["will have replaced","will replace","have replaced","replaced"], a:0, why:"Future perfect: completed before a future moment."},
  {s:"I'd rather you ___ the client yourself.", o:["called","call","will call","to call"], a:0, why:"would rather + subject + past simple (present meaning)."},
  {s:"It's high time we ___ the old system.", o:["replaced","replace","will replace","are replacing"], a:0, why:"It's (high) time + past simple."},
  {s:"She suggested ___ the inspection to Monday.", o:["moving","to move","we to move","move"], a:0, why:"suggest + -ing (or 'that we move')."},
  {s:"Hardly ___ the meeting started when the fire alarm went off.", o:["had","has","did","was"], a:0, why:"Hardly had + subject + pp … when."},
  {s:"The report ___ by the time the director arrives.", o:["will have been finished","will finish","is finishing","has finished"], a:0, why:"Future perfect passive."},
  {s:"I'm used to ___ early for site visits.", o:["getting up","get up","got up","have got up"], a:0, why:"be used to + -ing = be accustomed to."},
  {s:"We ___ have ordered the parts earlier — now we're stuck.", o:["should","must","would","can"], a:0, why:"should have + pp = criticism of a past action."},
  {s:"He ___ have left already; his car isn't here.", o:["must","should","can","would"], a:0, why:"must have + pp = logical deduction about the past."},
  {s:"___ the bad weather, the crane work went ahead.", o:["Despite","Although","However","In spite"], a:0, why:"Despite + noun. 'In spite' needs 'of'."},
  {s:"I wish I ___ more time to prepare the presentation.", o:["had","have","would have","will have"], a:0, why:"wish + past simple for present regret."},
  {s:"I wish the supplier ___ answering my emails.", o:["would stop ignoring","stopped to ignore","stops ignoring","will stop ignoring"], a:0, why:"wish + would for annoying behaviour of others."},
  {s:"The engineer ___ I spoke to was very helpful.", o:["who","which","whose","what"], a:0, why:"who/that for people. 'what' is never a relative pronoun here."},
  {s:"This is the site ___ the accident happened.", o:["where","which","that","what"], a:0, why:"where = in which (place)."},
  {s:"Had we checked the pressure, the valve ___ failed.", o:["wouldn't have","won't have","didn't","hadn't"], a:0, why:"Inverted third conditional: Had we… , would(n't) have + pp."},
  {s:"The more you practise, ___ you'll become.", o:["the more fluent","more fluent","the most fluent","the fluent"], a:0, why:"The + comparative …, the + comparative."},
  {s:"She's been working here ___ 2019.", o:["since","for","from","during"], a:0, why:"since + point in time; for + period."},
  {s:"We need someone ___ can speak to the client in English.", o:["who","which","whom","whose"], a:0, why:"Subject relative pronoun for people."},
  {s:"Neither the manager nor the technicians ___ aware of the change.", o:["were","was","is","has been"], a:0, why:"Neither … nor: verb agrees with the nearer subject (technicians → were)."},
  {s:"I look forward to ___ from you.", o:["hearing","hear","heard","have heard"], a:0, why:"look forward to + -ing ('to' is a preposition)."},
  {s:"The contract, ___ was signed last week, includes penalties.", o:["which","that","what","who"], a:0, why:"Non-defining relative clause (with commas): which, never that."},
  {s:"You ___ wear a helmet on site — it's compulsory.", o:["have to","don't have to","needn't","might"], a:0, why:"have to = external obligation."},
  {s:"You ___ print the report; I'll read it on screen.", o:["needn't","mustn't","can't","shouldn't to"], a:0, why:"needn't = no obligation. mustn't = prohibited."},
  {s:"___ he's experienced, he still double-checks everything.", o:["Even though","Despite","In spite of","Even"], a:0, why:"Even though + clause."},
  {s:"The parts are expected ___ on Monday.", o:["to arrive","arriving","arrive","that arrive"], a:0, why:"be expected + to-infinitive."},
  {s:"No sooner ___ the system than it crashed.", o:["had we installed","we had installed","did we installed","we installed"], a:0, why:"No sooner had + subject + pp … than."},
  {s:"It was the supplier, not us, ___ made the mistake.", o:["who","which","what","whom"], a:0, why:"Cleft sentence: It was X who/that…"},
  {s:"What we need ___ a clear plan.", o:["is","are","be","were"], a:0, why:"Pseudo-cleft: What … is + noun phrase (singular verb)."},
  {s:"I'll call you as soon as I ___ the results.", o:["get","will get","got","would get"], a:0, why:"Future time clauses (as soon as, when) take present simple."},
  {s:"He denied ___ the safety procedure.", o:["skipping","to skip","skip","that skipping"], a:0, why:"deny + -ing."},
  {s:"We managed ___ the deadline in the end.", o:["to meet","meeting","meet","for meeting"], a:0, why:"manage + to-infinitive."},
  {s:"The building ___ when the fire broke out.", o:["was being renovated","renovated","was renovating","has been renovated"], a:0, why:"Past continuous passive: an action in progress."},
  {s:"Little ___ that the inspector was watching.", o:["did they know","they knew","knew they","they did know"], a:0, why:"Inversion after 'Little' (negative adverb)."},
  {s:"Should you ___ any problems, call the helpdesk.", o:["have","had","having","to have"], a:0, why:"Inverted first conditional: Should + subject + bare infinitive."},
  {s:"He talks as if he ___ the boss.", o:["were","is being","be","had"], a:0, why:"as if + past (were) for unreal comparison."},
  {s:"I'd sooner ___ by train than drive in this weather.", o:["go","going","to go","went"], a:0, why:"would sooner/rather + bare infinitive (same subject)."},
  {s:"There's no point ___ the meeting if the client can't come.", o:["in having","to have","have","for have"], a:0, why:"There's no point (in) + -ing."},
  {s:"The fewer mistakes you make, ___ the review will be.", o:["the shorter","shorter","the shortest","the more short"], a:0, why:"Double comparative."}
];

/* ---------- Real British: real people, real recordings (YouTube) ----------
   Vídeos públicos. Los ejercicios los prepara Gemini viendo el vídeo
   (necesita internet y la clave de Gemini). IDs comprobados en YouTube. */
BANK.real = [
  {yt:"efc3fFMCvvc", t:"Project management — English at Work 31", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"L3QbkK0bB44", t:"Delivering bad news — English at Work 27", src:"BBC Learning English", topic:"Work", mins:6},
  {yt:"-HZrTUNJKCs", t:"Negotiating — English at Work 30", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"o9KEaQCWqDg", t:"Negotiating a deal — English at Work 32", src:"BBC Learning English", topic:"Work", mins:6},
  {yt:"zS2bmhmGCsI", t:"Keeping things professional — English at Work 28", src:"BBC Learning English", topic:"Work", mins:6},
  {yt:"RS4MrptnnP8", t:"Tech that refuses to die — 6 Minute English", src:"BBC Learning English", topic:"Technology", mins:6},
  {yt:"StEB_wntlZ0", t:"Is technology harmful to youngsters? — 6 Minute English", src:"BBC Learning English", topic:"Technology", mins:6},
  {yt:"wMQjmpVgor8", t:"How can we make the web a better place? — 6 Minute English", src:"BBC Learning English", topic:"Technology", mins:6},
  {yt:"OO5OObiYWac", t:"What makes the perfect pit stop? (Ron Meadows, Mercedes)", src:"Mercedes-AMG F1", topic:"F1"},
  {yt:"E__Yxf21EV8", t:"Formula 1 pit stops explained (Red Bull Racing)", src:"Oracle Red Bull Racing", topic:"F1"},
  {yt:"WG7TP1lARDM", t:"The double-stack pit stop, explained (James Allison)", src:"Mercedes-AMG F1", topic:"F1"},
  {yt:"K7EEBE-2Wf4", t:"Ruth Buscombe on the role of the F1 strategy engineer", src:"Formula 1", topic:"F1"},
  {yt:"1mQ_BUA67kw", t:"Manufacturing at Caterpillar UK — engineers on camera", src:"The Royal Institution", topic:"Engineering"},
  {yt:"9DXq7SRkD54", t:"Business & Work — 6 Minute English box set", src:"BBC Learning English", topic:"Work", mins:30, long:true},
  {yt:"m9LyXOBmQvo", t:"Business & Work 2 — 6 Minute English box set", src:"BBC Learning English", topic:"Work", mins:30, long:true},
  {yt:"-p1gn1lMVqw", t:"Sport — 6 Minute English box set", src:"BBC Learning English", topic:"Sport", mins:30, long:true}
];

/* ===== Iteración: temario C1/C2 ampliado =====
   Ejercicios originales que cubren estructuras típicas de un curso C1/C2 que faltaban:
   subjuntivo, unreal past, causativa, participle clauses, énfasis, inversión en condicionales,
   nominalización, colocaciones (wide/strong/deep/high, make/keep) y British vs American English. */
BANK.gram = BANK.gram.concat([
  {s:"The auditor insisted that the report ___ resubmitted by Friday.", o:["be","is","was","would be"], a:0, why:"Subjunctive after insist/demand/suggest that: base form (be).", es:"Tras insist/demand/suggest that va el verbo en forma base: that it BE. Es formal y muy de C2."},
  {s:"It is essential that every contractor ___ the induction before entering the site.", o:["complete","completes","completed","will complete"], a:0, why:"It is essential/vital that + subject + base form (no -s).", es:"It is essential that + sujeto + forma base, sin -s en tercera persona."},
  {s:"I'd sooner you ___ mention this to the client yet.", o:["didn't","don't","won't","wouldn't"], a:0, why:"would sooner/rather + another subject + past simple (present meaning).", es:"would sooner/rather + otra persona + pasado, aunque hable del presente: preferiría que no lo mencionaras."},
  {s:"If only we ___ the warranty before it expired.", o:["had extended","extended","would extend","have extended"], a:0, why:"If only + past perfect: regret about the past.", es:"If only + past perfect para lamentar algo del pasado: ojalá hubiéramos ampliado."},
  {s:"We're having the fire alarms ___ next week.", o:["tested","test","testing","to test"], a:0, why:"Causative: have + object + past participle (someone does it for us).", es:"Causativa: have + objeto + participio. Otro lo hace por nosotros: nos van a revisar las alarmas."},
  {s:"I'll get the supplier ___ a revised quote.", o:["to send","send","sent","sending"], a:0, why:"get + person + to-infinitive = persuade/arrange for someone to do it.", es:"get + persona + to + infinitivo = conseguir que alguien haga algo. Con have va sin to: have him send."},
  {s:"She had her laptop ___ on the train.", o:["stolen","steal","to steal","stealing"], a:0, why:"have + object + past participle can also describe something bad that happened to you.", es:"have + objeto + participio también sirve para algo malo que te pasa: le robaron el portátil."},
  {s:"The site manager made everyone ___ the safety briefing again.", o:["attend","to attend","attending","attended"], a:0, why:"make + object + bare infinitive (active).", es:"make + persona + infinitivo sin to (en activa): obligar a alguien a hacer algo."},
  {s:"We were made ___ three hours for the permit.", o:["to wait","wait","waiting","waited"], a:0, why:"In the passive, make takes the to-infinitive: be made to do.", es:"En pasiva, make sí lleva to: we were made TO wait."},
  {s:"___ the drawings twice, she was confident there were no errors.", o:["Having checked","Checked","Being checked","To check"], a:0, why:"Perfect participle clause: one action completed before the other, same subject.", es:"Having + participio: una acción terminada antes que la otra, con el mismo sujeto. Tras revisar…"},
  {s:"___ in 1962, the plant still runs on its original boilers.", o:["Built","Building","Having built","To build"], a:0, why:"Past participle clause with passive meaning: (which was) built in 1962.", es:"Participio pasado con sentido pasivo: construida en 1962, la planta…"},
  {s:"Not ___ the area, we relied on the local technician.", o:["knowing","known","to know","knew"], a:0, why:"Present participle clause giving a reason: because we didn't know.", es:"Not + -ing para dar la causa: como no conocíamos la zona…"},
  {s:"What ___ me most was how calm the team stayed.", o:["impressed","it impressed","was impressed","impressing"], a:0, why:"Cleft sentence with What…: What + verb + was… for emphasis.", es:"Frase enfática con What: lo que más me impresionó fue…"},
  {s:"It was only after the audit ___ we realised the scale of the problem.", o:["that","when","what","which"], a:0, why:"Cleft sentence: It was… that…", es:"Estructura enfática It was… THAT…: fue solo después de la auditoría cuando…"},
  {s:"___ the contractor to pull out, we would need a plan B.", o:["Were","Should","Had","If"], a:0, why:"Inverted second conditional: Were + subject + to-infinitive = If the contractor pulled out.", es:"Condicional invertida formal: Were + sujeto + to + infinitivo = If the contractor pulled out."},
  {s:"___ it not been for the backup generator, the whole line would have stopped.", o:["Had","Were","Should","If"], a:0, why:"Inverted third conditional: Had it not been for = If it hadn't been for.", es:"Had it not been for… = de no haber sido por… (tercera condicional invertida)."},
  {s:"If we had signed the contract last year, we ___ much less now.", o:["would be paying","would have paid","will pay","had paid"], a:0, why:"Mixed conditional: past condition, present result (now).", es:"Condicional mixta: condición en el pasado y resultado en el presente (now) → would + infinitivo."},
  {s:"You can borrow the van ___ you bring it back by six.", o:["provided","unless","in case","supposing"], a:0, why:"provided (that) = only if.", es:"provided (that) = siempre que, con la condición de que."},
  {s:"___ for the delay at customs, the parts would be here already.", o:["But","Except","Without","Unless"], a:0, why:"But for + noun = if it weren't for.", es:"But for + sustantivo = si no fuera por."},
  {s:"Tired ___ she was, she stayed to finish the handover.", o:["as","although","despite","however"], a:0, why:"Adjective + as/though + subject + verb = although she was tired (emphatic).", es:"Adjetivo + as/though + sujeto + verbo: por muy cansada que estuviera. Concesión enfática."},
  {s:"___ hard we tried, we couldn't get the pump to start.", o:["However","Although","Despite","No matter"], a:0, why:"However + adjective/adverb = no matter how.", es:"However + adjetivo/adverbio = por mucho que. 'No matter' necesitaría how."},
  {s:"After months of tuning, the result was ___ perfect.", o:["absolutely","very","extremely","fairly"], a:0, why:"Non-gradable (extreme) adjectives take absolutely/completely, not very.", es:"Los adjetivos absolutos (perfect, essential, impossible) van con absolutely/completely, nunca con very."},
  {s:"This proposal ___ three separate phases.", o:["consists of","is consisting of","consists in","is consisted of"], a:0, why:"Stative verb: no continuous, no passive. consist of = be made up of.", es:"consist of es verbo de estado: sin forma continua ni pasiva."},
  {s:"The ceremony is ___ start — please take your seats.", o:["about to","due","bound","on the verge"], a:0, why:"be about to + infinitive = going to happen very soon.", es:"be about to + infinitivo = estar a punto de."},
  {s:"The technician admitted ___ to isolate the circuit.", o:["having forgotten","to forget","forget","that forgetting"], a:0, why:"admit + -ing (or having + past participle).", es:"admit + -ing / having + participio: admitió haber olvidado."},
  {s:"The manager urged us ___ the deadline seriously.", o:["to take","taking","take","that we take"], a:0, why:"urge + object + to-infinitive.", es:"urge / encourage / advise / warn + persona + to + infinitivo."},
  {s:"There has been a sharp ___ in energy costs.", o:["rise","rising","risen","raise"], a:0, why:"Nominalisation: a sharp rise in (noun), more formal than 'costs have risen sharply'.", es:"Nominalización: a sharp rise IN. En textos formales se prefiere el sustantivo al verbo."},
  {s:"___ of the two proposals was accepted; we have to start again.", o:["Neither","None","Either","Both"], a:0, why:"Neither (of two) + singular verb. None is for three or more.", es:"Neither = ninguno de dos (verbo en singular). None se usa con tres o más."},
  {s:"We have ___ information about the new regulations so far.", o:["little","few","a few","many"], a:0, why:"Uncountable noun → little. 'little' = not much (negative idea).", es:"information es incontable → little (poca). few/many van con contables."},
  {s:"I ___ call you yesterday, but the meeting overran.", o:["was going to","would","used to","am going to"], a:0, why:"was going to = intention in the past that didn't happen.", es:"was going to = iba a (intención pasada que no se cumplió)."}
]);

BANK.kwt = BANK.kwt.concat([
  {s1:"They are repairing our roof next week.", key:"HAVING", pre:"We are", post:"next week.", a:["having our roof repaired"], why:"Causative: have + object + past participle.", es:"Causativa: have + objeto + participio (nos lo hace otro)."},
  {s1:"We only finished on time because the night shift helped.", key:"BEEN", pre:"We wouldn't have finished on time had it", post:"the night shift.", a:["not been for"], why:"Had it not been for = if it hadn't been for.", es:"Had it not been for = de no haber sido por (condicional invertida)."},
  {s1:"I regret not checking the invoice.", key:"WISH", pre:"I", post:"the invoice.", a:["wish I had checked","wish I'd checked"], why:"wish + past perfect for regrets about the past.", es:"wish + past perfect para lamentar el pasado."},
  {s1:"The director demanded a full written report from the team.", key:"SUBMIT", pre:"The director demanded that the team", post:"report.", a:["submit a full written","should submit a full written"], why:"demand that + subject + (should) + base form.", es:"demand that + sujeto + (should) + forma base: subjuntivo."},
  {s1:"She was very tired, but she finished the audit.", key:"THOUGH", pre:"Tired", post:"finished the audit.", a:["though she was, she","though she was she"], why:"Adjective + though + subject + verb = although.", es:"Adjetivo + though + sujeto + verbo: concesión enfática."},
  {s1:"As soon as the shutdown began, a valve failed.", key:"SOONER", pre:"No", post:"than a valve failed.", a:["sooner had the shutdown begun"], why:"No sooner + had + subject + past participle + than.", es:"No sooner + inversión con past perfect + than."},
  {s1:"People say the company is planning to open a new plant.", key:"SAID", pre:"The company", post:"to open a new plant.", a:["is said to be planning"], why:"Passive reporting: subject + is said + to be -ing.", es:"Pasiva impersonal: is said to be + -ing (se dice que está planeando)."},
  {s1:"I'd prefer you not to tell the client yet.", key:"RATHER", pre:"I", post:"the client yet.", a:["would rather you didn't tell","'d rather you didn't tell","would rather you did not tell","'d rather you did not tell"], why:"would rather + subject + past simple.", es:"would rather + otra persona + pasado."},
  {s1:"The price of copper rose sharply, which surprised analysts.", key:"RISE", pre:"Analysts were surprised by", post:"the price of copper.", a:["the sharp rise in"], why:"Nominalisation: verb + adverb → adjective + noun. rise IN.", es:"Nominalización: rose sharply → the sharp rise IN."},
  {s1:"Someone must check the extinguishers every year.", key:"CHECKED", pre:"We must", post:"every year.", a:["have the extinguishers checked","get the extinguishers checked"], why:"Causative: have/get + object + past participle.", es:"Causativa: have/get + objeto + participio."}
]);

BANK.mc = BANK.mc.concat([
  {s:"There is a ___ range of suppliers to choose from.", o:["wide","deep","high","strong"], a:0, why:"a wide range/variety/choice.", es:"a wide range = una amplia gama. También wide variety, wide choice."},
  {s:"The proposal met with ___ opposition from the union.", o:["strong","deep","high","wide"], a:0, why:"strong opposition/criticism/support.", es:"strong opposition = fuerte oposición. También strong support, strong criticism."},
  {s:"I have ___ respect for the way she handled the crisis.", o:["deep","wide","tall","heavy"], a:0, why:"deep respect/concern/regret.", es:"deep respect = profundo respeto. También deep concern, deep regret."},
  {s:"Expectations are ___ after last season's title.", o:["high","deep","wide","strong"], a:0, why:"high expectations/standards/priority.", es:"high expectations = grandes expectativas. También high standards, high priority."},
  {s:"Could you ___ me posted on any changes?", o:["keep","make","hold","put"], a:0, why:"keep someone posted = keep them informed.", es:"keep me posted = mantenme informado."},
  {s:"Let's ___ the most of the dry weather and finish the roof.", o:["make","take","do","get"], a:0, why:"make the most of = take full advantage of.", es:"make the most of = aprovechar al máximo."},
  {s:"It took me a while to ___ sense of the new regulations.", o:["make","take","do","find"], a:0, why:"make sense of = understand.", es:"make sense of = entender, sacar algo en claro."},
  {s:"Please ___ an eye on the pressure gauge.", o:["keep","put","hold","take"], a:0, why:"keep an eye on = watch carefully.", es:"keep an eye on = vigilar, no perder de vista."},
  {s:"The delay ___ in a penalty of £5,000.", o:["resulted","led","caused","brought"], a:0, why:"result IN; lead TO; cause + object.", es:"result IN = dar lugar a. Ojo: lead TO, cause (sin preposición)."},
  {s:"She is ___ of leading a much bigger team.", o:["capable","able","competent","skilled"], a:0, why:"capable OF + -ing; able TO + infinitive.", es:"capable OF + -ing. able va con TO + infinitivo."},
  {s:"We're running ___ time — can we skip to the last item?", o:["short of","out","low at","off"], a:0, why:"run short of / run out of time.", es:"run short of time = ir justos de tiempo. run out necesitaría OF."},
  {s:"The project finally ___ shape once the new manager arrived.", o:["took","made","got","put"], a:0, why:"take shape = develop into something clear.", es:"take shape = tomar forma."},
  {s:"I can't ___ up with the noise from the compressor any longer.", o:["put","keep","take","get"], a:0, why:"put up with = tolerate.", es:"put up with = aguantar, soportar."},
  {s:"He's been ___ pressure to cut costs.", o:["under","in","on","with"], a:0, why:"under pressure.", es:"under pressure = bajo presión."},
  {s:"In Britain, you fill up the car with ___.", o:["petrol","gas","gasoline","fuel oil"], a:0, why:"British: petrol. American: gas/gasoline.", es:"Británico: petrol. Americano: gas / gasoline."},
  {s:"A Brit says 'ground floor'; an American calls the same level the ___ floor.", o:["first","second","basement","lower"], a:0, why:"UK ground floor = US first floor. UK first floor = US second floor.", es:"Planta baja: ground floor (UK) = first floor (US). Importante al quedar con alguien en un edificio."},
  {s:"In British English, the document listing your work experience is your ___.", o:["CV","résumé","career","curriculum"], a:0, why:"British: CV. American: résumé. 'Career' = trayectoria profesional.", es:"Británico: CV. Americano: résumé. career es un falso amigo (trayectoria, no carrera universitaria)."},
  {s:"British English: 'I'll be on ___ for two weeks in August.'", o:["holiday","vacation","holidays","free days"], a:0, why:"British: on holiday (singular). American: on vacation.", es:"Británico: on holiday (en singular). Americano: on vacation."},
  {s:"British spelling: 'We need to ___ the results.'", o:["analyse","analyze","analise","analize"], a:0, why:"British: analyse. American: analyze.", es:"Británico: analyse (con s). Americano: analyze."},
  {s:"British usage: 'What are you doing ___ the weekend?'", o:["at","on","in","by"], a:0, why:"British: at the weekend. American: on the weekend.", es:"Británico: AT the weekend. Americano: on the weekend."}
]);

BANK.wf = BANK.wf.concat([
  {s:"The inspector criticised the ___ of the fire doors.", stem:"ADEQUATE", a:["inadequacy"], why:"Noun after 'the': in- + adequa- + -cy.", es:"Tras 'the' va un sustantivo, y el sentido es negativo (criticised): inadequacy = insuficiencia."},
  {s:"It would be ___ to sign before reading the small print.", stem:"RESPONSIBLE", a:["irresponsible"], why:"Negative prefix ir- before r.", es:"Prefijo negativo ir- delante de r: irresponsible, irregular, irrelevant."},
  {s:"The findings of the two reports are completely ___.", stem:"CONSISTENT", a:["inconsistent"], why:"Negative adjective: in- + consistent.", es:"in- + consistent = incoherente, contradictorio."},
  {s:"The ___ of the old boiler will take two days.", stem:"REMOVE", a:["removal"], why:"Noun with -al: remove → removal.", es:"Sustantivo en -al: removal (retirada). Igual: arrival, approval, proposal."},
  {s:"The data was ___ and had to be collected again.", stem:"RELY", a:["unreliable"], why:"un- + rely (y → i) + -able.", es:"un- + reli + -able: la y pasa a i. Poco fiable."},
  {s:"Her ___ as head of maintenance was announced on Monday.", stem:"APPOINT", a:["appointment"], why:"Noun after a possessive: appoint + -ment.", es:"Tras posesivo va sustantivo: appointment = nombramiento (y también cita)."},
  {s:"We need to ___ the reporting process; it has too many steps.", stem:"SIMPLE", a:["simplify"], why:"Verb after 'need to': simple → simplify.", es:"Tras 'need to' va un verbo: simplify. Sufijo verbal -ify (clarify, justify)."},
  {s:"The ___ of the control system will cost over a million.", stem:"MODERN", a:["modernisation"], us:["modernization"], why:"Noun: modern + -isation (British spelling).", es:"Sustantivo en -isation con s (británico): modernisation."},
  {s:"The ___ of the new line doubled our output.", stem:"INSTALL", a:["installation"], why:"Noun: install + -ation.", es:"Sustantivo en -ation: installation."},
  {s:"He was dismissed for gross ___.", stem:"CONDUCT", a:["misconduct"], why:"mis- = wrongly/badly. Gross misconduct is a fixed legal phrase.", es:"mis- = mal. gross misconduct = falta grave (expresión fija en despidos)."},
  {s:"The ___ majority of faults are caused by poor maintenance.", stem:"OVERWHELM", a:["overwhelming"], why:"Collocation: the overwhelming majority.", es:"Colocación fija: the overwhelming majority = la inmensa mayoría."},
  {s:"We must ___ that the area is isolated before work starts.", stem:"SURE", a:["ensure"], why:"Verb with prefix en-: ensure (make certain).", es:"Prefijo en- para formar verbos: ensure (asegurarse), enable, enlarge."}
]);

BANK.oc = BANK.oc.concat([
  {s:"___ it not been for the alarm, nobody would have noticed the leak.", a:["had"], why:"Inverted third conditional: Had it not been for…", es:"Had it not been for = de no haber sido por."},
  {s:"It is vital that the valve ___ closed before maintenance begins.", a:["be","is"], why:"Subjunctive: it is vital that + base form (be). 'is' is also heard in everyday English.", es:"Subjuntivo formal: that the valve BE closed. En el día a día también se oye 'is'."},
  {s:"Try ___ she might, she couldn't open the panel.", a:["as"], why:"Try as she might = although she tried very hard.", es:"Try as she might = por mucho que lo intentó (expresión fija)."},
  {s:"We had the whole system checked ___ an independent engineer.", a:["by"], why:"Causative + by + agent.", es:"Causativa + by + quien lo hace."},
  {s:"___ for your help, I'd still be stuck on site.", a:["but"], why:"But for = if it weren't for.", es:"But for = si no fuera por."},
  {s:"The site, most of ___ is underground, is hard to inspect.", a:["which"], why:"Quantifier + of which in a non-defining relative clause.", es:"most of WHICH: relativo tras cuantificador (para cosas). Para personas: most of whom."},
  {s:"She succeeded ___ convincing the board.", a:["in"], why:"succeed IN + -ing.", es:"succeed IN + -ing (no 'succeed to')."},
  {s:"___ having little experience, he handled the client well.", a:["despite"], why:"despite + -ing.", es:"despite + -ing = a pesar de."},
  {s:"The manager objected ___ being left out of the decision.", a:["to"], why:"object TO + -ing (to is a preposition).", es:"object TO + -ing: aquí to es preposición."},
  {s:"On no ___ should this door be left open.", a:["account"], why:"On no account + inversion = under no circumstances.", es:"On no account + inversión = bajo ningún concepto."}
]);

/* ===== Iteración semanal · 17 nov 2026 =====
   Grandes obras (Tideway), reuniones (discrepar con educación) y vocabulario de obra británico. */

/* Real British: 5 vídeos nuevos (IDs vistos en resultados de búsqueda de YouTube) */
BANK.real = BANK.real.concat([
  {yt:"F5h3tLtgVrI", t:"Disagreeing — English at Work 10", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"V2eW5jGQe8I", t:"Are you unhappy at work? — 6 Minute English", src:"BBC Learning English", topic:"Work", mins:6},
  {yt:"t8QTLHUeAvc", t:"The Tideway Super Sewer — ICE People and Projects", src:"Tideway London", topic:"Engineering"},
  {yt:"xk4warT0sMo", t:"My Job in F1: Dom, race support team leader and test engineer", src:"Mercedes-AMG F1", topic:"F1"},
  {yt:"SgS1UAcClkk", t:"Tom Stallard, McLaren race engineer — Beyond The Grid", src:"Formula 1", topic:"F1", mins:45, long:true}
]);

/* Reading: grandes obras */
BANK.reading = BANK.reading.concat([
 {id:"r-tideway", topic:"Engineering", title:"London's Second Super Sewer", mins:4,
  body:`In the summer of 1858, the stench rising from the Thames became so unbearable that Parliament could no longer ignore it. The "Great Stink", as it came to be known, finally pushed the authorities into funding a radical plan by the engineer Joseph Bazalgette: a network of intercepting sewers that would carry London's waste away from the centre and release it further downstream. His system was officially opened in 1865 and completed a decade later. It took some 318 million bricks, and Bazalgette deliberately built his tunnels larger than the city needed at the time, on the assumption that London would keep growing.

He was right, but not even he could have foreseen by how much. A network designed in the 1850s now serves more than twice the population it was built for. Crucially, it is a combined system: rainwater and sewage share the same pipes. When a heavy downpour overwhelms them, the Victorian design does exactly what it was meant to do and overflows into the river. For decades, that meant tens of millions of tonnes of untreated sewage entering the Thames every year.

The answer, after years of debate, was the Thames Tideway Tunnel. Work began in 2016 and, over roughly a decade, crews bored a tunnel 25 kilometres long and 7.2 metres wide, running largely beneath the river itself at depths of up to 67 metres. Six tunnel boring machines were used, and millions of tonnes of spoil and materials were moved by barge rather than by lorry, sparing the capital's congested streets. Instead of replacing Bazalgette's work, the new tunnel intercepts the overflow points along the river and links up with the existing Lee Tunnel to carry the excess to a treatment works in east London. The combined system can hold around 1.6 million cubic metres.

The project, which cost roughly £4.5 billion, was fully connected in 2025 and is expected to cut the sewage reaching the tidal Thames by about 95 per cent. It has been designed to last at least 120 years.

For anyone who manages infrastructure, the story holds a lesson that goes beyond engineering. Bazalgette's greatest decision was not technical brilliance but generosity of scale: he planned for a future he would never see. The Tideway engineers have, in effect, repaid the compliment. Whether their margin proves as generous will only become clear long after they, too, have handed over the keys.`,
  gloss:{"stench":"hedor, peste","unbearable":"insoportable","intercepting sewers":"colectores interceptores","downstream":"río abajo","foreseen":"previsto","downpour":"chaparrón, aguacero","overwhelms":"desborda, supera","bored":"perforaron (con tuneladora)","spoil":"tierras de excavación, escombro","barge":"barcaza","sparing":"ahorrando, evitando (a)","repaid the compliment":"devolvieron el favor","handed over the keys":"entregado (la obra)"},
  q:[
   {q:"Why did Bazalgette build his tunnels larger than necessary?", o:["Larger bricks were cheaper","He expected London's population to grow","Parliament required it by law","To carry rainwater separately"], a:1},
   {q:"Why does sewage still reach the river in heavy rain?", o:["The Victorian tunnels have collapsed","Rainwater and sewage share the same pipes, which overflow","The treatment works close during storms","Barges dump it there"], a:1},
   {q:"How does the Tideway Tunnel relate to Bazalgette's network?", o:["It replaces it completely","It intercepts its overflow points and works alongside it","It diverts all rainwater into the sea","It was built before the Lee Tunnel"], a:1},
   {q:"What is the writer's main point in the final paragraph?", o:["Engineering projects are always over budget","Good infrastructure planning allows for a future beyond its builders' lifetime","The Tideway margin is too small","Engineers rarely receive compliments"], a:1}
  ]}
]);
BANK.sources["r-tideway"] = [
  {t:"Thames Water — Thames Tideway Tunnel (25 km, up to 67 m deep, cost, Lee Tunnel connection)", u:"https://www.thameswater.co.uk/about-us/investing-in-our-region/thames-tideway-tunnel"},
  {t:"Tideway factsheet, Sept 2024 (7.2 m wide, six TBMs, 1.6 million m³, 95% reduction, 120-year design life) — PDF via CPRE London", u:"https://www.cprelondon.org.uk/wp-content/uploads/sites/10/2025/01/Tideway-Factsheet-Sep-2024.pdf"},
  {t:"Costain press release (2025) — London's super sewer now fully connected", u:"https://www.costain.com/news/press-releases/2025/london-s-super-sewer-now-fully-connected-promising-a-greener-healthier-river-thames/"},
  {t:"London Museum — How Bazalgette built London's first super-sewer (1858, 1865, 318 million bricks)", u:"https://londonmuseum.org.uk/collections/london-stories/how-bazalgette-built-londons-first-super-sewer/"}
];

/* Quick play: phrasal verbs, gramática C1 y colocaciones (con explicación en castellano) */
BANK.pv = BANK.pv.concat([
  {s:"Legal will ___ a new maintenance contract by the end of the month.", o:["draw up","draw out","draw in","draw back"], a:0, why:"draw up = prepare a formal document.", es:"draw up = redactar (un contrato, un plan, una lista). Muy usado con documentos formales."},
  {s:"We're going to ___ the old halon systems over the next two years.", o:["phase out","phase in","phase down","phase off"], a:0, why:"phase out = gradually stop using.", es:"phase out = retirar poco a poco. Lo contrario: phase in (introducir por fases)."},
  {s:"We can't ___ a design fault until the lab results come back.", o:["rule out","rule over","rule off","rule in"], a:0, why:"rule out = exclude a possibility.", es:"rule out = descartar una posibilidad. Ej.: we can't rule out sabotage."},
  {s:"Take some time to ___ the pros and cons before you sign.", o:["weigh up","weigh down","weigh in","weigh on"], a:0, why:"weigh up = consider carefully (BrE).", es:"weigh up = sopesar, valorar los pros y contras. Muy británico."},
  {s:"The cable delivery was ___ at the port for three days.", o:["held up","held out","held off","held over"], a:0, why:"hold up = delay.", es:"be held up = retrasarse, quedarse retenido. También 'a hold-up' = un retraso."},
  {s:"Don't forget to ___ the cost of scaffolding when you price the job.", o:["factor in","factor out","factor on","factor up"], a:0, why:"factor in = include in a calculation.", es:"factor in = tener en cuenta en un cálculo o presupuesto."}
]);
BANK.gram = BANK.gram.concat([
  {s:"The outage is believed ___ by a loose connection in the switchboard.", o:["to have been caused","to be caused","having been caused","to have caused"], a:0, why:"Passive reporting about the past: is believed + to have been + past participle.", es:"Pasiva de opinión sobre el pasado: is believed TO HAVE BEEN caused = se cree que fue causado."},
  {s:"It's no use ___ the supplier now; their office closes at five.", o:["ringing","to ring","ring","for ringing"], a:0, why:"It's no use / It's no good + -ing.", es:"It's no use + -ing = no sirve de nada. Siempre con gerundio."},
  {s:"Under no circumstances ___ the panel be opened while it is live.", o:["should","it should","would","it must"], a:0, why:"Negative adverbial at the start + inversion.", es:"Under no circumstances + inversión (should + sujeto): bajo ningún concepto debe abrirse."},
  {s:"So complex ___ the design that two contractors withdrew from the tender.", o:["was","did","had","it was"], a:0, why:"So + adjective + inverted verb + that…", es:"So + adjetivo + inversión (was the design) + that: tan complejo era que… Muy formal."},
  {s:"Scarcely ___ the drill started when the sprinklers activated.", o:["had","has","did","was"], a:0, why:"Scarcely/Hardly + had + subject + past participle + when.", es:"Scarcely had… WHEN (no 'than'): apenas había empezado cuando…"}
]);
BANK.mc = BANK.mc.concat([
  {s:"We need to ___ a balance between cost and safety.", o:["strike","hit","make","get"], a:0, why:"strike a balance = find a fair compromise.", es:"strike a balance = encontrar el equilibrio. Siempre 'strike', no 'make'."},
  {s:"The project ___ a major milestone when the tunnel broke through.", o:["reached","arrived","came","got"], a:0, why:"reach a milestone.", es:"reach a milestone = alcanzar un hito. 'arrive' necesitaría 'at' y no se usa así."},
  {s:"Corroded valves ___ a serious risk to the whole system.", o:["pose","make","do","put"], a:0, why:"pose a risk/threat/problem.", es:"pose a risk / a threat = suponer un riesgo. Formal y muy frecuente en informes."},
  {s:"Please ___ all the necessary precautions before entering the shaft.", o:["take","make","do","put"], a:0, why:"take precautions.", es:"take precautions = tomar precauciones. Se dice 'take', nunca 'make'."}
]);

/* Work English: obra e instalaciones en el Reino Unido */
BANK.work = BANK.work.concat([
  {t:"a kick-off meeting", m:"the first meeting that formally starts a project", d:["a meeting to end a contract","a football training session","a disciplinary meeting"], ex:"The kick-off meeting with the client is on Monday at ten.", es:"kick-off meeting = reunión de arranque del proyecto."},
  {t:"to put (something) on hold", m:"to stop something temporarily", d:["to cancel something permanently","to speed something up","to sign something"], ex:"The upgrade has been put on hold until the budget is approved.", es:"put on hold = dejar en suspenso, aparcar temporalmente."},
  {t:"the critical path", m:"the sequence of tasks that determines the earliest finish date", d:["the safest route on site","the most expensive task","the client's priority list"], ex:"The switchgear delivery is on the critical path, so any delay moves the handover.", es:"critical path = ruta crítica: si una tarea se retrasa, se retrasa el final."},
  {t:"a contingency", m:"money or time kept in reserve for unexpected problems", d:["a fixed penalty","a type of insurance policy","an emergency exit"], ex:"We've built a ten per cent contingency into the budget.", es:"contingency = partida o margen para imprevistos."},
  {t:"RAMS", m:"risk assessment and method statement for a task", d:["a monthly sales report","a type of crane","a quality certificate for materials"], ex:"No one starts work until the RAMS have been reviewed and signed.", es:"RAMS = evaluación de riesgos y procedimiento de trabajo. Término británico de obra."},
  {t:"a hot works permit", m:"authorisation for welding, cutting or other work that produces heat or sparks", d:["a permit to work in summer","a heating installation licence","a pay rise for night shifts"], ex:"Welding near the sprinkler pipes needs a hot works permit and a fire watch.", es:"hot works permit = permiso de trabajos en caliente (soldadura, corte)."},
  {t:"to isolate (a circuit)", m:"to disconnect it safely from its energy source", d:["to test it under load","to label it","to install it on its own"], ex:"Make sure the circuit is isolated and locked off before you open the board.", es:"isolate = aislar, dejar sin tensión (consignar) un circuito o equipo."},
  {t:"a variation", m:"(UK contracts) a formal change to the agreed scope or price", d:["a small mistake","a seasonal discount","a spare part"], ex:"Moving the plant room is a variation, so we'll need it instructed in writing.", es:"variation = modificación de contrato (término británico; en EE. UU., change order)."},
  {t:"to get buy-in", m:"to obtain people's support and commitment", d:["to buy materials in bulk","to get a discount","to pay a deposit"], ex:"We need buy-in from the operators before we change the shift pattern.", es:"get buy-in = conseguir el apoyo y compromiso de las personas implicadas."},
  {t:"to pick up the slack", m:"to do the work that someone else is not doing", d:["to tighten a cable","to relax after a deadline","to collect rubbish on site"], ex:"With two engineers off sick, the rest of the team had to pick up the slack.", es:"pick up the slack = cubrir el trabajo que falta (de otros)."}
]);

/* Speaking: shadowing de reuniones y dos preguntas nuevas */
BANK.speak.shadow = BANK.speak.shadow.concat([
  {s:"Sorry, can I just come in here for a second?", f:"come in here"},
  {s:"I take your point, but the figures tell a slightly different story.", f:"I take your point"},
  {s:"So where do we stand on the fire alarm upgrade?", f:"where do we stand on"},
  {s:"Let's not lose sight of the bigger picture here.", f:"lose sight of · the bigger picture"},
  {s:"I'll need to run it past the client before I commit to anything.", f:"run it past"}
]);
BANK.speak.prompts = BANK.speak.prompts.concat([
  {id:"sp-disagree", part:"Work scenario", level:"C1", q:"In a meeting, your director proposes postponing the annual fire-alarm inspection to save money. Disagree politely but firmly, give two reasons and suggest a compromise."},
  {id:"sp-infra", part:"Discussion", level:"C1", q:"Projects like London's super sewer cost billions and take a decade. Who should pay for major infrastructure — taxpayers, customers or private investors? Justify your view."}
]);

/* Spelling */
BANK.spell = BANK.spell.concat([
  {w:"tunnelling", s:"Tunnelling under the river took four years.", tip:"British: double l (American: tunneling)."},
  {w:"fulfilment", s:"Order fulfilment is handled by a separate team.", tip:"British: one l in the middle, one at the end (American: fulfillment)."},
  {w:"manageable", s:"Split the job into manageable phases.", tip:"Keep the 'e' after g: manage-able."},
  {w:"recurring", s:"It's a recurring fault on the same pump.", tip:"Double r before -ing: recur → recurring."},
  {w:"harass", s:"Please don't harass the supplier every hour.", tip:"One r, double s."},
  {w:"occasionally", s:"The alarm occasionally trips in wet weather.", tip:"Double c, single s, double l."},
  {w:"accessible", s:"The valves must be accessible for maintenance.", tip:"Double c, double s, -ible."},
  {w:"foreseeable", s:"There are no delays in the foreseeable future.", tip:"fore + see + able."}
]);

/* ===== Readings estilo examen (C1 Advanced, Reading Parts 5, 6 y 8) =====
   Temas y formatos típicos del examen: economía, sociedad, trabajo, tecnología.
   Cambridge evita temas que puedan molestar o angustiar (guerra, religión, juego, drogas)
   y referencias demasiado locales, así que la "actualidad" del examen es economía,
   sociedad, ciencia, trabajo, medio ambiente y cultura, no política de partido.
   Salen en la rotación cada tercera lectura (campo exam). */
BANK.reading = BANK.reading.concat([
 {id:"x-gdp", exam:"Part 5", topic:"Economy & society", title:"Can We Measure What Matters?", mins:5,
  task:"Read the article and choose the answer (A, B, C or D) which you think fits best according to the text.",
  tip:"Part 5: lee primero la pregunta, localiza el párrafo y descarta las opciones que dicen algo cierto pero que no responde a lo que se pregunta.",
  body:`Every few months, the publication of a single number sends ripples through newsrooms, trading floors and government departments. When gross domestic product rises, ministers are quick to take the credit; when it falls for two consecutive quarters, the word "recession" appears in the headlines and anxious commentators begin to speak of crisis. Few statistics carry such weight, and fewer still are so widely misunderstood.

The irony is that the economist most closely associated with the measure was among the first to warn against reading too much into it. Simon Kuznets, who produced the first official estimates of national income for the United States in the 1930s, is widely quoted as cautioning that the welfare of a nation could "scarcely be inferred" from a measurement of national income. GDP, after all, simply adds up the value of the goods and services an economy produces. It does not distinguish between spending that improves lives and spending that merely repairs damage: a motorway pile-up, with its tow trucks, hospital treatment and insurance claims, can nudge the figure upwards just as surely as the opening of a new school.

Nor does it see much of what actually keeps a society going. The hours a parent spends caring for a child, or that a neighbour devotes to an elderly man down the road, add nothing to the total, because no money changes hands. Critics have long pointed out the absurdity this creates: if two neighbours were to pay each other to look after one another's children, the economy would appear to grow, even though nobody would be any better off.

None of this has gone unnoticed by governments. In 2010 the UK's Office for National Statistics launched a programme to measure national well-being, and since 2011 it has asked large numbers of people four deceptively simple questions: how satisfied they are with their lives, whether they feel that the things they do are worthwhile, and how happy and how anxious they felt the previous day. The answers, scored from nought to ten, are now published alongside the more familiar economic indicators.

Sceptics are unimpressed. Happiness, they argue, is too subjective and too fickle to guide policy; people adapt to their circumstances, and a population might report feeling perfectly content while its public services crumble around it. There is something in this. Yet the objection cuts both ways, since GDP is hardly free of judgement calls itself: statisticians must decide, for instance, how to value services that are provided free of charge, or how to account for products whose quality improves while their price stays the same. Every measure, in other words, embodies a choice about what counts.

Perhaps the real lesson is not that GDP should be abandoned but that it should be demoted — treated as one useful instrument on the dashboard rather than the speedometer that decides whether the journey is going well. No engineer would judge a plant solely by its output while ignoring the wear on its machinery, yet we routinely judge countries in precisely that way. The difficulty, of course, is that a dashboard full of dials is far harder to squeeze into a headline than a single number, and it is headlines, more often than not, that shape what politicians feel obliged to fix.`,
  gloss:{"sends ripples through":"provoca reacciones en","take the credit":"atribuirse el mérito","consecutive":"consecutivos","inferred":"deducido","pile-up":"choque múltiple","nudge":"empujar ligeramente","absurdity":"lo absurdo","deceptively simple":"aparentemente sencillo (pero no lo es)","fickle":"voluble, cambiante","crumble":"desmoronarse","cuts both ways":"es un arma de doble filo","judgement calls":"decisiones de criterio","embodies":"encarna, refleja","demoted":"relegado, degradado","feel obliged to":"sentirse obligado a"},
  q:[
   {q:"In the first paragraph, the writer suggests that GDP", o:["is reported far more often than it should be.","has an influence out of proportion to how well it is understood.","is mainly of interest to financial specialists.","is deliberately misrepresented by politicians."], a:1, why:"'Few statistics carry such weight, and fewer still are so widely misunderstood.' D exagera: los ministros se atribuyen el mérito, pero no se dice que mientan."},
   {q:"What point does the writer make with the example of the motorway pile-up?", o:["Road accidents are a major cost to the economy.","GDP can rise as a result of events that make people worse off.","Insurance companies benefit from accidents.","Public services are funded by economic growth."], a:1, why:"El choque 'can nudge the figure upwards' igual que abrir una escuela: GDP no distingue gasto que mejora vidas del que repara daños."},
   {q:"The example of the two neighbours in the third paragraph is used to illustrate", o:["the value of unpaid care work to society.","how easily statistics can be manipulated.","that the way GDP is calculated can produce illogical results.","why people prefer paid work to voluntary help."], a:2, why:"'Critics have long pointed out the absurdity this creates': el ejemplo muestra un resultado absurdo del cálculo. A es tema del párrafo, no la función del ejemplo."},
   {q:"What does the phrase 'deceptively simple' suggest about the ONS questions?", o:["They seem easy but measure something complex.","They were designed to mislead the public.","They are too basic to be of any use.","People tend to answer them dishonestly."], a:0, why:"deceptively simple = parece sencillo, pero no lo es. No implica engaño intencionado."},
   {q:"In the fifth paragraph, the writer regards the sceptics' argument as", o:["entirely mistaken.","valid, but equally applicable to GDP.","based on out-of-date research.","more persuasive than the alternative."], a:1, why:"'There is something in this. Yet the objection cuts both ways': tiene parte de razón, pero también se aplica a GDP."},
   {q:"In the final paragraph, the writer implies that one obstacle to change is", o:["the technical difficulty of measuring well-being.","engineers' lack of interest in economics.","the media's preference for simple figures.","the cost of collecting additional data."], a:2, why:"Un panel de indicadores es 'harder to squeeze into a headline', y los titulares marcan lo que los políticos quieren arreglar."}
  ]},
 {id:"x-fourday", exam:"Part 6", topic:"Work & economy", title:"The Four-Day Week: Four Views", mins:5,
  task:"You are going to read four extracts in which commentators discuss the four-day working week. For each question, choose from the commentators A–D. The commentators may be chosen more than once.",
  tip:"Part 6: antes de responder, resume en 3 palabras la opinión de cada autor sobre cada tema (resultados, bienestar, quién participó, ley). Las preguntas comparan autores.",
  body:`A — Hannah Lewis, labour economist

When the results of Britain's 2022 four-day week pilot were published, the headline figure was hard to ignore: of the 61 organisations that took part, 56 chose to carry on with the shorter week once the six-month trial was over. Sceptics have been quick to dismiss the scheme as a niche experiment, but I see little reason to believe its lessons cannot be applied across much of the economy. What struck me most was how the gains were achieved: not through heroic effort, but by stripping out the habits that quietly eat into the working week — the hour-long meeting that could have been an email, the report that nobody reads. Employees also reported less burnout, which ought to concern any employer worried about holding on to staff. Legislation, however, would be a mistake. Change of this kind only sticks when firms choose it for themselves.

B — Martin Hale, professor of economics

I have no quarrel with the finding that staff felt better rested; it would be remarkable if they had not. My reservations concern who took part. The companies in the pilot volunteered, and organisations that put themselves forward for such an experiment are, almost by definition, those that expect it to succeed. To extrapolate from them to the economy as a whole is to commit an elementary statistical error. Moreover, much of the evidence on performance came from the firms themselves, which is hardly the gold standard. I would want to see a properly randomised study before drawing any firm conclusions, and governments would be wise to resist calls to legislate until we have one.

C — Priya Sharma, management consultant

Having guided several firms through the transition, I have seen at first hand that the shorter week can work, though rarely in the way people imagine. Output held up not because people worked faster, but because managers were forced to confront the clutter in their teams' diaries: routine meetings were scrapped and lengthy approval processes cut back. The benefits for staff are genuine, and with sensible adjustments, such as staggered rotas, I am convinced the model could work in most sectors, hospitals and factories included. Where I part company with many of its advocates is that I believe the state should set a timetable for introducing it. Left to the market, the employers who most need to change will be the last to do so.

D — Tom Gallagher, small-business owner

I introduced a similar scheme in my own company, and for the first few months it was a revelation: morale soared and sick days fell. By the end of the first year, though, the novelty had worn off. Much of the improvement in how people felt had faded, and the pressure to cram five days' work into four had crept back in. I also wonder how representative the national pilot really was, given that any firm that signs up for such a trial is presumably already well suited to it. That said, I would not want politicians making the decision for us. Every business knows its own customers and its own limits.`,
  gloss:{"carry on with":"continuar con","niche":"de nicho, minoritario","stripping out":"eliminando","burnout":"agotamiento laboral","holding on to":"retener","sticks":"perdura, arraiga","reservations":"reservas, dudas","put themselves forward":"ofrecerse voluntarios","extrapolate":"extrapolar","gold standard":"el referente de calidad","clutter":"desorden, cosas que sobran","scrapped":"eliminado, desechado","staggered rotas":"turnos escalonados","part company with":"discrepar de","worn off":"pasado (el efecto)","cram":"meter a presión, embutir"},
  q:[
   {q:"Which commentator shares A's view on whether the pilot's findings could apply across the economy?", o:["B","C","D"], a:1, why:"A: 'little reason to believe its lessons cannot be applied across much of the economy'. C: 'could work in most sectors'. B y D dudan de que sea representativo."},
   {q:"Which commentator has a different view from the others about the effect of the shorter week on how staff feel?", o:["A","B","C","D"], a:3, why:"A, B y C aceptan que mejora el bienestar. D dice que la mejora 'had faded' al cabo de un año."},
   {q:"Which commentator expresses a similar opinion to C about how the gains in productivity were achieved?", o:["A","B","D"], a:0, why:"C: se eliminaron reuniones y trámites. A: 'stripping out… the hour-long meeting that could have been an email'."},
   {q:"Which commentator takes a different position from the others on whether the government should intervene?", o:["A","B","C","D"], a:2, why:"Solo C quiere que 'the state should set a timetable'. A, B y D rechazan legislar (al menos por ahora)."}
  ]},
 {id:"x-ai-work", exam:"Part 8", topic:"Technology & society", title:"AI and Me: Four Professionals on the New Tools", mins:6,
  task:"You are going to read about four professionals who use artificial intelligence in their work. For questions 1–10, choose from the people A–D. The people may be chosen more than once.",
  tip:"Part 8: lee las preguntas primero y subraya la idea clave de cada una; luego busca sinónimos en el texto, no las mismas palabras.",
  body:`A — Rachel, solicitor

I'll admit I was deeply sceptical when the firm first brought in a drafting tool; I assumed it would produce bland, error-strewn documents that would take longer to fix than to write from scratch. In fairness, it now produces a perfectly serviceable first draft of a standard contract in minutes. My worry is a different one. When I was a trainee, I learned the job precisely by drafting those dull agreements over and over, and having my mistakes picked apart by a senior partner. If the machine does that work, I'm not sure how the next generation of lawyers will acquire the instincts that only come from repetition. We haven't found an answer to that yet.

B — Daniel, secondary-school teacher

For me, the biggest change has been to my evenings. I used to spend hours adapting worksheets for pupils of different abilities; now I can produce three versions of the same exercise before I've finished my coffee, and I actually get to see my family. The flip side is that some of my students quickly worked out how to get the software to write their homework for them. Our response, as a department, was to move much more of our assessment into the classroom, where pupils write by hand under supervision. It was a hassle at first, but on balance I'm optimistic: used well, the technology frees me to do the part of the job that matters, which is talking to the kids.

C — Amira, maintenance planner at a water company

We use predictive software to decide which pumps and pipes to repair before they fail, and when it works, it's remarkably effective. But the system is only ever as good as the data you feed it, and our records went back decades, entered by different people in different ways. I spent the best part of a year cleaning them up before the predictions were worth trusting. What surprised me was how much we relied on the engineers who'd been on the network for thirty years. They could tell us which records were nonsense and why, and without that hands-on knowledge the whole project would have stalled.

D — Owen, freelance translator

I'd be lying if I said machine translation hadn't hurt my business. Several long-standing clients simply stopped sending me routine documents. Rather than compete on price, I've repositioned myself: I now edit machine output for accuracy and tone, and I focus on marketing and creative texts, where a literal rendering falls flat. I earn less per word than I used to, but the work is more varied and, frankly, more satisfying. My advice to anyone just entering the profession would be to specialise early and to become the person who knows a particular industry inside out, because that is something the software can't yet imitate.`,
  gloss:{"bland":"insulso, soso","error-strewn":"plagado de errores","serviceable":"útil, aceptable","picked apart":"analizado al detalle (para criticar)","the flip side":"la otra cara","a hassle":"una molestia, un engorro","on balance":"en conjunto, sopesándolo todo","the best part of":"casi (todo)","hands-on":"práctico, de primera mano","stalled":"estancado, paralizado","repositioned myself":"me he reorientado","falls flat":"no funciona, no tiene el efecto buscado","inside out":"al dedillo"},
  q:[
   {q:"Which person mentions having to change the way people's work is checked or assessed?", o:["A","B","C","D"], a:1, why:"B: 'move much more of our assessment into the classroom'."},
   {q:"Which person admits having had doubts about the technology at first?", o:["A","B","C","D"], a:0, why:"A: 'I'll admit I was deeply sceptical when the firm first brought in a drafting tool'."},
   {q:"Which person says a fall in income has been compensated for in other ways?", o:["A","B","C","D"], a:3, why:"D: 'I earn less per word… but the work is more varied and… more satisfying'."},
   {q:"Which person stresses that the results depend on the quality of the information used?", o:["A","B","C","D"], a:2, why:"C: 'only ever as good as the data you feed it'."},
   {q:"Which person is concerned that people starting out may miss valuable learning opportunities?", o:["A","B","C","D"], a:0, why:"A: no sabe cómo aprenderá 'the next generation of lawyers' sin redactar esos contratos. Ojo: D da un consejo a los nuevos, pero no expresa esa preocupación."},
   {q:"Which person says the technology has given them more personal time?", o:["A","B","C","D"], a:1, why:"B: 'the biggest change has been to my evenings… I actually get to see my family'."},
   {q:"Which person refers to the importance of colleagues' practical experience?", o:["A","B","C","D"], a:2, why:"C: 'we relied on the engineers who'd been on the network for thirty years… hands-on knowledge'."},
   {q:"Which person offers advice to newcomers to their field?", o:["A","B","C","D"], a:3, why:"D: 'My advice to anyone just entering the profession…'."},
   {q:"Which person mentions that the people they work with found a way to misuse the technology?", o:["A","B","C","D"], a:1, why:"B: 'some of my students quickly worked out how to get the software to write their homework'."},
   {q:"Which person describes changing the kind of service they offer?", o:["A","B","C","D"], a:3, why:"D: 'I've repositioned myself: I now edit machine output… and focus on marketing and creative texts'."}
  ]}
]);
BANK.sources["x-gdp"] = [
  {t:"ONS — Personal well-being FAQ (programme launched 2010; four questions since 2011; 0–10 scale)", u:"https://www.ons.gov.uk/peoplepopulationandcommunity/wellbeing/methodologies/personalwellbeingfrequentlyaskedquestions"},
  {t:"European Commission (DG Environment) — Kuznets (1934): 'The welfare of a nation can scarcely be inferred from a measurement of national income'", u:"https://ec.europa.eu/newsroom/env/items/33780/en"},
  {t:"PRIME Economics — GDP: origin, uses and abuses (Kuznets, National Income 1929–1932, report to the US Senate, 1934)", u:"https://primeeconomics.org/articles/gdp-origin-uses-and-abuses/"},
  {t:"Format: Cambridge English — C1 Advanced handbook (Reading Part 5)", u:"https://www.cambridgeenglish.org/Images/167804-c1-advanced-handbook.pdf"}];
BANK.sources["x-fourday"] = [
  {t:"Autonomy — UK four-day week pilot results (61 organisations, ~2,900 staff, June–Dec 2022; 56 continued)", u:"https://autonomy.work/portfolio/uk4dwpilotresults/"},
  {t:"The four commentators are fictional; their opinions were written for practice."},
  {t:"Format: Cambridge English — C1 Advanced handbook (Reading Part 6)", u:"https://www.cambridgeenglish.org/Images/167804-c1-advanced-handbook.pdf"}];
BANK.sources["x-ai-work"] = [
  {t:"The four professionals are fictional; the texts were written for practice and cite no data."},
  {t:"Format: Cambridge English — Developing reading skills for C1 Advanced (Part 8: people discussing their work)", u:"https://www.cambridgeenglish.org/Images/627844-developing-reading-skills-for-c1-advanced-a-guide-for-teachers.pdf"}];

/* ===== Iteración semanal · 24 nov 2026 =====
   Puesta en marcha y entrega de obras (Heathrow T5), finanzas y prioridades en el trabajo. */

/* Real British: 5 vídeos nuevos (IDs vistos en resultados de búsqueda de YouTube) */
BANK.real = BANK.real.concat([
  {yt:"UQIVqy0so5E", t:"Setting priorities — English at Work 56", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"ktgDXNML2uI", t:"No more bosses — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"FKwmUNffu7M", t:"Why are prices going up? — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"c5Ppkvg7xHI", t:"How green is your money? — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"3NATL63Gh5s", t:"A chat with Felipe Massa's race engineer Dave Robson", src:"Williams Racing", topic:"F1"}
]);

/* Reading: gestión de proyectos (entrega y puesta en marcha) */
BANK.reading = BANK.reading.concat([
 {id:"r-t5-opening", topic:"Project management", title:"On Time, On Budget — and Still a Fiasco", mins:4,
  body:`By most of the measures project managers are taught to worship, Heathrow's Terminal 5 was a triumph. After six years of construction, it was delivered at a cost of £4.3 billion, on time and within budget — no small feat for a British megaproject. Then, on 27 March 2008, the doors opened to the public, and within hours the new terminal had become a byword for chaos.

Staff car parks and security searches failed to cope, queues built up, and a state-of-the-art baggage system seemed to have a mind of its own. According to British Airways, 23,205 bags had to be sorted by hand before they could be returned to their owners, and a parliamentary committee later put the number of passengers affected on the first day alone at 36,584.

When the House of Commons Transport Committee examined what had gone wrong, its verdict was blunt. What should have been "an occasion of national pride", the MPs wrote, had turned into "an occasion of national embarrassment". Most of the problems, they concluded, could be traced back to two factors: insufficient communication between the airport's owner, BAA, and its operator, British Airways, and poor staff training and system testing.

What is striking is how little of this had to do with concrete and steel. The terminal had been engineered as a collection of physical assets; it had not been fully prepared as a working operation, staffed by thousands of people who knew exactly what to do when something unexpected cropped up.

For anyone who manages maintenance or handovers, the lesson is uncomfortably familiar. A fire alarm system can pass every factory test and still let you down if the people on site have never rehearsed an evacuation with it. A new compressor house is not finished when the last pipe is welded, but when the operators can run it, troubleshoot it and isolate it safely at three in the morning. Yet training, trial operations and handover documentation are routinely treated as the tidying-up at the end of a programme, precisely when budgets have been spent and patience is wearing thin.

The real measure of success, then, is not the day the contractor walks away but the moment the asset performs reliably in the hands of those who have to live with it. In time, Terminal 5 settled into normal operation. Its opening, however, remains a textbook reminder that "on time and on budget" describes a project, not an outcome — and that the gap between the two is usually bridged by people rather than technology.`,
  gloss:{"worship":"venerar, idolatrar","no small feat":"todo un logro","a byword for":"sinónimo de","a mind of its own":"vida propia","verdict":"veredicto, conclusión","blunt":"directo, tajante","traced back to":"atribuirse a, tener su origen en","cropped up":"surgió (de improviso)","let you down":"fallarte","rehearsed":"ensayado","troubleshoot":"diagnosticar y resolver averías","isolate":"aislar, consignar","wearing thin":"agotándose","bridged":"salvado, cubierto (un hueco)"},
  q:[
   {q:"Why does the writer begin by describing T5 as 'a triumph'?", o:["To show that the media exaggerated its problems","To contrast its success as a construction project with its failure on opening","To praise British engineering in general","To explain why it went over budget"], a:1, why:"Fue un éxito según las medidas clásicas (plazo y coste), y por eso el caos de la apertura resulta tan llamativo."},
   {q:"According to the Committee, most of the problems were caused by", o:["faulty construction and poor materials","a lack of money for the baggage system","weak communication between BAA and BA, and inadequate training and testing","unexpectedly high passenger numbers"], a:2, why:"'insufficient communication between… owner… and… operator, and poor staff training and system testing'."},
   {q:"What does the writer mean by saying the terminal 'had not been fully prepared as a working operation'?", o:["The building was not finished","The people and procedures were not ready to run it","The airlines had not signed their contracts","The equipment had not been delivered"], a:1, why:"El edificio estaba, pero no las personas ni los procedimientos para hacerlo funcionar."},
   {q:"What is the main point of the final paragraph?", o:["Contractors should stay on site for longer","Technology is the key to a smooth handover","Success should be judged by how well an asset works for its users, not just by delivery on time and on budget","Terminal 5 never recovered from its opening"], a:2, why:"'on time and on budget' describes a project, not an outcome: lo que cuenta es que funcione en manos de quien lo usa."}
  ]}
]);
BANK.sources["r-t5-opening"] = [
  {t:"House of Commons Transport Committee — The opening of Heathrow Terminal 5, Twelfth Report 2007–08: Introduction (27 March, six years, £4.3bn on time and within budget, 36,584 passengers, 23,205 bags, 'national embarrassment', causes)", u:"https://publications.parliament.uk/pa/cm200708/cmselect/cmtran/543/54303.htm"},
  {t:"Heathrow media centre — BAA response to the Transport Select Committee's T5 report", u:"https://mediacentre.heathrow.com/pressrelease/detail/3873"}
];

/* Quick play: phrasal verbs, gramática C1 y colocaciones (con explicación en castellano) */
BANK.pv = BANK.pv.concat([
  {s:"Let's ___ the details at Thursday's meeting; for now, I just need a rough plan.", o:["flesh out","fill up","flesh in","bulk out"], a:0, why:"flesh out = add detail to a plan or idea.", es:"flesh out = desarrollar, dar detalle a una idea o plan que está solo esbozado."},
  {s:"In the end, the whole dispute ___ to a single clause in the contract.", o:["boiled down","boiled over","came down on","narrowed out"], a:0, why:"boil down to = be essentially about.", es:"boil down to = reducirse a, en el fondo ser cuestión de. Ej.: it boils down to money."},
  {s:"The new booking system will be ___ across all our sites next spring.", o:["rolled out","rolled up","rolled over","rolled back"], a:0, why:"roll out = introduce gradually across an organisation.", es:"roll out = implantar, desplegar (un sistema, un producto) en varias fases o lugares."},
  {s:"Before we commit, I'd like to ___ the operators about the new shift pattern.", o:["sound out","sound off","speak out","sound up"], a:0, why:"sound someone out = find out their opinion informally.", es:"sound someone out = tantear a alguien, sondear su opinión de forma informal."},
  {s:"The negotiations ___ for months before both sides finally signed.", o:["dragged on","dragged out","held on","dragged up"], a:0, why:"drag on = continue for longer than expected or wanted.", es:"drag on = alargarse, eternizarse (algo pesado). Sin complemento: the meeting dragged on."},
  {s:"Can you ___ some time next week to review the risk register with me?", o:["set aside","set off","put aside of","set back"], a:0, why:"set aside = reserve time or money for a purpose.", es:"set aside = reservar (tiempo o dinero) para algo concreto."},
  {s:"The new pressure regulator only ___ when demand exceeds 80 per cent.", o:["kicks in","kicks off","kicks up","comes on in"], a:0, why:"kick in = start to take effect.", es:"kick in = entrar en funcionamiento, empezar a hacer efecto (un sistema, un fármaco, una norma)."}
]);
BANK.gram = BANK.gram.concat([
  {s:"Only when the system had been fully tested ___ to open the terminal.", o:["should they have decided","they should have decided","they decided","should have they decided"], a:0, why:"Only when + clause + inversion in the main clause.", es:"Only when… + inversión en la oración principal: should they have decided = solo entonces deberían haber decidido."},
  {s:"Were it not for the backup generator, the whole site ___ dark last night.", o:["would have gone","would go","had gone","will have gone"], a:0, why:"Mixed conditional: present 'were it not for' + past result.", es:"Condicional mixta: were it not for (si no existiera) + would have gone (habría quedado a oscuras ayer)."},
  {s:"The handover was a success, ___ a fortnight later than planned.", o:["albeit","although it","despite","however"], a:0, why:"albeit + adjective/adverbial phrase = although.", es:"albeit = aunque, si bien. Va seguido de un adjetivo o complemento, no de una oración completa."},
  {s:"The compressor in bay 3 badly needs ___ before the winter.", o:["servicing","to service","service","be serviced"], a:0, why:"need + -ing has a passive meaning (BrE).", es:"need + -ing = necesita que lo revisen (sentido pasivo). Muy británico: the car needs washing."}
]);
BANK.mc = BANK.mc.concat([
  {s:"Training and trial runs are often the first things to ___ the axe when budgets are tight.", o:["face","meet","take","give"], a:0, why:"face the axe = be at risk of being cut.", es:"face the axe = estar amenazado de recorte o cierre. También 'get the axe'."},
  {s:"The project ___ to a halt when the main contractor went into administration.", o:["ground","came down","fell","stood"], a:0, why:"grind to a halt = gradually stop completely.", es:"grind to a halt = paralizarse, quedarse detenido del todo (pasado: ground)."},
  {s:"We need to ___ lessons from the last shutdown before planning the next one.", o:["draw","take out","make","pull"], a:0, why:"draw lessons from.", es:"draw lessons from = sacar lecciones de algo. También 'learn lessons from'."},
  {s:"Inflation has ___ into our margins on every fixed-price contract.", o:["eaten","bitten","chewed","swallowed"], a:0, why:"eat into = gradually reduce (money, time).", es:"eat into = ir mermando, comerse (márgenes, ahorros, tiempo)."}
]);

/* Work English: puesta en marcha, entrega y dinero */
BANK.work = BANK.work.concat([
  {t:"go-live", m:"the moment a new system starts being used for real", d:["a live TV broadcast","the end of a contract","a safety drill"], ex:"Go-live for the new CMMS is the first Monday in March.", es:"go-live = puesta en marcha real de un sistema (fecha de arranque)."},
  {t:"a dry run", m:"a practice rehearsal before the real event", d:["a period without rain","a cheap trial product","a delivery with no load"], ex:"Let's do a dry run of the evacuation before the client's audit.", es:"dry run = ensayo general, prueba previa antes de hacerlo de verdad."},
  {t:"teething problems", m:"small problems at the start of something new", d:["dental insurance claims","problems with young staff","long-standing faults"], ex:"There are a few teething problems with the new access control, but nothing serious.", es:"teething problems = problemas iniciales, de rodaje (de algo nuevo)."},
  {t:"operational readiness", m:"being fully prepared — people, procedures, spares — to run a new asset", d:["the readiness of the building's structure","a type of insurance","the speed of a machine"], ex:"Operational readiness means trained operators and spares on the shelf, not just a finished building.", es:"operational readiness = preparación para operar: personal formado, procedimientos y repuestos listos."},
  {t:"O&M manuals", m:"operation and maintenance documents handed over with a new installation", d:["office and management rules","overtime and meal allowances","orders and materials lists"], ex:"We can't sign off the handover until the O&M manuals are complete.", es:"O&M manuals = manuales de operación y mantenimiento que se entregan con la instalación."},
  {t:"a cash-flow forecast", m:"a prediction of money coming in and going out over time", d:["a profit target","a list of overdue invoices","a bank loan"], ex:"The cash-flow forecast shows we'll be tight in February.", es:"cash-flow forecast = previsión de tesorería (cobros y pagos en el tiempo)."},
  {t:"overheads", m:"the regular costs of running a business that aren't tied to one job", d:["costs above budget","overtime payments","ceiling installations"], ex:"Once you add overheads, that contract barely breaks even.", es:"overheads = gastos generales o fijos (alquiler, oficina, administración). En plural en BrE."},
  {t:"to break even", m:"to make neither a profit nor a loss", d:["to fix a broken machine","to divide costs equally","to end a contract"], ex:"We should break even on the job by the end of the second quarter.", es:"break even = cubrir costes, no ganar ni perder."},
  {t:"to write off (a debt or asset)", m:"to accept that money or equipment is lost and remove it from the accounts", d:["to sign a document","to reply in writing","to cancel a meeting"], ex:"The flooded switchgear had to be written off.", es:"write off = dar por perdido, amortizar del todo (una deuda o un equipo)."},
  {t:"to be on the back foot", m:"to be in a defensive, disadvantaged position", d:["to be ahead of schedule","to be injured","to be standing at the back"], ex:"After the audit findings we were on the back foot in the negotiation.", es:"be on the back foot = estar a la defensiva, en desventaja (viene del críquet)."}
]);

/* Speaking: shadowing (dar avances y gestionar problemas) y dos preguntas nuevas */
BANK.speak.shadow = BANK.speak.shadow.concat([
  {s:"Just to flag it early: the switchgear delivery is looking tight.", f:"Just to flag it early"},
  {s:"Broadly speaking, we're on track, with a couple of caveats.", f:"Broadly speaking · a couple of caveats"},
  {s:"I'd rather over-communicate now than apologise later.", f:"I'd rather … than"},
  {s:"With hindsight, we should have built more time into the commissioning phase.", f:"With hindsight · built more time into"},
  {s:"Could we do a dry run on Friday, just to iron out any kinks?", f:"iron out any kinks"}
]);
BANK.speak.prompts = BANK.speak.prompts.concat([
  {id:"sp-golive", part:"Work scenario", level:"C1", q:"A new fire detection system goes live on Monday, but the operators haven't been fully trained. Brief your director: explain the risk, propose two options and recommend one."},
  {id:"sp-ontime", part:"Discussion", level:"C1", q:"'On time and on budget' is the usual definition of a successful project. Is it a good definition? What would you add, and why?"}
]);

/* Spelling */
BANK.spell = BANK.spell.concat([
  {w:"unforeseen", s:"The delay was caused by unforeseen ground conditions.", tip:"un + fore + seen: keep both e's of 'seen'."},
  {w:"embarrassment", s:"The opening was a national embarrassment.", tip:"Double r AND double s."},
  {w:"inconvenience", s:"We apologise for any inconvenience caused.", tip:"-ence at the end, not -ance."},
  {w:"indispensable", s:"Experienced operators proved indispensable.", tip:"-able, not -ible: indispens-able."},
  {w:"cancelled", s:"Several flights were cancelled.", tip:"British: double l (American: canceled)."},
  {w:"withheld", s:"Payment was withheld until the snags were fixed.", tip:"with + held: two h's together."}
]);

/* ===== Iteración semanal · 1 dic 2026 =====
   Electricidad y resiliencia: el apagón del 9 de agosto de 2019 en Gran Bretaña, incidencias y comunicación en crisis. */

/* Real British: 5 vídeos nuevos (IDs vistos en resultados de búsqueda de YouTube) */
BANK.real = BANK.real.concat([
  {yt:"xg7OWeR7tr4", t:"Shocking facts about electricity — 6 Minute English", src:"BBC Learning English", topic:"Engineering", mins:6},
  {yt:"4pb-2fpRhgg", t:"Solar and wind beat coal for first time — Learning English from the News", src:"BBC Learning English", topic:"Engineering"},
  {yt:"Tfgeg2aLBq4", t:"How we operate GB's electricity system", src:"National Grid ESO", topic:"Engineering"},
  {yt:"i5KWMkGsPOk", t:"Working with someone new? — English at Work 36", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"K3csPVRJyR0", t:"My Job in F1: Andrew Shovlin", src:"Mercedes-AMG F1", topic:"F1"}
]);

/* Reading: ingeniería eléctrica y resiliencia */
BANK.reading = BANK.reading.concat([
 {id:"r-blackout-2019", topic:"Engineering", title:"Forty-Five Minutes in the Dark", mins:4,
  body:`At 16:52 on Friday 9 August 2019, a bolt of lightning struck a 400-kilovolt transmission line north of London. On its own, this was hardly news. Lines are hit by lightning all the time, and the protection equipment did precisely what it was designed to do, clearing the fault in less than a tenth of a second. What followed, however, cut off power to more than a million customers and left thousands of commuters stranded in the middle of the Friday rush hour.

Within seconds, two large generators ran into trouble. The Hornsea One offshore wind farm, which had been producing almost 800 megawatts, slashed its output to just 62, while units at the Little Barford gas-fired power station tripped one after another. Smaller generators connected to local networks also dropped off, their protection settings interpreting the disturbance as a reason to disconnect. The system operator had been holding enough reserve to cover the loss of 1,000 megawatts. The combined losses comfortably exceeded it.

With supply suddenly falling short of demand, the frequency of the grid, normally kept close to 50 hertz, began to slide. Once it dipped below 48.8 hertz, an automatic safety scheme kicked in, shedding around five per cent of demand so that the rest of the system would not collapse. It was a blunt instrument, but it did its job: the frequency was back to normal within five minutes, and every customer had been reconnected within 45.

For many travellers, though, the disruption dragged on for hours. Dozens of modern trains run by Govia Thameslink Railway shut themselves down when the frequency fell, and 22 of them could only be restarted once a technician had reached them in person. Services into King's Cross and St Pancras were thrown into disarray, and hundreds of trains were cancelled.

The regulator, Ofgem, found no failure by the system operator that had contributed to the outage, but it did question whether the security standards themselves were adequate. The owners of Hornsea One and Little Barford each agreed to pay £4.5 million, and a distribution company paid a further £1.5 million for reconnecting customers before it had been told to — £10.5 million in all.

For anyone responsible for critical installations, the episode is a sobering reminder. Nobody did anything outrageous; each system simply behaved as it had been configured. The trouble lay in how those settings interacted under stress. It is worth asking, then, what your own standby generators, fire panels and compressors would actually do if the supply wobbled — and whether anyone has ever checked.`,
  gloss:{"a bolt of lightning":"un rayo","clearing the fault":"despejando la falta (eliminando el cortocircuito)","stranded":"tirados, atrapados sin poder seguir","slashed":"recortó drásticamente","tripped":"dispararon (saltaron las protecciones)","dropped off":"se desconectaron","falling short of":"sin llegar a cubrir","to slide":"bajar poco a poco","kicked in":"entró en funcionamiento","shedding":"deslastrando (desconectando carga)","a blunt instrument":"un método tosco, poco fino","dragged on":"se alargó","thrown into disarray":"sumidos en el caos","sobering":"que hace reflexionar","outrageous":"escandaloso, disparatado","wobbled":"fluctuó, tembló"},
  q:[
   {q:"Why does the writer say the lightning strike 'was hardly news'?", o:["Because it happened late on a Friday","Because lines are often struck and the protection worked as intended","Because nobody noticed it at the time","Because the media were focused on the trains"], a:1, why:"'Lines are hit by lightning all the time' y la protección despejó la falta: el rayo en sí no fue lo grave."},
   {q:"Why did the automatic scheme disconnect around five per cent of demand?", o:["To punish the generators that had tripped","To prevent the whole system from collapsing","To save money during the rush hour","Because the trains were using too much power"], a:1, why:"'so that the rest of the system would not collapse': se sacrifica una parte para salvar el conjunto."},
   {q:"What made the rail disruption last much longer than the power cut?", o:["The stations had no backup lighting","Many trains needed a technician on site before they could restart","The line was damaged by the lightning","Thameslink had run out of drivers"], a:1, why:"22 trenes solo podían rearrancarse cuando llegaba un técnico en persona."},
   {q:"What is the main lesson the writer draws in the final paragraph?", o:["Lightning protection should be improved","Regulators should fine companies more heavily","Problems can arise from how correctly configured systems interact, so this should be checked","Wind farms are less reliable than gas power stations"], a:2, why:"'each system simply behaved as it had been configured. The trouble lay in how those settings interacted'."}
  ]}
]);
BANK.sources["r-blackout-2019"] = [
  {t:"Ofgem — 9 August 2019 power outage report (January 2020): 16:52, lightning on the Eaton Socon–Wymondley 400kV line cleared in 80 ms, Hornsea 1 from 799MW to 62MW, Little Barford, reserve for a 1,000MW loss, LFDD below 48.8Hz (~5% of demand), 1.15 million customers, supplies restored within 45 minutes, 22 trains reset by a technician, ESO not at fault, review of standards", u:"https://www.ofgem.gov.uk/system/files/docs/2020/01/9_august_2019_power_outage_report.pdf"},
  {t:"Ofgem — Companies pay £10.5 million over 9 August power cut (Hornsea One £4.5m, RWE £4.5m, UK Power Networks £1.5m for reconnecting customers early)", u:"https://ofgem.gov.uk/publications/companies-pay-ps105-million-over-9-august-power-cut"},
  {t:"Ofgem — Investigation into 9 August 2019 power outage", u:"https://www.ofgem.gov.uk/publications/investigation-9-august-2019-power-outage"}
];

/* Quick play: phrasal verbs, gramática C1 y colocaciones (con explicación en castellano) */
BANK.pv = BANK.pv.concat([
  {s:"When the mains failed, the standby generator ___ within ten seconds.", o:["cut in","cut out","cut off","cut up"], a:0, why:"cut in = (an engine or system) start working automatically.", es:"cut in = arrancar o entrar en funcionamiento automáticamente (un generador, un motor)."},
  {s:"Supply was ___ to over a million customers to protect the rest of the grid.", o:["cut off","cut out","cut down","cut back"], a:0, why:"cut off = disconnect a supply (power, water, gas).", es:"cut off = cortar el suministro (luz, agua, gas) o dejar a alguien aislado."},
  {s:"It took the electricians all morning to ___ the fault to a corroded terminal.", o:["track down","track off","run down","find over"], a:0, why:"track down = find after a search.", es:"track down = localizar algo o a alguien tras buscarlo (una avería, un proveedor)."},
  {s:"We'll have to ___ the old wiring before the new distribution board goes in.", o:["rip out","rip off","tear up","pull off"], a:0, why:"rip out = remove forcefully (fittings, cables).", es:"rip out = arrancar, desmontar a lo bruto (instalaciones viejas). 'Rip off' = timar."},
  {s:"The site manager ___ the contractor for leaving the panel open overnight.", o:["told off","told on","spoke off","told out"], a:0, why:"tell someone off = criticise them angrily for something they did.", es:"tell someone off = echar la bronca, regañar a alguien. 'Tell on' = chivarse."},
  {s:"Before the shutdown, I'll ___ the isolation sequence with the whole team.", o:["run through","run over","run into","run down"], a:0, why:"run through = explain or rehearse quickly.", es:"run through = repasar, explicar paso a paso (un plan, un procedimiento) antes de hacerlo."}
]);
BANK.gram = BANK.gram.concat([
  {s:"Not until the frequency had recovered ___ reconnecting customers.", o:["did the operators start","the operators started","had the operators start","the operators did start"], a:0, why:"Not until + clause + inversion in the main clause.", es:"Not until… + inversión (did + sujeto + verbo): no fue hasta que… cuando empezaron."},
  {s:"Had the reserve been larger, fewer customers ___ their supply.", o:["would have lost","would lose","had lost","will have lost"], a:0, why:"Inverted third conditional: Had + subject + past participle → would have + pp.", es:"Had… = If… had (tercera condicional sin 'if'). Resultado pasado: would have lost."},
  {s:"It's high time we ___ the protection settings on the older generators.", o:["reviewed","review","had reviewed","to review"], a:0, why:"It's (high) time + subject + past simple (present meaning).", es:"It's high time we reviewed = ya va siendo hora de que revisemos. Pasado con sentido presente."},
  {s:"___ the circumstances, the control room responded remarkably well.", o:["Given","Giving","Despite of","Considered"], a:0, why:"Given = taking into account.", es:"Given = teniendo en cuenta, dado/a. Ej.: given the weather, the delay is understandable."},
  {s:"Under no circumstances ___ the alarm panel without a permit.", o:["should anyone reset","anyone should reset","should reset anyone","anyone resets"], a:0, why:"Negative adverbial at the start → inversion.", es:"Under no circumstances + inversión (should anyone…) = bajo ningún concepto. Muy formal."}
]);
BANK.mc = BANK.mc.concat([
  {s:"The power cut ___ havoc on the rail network that evening.", o:["wreaked","made","did","gave"], a:0, why:"wreak havoc (on) = cause great damage or chaos.", es:"wreak havoc on = causar estragos, sembrar el caos. Pasado: wreaked (no 'wrought' en el uso actual)."},
  {s:"By six o'clock, traffic around the station had come to a complete ___.", o:["standstill","stoppage","standby","stand"], a:0, why:"come to a standstill = stop completely.", es:"come to a standstill = paralizarse por completo (tráfico, obra, negociación)."},
  {s:"Protection settings should be kept under ___ review as the network changes.", o:["constant","firm","heavy","strong"], a:0, why:"keep something under constant review.", es:"keep under constant review = revisar de forma continua, no dar nunca por cerrado."},
  {s:"The companies agreed to pay into a fund rather than ___ formal enforcement action.", o:["face","meet","suffer","bear"], a:0, why:"face action/charges/a fine.", es:"face (enforcement) action = enfrentarse a medidas sancionadoras. También face a fine, face charges."}
]);

/* Work English: incidencias eléctricas, resiliencia y lecciones aprendidas */
BANK.work = BANK.work.concat([
  {t:"a power cut", m:"a period when the electricity supply stops", d:["a reduction in salary","a cable that has been cut on purpose","a cheaper energy tariff"], ex:"The power cut lasted twenty minutes, but the servers stayed up on the UPS.", es:"power cut = apagón, corte de luz (BrE). En AmE se oye más 'power outage'."},
  {t:"to trip (a breaker)", m:"(of a circuit breaker) to switch off automatically because of a fault", d:["to fall over a cable","to go on a business trip","to test a circuit manually"], ex:"The breaker keeps tripping whenever the compressor starts.", es:"trip = saltar, dispararse (un magnetotérmico o diferencial)."},
  {t:"a standby generator", m:"a generator that starts automatically if the mains supply fails", d:["a generator waiting to be delivered","a spare part kept in stock","a generator used only for testing"], ex:"The sprinkler pumps are backed up by a standby generator.", es:"standby generator = grupo electrógeno de emergencia."},
  {t:"a single point of failure", m:"one part whose failure stops the whole system", d:["a small mistake in a report","the main entrance to a site","a person who never makes mistakes"], ex:"That one transformer is a single point of failure for the whole plant.", es:"single point of failure = punto único de fallo: si cae, cae todo."},
  {t:"built-in redundancy", m:"extra equipment included so that the system keeps working if one part fails", d:["staff who are about to be made redundant","unnecessary paperwork","an oversized budget"], ex:"We've got built-in redundancy: two compressors, each sized for full demand.", es:"redundancy = redundancia (equipos de reserva). Ojo: 'be made redundant' = ser despedido."},
  {t:"fail-safe", m:"designed to go into a safe state automatically if something goes wrong", d:["guaranteed never to fail","safe only when switched off","tested by an insurer"], ex:"The fire dampers are fail-safe: they close if they lose power.", es:"fail-safe = a prueba de fallos: si falla, queda en posición segura."},
  {t:"a knock-on effect", m:"an indirect result that spreads to other things", d:["a collision between two vehicles","a sudden bang in a pipe","a successful sales technique"], ex:"The late delivery had a knock-on effect on the whole commissioning programme.", es:"knock-on effect = efecto dominó, repercusión en cadena."},
  {t:"a false alarm", m:"a warning that turns out to be unnecessary", d:["a broken alarm clock","an alarm that is too quiet","a fire that nobody reported"], ex:"Dust from the works set off a false alarm in block B.", es:"false alarm = falsa alarma. 'Set off an alarm' = hacer saltar una alarma."},
  {t:"a lessons-learned review", m:"a meeting held after a project or incident to identify what to do differently", d:["a training course for new staff","an exam at the end of a course","a review of salaries"], ex:"We'll hold a lessons-learned review once the outage report is in.", es:"lessons-learned review = reunión de lecciones aprendidas (sin buscar culpables)."},
  {t:"a fallback plan", m:"an alternative plan to use if the first one fails", d:["a plan to reduce costs","a plan that has been cancelled","a plan for the autumn"], ex:"If the crane doesn't arrive, our fallback plan is to lift the units in on Saturday.", es:"fallback plan = plan B, plan alternativo."}
]);

/* Speaking: shadowing (comunicar una incidencia) y dos preguntas nuevas */
BANK.speak.shadow = BANK.speak.shadow.concat([
  {s:"As things stand, we've restored power to everything except the east wing.", f:"As things stand"},
  {s:"Just to be on the safe side, I've asked for the panel to be isolated.", f:"to be on the safe side"},
  {s:"The main knock-on effect is that Thursday's testing will slip by a day.", f:"knock-on effect · slip by a day"},
  {s:"We haven't got to the bottom of it yet, but we've ruled out the generator.", f:"get to the bottom of · ruled out"},
  {s:"Bear in mind that the alarm system is running on batteries for now.", f:"Bear in mind"}
]);
BANK.speak.prompts = BANK.speak.prompts.concat([
  {id:"sp-outage", part:"Work scenario", level:"C1", q:"There has just been a two-hour power cut at one of your sites and the standby generator failed to start. Call your client: explain what happened, what you've done so far and what happens next."},
  {id:"sp-resilience", part:"Discussion", level:"C1", q:"Building in redundancy makes installations more reliable but also more expensive. How should a company decide how much resilience is enough?"}
]);

/* Spelling */
BANK.spell = BANK.spell.concat([
  {w:"lightning", s:"The line was struck by lightning.", tip:"No e: lightning (rayo). 'Lightening' = aclarar, aligerar."},
  {w:"resilience", s:"The outage tested the resilience of the network.", tip:"-ience at the end: resil-ience."},
  {w:"auxiliary", s:"The auxiliary supply kept the control room running.", tip:"aux-IL-iary: just one l, and -iary."},
  {w:"occurred", s:"The fault occurred just before five o'clock.", tip:"Double c AND double r."},
  {w:"interruption", s:"We apologise for the interruption to your supply.", tip:"inter + ruption: double r."},
  {w:"voluntary", s:"The companies made voluntary payments.", tip:"-ary at the end, not -ery."}
]);

/* ===== Iteración semanal · 22 dic 2026 =====
   Negocios y F1: el límite presupuestario de la Fórmula 1, control de costes y vocabulario de presupuestos. */

/* Real British: 5 vídeos nuevos (IDs vistos en resultados de búsqueda de YouTube) */
BANK.real = BANK.real.concat([
  {yt:"9iO29NsoYWw", t:"Setting an agenda — English at Work 20", src:"BBC Learning English", topic:"Work", mins:5},
  {yt:"GdGcE_-_T8Y", t:"Is being thrifty a virtue? — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"GKUfFgo0Q3c", t:"Cost of living — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"XWc9qN59WbY", t:"My Job in F1: Hywel", src:"Mercedes-AMG F1", topic:"F1"},
  {yt:"-92KasAITNw", t:"Luke Dandy — Designed to Inspire", src:"Royal Academy of Engineering", topic:"Engineering"}
]);

/* Reading: negocios y F1 */
BANK.reading = BANK.reading.concat([
 {id:"r-f1-costcap", topic:"Business & finance", title:"The Price of Speed", mins:4,
  body:`For most of Formula 1's history, the surest route to the front of the grid was a bigger chequebook. Wealthy teams could pour money into wind tunnels, simulators and armies of engineers, while smaller outfits scraped by on a fraction of the budget. In 2021, that changed. For the first time, the sport's governing body, the FIA, imposed a limit on how much each team could spend on making its cars go faster.

The cap had been announced in October 2019 at $175 million a year, but it was trimmed during the pandemic, when several teams feared for their survival. It started at $145 million in 2021 and settled at $135 million from 2023. Not everything counts towards it: drivers' salaries, the pay of a team's three highest-earning staff, marketing and travel all sit outside. What it does cover is the spending that shapes performance — designing, building and developing the car.

Rules on paper mean little unless they are policed, and the first set of accounts put the system to the test. Teams had until 31 March 2022 to submit their figures for 2021. Williams missed the deadline and were fined $25,000, while Aston Martin paid $450,000 for a procedural breach. Red Bull, however, became the first team found to have overspent.

According to the FIA, Red Bull's relevant costs exceeded the limit of roughly £118 million by £1.86 million, or 1.6 per cent, which the regulations class as a minor overspend. The team had also submitted figures that wrongly left out or adjusted costs worth £5.6 million. Red Bull maintained it had acted in good faith, and the FIA itself acknowledged that, had a tax credit been treated correctly, the overspend would have been well under half a per cent. Even so, in October 2022 the team agreed to pay a $7 million fine and to accept a ten per cent cut in its permitted wind tunnel and computer simulation work for a year — arguably the harsher penalty, since aerodynamic testing is where lap time is found.

For 2026, the figure has jumped to $215 million. That sounds like a spending spree, but Formula 1 describes the change as roughly neutral overall: a separate limit on capital investment has been scrapped, and depreciation now counts towards the cap instead.

For anyone who manages a budget, the lessons will sound familiar. A spending limit only works if everyone agrees on what counts as a cost, and most disputes arise not over the headline figure but over how individual items are classified. Clear definitions, honest reporting and a reliable audit trail may be dull, but they are what turn a number on a spreadsheet into genuine control.`,
  gloss:{"chequebook":"talonario (aquí: dinero, capacidad de gasto)","outfits":"equipos (informal)","scraped by":"iban tirando con lo justo","imposed":"impuso","trimmed":"recortado","sit outside":"quedan fuera","policed":"vigilado, controlado","put the system to the test":"pusieron a prueba el sistema","procedural breach":"incumplimiento de procedimiento (formal, no de gasto)","overspent":"gastado de más","left out":"omitido","in good faith":"de buena fe","acknowledged":"reconoció","lap time is found":"se gana tiempo por vuelta","spending spree":"derroche, gastar a lo loco","scrapped":"eliminado, suprimido","depreciation":"amortización","headline figure":"cifra principal, la que sale en los titulares","audit trail":"rastro documental para auditoría"},
  q:[
   {q:"What problem was the cost cap mainly designed to address?", o:["Teams spending too much on drivers' salaries","Richer teams buying a performance advantage","The rising cost of tickets for fans","Teams cheating on technical rules"], a:1, why:"El primer párrafo: antes, 'the surest route to the front of the grid was a bigger chequebook'."},
   {q:"Which of these would count towards the cap, according to the text?", o:["A top driver's salary","A marketing campaign","Developing a new front wing","Flights to a race"], a:2, why:"'What it does cover is the spending that shapes performance — designing, building and developing the car'."},
   {q:"Why does the writer suggest the wind tunnel reduction was 'arguably the harsher penalty'?", o:["Because it lasted longer than the fine","Because aerodynamic testing is crucial to car performance","Because Red Bull could not afford the fine","Because the FIA rarely imposes fines"], a:1, why:"'since aerodynamic testing is where lap time is found': quitarle túnel de viento le cuesta rendimiento."},
   {q:"What does the writer see as the main lesson for budget managers?", o:["Limits should be set as high as possible","Fines are more effective than other penalties","Agreeing how costs are classified matters more than the headline figure","Spreadsheets should be replaced by audits"], a:2, why:"'most disputes arise not over the headline figure but over how individual items are classified'."}
  ]}
]);
BANK.sources["r-f1-costcap"] = [
  {t:"FIA — Red Bull Racing public summary of the Accepted Breach Agreement (26 Oct 2022): 2021 cap £118,036,000, overspend £1,864,000 (1.6%, minor breach), £5,607,000 of costs inaccurately excluded or adjusted, US$7m penalty, 10% cut in wind tunnel and CFD limits for 12 months", u:"https://www.fia.com/sites/default/files/rbr_public_summary_aba_-_article_6.32_1.pdf"},
  {t:"Formula 1 — Red Bull enter an Accepted Breach Agreement with FIA (28 Oct 2022): notional tax credit, overspend would have been 0.37% if treated correctly", u:"https://www.formula1.com/en/latest/article/red-bull-enter-agreement-with-fia-over-breach-of-2021-financial-regulations.2ccVAHxnUpChqHSIDGMXmg"},
  {t:"Formula 1 — Timeline of the cost cap story: announced 31 Oct 2019 at $175m, reduced in May 2020, reporting deadline 31 March 2022, Williams $25,000, Aston Martin $450,000", u:"https://www.formula1.com/en/latest/article/timeline-how-the-fia-cost-cap-story-unfolded.6yAhD5hKoRuUTqhU1wYuGY"},
  {t:"Formula 1 — Explained: what is the F1 cost cap and why has it gone up? ($145m in 2021, $135m from 2023, $215m in 2026, exclusions, capex cap scrapped, depreciation added)", u:"https://www.formula1.com/en/latest/article/explained-what-is-the-f1-cost-cap-and-why-has-it-gone-up.2tYtDIe5SbE5utjThctBT3"},
  {t:"FIA — 2026 Formula 1 Financial Regulations (Section D, F1 teams)", u:"https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_d_financial_regulations_-_f1_teams_iss_04_-_2025-12-10_0.pdf"}
];

/* Quick play: phrasal verbs, gramática C1 y colocaciones de presupuestos (con explicación en castellano) */
BANK.pv = BANK.pv.concat([
  {s:"We'll have to ___ overtime if we want to finish within budget.", o:["rein in","reign in","rain in","rein out"], a:0, why:"rein in = control or limit (spending, costs).", es:"rein in = frenar, controlar (gastos). Se escribe 'rein' (rienda), no 'reign' (reinado)."},
  {s:"Smaller teams were barely ___ on a fraction of the leaders' budget.", o:["scraping by","scraping off","scraping out","scraping over"], a:0, why:"scrape by = manage to survive with very little money.", es:"scrape by = ir tirando, sobrevivir con lo justo (de dinero o recursos)."},
  {s:"The client refused to ___ £40,000 for a second survey.", o:["shell out","shell off","shell up","shell over"], a:0, why:"shell out = pay (usually reluctantly, a lot of money).", es:"shell out = soltar, apoquinar dinero (a disgusto). Informal."},
  {s:"By March we had ___ nearly £15,000 in hire charges for the scaffolding.", o:["racked up","racked out","racked off","racked down"], a:0, why:"rack up = accumulate (costs, points, debts).", es:"rack up = acumular (gastos, deudas, puntos, victorias)."},
  {s:"We're trying to ___ some of the money we overpaid the subcontractor.", o:["claw back","claw off","claw out","claw up"], a:0, why:"claw back = recover money with effort.", es:"claw back = recuperar dinero (con esfuerzo), p. ej. un pago indebido o una subvención."}
]);
BANK.gram = BANK.gram.concat([
  {s:"The team is reported ___ the limit by 1.6 per cent.", o:["to have exceeded","to exceed","having exceeded","that it exceeded"], a:0, why:"Reporting passive + perfect infinitive for a past action.", es:"is reported to have + participio = se informa de que (algo pasado) ocurrió. Ej.: is said to have left."},
  {s:"___ the bigger teams disliked it, the cap has clearly made the sport healthier.", o:["Much as","As much","Much though","So much as"], a:0, why:"Much as = although (emphatic, formal).", es:"Much as = por mucho que, aunque. Ej.: Much as I like him, he's wrong."},
  {s:"___ you plan, some costs will always slip through the net.", o:["However carefully","How carefully","Whatever carefully","However careful"], a:0, why:"However + adverb + subject + verb = no matter how.", es:"However carefully you plan = por muy bien que planifiques. However + adverbio/adjetivo."},
  {s:"I'd rather we ___ the figures before the auditors arrive, not after.", o:["checked","check","had checked","to check"], a:0, why:"would rather + subject + past simple (present/future meaning).", es:"I'd rather we checked = prefiero que revisemos. Con otro sujeto, pasado con sentido presente."},
  {s:"So tight ___ that some teams now employ full-time cost controllers.", o:["are the rules","the rules are","do the rules","the rules be"], a:0, why:"So + adjective at the start → inversion (verb + subject).", es:"So tight are the rules that… = tan estrictas son las normas que… Inversión enfática, muy formal."}
]);
BANK.mc = BANK.mc.concat([
  {s:"A $7 million fine is a drop in the ___ for a team with that budget.", o:["ocean","sea","bucket","river"], a:0, why:"a drop in the ocean = a very small amount compared with what is needed.", es:"a drop in the ocean = una gota en el océano, una cantidad insignificante (BrE; AmE: in the bucket)."},
  {s:"The FIA found that the team had ___ a breach of the financial regulations.", o:["committed","made","done","performed"], a:0, why:"commit a breach/an offence/a crime.", es:"commit a breach = cometer un incumplimiento. También commit an offence, commit fraud."},
  {s:"The new allowance sounds generous, but overall it is broadly cost-___.", o:["neutral","equal","balanced","even"], a:0, why:"cost-neutral = neither increasing nor reducing total costs.", es:"cost-neutral = sin coste neto adicional: lo que sube por un lado se compensa por otro."},
  {s:"Until the year end, we need to keep a tight ___ on discretionary spending.", o:["rein","grip","hold","lid"], a:0, why:"keep a tight rein on = control strictly.", es:"keep a tight rein on = controlar con mano firme (gastos, personas). Ojo: 'rein', no 'reign'."}
]);

/* Work English: presupuestos y control de costes */
BANK.work = BANK.work.concat([
  {t:"a cost overrun", m:"the amount by which actual costs exceed the budget", d:["a payment made too early","a discount for paying on time","a cost that has been cancelled"], ex:"The cost overrun was mainly down to extra scaffolding.", es:"cost overrun = sobrecoste, desviación por encima del presupuesto."},
  {t:"capex (capital expenditure)", m:"money spent on buying or upgrading long-term assets", d:["money spent on salaries","the cost of a business trip","a fine paid to a regulator"], ex:"Replacing the compressors will come out of next year's capex.", es:"capex = inversión en activos (equipos, instalaciones). Lo opuesto a opex."},
  {t:"opex (operating expenditure)", m:"the day-to-day costs of running a business or asset", d:["the cost of building a new plant","a one-off bonus","money borrowed from a bank"], ex:"A maintenance contract is opex, not capex.", es:"opex = gastos operativos, del día a día (mantenimiento, energía, personal)."},
  {t:"a line item", m:"a single entry in a budget or invoice", d:["a queue of customers","a production line","a written warning"], ex:"Testing should be a separate line item, not buried in labour.", es:"line item = partida (una línea concreta del presupuesto o factura)."},
  {t:"headroom", m:"the amount left available before reaching a limit", d:["a large office","the height of a ceiling only","extra staff on site"], ex:"We've got about £12k of headroom before we hit the cap.", es:"headroom = margen disponible antes de llegar a un límite (de presupuesto, de capacidad)."},
  {t:"to ring-fence (funds)", m:"to keep money for one purpose so that it cannot be spent on anything else", d:["to build a fence around a site","to cancel a budget","to share money between teams"], ex:"The fire-safety budget is ring-fenced, so it can't be cut.", es:"ring-fence = blindar, reservar dinero para un fin concreto."},
  {t:"an audit trail", m:"records that show clearly how a decision or payment was made", d:["a path round a factory","a list of auditors","a training programme"], ex:"Keep every approval email: we need a clean audit trail.", es:"audit trail = rastro documental que permite auditar quién aprobó qué y cuándo."},
  {t:"depreciation", m:"the gradual loss of value of an asset, spread over its useful life", d:["a fall in staff morale","a discount from a supplier","an increase in prices"], ex:"The new chiller will be written down through depreciation over ten years.", es:"depreciation = amortización (contable) o depreciación de un activo."},
  {t:"retention", m:"a percentage of payment held back until defects have been put right", d:["keeping staff from leaving only","a delay in delivery","a tax on profits"], ex:"The 5% retention will be released at the end of the defects period.", es:"retention = retención de garantía (en contratos de obra). También: retener personal."},
  {t:"a firm price", m:"a fixed, binding price that will not change", d:["a price for sports tickets","a price that keeps changing","a price paid in cash"], ex:"Once the survey's done, we can give you a firm price rather than a ballpark figure.", es:"firm price = precio cerrado, vinculante (frente a 'ballpark figure', estimación aproximada)."}
]);

/* Speaking: shadowing (reunión de presupuesto) y dos preguntas nuevas */
BANK.speak.shadow = BANK.speak.shadow.concat([
  {s:"We're tracking slightly over budget, but it's nothing we can't absorb.", f:"tracking over budget · absorb"},
  {s:"Before we commit to that, I'd like to see the costs broken down by phase.", f:"commit to · broken down by"},
  {s:"In fairness, most of the overspend comes down to the scaffolding.", f:"In fairness · comes down to"},
  {s:"If we rein in the overtime now, we should land within the contingency.", f:"rein in · land within"},
  {s:"Let's not lose sight of the fact that the client asked for the extra work.", f:"lose sight of the fact that"}
]);
BANK.speak.prompts = BANK.speak.prompts.concat([
  {id:"sp-overspend", part:"Work scenario", level:"C1", q:"Halfway through a maintenance contract, you are eight per cent over budget. Explain to your finance director why it has happened and what you propose to do about it."},
  {id:"sp-costcap", part:"Discussion", level:"C1", q:"Formula 1 caps how much teams can spend. Would spending limits make sense in football or in other industries? What could go wrong?"}
]);

/* Spelling */
BANK.spell = BANK.spell.concat([
  {w:"expenditure", s:"Capital expenditure has been frozen until April.", tip:"expend + iture: -diture, not -diteur."},
  {w:"depreciation", s:"Depreciation now counts towards the cap.", tip:"de-PRE-ci-ation: c, not s."},
  {w:"aerodynamic", s:"Aerodynamic testing is strictly limited.", tip:"aero- (a-e-r-o), not 'arro-' or 'airo-'."},
  {w:"inadvertently", s:"Some costs were inadvertently left out.", tip:"in + ad + vert + ently: -ently, not -antly."},
  {w:"itemise", s:"Please itemise every cost on the invoice.", tip:"British -ise (American: itemize)."},
  {w:"discrepancy", s:"There's a discrepancy between the two reports.", tip:"-ancy at the end, not -ency."}
]);

/* ===== Iteración semanal · 29 dic 2026 =====
   Protección contra incendios y cumplimiento: la reforma británica tras Grenfell (informe Hackitt, Building Safety Act, golden thread). */

/* Real British: 4 vídeos nuevos (IDs vistos en resultados de búsqueda de YouTube) */
BANK.real = BANK.real.concat([
  {yt:"eEBc_QB5VIQ", t:"Mental health in the workplace — 6 Minute English", src:"BBC Learning English", topic:"Work", mins:6},
  {yt:"0VPwGqiWT04", t:"Are you good at complaining? — 6 Minute English", src:"BBC Learning English", topic:"Business", mins:6},
  {yt:"k53CeS6sGQA", t:"My Job in F1: Katie", src:"Mercedes-AMG F1", topic:"F1"},
  {yt:"L7Nf0_xoyOk", t:"This is Engineering… by Darren Costello", src:"This is Engineering (Royal Academy of Engineering)", topic:"Engineering"}
]);

/* Reading: seguridad contra incendios y regulación */
BANK.reading = BANK.reading.concat([
 {id:"r-golden-thread", topic:"Engineering", title:"A Thread That Must Not Break", mins:4,
  body:`On 14 June 2017, a fire broke out in a flat in Grenfell Tower, a residential block in west London. Seventy-two people died, eighteen of them children. Beyond the human tragedy, the disaster raised an uncomfortable question for everyone who designs, builds or maintains buildings: how could a system full of regulations, certificates and inspections have failed so badly?

The government asked Dame Judith Hackitt to review building regulations and fire safety. Her final report, published on 17 May 2018, was blunt: "This is a systemic problem." The rules were overly complex, it was unclear who was responsible for what, and oversight and enforcement were weak. Crucially, she argued that simply adding more prescriptive rules would not tackle the root causes. Instead, she called for an outcomes-based framework overseen by a new regulator. In other words, the emphasis would shift from following a rulebook to taking responsibility for the result.

Many of her ideas became law in the Building Safety Act, which received Royal Assent on 28 April 2022. It created a Building Safety Regulator, set up by the Health and Safety Executive, which since October 2023 has acted as the building control authority for higher-risk buildings: those at least 18 metres tall or with at least seven storeys, and containing at least two residential units. For new projects, the regime is built around three "gateways". The first comes at the planning stage, where a fire statement is required. The second is a hold point before construction begins: starting work without the regulator's approval is an offence. The third comes before anyone moves in, when the regulator checks the evidence, consults the fire and rescue service and, if satisfied, issues a completion certificate.

Running through all of this is a "golden thread" of information, another of Hackitt's recommendations. It starts at the design stage, continues throughout the building's life cycle and must be stored digitally. Once residents move in, the accountable person — the owner or manager — must keep it accurate and up to date, and residents can raise concerns with them directly.

The public inquiry delivered its final report on 4 September 2024, making 58 recommendations, among them a single regulator for the construction industry. The government accepted all of its findings.

For anyone who looks after fire alarms, sprinklers or emergency lighting, the message is uncomfortable but clear. A test certificate that nobody can find, a fire door replaced without a record, a damper that no one remembers changing: each is a small break in the thread. Safety depends not only on what has been installed, but on whether anyone can prove it.`,
  gloss:{"broke out":"se declaró (un incendio)","blunt":"tajante, sin rodeos","overly complex":"excesivamente complejo","oversight":"supervisión","enforcement":"aplicación (de la ley), control del cumplimiento","prescriptive":"prescriptivo, que dicta exactamente qué hacer","tackle":"abordar, atajar","outcomes-based":"basado en resultados","rulebook":"reglamento, manual de normas","Royal Assent":"sanción real (cuando una ley se aprueba definitivamente)","building control authority":"autoridad de control de la edificación (licencias e inspección)","storeys":"plantas, pisos (BrE; AmE: stories)","hold point":"punto de espera obligatorio: no se sigue sin aprobación","completion certificate":"certificado final de obra","golden thread":"hilo de oro: información completa y actualizada del edificio","life cycle":"ciclo de vida","accountable person":"persona responsable legal del edificio","inquiry":"investigación pública oficial","damper":"compuerta cortafuegos","break in the thread":"ruptura del hilo (aquí: hueco en la información)"},
  q:[
   {q:"What did Hackitt identify as the core of the problem?", o:["A shortage of fire-safety rules","A system that was complex, unclear about responsibility and weakly enforced","Poor-quality materials alone","A lack of money for inspections"], a:1, why:"'This is a systemic problem': normas demasiado complejas, responsabilidades poco claras y supervisión débil."},
   {q:"Why, according to Hackitt, would more prescriptive rules not be enough?", o:["They would be too expensive to write","They would not address the root causes","Builders would refuse to follow them","The regulator could not enforce them"], a:1, why:"'simply adding more prescriptive rules would not tackle the root causes'."},
   {q:"What happens at the second gateway?", o:["A fire statement is submitted with the planning application","The building is registered after residents move in","The regulator must approve the work before construction starts","The fire and rescue service issues a certificate"], a:2, why:"Gateway 2 es un 'hold point before construction begins': empezar sin aprobación es delito."},
   {q:"What is the writer's main point in the final paragraph?", o:["Maintenance teams should replace old equipment more often","Keeping reliable records is part of keeping a building safe","Sprinklers matter more than fire doors","Certificates are mostly unnecessary paperwork"], a:1, why:"'Safety depends not only on what has been installed, but on whether anyone can prove it'."}
  ]}
]);
BANK.sources["r-golden-thread"] = [
  {t:"GOV.UK — Grenfell Tower Inquiry Phase 2 Report: government response (fire on 14 June 2017, 72 lives lost, 18 of them children; report published 4 Sept 2024; 58 recommendations; all findings accepted; single construction regulator)", u:"https://www.gov.uk/government/publications/grenfell-tower-inquiry-phase-2-report-government-response/grenfell-tower-inquiry-phase-2-report-government-response-html"},
  {t:"GOV.UK — Radical reform of building regulatory system needed, finds Dame Judith Hackitt (17 May 2018): 'This is a systemic problem', outcomes-based framework and new regulator", u:"https://www.gov.uk/government/news/radical-reform-of-building-regulatory-system-needed-finds-dame-judith-hackitt"},
  {t:"Building a Safer Future — Independent Review of Building Regulations and Fire Safety: Final Report (Hackitt, May 2018)", u:"https://assets.publishing.service.gov.uk/media/5afc50c840f0b622e4844ab4/Building_a_Safer_Future_-_web.pdf"},
  {t:"GOV.UK — The Building Safety Act (Royal Assent 28 April 2022; Building Safety Regulator; accountable persons; residents' concerns)", u:"https://www.gov.uk/guidance/the-building-safety-act"},
  {t:"GOV.UK — Buildings included in the new more stringent regulatory regime: factsheet (at least 18 m or 7 storeys and at least two residential units)", u:"https://www.gov.uk/government/publications/building-safety-bill-factsheets/buildings-included-in-the-new-more-stringent-regulatory-regime-factsheet"},
  {t:"Building Safety Regulator (HSE) — The three gateways to building safety (Gateway 1 planning and fire statement, Gateway 2 hold point before construction, Gateway 3 completion certificate; BSR as building control authority from October 2023)", u:"https://buildingsafety.campaign.gov.uk/wp-content/uploads/sites/157/2023/11/23_039-Building-Control-Authority-Booklet-3.pdf"},
  {t:"Building Safety Regulator — Understanding the golden thread (Hackitt recommendation, stored digitally, whole life cycle, kept up to date by the Accountable Person)", u:"https://buildingsafety.campaign.gov.uk/building-safety-regulator-making-buildings-safer/building-safety-regulator-news/understanding-the-golden-thread/"}
];

/* Quick play: phrasal verbs, gramática C1 y colocaciones de cumplimiento y seguridad (con explicación en castellano) */
BANK.pv = BANK.pv.concat([
  {s:"The installer tried to ___ the missing fire-stopping, but the inspector spotted it straight away.", o:["cover up","cover over","cover in","cover out"], a:0, why:"cover up = hide a mistake or wrongdoing.", es:"cover up = encubrir, tapar un error o algo irregular. Sustantivo: a cover-up (un encubrimiento)."},
  {s:"The annual fire risk assessment ___ a few issues with the compartmentation on the third floor.", o:["threw up","threw out","threw in","threw over"], a:0, why:"throw up (BrE) = produce or reveal something unexpected.", es:"throw up = sacar a la luz, revelar (problemas, resultados inesperados). Muy británico en informes."},
  {s:"For years, residents' complaints were simply ___ by the management company.", o:["brushed aside","brushed up","brushed out","brushed over"], a:0, why:"brush aside = refuse to take seriously.", es:"brush aside = no hacer caso, despachar sin tomarse en serio (quejas, críticas, objeciones)."},
  {s:"There's no way to ___ the approval stage: starting work without it is an offence.", o:["get round","get over","get through","get by"], a:0, why:"get round (BrE) = avoid or circumvent a rule or problem.", es:"get round = sortear, esquivar (una norma o un obstáculo). AmE: get around."},
  {s:"Could you ___ your notes from the site walk and circulate them by Friday?", o:["type up","type out","type in","type down"], a:0, why:"type up = produce a typed, tidy version of handwritten notes.", es:"type up = pasar a limpio (a ordenador) unas notas o un acta."}
]);
BANK.gram = BANK.gram.concat([
  {s:"___ the panels been tested properly, the fire might not have spread so quickly.", o:["Had","If","Should","Were"], a:0, why:"Inverted third conditional: Had + subject + past participle.", es:"Had the panels been tested = si los paneles se hubieran probado. Condicional 3 sin 'if', formal."},
  {s:"It is essential that every change ___ recorded in the building's records.", o:["be","is being","will be","was"], a:0, why:"Subjunctive after 'essential that': base form.", es:"It is essential that it be recorded = es imprescindible que se registre. Subjuntivo: forma base."},
  {s:"The flats cannot be occupied until the building ___ registered with the regulator.", o:["has been","will be","will have been","is going to be"], a:0, why:"Time clauses (until, when, once) take present tenses, not 'will'.", es:"until it has been registered = hasta que se haya registrado. Tras until/when/once, nunca 'will'."},
  {s:"No sooner ___ the application than the regulator asked for more evidence.", o:["had we submitted","we had submitted","did we submit","have we submitted"], a:0, why:"No sooner + past perfect inversion + than.", es:"No sooner had we submitted… than = nada más enviarla, nos pidieron… Inversión con past perfect y 'than'."},
  {s:"Only when the fire doors had been replaced ___ to sign the certificate.", o:["did the inspector agree","the inspector agreed","agreed the inspector","had agreed the inspector"], a:0, why:"Only when + clause → inversion in the main clause.", es:"Only when…, did the inspector agree = solo cuando…, aceptó el inspector. La inversión va en la principal."}
]);
BANK.mc = BANK.mc.concat([
  {s:"Somebody has to ___ responsibility for keeping the records up to date.", o:["take","make","do","give"], a:0, why:"take responsibility (for) = accept that you are in charge.", es:"take responsibility for = asumir la responsabilidad de. Nunca 'make responsibility'."},
  {s:"Starting work without approval would constitute a criminal ___.", o:["offence","offense","fault","guilt"], a:0, why:"offence is the British spelling (AmE: offense).", es:"offence = delito, infracción. En inglés británico con -ce; 'offense' es americano."},
  {s:"The inquiry's report ___ a damning verdict on the industry.", o:["delivered","made","said","told"], a:0, why:"deliver a verdict = announce a judgement.", es:"deliver a verdict = emitir un veredicto, un juicio. 'damning' = demoledor."},
  {s:"We need to bring the emergency lighting ___ to current standards.", o:["up","on","in","over"], a:0, why:"bring something up to standard = improve it until it complies.", es:"bring up to standard/code = adecuar a la normativa, poner al día."},
  {s:"Fire safety shouldn't be a ___-ticking exercise; it's about real outcomes.", o:["box","square","list","mark"], a:0, why:"box-ticking = doing something just to satisfy formal requirements.", es:"box-ticking = cumplir el expediente, marcar casillas sin pensar en el resultado real."}
]);

/* Work English: protección contra incendios y cumplimiento normativo */
BANK.work = BANK.work.concat([
  {t:"a hold point", m:"a stage at which work must stop until someone gives formal approval", d:["a place to store tools","a break for lunch","a handle on a ladder"], ex:"Concealing the fire-stopping is a hold point: the inspector has to see it first.", es:"hold point = punto de espera: no se puede seguir hasta tener la aprobación."},
  {t:"the golden thread (of information)", m:"accurate, up-to-date information about a building, kept throughout its life", d:["an expensive cable","a long-service award","a bonus scheme"], ex:"If you swap a fire door, update the golden thread the same day.", es:"golden thread = la información completa y al día del edificio durante toda su vida."},
  {t:"the accountable person", m:"the person or organisation legally responsible for safety in an occupied building", d:["the cheapest contractor","the person who pays the rent","an insurance broker"], ex:"Any changes to the alarm system must go through the accountable person.", es:"accountable person = responsable legal de la seguridad del edificio en uso."},
  {t:"a fire strategy", m:"a document explaining how a building is designed to keep people safe in a fire", d:["a plan for a fire drill only","a list of extinguishers to buy","a firefighters' training course"], ex:"Before we move that wall, let's check it against the fire strategy.", es:"fire strategy = estrategia de protección contra incendios del edificio (documento de diseño)."},
  {t:"compartmentation", m:"dividing a building into fire-resisting sections so that fire cannot spread easily", d:["storing files in drawers","splitting a budget","dividing staff into teams"], ex:"Every new cable route through the wall breaks the compartmentation unless it's sealed.", es:"compartmentation = sectorización de incendios."},
  {t:"fire-stopping", m:"sealing gaps around pipes and cables where they pass through fire-resisting walls or floors", d:["putting out a fire","cancelling a drill","switching off an alarm"], ex:"The electricians left the fire-stopping for another trade, and nobody did it.", es:"fire-stopping = sellado cortafuegos de pasos de instalaciones."},
  {t:"a cavity barrier", m:"a material that closes a hidden gap in a wall or façade to stop fire and smoke spreading", d:["a fence round a site","a type of insulation for noise","a dental treatment"], ex:"The survey found cavity barriers missing behind the cladding.", es:"cavity barrier = barrera cortafuegos en cámaras o huecos ocultos (fachadas, falsos techos)."},
  {t:"a completion certificate", m:"official confirmation that building work complies with the regulations", d:["a training diploma","a final invoice","a delivery note"], ex:"We can't hand over until the completion certificate has been issued.", es:"completion certificate = certificado final de obra o de conformidad."},
  {t:"remediation (works)", m:"work done to put right defects, especially safety defects", d:["a medical treatment","a team-building day","a pay rise"], ex:"The remediation works will replace the cladding on two elevations.", es:"remediation = obras de subsanación, corrección de defectos (p. ej., de seguridad)."},
  {t:"box-ticking", m:"doing something only to meet formal requirements, without caring about the real purpose", d:["careful checking","voting in an election","packing for a delivery"], ex:"Our inspections have to find problems, not just be box-ticking.", es:"box-ticking = cumplir el expediente, rellenar casillas sin buscar el objetivo real."}
]);

/* Speaking: shadowing (reunión de cumplimiento y seguridad) y dos preguntas nuevas */
BANK.speak.shadow = BANK.speak.shadow.concat([
  {s:"Before we sign anything off, I'd like to see the evidence for myself.", f:"sign off · see for myself"},
  {s:"Strictly speaking, that door shouldn't have been replaced without a record.", f:"Strictly speaking · shouldn't have been"},
  {s:"I take your point, but it's not something we can afford to get wrong.", f:"I take your point · can afford to"},
  {s:"Can we agree who owns this action, so it doesn't slip through the net?", f:"owns this action · slip through the net"},
  {s:"If it isn't written down, as far as the regulator's concerned, it didn't happen.", f:"as far as … is concerned"}
]);
BANK.speak.prompts = BANK.speak.prompts.concat([
  {id:"sp-records-gap", part:"Work scenario", level:"C1", q:"During an audit, you discover that several fire doors were replaced last year but there are no records or certificates. Explain the risk to the building owner and propose how to fix it."},
  {id:"sp-rules-outcomes", part:"Discussion", level:"C1", q:"Some people argue that detailed rules make buildings safer; others say they encourage box-ticking. Which approach do you think works better, and why?"}
]);

/* Spelling */
BANK.spell = BANK.spell.concat([
  {w:"inquiry", s:"The public inquiry published its final report in 2024.", tip:"BrE: 'inquiry' for an official investigation, 'enquiry' for a question."},
  {w:"compartmentation", s:"Poor compartmentation lets smoke spread.", tip:"compart + ment + ation: three t's, and -ment- in the middle."},
  {w:"accountability", s:"The new regime is about accountability.", tip:"double c, and -ability, not -ibility."},
  {w:"occupancy", s:"The building cannot be used until occupancy is approved.", tip:"double c, single p; -ancy, not -ency."},
  {w:"negligence", s:"The report found evidence of negligence.", tip:"neg-li-gence: -gence, not -gance."},
  {w:"regulatory", s:"It was a complete regulatory overhaul.", tip:"regul + atory: -atory, not -atary."}
]);
