// Extracted from Mull/Mind/MindGrounding.swift (GroundingTechnique.Kind, Grounding.all, Grounding.prompts)

export const groundingKinds = [
  {
    "id": "senses",
    "raw": "Sensory grounding",
    "everyday": "Through the senses",
    "blurb": "Pull attention out of your head and into what's around you."
  },
  {
    "id": "body",
    "raw": "Physical grounding",
    "everyday": "Through the body",
    "blurb": "Feel where you are, physically, right now."
  },
  {
    "id": "mind",
    "raw": "Mental grounding",
    "everyday": "Through the mind",
    "blurb": "Give racing thoughts a simple, absorbing job."
  },
  {
    "id": "comfort",
    "raw": "Soothing grounding",
    "everyday": "Through comfort",
    "blurb": "Remind yourself you're safe, and treat yourself kindly."
  }
];

// Grounding.all. minutes = max(2, steps/2 + 1) (computed). "54321" has its own interactive screen, so no steps. prompt = journaling prompt after the technique
export const groundingTechniques = [
  {
    "id": "54321",
    "title": "5-4-3-2-1",
    "kind": "senses",
    "symbol": "hand.raised",
    "summary": "Name five things you see, four you feel, three you hear, two you smell, one you taste.",
    "when": "Panic, spiralling thoughts, feeling far away.",
    "steps": [],
    "minutes": 2,
    "prompt": "What did you notice around you that you'd usually miss?"
  },
  {
    "id": "name-the-room",
    "title": "Name the Room",
    "kind": "senses",
    "symbol": "eye",
    "summary": "Describe your surroundings in plain detail: colors, shapes, textures.",
    "when": "When your mind is somewhere else and you want to arrive back here.",
    "steps": [
      "Look around slowly. Name every color you can see — out loud or under your breath.",
      "Now find shapes: something round, something square, something with a straight edge.",
      "Pick one object and describe it as if to someone who's never seen it. Its size, its color, what it's made of.",
      "Notice the light. Where is it coming from? Where are the shadows?",
      "Take one slow breath and say where you are: \"I'm in the kitchen. It's Tuesday afternoon.\""
    ],
    "minutes": 3,
    "prompt": "Describe where you are right now, as if to a friend far away."
  },
  {
    "id": "temperature",
    "title": "Temperature Shift",
    "kind": "senses",
    "symbol": "thermometer.snowflake",
    "summary": "Use cold or warmth to give your nervous system something strong and simple to feel.",
    "when": "Intense emotion, the urge to do something you'll regret.",
    "steps": [
      "Find something cold: cold water from a tap, an ice cube, a cold can, or a cool window.",
      "Hold it, or splash cold water on your face and wrists. Stay with the sensation for thirty seconds.",
      "Describe it to yourself: sharp, numb, tingling, spreading.",
      "Now warm your hands — rub them together, or hold a warm mug — and notice the change.",
      "Breathe out slowly and check: has the intensity shifted, even a little?"
    ],
    "minutes": 3,
    "prompt": "What were you feeling before the cold, and what's left of it now?"
  },
  {
    "id": "taste-smell",
    "title": "Taste and Smell",
    "kind": "senses",
    "symbol": "cup.and.saucer",
    "summary": "One strong flavor or scent, noticed slowly from start to finish.",
    "when": "When you need something quick and portable.",
    "steps": [
      "Find something with a strong taste or smell: mint, coffee, a lemon, soap, hand cream.",
      "Smell it first. Breathe in slowly and name what you notice.",
      "If it's food, take a small taste. Let it sit. Notice where on your tongue you feel it.",
      "Describe how it changes over the next ten seconds.",
      "Notice what's left once it fades."
    ],
    "minutes": 3,
    "prompt": "What memory, if any, did that taste or smell bring back?"
  },
  {
    "id": "sound-map",
    "title": "Sound Map",
    "kind": "senses",
    "symbol": "ear",
    "summary": "Listen outward in rings: the sounds closest to you, then further, then furthest.",
    "when": "When your thoughts are loud and the room feels far away.",
    "steps": [
      "Sit still for a moment and let your eyes rest on one spot.",
      "Listen for the sounds closest to you: your breath, your clothes, the chair.",
      "Now the sounds in the room: a hum, a clock, a fan, a fridge.",
      "Now further out: traffic, birds, voices, wind, a distant door.",
      "Come back in, ring by ring, until you're listening to your own breath again."
    ],
    "minutes": 3,
    "prompt": "Which sound was the most comforting, and why?"
  },
  {
    "id": "colour-hunt",
    "title": "Color Hunt",
    "kind": "senses",
    "symbol": "paintpalette",
    "summary": "Pick a color and find five things that are that color.",
    "when": "Anywhere you can look around — waiting rooms, buses, your desk.",
    "steps": [
      "Choose a color. Blue is a good one to start with.",
      "Find one thing that color. Name it quietly.",
      "Find four more. Look in places you'd usually skip: corners, floors, ceilings.",
      "Notice the different shades. Which is the darkest? The lightest?",
      "Choose a second color and go again if you'd like."
    ],
    "minutes": 3,
    "prompt": "What did you find that you hadn't noticed before today?"
  },
  {
    "id": "feet-floor",
    "title": "Feet on the Floor",
    "kind": "body",
    "symbol": "shoeprints.fill",
    "summary": "Press your feet into the ground and feel yourself supported.",
    "when": "Anywhere — in a meeting, on a call, at a table.",
    "steps": [
      "Sit or stand with both feet flat on the floor.",
      "Press down gently through your heels. Notice the floor pressing back.",
      "Now through the balls of your feet, then your toes.",
      "Notice the weight of your body in the chair, or through your legs.",
      "Say to yourself: \"The floor is holding me. I'm here.\" Breathe out slowly."
    ],
    "minutes": 3,
    "prompt": "What is holding you up right now, in your body and in your life?"
  },
  {
    "id": "hold-describe",
    "title": "Hold and Describe",
    "kind": "body",
    "symbol": "hand.point.up.left",
    "summary": "Pick up something nearby and explore it with your hands.",
    "when": "When your thoughts won't settle on anything.",
    "steps": [
      "Pick up any small object near you — keys, a pen, a stone, your phone case.",
      "Feel its weight. Is it heavier or lighter than you expected?",
      "Run your fingers over it. Find the smoothest part and the roughest.",
      "Notice its temperature, and whether it warms in your hand.",
      "Describe it in three words, then put it down gently."
    ],
    "minutes": 3,
    "prompt": "What did the object feel like, and how do you feel now?"
  },
  {
    "id": "muscle-release",
    "title": "Muscle Release",
    "kind": "body",
    "symbol": "figure.cooldown",
    "summary": "Tense and release, from your hands up to your shoulders.",
    "when": "When stress has settled into your body as tightness.",
    "steps": [
      "Make tight fists. Hold for five seconds… and let go. Notice the difference.",
      "Press your arms into your sides. Hold… and release.",
      "Lift your shoulders toward your ears. Hold… and drop them.",
      "Scrunch your face tight. Hold… and soften it.",
      "Take one slow breath and notice where your body feels looser now."
    ],
    "minutes": 3,
    "prompt": "Where do you tend to hold tension, and what might it be carrying?"
  },
  {
    "id": "butterfly",
    "title": "Butterfly Hug",
    "kind": "body",
    "symbol": "hands.and.sparkles",
    "summary": "Cross your arms and tap gently, left and right, like a slow heartbeat.",
    "when": "Distress after a hard moment or memory.",
    "steps": [
      "Cross your arms over your chest so your hands rest near your collarbones.",
      "Tap gently with one hand, then the other, slowly — like a calm heartbeat.",
      "Keep tapping and breathe slowly through your nose.",
      "Notice what you feel without trying to change it.",
      "After a minute or two, stop, rest your hands, and take a slow breath."
    ],
    "minutes": 3,
    "prompt": "What would you say to yourself in the moment just before you started?"
  },
  {
    "id": "wall-push",
    "title": "Wall Push",
    "kind": "body",
    "symbol": "figure.strengthtraining.functional",
    "summary": "Push hard against a wall and let your muscles do the work of settling you.",
    "when": "Anger, agitation, or energy with nowhere to go.",
    "steps": [
      "Stand an arm's length from a wall and place both palms flat against it.",
      "Push, as if you could move the wall. Use your arms, back and legs.",
      "Hold the push for ten seconds, breathing out the whole time.",
      "Let go and notice the warmth and tingling in your arms.",
      "Repeat two more times, then let your arms hang loose."
    ],
    "minutes": 3,
    "prompt": "What was the energy in you asking for?"
  },
  {
    "id": "slow-walk",
    "title": "Slow Walk",
    "kind": "body",
    "symbol": "figure.walk",
    "summary": "Walk ten steps more slowly than you ever do, feeling each one.",
    "when": "Restlessness, or when sitting still makes it worse.",
    "steps": [
      "Find a short stretch of floor or path, ten steps long.",
      "Lift one foot slowly. Notice the shift of weight onto the other.",
      "Place it down heel first, then the ball, then the toes.",
      "Keep going, step by step, as slowly as you can manage.",
      "At the end, stand still for a breath and feel both feet on the ground."
    ],
    "minutes": 3,
    "prompt": "What changed when you slowed down?"
  },
  {
    "id": "categories",
    "title": "Categories",
    "kind": "mind",
    "symbol": "list.bullet",
    "summary": "Name things in a category, A to Z.",
    "when": "Racing or looping thoughts, trouble sleeping.",
    "steps": [
      "Choose a category: animals, cities, foods, sports teams, songs.",
      "Start with A and name one for each letter.",
      "If you get stuck, skip the letter — it's not a test.",
      "When you finish, or lose interest, choose another category.",
      "Notice how much quieter your mind is than when you started."
    ],
    "minutes": 3,
    "prompt": "What were your thoughts doing before you started, and what are they doing now?"
  },
  {
    "id": "count-back",
    "title": "Count Backwards",
    "kind": "mind",
    "symbol": "number",
    "summary": "Count down from 100 in sevens.",
    "when": "When you need your attention fully occupied for a minute.",
    "steps": [
      "Start at 100.",
      "Subtract seven: 93, 86, 79… Say each number out loud or in your head.",
      "If you lose your place, start again at 100. That's fine.",
      "Too hard? Count back in threes. Too easy? Try thirteens.",
      "Stop when you reach zero, or when you feel steadier."
    ],
    "minutes": 3,
    "prompt": "Name one small thing you can do in the next hour."
  },
  {
    "id": "orient",
    "title": "Orient Yourself",
    "kind": "mind",
    "symbol": "location",
    "summary": "State the plain facts: where you are, when it is, what's true right now.",
    "when": "After a flashback, a nightmare, or feeling unreal.",
    "steps": [
      "Say your name.",
      "Say where you are: the room, the building, the town.",
      "Say the day, the date and roughly the time.",
      "Name something you did earlier today, and something you'll do later.",
      "Say: \"That was then. This is now. Right now, I'm safe.\""
    ],
    "minutes": 3,
    "prompt": "What's true right now that wasn't true then?"
  },
  {
    "id": "routine",
    "title": "Describe a Routine",
    "kind": "mind",
    "symbol": "cup.and.saucer.fill",
    "summary": "Walk through an everyday task in slow detail.",
    "when": "When you can't concentrate on anything else.",
    "steps": [
      "Pick a routine you know well: making coffee, tying your shoes, driving to work.",
      "Describe the very first step, in detail.",
      "Then the next, and the next. Include the sounds and the small movements.",
      "If your mind wanders, go back to the last step you remember.",
      "Finish the routine, and notice how present you've become."
    ],
    "minutes": 3,
    "prompt": "Which everyday moment brings you the most steadiness?"
  },
  {
    "id": "spell-backwards",
    "title": "Spell It Backwards",
    "kind": "mind",
    "symbol": "textformat.abc",
    "summary": "Spell everyday words backwards, letter by letter.",
    "when": "When worry keeps pulling you back to the same thought.",
    "steps": [
      "Pick an easy word you can see: lamp, door, window.",
      "Spell it backwards, slowly: P-M-A-L.",
      "Pick a longer one: kitchen, umbrella, afternoon.",
      "Try your own name, then the name of the street you live on.",
      "Notice that, for a moment, there was no room for anything else."
    ],
    "minutes": 3,
    "prompt": "What thought were you stepping away from, and does it feel any different now?"
  },
  {
    "id": "safe-place",
    "title": "Safe Place",
    "kind": "comfort",
    "symbol": "house",
    "summary": "Picture a place where you feel calm and safe.",
    "when": "Anxiety, before sleep, after a difficult conversation.",
    "steps": [
      "Close your eyes if that feels okay, and think of a place where you feel safe — real or imagined.",
      "Notice what you can see there: the light, the colors, the shapes.",
      "Notice what you can hear, and the temperature of the air.",
      "Notice how your body feels in this place.",
      "Know you can come back here any time. Open your eyes when you're ready."
    ],
    "minutes": 3,
    "prompt": "Describe your safe place in a few lines, so you can find it again."
  },
  {
    "id": "kind-words",
    "title": "Kind Words",
    "kind": "comfort",
    "symbol": "heart.text.square",
    "summary": "Say a few lines you'd say to a friend going through this.",
    "when": "Shame, self-criticism, or feeling overwhelmed.",
    "steps": [
      "Put a hand on your chest or your arm, if that feels okay.",
      "Say: \"This is hard right now.\"",
      "Say: \"I'm not the only one who feels this way.\"",
      "Say: \"I can be kind to myself while I get through this.\"",
      "Add anything you'd say to a friend. Then take one slow breath."
    ],
    "minutes": 3,
    "prompt": "Write the kindest thing you could say to yourself today."
  },
  {
    "id": "soothing-object",
    "title": "Soothing Object",
    "kind": "comfort",
    "symbol": "teddybear",
    "summary": "Hold something soft or familiar and let it remind you that you're okay.",
    "when": "Loneliness, grief, or feeling small.",
    "steps": [
      "Find something comforting: a blanket, a jumper, a pet, a soft toy, a smooth stone.",
      "Hold it close. Notice its weight and texture.",
      "If it has a smell, breathe it in slowly.",
      "Think of one good memory it carries, or one reason it matters to you.",
      "Stay with it for a few breaths before you put it down."
    ],
    "minutes": 3,
    "prompt": "What does that object mean to you?"
  },
  {
    "id": "anchor-phrase",
    "title": "Anchor Phrase",
    "kind": "comfort",
    "symbol": "anchor",
    "summary": "A few steady words, repeated slowly with your breath.",
    "when": "When panic rises fast and you need something to hold onto.",
    "steps": [
      "Choose a short phrase: \"I'm here. I'm safe. This will pass.\"",
      "Breathe in, and say the first part in your head.",
      "Breathe out, and say the rest.",
      "Repeat it for ten slow breaths. Let the words get quieter each time.",
      "Keep the phrase. It's yours to use whenever you need it."
    ],
    "minutes": 3,
    "prompt": "Write your anchor phrase, and when you might need it next."
  }
];

export const groundingPrompts = {
  "54321": "What did you notice around you that you'd usually miss?",
  "name-the-room": "Describe where you are right now, as if to a friend far away.",
  "temperature": "What were you feeling before the cold, and what's left of it now?",
  "taste-smell": "What memory, if any, did that taste or smell bring back?",
  "sound-map": "Which sound was the most comforting, and why?",
  "colour-hunt": "What did you find that you hadn't noticed before today?",
  "feet-floor": "What is holding you up right now, in your body and in your life?",
  "hold-describe": "What did the object feel like, and how do you feel now?",
  "muscle-release": "Where do you tend to hold tension, and what might it be carrying?",
  "butterfly": "What would you say to yourself in the moment just before you started?",
  "wall-push": "What was the energy in you asking for?",
  "slow-walk": "What changed when you slowed down?",
  "categories": "What were your thoughts doing before you started, and what are they doing now?",
  "count-back": "Name one small thing you can do in the next hour.",
  "orient": "What's true right now that wasn't true then?",
  "routine": "Which everyday moment brings you the most steadiness?",
  "spell-backwards": "What thought were you stepping away from, and does it feel any different now?",
  "safe-place": "Describe your safe place in a few lines, so you can find it again.",
  "kind-words": "Write the kindest thing you could say to yourself today.",
  "soothing-object": "What does that object mean to you?",
  "anchor-phrase": "Write your anchor phrase, and when you might need it next."
};

export const groundingDefaultPrompt = "What do you notice in yourself now, compared with a few minutes ago?";
