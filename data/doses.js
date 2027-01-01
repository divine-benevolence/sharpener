// One thing to do away from the screen. what | why | which of the big levers it pulls
export default String.raw`
Walk for ten minutes, fast enough that singing would be hard.|Inactivity is on the list of risks you can change. Too few puzzles is not.|Exercise
Call someone you have not spoken to this month.|Isolation is one of the 14 risk factors on the Lancet Commission's list. A call counts.|People
Check when you last had your blood pressure taken.|High blood pressure in midlife is among the best-established risks, and it has no symptoms.|Heart
Decide now when you will put the phone away tonight.|The brain files the day's memories while you sleep.|Sleep
If people seem to mumble lately, book a hearing test.|Untreated hearing loss is one of the largest risks you can do something about.|Hearing
Eat something green today, and a handful of nuts or beans.|Trials of healthy living that helped cognition all included better food.|Food
Stand on one leg while you brush your teeth, near something to hold.|Balance can be trained, and a fall can injure the brain.|Exercise
Take a route you have never taken.|New places make the brain build a new map.|Novelty
Learn the name of someone you see every week. Use it.|You train memory and gain a neighbour.|People
Teach someone the word you have just learned.|Explaining a thing is among the best ways to keep it.|People
Climb the stairs next time there is a lift.|Short bursts of effort add up.|Exercise
Cook something from memory, without the recipe.|Planning, order and timing, with dinner as the prize.|Novelty
Sit down and stand up ten times, without your hands if you can.|Leg strength keeps you moving, and moving keeps you well.|Exercise
Get outside in daylight before noon.|Morning light sets the clock that decides how you sleep.|Sleep
Book the eye test you have been putting off.|Vision loss joined the list of risks you can change in 2024.|Sight
Write down three things you remember about yesterday.|Pulling memories back is what keeps them.|Memory
Wear the helmet, and the seat belt.|Head injury is on the list too.|Safety
Write one paragraph by hand, to someone.|It is slower, and that is the point.|People
Learn one sentence in a language you do not speak, and say it aloud.|Learning something hard and new is the kind of challenge that seems to matter.|Novelty
Have one drink fewer than usual this week, or none.|Heavy drinking is on the list of risks.|Heart
If you smoke, tell one person today that you want to stop.|Stopping helps at any age, and it goes better with company.|Heart
Invite someone to do the next set with you.|The same questions are waiting for both of you.|People
Dance to one song. Nobody is scoring.|Exercise, memory, music and, if you are lucky, company.|Exercise
Carry something heavy for a minute, safely.|Muscle work twice a week is part of every guideline.|Exercise
Listen to a whole piece of music and do nothing else.|Attention is a skill. It gets better with use.|Attention
Ask an older person how something used to be done.|They keep it alive by telling you. So do you, by asking.|People
Put tomorrow's hardest task first on a list, on paper.|A clear head sleeps better.|Sleep
Ask about your cholesterol at your next check-up.|High LDL cholesterol in midlife joined the list of risks in 2024.|Heart
`.trim().split('\n').map((l) => { const [what, why, lever] = l.split('|'); return { what, why, lever }; });
