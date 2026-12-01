// Practical philosophy track: Stoicism first.
// Passages are quoted from public-domain translations (all published before 1929):
//   Marcus Aurelius, Meditations, tr. George Long (1862)
//   Epictetus, Discourses, tr. George Long (1877)
//   Epictetus, Enchiridion, tr. P. E. Matheson (1916)
//   Seneca, Moral Letters to Lucilius, tr. Richard M. Gummere (1917)
// References use the standard book.section / letter numbering. Each passage was located in the
// supplied compilation and its book was checked against the nearest book header.
// The compilation file itself (a 2014 commercial edition) is not a source; clean copies are on
// Project Gutenberg and Wikisource.
DATA.stoa = {
 intro: "Philosophy as a way of life: short daily readings from the Roman Stoics, the exercises they actually prescribed, and a private journal to close the loop. Stoicism is the first tradition in this track; others can follow.",
 why: "The Stoics taught that we suffer less from events than from our judgements about them, and that the work of a life is to tend what is in our power. That is a training discipline as much as a philosophy. It fits beside a martial art, and it maps onto the agency cycle: noticing an impression, testing the judgement, choosing, acting and reviewing.",
 translations: [
  ["Marcus Aurelius", "Meditations", "George Long", 1862],
  ["Epictetus", "Discourses", "George Long", 1877],
  ["Epictetus", "Enchiridion (Handbook)", "P. E. Matheson", 1916],
  ["Seneca", "Moral Letters to Lucilius", "Richard M. Gummere", 1917]
 ],
 passages: [
  {id:"control", au:"Epictetus", work:"Enchiridion", ref:"1", tr:"Matheson", theme:"What is in our power", cycle:"Model",
   text:"Of all existing things some are in our power, and others are not in our power. In our power are thought, impulse, will to get and will to avoid, and, in a word, everything which is our own doing. Things not in our power include the body, property, reputation, office, and, in a word, everything which is not our own doing."},
  {id:"judgements", au:"Epictetus", work:"Enchiridion", ref:"5", tr:"Matheson", theme:"Judgements, not events", cycle:"Perceive",
   text:"What disturbs men's minds is not events but their judgements on events."},
  {id:"education", au:"Epictetus", work:"Enchiridion", ref:"5", tr:"Matheson", theme:"Taking responsibility", cycle:"Learn",
   text:"To accuse others for one's own misfortunes is a sign of want of education; to accuse oneself shows that one's education has begun; to accuse neither oneself nor others shows that one's education is complete."},
  {id:"will", au:"Epictetus", work:"Enchiridion", ref:"8", tr:"Matheson", theme:"Acceptance", cycle:"Value / imagine",
   text:"Ask not that events should happen as you will, but let your will be that events should happen as they do, and you shall have peace."},
  {id:"contest", au:"Epictetus", work:"Enchiridion", ref:"51", tr:"Matheson", theme:"Begin now", cycle:"Decide",
   text:"Remember that the hour of struggle is come, the Olympic contest is here and you may put off no longer."},
  {id:"habit", au:"Epictetus", work:"Discourses", ref:"II.18", tr:"Long", theme:"Practice makes the faculty", cycle:"Act",
   text:"Every habit and faculty is maintained and increased by the corresponding actions: the habit of walking by walking, the habit of running by running. If you would be a good reader, read; if a writer, write."},
  {id:"morning", au:"Marcus Aurelius", work:"Meditations", ref:"II.1", tr:"Long", theme:"Morning preparation", cycle:"Value / imagine",
   text:"Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil."},
  {id:"retreat", au:"Marcus Aurelius", work:"Meditations", ref:"IV.3", tr:"Long", theme:"The inner retreat", cycle:"Sense",
   text:"It is in thy power whenever thou shalt choose to retire into thyself. For nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul."},
  {id:"obstacle", au:"Marcus Aurelius", work:"Meditations", ref:"V.20", tr:"Long", theme:"The obstacle becomes the way", cycle:"Feedback",
   text:"The mind converts and changes every hindrance to its activity into an aid; and so that which is a hindrance is made a furtherance to an act; and that which is an obstacle on the road helps us on this road."},
  {id:"simple", au:"Marcus Aurelius", work:"Meditations", ref:"VI.30", tr:"Long", theme:"Character", cycle:"Value / imagine",
   text:"Keep thyself then simple, good, pure, serious, free from affectation, a friend of justice, a worshipper of the gods, kind, affectionate, strenuous in all proper acts."},
  {id:"lastday", au:"Marcus Aurelius", work:"Meditations", ref:"VII.69", tr:"Long", theme:"Each day complete", cycle:"Act",
   text:"The perfection of moral character consists in this, in passing every day as the last, and in being neither violently excited nor torpid nor playing the hypocrite."},
  {id:"pained", au:"Marcus Aurelius", work:"Meditations", ref:"VIII.47", tr:"Long", theme:"Judgements, not events", cycle:"Perceive",
   text:"If thou art pained by any external thing, it is not this thing that disturbs thee, but thy own judgement about it. And it is in thy power to wipe out this judgement now."},
  {id:"above", au:"Marcus Aurelius", work:"Meditations", ref:"IX.30", tr:"Long", theme:"The view from above", cycle:"Model",
   text:"Look down from above on the countless herds of men and their countless solemnities, and the infinitely varied voyagings in storms and calms."},
  {id:"besuch", au:"Marcus Aurelius", work:"Meditations", ref:"X.16", tr:"Long", theme:"Deeds over talk", cycle:"Act",
   text:"No longer talk at all about the kind of man that a good man ought to be, but be such."},
  {id:"hour", au:"Seneca", work:"Letters", ref:"1", tr:"Gummere", theme:"Time", cycle:"Decide",
   text:"Hold every hour in your grasp. Lay hold of to-day's task, and you will not need to depend so much upon tomorrow's. While we are postponing, life speeds by."},
  {id:"rises", au:"Seneca", work:"Letters", ref:"13", tr:"Gummere", theme:"Rising again", cycle:"Feedback",
   text:"[The fighter] who has been downed in body but not in spirit, one who, as often as he falls, rises again with greater defiance than ever."},
  {id:"imagination", au:"Seneca", work:"Letters", ref:"13", tr:"Gummere", theme:"Fear", cycle:"Perceive",
   text:"There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality."},
  {id:"deeds", au:"Seneca", work:"Letters", ref:"20", tr:"Gummere", theme:"Deeds over talk", cycle:"Act",
   text:"Philosophy teaches us to act, not to speak; it exacts of every man that he should live according to his own standards, that his life should not be out of harmony with his words."}
 ],
 exercises: [
  {id:"dichotomy", name:"Sort what's in your power", basis:"control", cycle:"Model", when:"Any time you feel stuck or anxious",
   steps:["Name the situation in one line.","List what is up to you: your judgements, intentions, effort, response.","List what is not: other people, outcomes, the past, your body's limits today.","Put your effort only into the first list. For the second, practise acceptance."]},
  {id:"morning", name:"Morning preparation", basis:"morning", cycle:"Value / imagine", when:"Before the day starts",
   steps:["Picture the day ahead, including the people and moments likely to test you.","Decide now how you want to meet them: patiently, honestly, with effort.","Pick one tenet or virtue to practise today."]},
  {id:"assent", name:"Test the impression", basis:"judgements", cycle:"Perceive", when:"When something upsets you",
   steps:["Notice the jolt. Pause before reacting.","Separate the event (what a camera would record) from your judgement about it.","Ask: is this judgement accurate? Is it helpful? Is the thing in my power?","Respond to the event, not to the story about it."]},
  {id:"obstacle", name:"Turn the obstacle", basis:"obstacle", cycle:"Feedback", when:"After a setback in training or life",
   steps:["Name the obstacle plainly.","Ask what it lets you practise: patience, technique, humility, persistence.","Write the next small action that uses the obstacle rather than fights it."]},
  {id:"above", name:"The view from above", basis:"above", cycle:"Model", when:"When a problem feels enormous",
   steps:["Picture yourself from above: the room, the city, the country, the planet.","Widen to the whole span of human time.","Return to your situation and notice what still matters and what no longer does."]},
  {id:"review", name:"Evening review", basis:"education", cycle:"Learn", when:"Before sleep, 3–5 minutes",
   steps:["What did I do well today?","Where did I fall short, and what was in my power?","What will I do differently tomorrow?","Hold yourself to account without blame. Seneca describes this nightly self-examination in On Anger (III.36)."]}
 ],
 tenets: {
  "Courtesy": {p:"morning", note:"Marcus prepares each morning to meet difficult people, and refuses to be angry with his “kinsman”. That is courtesy as a discipline, not a mood."},
  "Integrity": {p:"deeds", note:"Seneca: philosophy teaches us to act, not to speak. Integrity is a life in harmony with one's words."},
  "Perseverance": {p:"habit", note:"Epictetus: every faculty is kept and grown by its own practice. The same logic is behind repeating a pattern until it is part of you."},
  "Self-Control": {p:"control", note:"The Stoic core: govern what is in your power (judgement, impulse, effort) and let go of the rest."},
  "Indomitable Spirit": {p:"rises", note:"Seneca's fighter who, however often he falls, rises again. Marcus adds that the obstacle on the road helps us on the road."}
 },
 tenetNote: "Dojang's comparative note. Gen. Choi illustrates the tenets with Confucius, Lao-Tzu, Robert Bruce and Leonidas, not with the Stoics. These pairings are offered for reflection, not as his teaching.",
 prompts: [
  "What is one thing that troubled you today, and was it in your power?",
  "Where did your judgement about an event cause more trouble than the event itself?",
  "What obstacle did you meet in training, and what did it let you practise?",
  "Which tenet did you live well today? Which one will you work on tomorrow?",
  "What did you put off today that you could do tomorrow first?"
 ],
 journalNote: "Your journal stays in this browser on this device. It is never sent anywhere, and clearing your browser data erases it."
};
