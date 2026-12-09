// Extracted from Mull/Mind/MindContent.swift (PracticeKind, BreathPattern, Library, Focus, Affirmations, JournalPrompts, MindMood)

// PracticeKind: chip (short) and label (long)
export const practiceKinds = [
  {
    "id": "meditation",
    "chip": "Meditation",
    "label": "Guided Meditation"
  },
  {
    "id": "breathing",
    "chip": "Breathing",
    "label": "Breathing Exercise"
  },
  {
    "id": "visualization",
    "chip": "Visualization",
    "label": "Visualization"
  },
  {
    "id": "bodyScan",
    "chip": "Body Scan",
    "label": "Body Scan"
  },
  {
    "id": "selfCompassion",
    "chip": "Self-Compassion",
    "label": "Self-Compassion"
  }
];

// BreathPattern statics keyed by Swift name. phases: label, seconds, target (circle size at end of phase, 0 empty..1 full). cycle = sum of seconds. wimHof is computed in Swift (30 power breaths + retention)
export const breathPatterns = {
  "fiveFive": {
    "id": "fiveFive",
    "name": "5 in, 5 out",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 5,
        "target": 1
      },
      {
        "label": "Breathe out",
        "seconds": 5,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 10
  },
  "extendedExhale": {
    "id": "extendedExhale",
    "name": "4 in, 6 out",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 4,
        "target": 1
      },
      {
        "label": "Breathe out slowly",
        "seconds": 6,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 10
  },
  "coherent": {
    "id": "coherent",
    "name": "Resonant · 5.5 in, 5.5 out",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 5.5,
        "target": 1
      },
      {
        "label": "Breathe out",
        "seconds": 5.5,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 11
  },
  "box": {
    "id": "box",
    "name": "Box · 4-4-4-4",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 4,
        "target": 1
      },
      {
        "label": "Hold",
        "seconds": 4,
        "target": 1
      },
      {
        "label": "Breathe out",
        "seconds": 4,
        "target": 0
      },
      {
        "label": "Hold",
        "seconds": 4,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 16
  },
  "fourSevenEight": {
    "id": "fourSevenEight",
    "name": "4-7-8 · for sleep",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 4,
        "target": 1
      },
      {
        "label": "Hold",
        "seconds": 7,
        "target": 1
      },
      {
        "label": "Breathe out slowly",
        "seconds": 8,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 19
  },
  "wimHof": {
    "id": "wimHof",
    "name": "Wim Hof · 30 power breaths, retention",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Breathe in",
        "seconds": 1.5,
        "target": 1
      },
      {
        "label": "Let it go",
        "seconds": 1.5,
        "target": 0.3
      },
      {
        "label": "Hold, lungs empty",
        "seconds": 15,
        "target": 0
      },
      {
        "label": "Recovery breath in",
        "seconds": 2,
        "target": 1
      },
      {
        "label": "Hold",
        "seconds": 15,
        "target": 1
      }
    ],
    "caution": "A simplified guide. Sit or lie down, and never do it in water or while driving. Stop if you feel unwell.",
    "cycle": 122
  },
  "sigh": {
    "id": "sigh",
    "name": "Double inhale · long exhale",
    "phases": [
      {
        "label": "Breathe in",
        "seconds": 2.5,
        "target": 0.8
      },
      {
        "label": "Sip in a little more",
        "seconds": 1.2,
        "target": 1
      },
      {
        "label": "Long breath out",
        "seconds": 6.5,
        "target": 0
      }
    ],
    "caution": null,
    "cycle": 10.2
  }
};

// Library.breathing: breathing practices (breath = key into breathPatterns; script empty). meta = Practice.meta
export const breathing = [
  {
    "id": "sigh",
    "title": "Physiological Sigh",
    "summary": "A double inhale and a long exhale. The quickest way to take the edge off stress.",
    "minutes": 2,
    "kind": "breathing",
    "scene": "dunes",
    "seed": 12,
    "ambience": null,
    "breath": "sigh",
    "script": [],
    "useFor": "Stressed right now",
    "recording": null,
    "meta": "2 min  ·  Breathing Exercise"
  },
  {
    "id": "deep-breathing",
    "title": "Resonant Breathing",
    "summary": "About five and a half breaths a minute, where heart and breath fall into rhythm.",
    "minutes": 5,
    "kind": "breathing",
    "scene": "valley",
    "seed": 3,
    "ambience": null,
    "breath": "coherent",
    "script": [],
    "useFor": "To settle deeply",
    "recording": null,
    "meta": "5 min  ·  Breathing Exercise"
  },
  {
    "id": "five-five",
    "title": "5-5 Breathing",
    "summary": "Five counts in, five counts out. Simple, even, and easy to take anywhere.",
    "minutes": 5,
    "kind": "breathing",
    "scene": "hills",
    "seed": 14,
    "ambience": null,
    "breath": "fiveFive",
    "script": [],
    "useFor": "Everyday calm",
    "recording": null,
    "meta": "5 min  ·  Breathing Exercise"
  },
  {
    "id": "box-breathing",
    "title": "Box Breathing",
    "summary": "Four counts in, hold, out, hold. Steady focus under pressure.",
    "minutes": 4,
    "kind": "breathing",
    "scene": "steps",
    "seed": 5,
    "ambience": null,
    "breath": "box",
    "script": [],
    "useFor": "Need to focus",
    "recording": null,
    "meta": "4 min  ·  Breathing Exercise"
  },
  {
    "id": "extended-exhale",
    "title": "Extended Exhale",
    "summary": "A breath out longer than the breath in, telling your body it's safe to stand down.",
    "minutes": 5,
    "kind": "breathing",
    "scene": "lake",
    "seed": 15,
    "ambience": null,
    "breath": "extendedExhale",
    "script": [],
    "useFor": "Anxious or on edge",
    "recording": null,
    "meta": "5 min  ·  Breathing Exercise"
  },
  {
    "id": "four-seven-eight",
    "title": "4-7-8 Wind Down",
    "summary": "In for four, hold for seven, out for eight. A long exhale for bedtime.",
    "minutes": 4,
    "kind": "breathing",
    "scene": "night",
    "seed": 9,
    "ambience": null,
    "breath": "fourSevenEight",
    "script": [],
    "useFor": "Can't sleep",
    "recording": null,
    "meta": "4 min  ·  Breathing Exercise"
  },
  {
    "id": "wim-hof",
    "title": "Wim Hof",
    "summary": "Thirty power breaths, then a breath hold. Energizing rather than calming.",
    "minutes": 6,
    "kind": "breathing",
    "scene": "hills",
    "seed": 18,
    "ambience": null,
    "breath": "wimHof",
    "script": [],
    "useFor": "Want energy",
    "recording": null,
    "meta": "6 min  ·  Breathing Exercise"
  }
];

// Library.all: guided practices. script = Cue list {text, hold}; hold defaults to 1 (relative pause after the line). ambience = SoundLayer case name; scene = MindVista raw value
export const meditations = [
  {
    "id": "calmer-mind",
    "title": "A Calmer Mind",
    "summary": "Settle the chatter and rest in the quiet underneath it.",
    "minutes": 12,
    "kind": "meditation",
    "scene": "valley",
    "seed": 4,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. For the next ten minutes, there's nothing you need to do, and nowhere you need to be.",
        "hold": 0.4
      },
      {
        "text": "Find a comfortable way to sit. Upright, but not stiff. Let your hands rest wherever they're comfortable.",
        "hold": 0.5
      },
      {
        "text": "Let your eyes close, or lower your gaze and let it rest softly on the floor.",
        "hold": 0.5
      },
      {
        "text": "Take a slow breath in through your nose… and let it go through your mouth.",
        "hold": 0.7
      },
      {
        "text": "Once more. Breathe in… and let it all go.",
        "hold": 0.7
      },
      {
        "text": "And one more, a little slower this time. In… and out.",
        "hold": 0.8
      },
      {
        "text": "Now let your breath find its own rhythm. You don't need to control it. Just let it be.",
        "hold": 1
      },
      {
        "text": "Notice the places where your body is supported. Your feet on the floor. Your weight in the chair.",
        "hold": 1
      },
      {
        "text": "Let yourself be held by whatever is beneath you. You don't have to hold yourself up right now.",
        "hold": 1
      },
      {
        "text": "Notice any sounds around you. Near sounds, and far sounds. Let them come and go, without needing to name them.",
        "hold": 1
      },
      {
        "text": "Now bring your attention to your breath. Find the place where you feel it most clearly.",
        "hold": 1
      },
      {
        "text": "Maybe it's the cool air at the tip of your nose. Maybe it's the rise and fall of your chest, or your belly.",
        "hold": 1
      },
      {
        "text": "Wherever it is, rest your attention there, lightly. Like a hand resting on a table.",
        "hold": 1.2
      },
      {
        "text": "Feel one full breath. The beginning of the in-breath… all the way to the end of the out-breath.",
        "hold": 1.2
      },
      {
        "text": "Thoughts will come. That's not a mistake. That's simply what minds do.",
        "hold": 1
      },
      {
        "text": "When you notice you've been thinking, gently name it. Thinking. And come back to the breath.",
        "hold": 1.2
      },
      {
        "text": "There's no need to push thoughts away. Just let them pass, the way clouds pass across the sky.",
        "hold": 1
      },
      {
        "text": "Imagine your mind as a mountain, and your thoughts as weather moving over it.",
        "hold": 1.2
      },
      {
        "text": "Some weather is bright. Some is stormy. The mountain stays where it is. Steady. Unmoved.",
        "hold": 1.4
      },
      {
        "text": "Come back to the breath. In… and out.",
        "hold": 1.2
      },
      {
        "text": "Each time you notice you've drifted and come back, that's the practice. That moment of returning is the whole point.",
        "hold": 1
      },
      {
        "text": "You can't fail at this. Every return counts.",
        "hold": 1.2
      },
      {
        "text": "Now let your out-breath grow a little longer than your in-breath.",
        "hold": 1
      },
      {
        "text": "Breathe in for a count of four… and out for a count of six.",
        "hold": 1.2
      },
      {
        "text": "In for four… out for six. Feel your body soften a little more on each out-breath.",
        "hold": 1.4
      },
      {
        "text": "Let your shoulders drop. Let your jaw loosen. Let the small muscles around your eyes relax.",
        "hold": 1.2
      },
      {
        "text": "Now let the breath go back to its natural rhythm.",
        "hold": 1
      },
      {
        "text": "See if you can notice the tiny pause at the end of each out-breath. A small moment of stillness.",
        "hold": 1.4
      },
      {
        "text": "Rest in that pause, just for a moment, before the next breath comes on its own.",
        "hold": 1.6
      },
      {
        "text": "If your mind is busy, that's alright. A busy mind can still rest in awareness.",
        "hold": 1
      },
      {
        "text": "Notice that you can be aware of thoughts without being carried away by them. You're the one watching.",
        "hold": 1.4
      },
      {
        "text": "Like sitting on a riverbank, watching leaves float by. You don't have to jump in after each one.",
        "hold": 1.6
      },
      {
        "text": "Come back to the body. Notice how it feels right now, in this moment.",
        "hold": 1
      },
      {
        "text": "Maybe there's heaviness, or lightness. Warmth, or coolness. Tension, or ease. Whatever it is, let it be.",
        "hold": 1.4
      },
      {
        "text": "There's nothing to fix. Just this breath, and this body, and this moment.",
        "hold": 1.6
      },
      {
        "text": "Now let go of any effort at all. Let the breath breathe itself.",
        "hold": 1.6
      },
      {
        "text": "Simply rest here, in the quiet underneath the thoughts.",
        "hold": 2
      },
      {
        "text": "Nothing to do. Nothing to change. Just being here.",
        "hold": 2
      },
      {
        "text": "If you've wandered off, gently come back. There's always another breath to return to.",
        "hold": 1.6
      },
      {
        "text": "Notice how you feel now, compared with when you began. Not better or worse. Just as it is.",
        "hold": 1.4
      },
      {
        "text": "This calm is always here, underneath the noise. You can come back to it whenever you need.",
        "hold": 1.2
      },
      {
        "text": "Begin to deepen your breath again.",
        "hold": 0.8
      },
      {
        "text": "Feel your feet on the floor, and your hands wherever they're resting.",
        "hold": 0.8
      },
      {
        "text": "Maybe wiggle your fingers and toes, or gently roll your shoulders.",
        "hold": 0.8
      },
      {
        "text": "Notice the sounds in the room again.",
        "hold": 0.8
      },
      {
        "text": "Take one more full breath in… and let it go.",
        "hold": 0.8
      },
      {
        "text": "When you're ready, open your eyes.",
        "hold": 0.5
      },
      {
        "text": "Carry a little of this calm with you, into the rest of your day.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "12 min  ·  Guided Meditation"
  },
  {
    "id": "reduce-anxiety",
    "title": "Reduce Anxiety",
    "summary": "Calm your mind and body in the present moment.",
    "minutes": 12,
    "kind": "meditation",
    "scene": "lake",
    "seed": 2,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. If you're feeling anxious right now, you've already done something kind for yourself by pausing.",
        "hold": 0.5
      },
      {
        "text": "Find a position where you feel supported. Sitting, or lying down. Whatever feels safest right now.",
        "hold": 0.5
      },
      {
        "text": "You can close your eyes, or keep them open and let your gaze rest on one spot in front of you.",
        "hold": 0.5
      },
      {
        "text": "Let's start with the breath, because it's the quickest way to tell your body it's safe.",
        "hold": 1
      },
      {
        "text": "Place one hand on your chest, and the other on your belly.",
        "hold": 0.6
      },
      {
        "text": "Breathe in slowly through your nose, and feel your belly rise under your hand.",
        "hold": 0.8
      },
      {
        "text": "Now breathe out through your mouth, slowly, as if you were blowing through a straw.",
        "hold": 0.8
      },
      {
        "text": "Again. In through the nose, for four… and out through the mouth, for six.",
        "hold": 1
      },
      {
        "text": "In for four… and out for six.",
        "hold": 1
      },
      {
        "text": "Long out-breaths slow your heart rate. You're not just imagining calm. You're creating it.",
        "hold": 1
      },
      {
        "text": "Keep this rhythm going. In for four… out for six.",
        "hold": 1.4
      },
      {
        "text": "Anxiety often lives in the future. In what might happen. In what could go wrong.",
        "hold": 1
      },
      {
        "text": "But your body is here. Right now. And right now, in this moment, you are breathing.",
        "hold": 1.2
      },
      {
        "text": "Feel your feet on the ground. Press them down gently, and notice the floor pressing back.",
        "hold": 1.2
      },
      {
        "text": "The ground is solid. It's holding you. It isn't going anywhere.",
        "hold": 1.2
      },
      {
        "text": "Now let's gently bring your senses into the room.",
        "hold": 1
      },
      {
        "text": "Without moving much, notice three things you can hear.",
        "hold": 1.6
      },
      {
        "text": "Now notice two things you can feel. The air on your skin. The fabric of your clothes.",
        "hold": 1.6
      },
      {
        "text": "And one thing you can smell, or taste. Even if it's very faint.",
        "hold": 1.4
      },
      {
        "text": "Your senses only ever report the present moment. They are always here, ready to bring you back.",
        "hold": 1
      },
      {
        "text": "Now let's turn gently toward the anxiety itself. Not to fight it. Just to notice it.",
        "hold": 1
      },
      {
        "text": "Where do you feel it in your body? Maybe a tight chest. A fluttering stomach. Tense shoulders. A racing mind.",
        "hold": 1.4
      },
      {
        "text": "Wherever it is, see if you can bring a little curiosity to it. What does it actually feel like?",
        "hold": 1.4
      },
      {
        "text": "Is it hot, or cold? Still, or moving? Does it have an edge?",
        "hold": 1.4
      },
      {
        "text": "Now try saying to yourself, silently: this is anxiety.",
        "hold": 1
      },
      {
        "text": "Naming a feeling this way can turn its volume down, just a little. You're not the anxiety. You're noticing it.",
        "hold": 1.2
      },
      {
        "text": "You might also say: this is uncomfortable, and I can handle discomfort.",
        "hold": 1.2
      },
      {
        "text": "Breathe toward the place where you feel it. Imagine the breath making a little more room around it.",
        "hold": 1.4
      },
      {
        "text": "You don't have to make it go away. You're just letting it be here, without adding a fight on top.",
        "hold": 1.4
      },
      {
        "text": "Feelings are like waves. They rise, they peak, and they pass. Even the big ones.",
        "hold": 1.4
      },
      {
        "text": "Let this wave be here, and notice that you're still here too. Still breathing. Still okay.",
        "hold": 1.6
      },
      {
        "text": "Now let's soften the body, piece by piece.",
        "hold": 1
      },
      {
        "text": "Soften the space between your eyebrows.",
        "hold": 1
      },
      {
        "text": "Unclench your jaw. Let your teeth part slightly.",
        "hold": 1
      },
      {
        "text": "Let your shoulders drop, away from your ears.",
        "hold": 1
      },
      {
        "text": "Let your hands grow heavy and loose.",
        "hold": 1
      },
      {
        "text": "Let your belly be soft. There's no need to hold it in.",
        "hold": 1.2
      },
      {
        "text": "Return to the long out-breath. In for four… out for six.",
        "hold": 1.4
      },
      {
        "text": "With every out-breath, you're sending a message to your nervous system. You are safe. You can rest.",
        "hold": 1.6
      },
      {
        "text": "If a worried thought comes, you can say to it: thank you, mind. I hear you. And then come back to the breath.",
        "hold": 1.6
      },
      {
        "text": "You don't have to solve anything right now. The thoughts can wait. This breath can't.",
        "hold": 1.6
      },
      {
        "text": "Notice that in this moment, right now, you are okay.",
        "hold": 2
      },
      {
        "text": "Rest here for a few breaths, just noticing that you're okay.",
        "hold": 2
      },
      {
        "text": "Begin to let your breath return to its natural rhythm.",
        "hold": 1
      },
      {
        "text": "Feel your whole body, sitting or lying here. Grounded. Supported.",
        "hold": 1
      },
      {
        "text": "Wiggle your fingers. Move your toes.",
        "hold": 0.6
      },
      {
        "text": "When you're ready, open your eyes, and take in the space around you.",
        "hold": 0.5
      },
      {
        "text": "Remember, you can come back to this breath any time. It goes everywhere you go.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "12 min  ·  Guided Meditation"
  },
  {
    "id": "morning-intention",
    "title": "Morning Intention",
    "summary": "Set the tone for the day before it asks anything of you.",
    "minutes": 9,
    "kind": "meditation",
    "scene": "lake",
    "seed": 30,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "morning_intention",
    "meta": "9 min  ·  Guided Meditation"
  },
  {
    "id": "midday-reset",
    "title": "Mid-Day Reset",
    "summary": "Pause in the middle of the day, and begin the afternoon again.",
    "minutes": 10,
    "kind": "meditation",
    "scene": "hills",
    "seed": 17,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "midday_reset",
    "meta": "10 min  ·  Guided Meditation"
  },
  {
    "id": "evening-unwind",
    "title": "Evening Unwind",
    "summary": "Close the workday, set it down, and arrive in your evening.",
    "minutes": 8,
    "kind": "meditation",
    "scene": "dunes",
    "seed": 33,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "evening_unwind",
    "meta": "8 min  ·  Guided Meditation"
  },
  {
    "id": "hard-conversation",
    "title": "Before a Hard Conversation",
    "summary": "Get steady before you walk in. Know what you want, and hold your ground calmly.",
    "minutes": 9,
    "kind": "meditation",
    "scene": "stones",
    "seed": 44,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "hard_conversation",
    "meta": "9 min  ·  Guided Meditation"
  },
  {
    "id": "built-to-grow",
    "title": "Built to Grow",
    "summary": "Setbacks as training. Treat what you're not good at yet like a muscle.",
    "minutes": 9,
    "kind": "meditation",
    "scene": "steps",
    "seed": 45,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "built_to_grow",
    "meta": "9 min  ·  Guided Meditation"
  },
  {
    "id": "better-sleep",
    "title": "Better Sleep",
    "summary": "Release tension and prepare for rest.",
    "minutes": 14,
    "kind": "meditation",
    "scene": "forest",
    "seed": 6,
    "ambience": "rain",
    "breath": null,
    "script": [
      {
        "text": "Welcome. This is a time to let the day go, and prepare for rest.",
        "hold": 0.5
      },
      {
        "text": "Lie down, and let yourself get comfortable. Adjust your pillow, your blanket, whatever you need.",
        "hold": 0.8
      },
      {
        "text": "There's nothing else you need to do tonight. The day is done.",
        "hold": 1
      },
      {
        "text": "Let your eyes close.",
        "hold": 0.6
      },
      {
        "text": "Take a slow breath in… and let out a long, slow sigh.",
        "hold": 1
      },
      {
        "text": "Again. Breathe in… and sigh it out.",
        "hold": 1
      },
      {
        "text": "Let your breathing slow down on its own. Each breath a little softer than the last.",
        "hold": 1.4
      },
      {
        "text": "Feel the weight of your body sinking into the bed.",
        "hold": 1.4
      },
      {
        "text": "The bed is holding all of you. You can let go of holding yourself up.",
        "hold": 1.6
      },
      {
        "text": "We're going to slowly relax the body, from the feet up. You don't need to do anything but listen.",
        "hold": 1
      },
      {
        "text": "Bring your attention to your feet. Let them grow heavy. Let them be warm.",
        "hold": 1.6
      },
      {
        "text": "Feel the heels sinking down, and the toes softening.",
        "hold": 1.6
      },
      {
        "text": "Now your ankles, and your lower legs. Heavy, and warm, and still.",
        "hold": 1.6
      },
      {
        "text": "Your knees. Let them be loose and relaxed.",
        "hold": 1.6
      },
      {
        "text": "Your thighs. Big, strong muscles, that have carried you all day. Let them rest now.",
        "hold": 1.8
      },
      {
        "text": "Your hips, and your lower back. Let them sink deeper into the mattress.",
        "hold": 1.8
      },
      {
        "text": "Feel your belly rise and fall with the breath. Soft. Unhurried.",
        "hold": 1.8
      },
      {
        "text": "Your chest. Let each breath be easy, and quiet.",
        "hold": 1.8
      },
      {
        "text": "Your upper back, and your shoulder blades. Let them spread and settle.",
        "hold": 1.8
      },
      {
        "text": "Your shoulders. Let them melt down, away from your ears.",
        "hold": 1.8
      },
      {
        "text": "Your arms. Heavy. Your elbows. Your wrists.",
        "hold": 1.6
      },
      {
        "text": "Your hands. Let them lie open and loose. Your fingers soft.",
        "hold": 1.8
      },
      {
        "text": "Your neck. Let it release, and let the pillow take the weight of your head.",
        "hold": 1.8
      },
      {
        "text": "Your jaw. Let it hang just slightly open.",
        "hold": 1.6
      },
      {
        "text": "Your cheeks. Your eyes. Your eyelids, heavy and closed.",
        "hold": 1.8
      },
      {
        "text": "Your forehead, smooth and wide.",
        "hold": 1.8
      },
      {
        "text": "And the top of your head. Your whole body, now, heavy and warm and still.",
        "hold": 2
      },
      {
        "text": "If thoughts about today come, let them know they can wait until morning.",
        "hold": 1.6
      },
      {
        "text": "Imagine placing each worry in a box beside your bed. You can pick them up tomorrow, if you still need them.",
        "hold": 2
      },
      {
        "text": "For now, the box is closed.",
        "hold": 1.8
      },
      {
        "text": "Now imagine you're somewhere peaceful, somewhere warm and dry and safe.",
        "hold": 1.6
      },
      {
        "text": "Outside, far away, a soft rain is beginning to fall.",
        "hold": 1.8
      },
      {
        "text": "You can hear it on the roof. Gentle. Steady. Nothing it needs from you.",
        "hold": 2
      },
      {
        "text": "Each drop is a little reminder to let go.",
        "hold": 2
      },
      {
        "text": "You are warm, and dry, and safe.",
        "hold": 2
      },
      {
        "text": "Let your breath match the rhythm of the rain. Slow. Easy.",
        "hold": 2
      },
      {
        "text": "Now, count your breaths backwards, slowly, from ten.",
        "hold": 1
      },
      {
        "text": "Ten… breathing in, breathing out.",
        "hold": 1.6
      },
      {
        "text": "Nine… a little heavier.",
        "hold": 1.6
      },
      {
        "text": "Eight… sinking deeper.",
        "hold": 1.6
      },
      {
        "text": "Seven…",
        "hold": 1.6
      },
      {
        "text": "Six… letting go.",
        "hold": 1.6
      },
      {
        "text": "Five…",
        "hold": 1.6
      },
      {
        "text": "Four… softer still.",
        "hold": 1.6
      },
      {
        "text": "Three…",
        "hold": 1.6
      },
      {
        "text": "Two…",
        "hold": 1.6
      },
      {
        "text": "One.",
        "hold": 2
      },
      {
        "text": "If you lose count, that's perfect. It means you're drifting.",
        "hold": 2
      },
      {
        "text": "There's nothing to hold on to now. Nothing to remember. Nothing to do.",
        "hold": 2
      },
      {
        "text": "Just the rain, and the breath, and the soft weight of your body.",
        "hold": 2.4
      },
      {
        "text": "With each breath, let yourself drift a little further.",
        "hold": 2.4
      },
      {
        "text": "Deeper, and deeper, into rest.",
        "hold": 2.4
      },
      {
        "text": "You've done enough today. You can let it all go.",
        "hold": 2.4
      },
      {
        "text": "Sleep well.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "14 min  ·  Guided Meditation"
  },
  {
    "id": "self-compassion",
    "title": "Self-Compassion",
    "summary": "Be kinder to yourself.",
    "minutes": 12,
    "kind": "selfCompassion",
    "scene": "window",
    "seed": 7,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. This is a practice for being a little kinder to yourself.",
        "hold": 0.5
      },
      {
        "text": "Find a comfortable position, and let your eyes close if that feels okay.",
        "hold": 0.5
      },
      {
        "text": "Take a slow, deep breath in… and let it go.",
        "hold": 0.7
      },
      {
        "text": "And again. Breathe in… and out.",
        "hold": 0.8
      },
      {
        "text": "Let your body settle. Let the breath find its own rhythm.",
        "hold": 1
      },
      {
        "text": "Notice how you're feeling right now. There's no right way to feel. Just notice.",
        "hold": 1.2
      },
      {
        "text": "Many of us are much harder on ourselves than we would ever be on someone else.",
        "hold": 1
      },
      {
        "text": "We speak to ourselves in ways we would never speak to a friend.",
        "hold": 1
      },
      {
        "text": "Today, we're going to practice something different.",
        "hold": 0.8
      },
      {
        "text": "Bring to mind something that's been difficult for you lately. Not the hardest thing in your life. Something small to medium.",
        "hold": 1.4
      },
      {
        "text": "Maybe a mistake you made. Something you're worried about. Or a way you feel you've fallen short.",
        "hold": 1.4
      },
      {
        "text": "Let yourself see the situation clearly. Where you were. What happened. What you told yourself about it.",
        "hold": 1.6
      },
      {
        "text": "Now notice where you feel it in your body. Maybe a heaviness in your chest. A tightness in your throat. A knot in your stomach.",
        "hold": 1.6
      },
      {
        "text": "Just notice it, without trying to push it away.",
        "hold": 1.2
      },
      {
        "text": "Now we'll take three small steps. The first is simply to name what's happening.",
        "hold": 1
      },
      {
        "text": "Say to yourself, silently: this is a moment of struggle.",
        "hold": 1.2
      },
      {
        "text": "Or, if it feels more natural: this is hard. This hurts.",
        "hold": 1.2
      },
      {
        "text": "This is mindfulness. Seeing what's here, clearly, without making it bigger or smaller than it is.",
        "hold": 1.4
      },
      {
        "text": "The second step is to remember that you're not alone in this.",
        "hold": 1
      },
      {
        "text": "Say to yourself: struggle is part of being human.",
        "hold": 1.2
      },
      {
        "text": "Everyone feels this way sometimes. Right now, all over the world, there are people feeling exactly what you're feeling.",
        "hold": 1.4
      },
      {
        "text": "You're not failing at being human. This is what being human is like.",
        "hold": 1.6
      },
      {
        "text": "The third step is kindness.",
        "hold": 1
      },
      {
        "text": "Place a hand over your heart, or anywhere that feels comforting. Maybe your cheek, or your arm.",
        "hold": 1.2
      },
      {
        "text": "Feel the warmth of your hand. The gentle pressure.",
        "hold": 1.4
      },
      {
        "text": "This small gesture sends a signal of care to your body, the same way a hug would.",
        "hold": 1.4
      },
      {
        "text": "Now say to yourself: may I be kind to myself.",
        "hold": 1.4
      },
      {
        "text": "May I give myself what I need.",
        "hold": 1.4
      },
      {
        "text": "May I accept myself as I am, right now.",
        "hold": 1.6
      },
      {
        "text": "If those words don't feel quite right, find your own. What would you say to a close friend in this exact situation?",
        "hold": 1.6
      },
      {
        "text": "Imagine them sitting across from you, feeling what you feel. What would you tell them?",
        "hold": 1.6
      },
      {
        "text": "Would you criticize them? Or would you say something gentle? Something like: of course you feel this way. You're doing your best.",
        "hold": 1.6
      },
      {
        "text": "Now see if you can offer yourself those same words.",
        "hold": 1.6
      },
      {
        "text": "If this feels awkward, or even a little uncomfortable, that's okay. Kindness is a skill. It grows with practice.",
        "hold": 1.4
      },
      {
        "text": "Some people find that softening toward themselves brings up sadness. If that happens, let it be here. It often means something is being cared for.",
        "hold": 1.6
      },
      {
        "text": "Breathe in, and imagine breathing in care for yourself.",
        "hold": 1.4
      },
      {
        "text": "Breathe out, and let go of some of the tension you're holding.",
        "hold": 1.4
      },
      {
        "text": "Breathe in kindness… breathe out ease.",
        "hold": 1.6
      },
      {
        "text": "Once more. Breathe in kindness… breathe out ease.",
        "hold": 1.8
      },
      {
        "text": "Now let the words go, and simply rest with whatever you're feeling.",
        "hold": 2
      },
      {
        "text": "Your hand can stay where it is, or return to your lap.",
        "hold": 1.6
      },
      {
        "text": "Notice how you feel now. Maybe a little softer. Maybe no different at all. Both are fine.",
        "hold": 1.6
      },
      {
        "text": "Remember, you can take these three steps anywhere. This is hard. I'm not alone. May I be kind to myself.",
        "hold": 1.4
      },
      {
        "text": "Begin to deepen your breath.",
        "hold": 0.8
      },
      {
        "text": "Feel your body, and the space around you.",
        "hold": 0.8
      },
      {
        "text": "When you're ready, open your eyes, and take this kindness into the rest of your day.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "12 min  ·  Self-Compassion"
  },
  {
    "id": "focus-clarity",
    "title": "Focus & Clarity",
    "summary": "Quiet distraction and increase focus.",
    "minutes": 11,
    "kind": "visualization",
    "scene": "lake",
    "seed": 11,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. This practice is for clearing your mind, so you can give your full attention to what matters.",
        "hold": 0.5
      },
      {
        "text": "Sit tall, with your spine long and your shoulders easy. Feet flat on the floor.",
        "hold": 0.5
      },
      {
        "text": "Let your hands rest on your thighs, or in your lap.",
        "hold": 0.5
      },
      {
        "text": "Close your eyes, or lower your gaze to a single point in front of you.",
        "hold": 0.6
      },
      {
        "text": "Take three deliberate breaths, each a little slower than the last.",
        "hold": 0.4
      },
      {
        "text": "One. In… and out.",
        "hold": 0.8
      },
      {
        "text": "Two. In… and out.",
        "hold": 0.8
      },
      {
        "text": "Three. In… and all the way out.",
        "hold": 1
      },
      {
        "text": "Now let the breath settle into its natural pace.",
        "hold": 1
      },
      {
        "text": "Picture a lake at dawn. The air is cool and still.",
        "hold": 1.2
      },
      {
        "text": "The surface of the water is perfectly flat, like glass. It reflects the whole sky.",
        "hold": 1.4
      },
      {
        "text": "This lake is your mind, when it's clear.",
        "hold": 1.2
      },
      {
        "text": "Now notice the thoughts that are on your mind right now. The tasks. The messages. The things you haven't done.",
        "hold": 1.4
      },
      {
        "text": "Each one is a pebble dropped into the water. Watch the ripples spread out across the surface.",
        "hold": 1.4
      },
      {
        "text": "You don't need to stop the pebbles. Just watch the ripples… and wait for them to settle.",
        "hold": 1.6
      },
      {
        "text": "Watch the surface grow still again.",
        "hold": 1.6
      },
      {
        "text": "Now bring your attention to the breath at the tip of your nose.",
        "hold": 1
      },
      {
        "text": "Feel the cool air coming in. The slightly warmer air going out.",
        "hold": 1.4
      },
      {
        "text": "Stay with that small sensation. It's precise, and simple, and always here.",
        "hold": 1.4
      },
      {
        "text": "Count your breaths, from one to ten. Breathing in, breathing out. That's one.",
        "hold": 1
      },
      {
        "text": "If you lose count, or get past ten, just start again at one. No judgment.",
        "hold": 2
      },
      {
        "text": "Keep counting, quietly, to yourself.",
        "hold": 2
      },
      {
        "text": "Noticing that you've lost count is a moment of focus. Each time, you're training your attention to come back.",
        "hold": 2
      },
      {
        "text": "Now let the counting go.",
        "hold": 1
      },
      {
        "text": "Think of one thing you want to give your attention to today. Just one.",
        "hold": 1.4
      },
      {
        "text": "See it clearly. What is it? What does done look like?",
        "hold": 1.6
      },
      {
        "text": "Now picture yourself beginning it. Calm. Steady. One step at a time.",
        "hold": 1.6
      },
      {
        "text": "See yourself working without rushing. Without checking your phone. Without jumping to the next thing.",
        "hold": 1.6
      },
      {
        "text": "When a distraction comes, you notice it, like a ripple on the water. And you return.",
        "hold": 1.6
      },
      {
        "text": "Imagine finishing. How does it feel to have given one thing your full attention?",
        "hold": 1.6
      },
      {
        "text": "Come back to the lake. Still. Clear. Deep.",
        "hold": 1.4
      },
      {
        "text": "When the water is calm, you can see all the way to the bottom.",
        "hold": 1.6
      },
      {
        "text": "That's what focus feels like. Not force. Stillness.",
        "hold": 1.6
      },
      {
        "text": "Let your mind rest here, clear and open, for a few breaths.",
        "hold": 2
      },
      {
        "text": "If a thought arrives, let it ripple, and settle.",
        "hold": 2
      },
      {
        "text": "Notice how much space there is in a quiet mind.",
        "hold": 2
      },
      {
        "text": "Now choose a simple cue you'll use today. Maybe one slow breath before you begin each task.",
        "hold": 1.4
      },
      {
        "text": "Whenever you feel scattered, that breath can bring you back to the lake.",
        "hold": 1.2
      },
      {
        "text": "Begin to notice the room around you again.",
        "hold": 0.8
      },
      {
        "text": "Feel your feet on the floor, your hands resting.",
        "hold": 0.8
      },
      {
        "text": "Take one more deliberate breath in… and out.",
        "hold": 0.8
      },
      {
        "text": "When you're ready, open your eyes.",
        "hold": 0.5
      },
      {
        "text": "Bring the stillness of the lake with you, and begin your one thing.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "11 min  ·  Visualization"
  },
  {
    "id": "letting-go",
    "title": "Letting Go",
    "summary": "Release what you can't control.",
    "minutes": 11,
    "kind": "meditation",
    "scene": "leaves",
    "seed": 8,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. This practice is about loosening your grip on the things you can't control.",
        "hold": 0.5
      },
      {
        "text": "Take a comfortable seat, and let your body settle.",
        "hold": 0.5
      },
      {
        "text": "Close your eyes, and take a slow breath in… and let it out with a sigh.",
        "hold": 0.8
      },
      {
        "text": "Again. In… and a long, slow sigh out.",
        "hold": 1
      },
      {
        "text": "Let your breath return to its own rhythm.",
        "hold": 1
      },
      {
        "text": "Notice your hands. Are they clenched, or open? Let them rest open, palms facing up if that's comfortable.",
        "hold": 1.2
      },
      {
        "text": "Open hands are a simple way to tell your body: I don't need to hold on so tightly right now.",
        "hold": 1.2
      },
      {
        "text": "Now bring to mind something you've been holding on to. A worry. A frustration. A what-if.",
        "hold": 1.4
      },
      {
        "text": "Notice how it feels to hold it. Is there tension somewhere? In your shoulders, your jaw, your stomach?",
        "hold": 1.4
      },
      {
        "text": "That tension is the grip. It's your body trying to control something it can't.",
        "hold": 1.4
      },
      {
        "text": "Ask yourself gently: is this mine to carry?",
        "hold": 1.6
      },
      {
        "text": "Some things are ours to act on. Some things aren't. And some things we can only accept.",
        "hold": 1.4
      },
      {
        "text": "Now imagine you're sitting beside a gentle stream.",
        "hold": 1
      },
      {
        "text": "The water is clear, and moving slowly. You can hear it flowing over the stones.",
        "hold": 1.4
      },
      {
        "text": "Leaves are drifting past on the surface, one by one.",
        "hold": 1.4
      },
      {
        "text": "Take the thought you've been holding, and place it on a leaf.",
        "hold": 1.4
      },
      {
        "text": "Watch it float away from you, slowly, downstream.",
        "hold": 1.8
      },
      {
        "text": "More thoughts may come. That's okay. Place each one on a leaf as it arrives.",
        "hold": 1.6
      },
      {
        "text": "A plan for tomorrow. Place it on a leaf.",
        "hold": 1.6
      },
      {
        "text": "A memory. Place it on a leaf.",
        "hold": 1.6
      },
      {
        "text": "A judgment about how this is going. Place that on a leaf too.",
        "hold": 1.8
      },
      {
        "text": "You're not pushing the thoughts away. You're simply not holding them so tightly.",
        "hold": 1.6
      },
      {
        "text": "If you find yourself caught up in a thought, and the stream has disappeared, that's fine. Just notice, and come back to the bank.",
        "hold": 1.8
      },
      {
        "text": "Sit by the stream for a while, letting the leaves come, and letting them go.",
        "hold": 2.4
      },
      {
        "text": "Now let the stream fade, and come back to your body.",
        "hold": 1
      },
      {
        "text": "Breathe in, and as you breathe out, let your shoulders drop.",
        "hold": 1.4
      },
      {
        "text": "Breathe in, and as you breathe out, let your jaw soften.",
        "hold": 1.4
      },
      {
        "text": "Breathe in, and as you breathe out, let your hands grow heavy.",
        "hold": 1.4
      },
      {
        "text": "With each out-breath, let go of a little more effort.",
        "hold": 1.6
      },
      {
        "text": "You might silently say, on each out-breath: let go.",
        "hold": 1.6
      },
      {
        "text": "Breathing in… breathing out… let go.",
        "hold": 1.8
      },
      {
        "text": "Once more. Breathing in… breathing out… let go.",
        "hold": 2
      },
      {
        "text": "Letting go isn't giving up. It's putting down what was never yours to carry, so you have more room for what is.",
        "hold": 1.6
      },
      {
        "text": "Think of one small thing that is within your control today. Just one.",
        "hold": 1.6
      },
      {
        "text": "Let that be enough. The rest can drift downstream.",
        "hold": 1.8
      },
      {
        "text": "Rest here, with open hands and an easy breath. Nothing to grab. Nothing to fix.",
        "hold": 2.4
      },
      {
        "text": "Notice how your body feels now.",
        "hold": 1.6
      },
      {
        "text": "Begin to deepen your breath.",
        "hold": 0.8
      },
      {
        "text": "Gently move your fingers and toes.",
        "hold": 0.8
      },
      {
        "text": "When you're ready, open your eyes, and meet the rest of your day with open hands.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "11 min  ·  Guided Meditation"
  },
  {
    "id": "body-scan",
    "title": "Full Body Scan",
    "summary": "Travel slowly through the body, noticing without judging.",
    "minutes": 5,
    "kind": "bodyScan",
    "scene": "linen",
    "seed": 10,
    "ambience": null,
    "breath": null,
    "script": [],
    "useFor": null,
    "recording": "bodyscan",
    "meta": "5 min  ·  Body Scan"
  },
  {
    "id": "safe-place",
    "title": "Safe Place",
    "summary": "Build a place in your mind you can return to.",
    "minutes": 10,
    "kind": "visualization",
    "scene": "hills",
    "seed": 13,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. In this practice, you'll build a place in your mind you can return to whenever you need to feel safe.",
        "hold": 0.5
      },
      {
        "text": "Find a comfortable position, and let your eyes close.",
        "hold": 0.5
      },
      {
        "text": "Take a slow, full breath in… and let it go.",
        "hold": 0.8
      },
      {
        "text": "And again. Breathe in… and out.",
        "hold": 1
      },
      {
        "text": "Let your body grow heavy and still.",
        "hold": 1
      },
      {
        "text": "Now imagine a place where you feel completely safe and at peace.",
        "hold": 1.2
      },
      {
        "text": "It could be somewhere you've been. A beach, a forest, a room from your childhood. Or it could be somewhere you invent.",
        "hold": 1.4
      },
      {
        "text": "Don't worry about choosing the perfect place. Just let one come to you.",
        "hold": 1.4
      },
      {
        "text": "Now imagine you're standing there. Look around slowly.",
        "hold": 1.4
      },
      {
        "text": "What do you see? Notice the light. Is it bright, or soft? Morning, or evening?",
        "hold": 1.6
      },
      {
        "text": "Notice the colors, and the shapes around you.",
        "hold": 1.6
      },
      {
        "text": "Look at something close to you, in detail. Then look far into the distance.",
        "hold": 1.6
      },
      {
        "text": "Now listen. What can you hear in this place?",
        "hold": 1.6
      },
      {
        "text": "Maybe water. Wind in the trees. Birdsong. Or a deep, comfortable silence.",
        "hold": 1.6
      },
      {
        "text": "Let the sounds wash over you.",
        "hold": 1.6
      },
      {
        "text": "Now notice the temperature on your skin. Warm sun? A cool breeze?",
        "hold": 1.6
      },
      {
        "text": "Feel the ground beneath you. Sand, or grass, or a soft floor.",
        "hold": 1.6
      },
      {
        "text": "Is there a scent in the air? Salt, or pine, or rain, or something baking?",
        "hold": 1.6
      },
      {
        "text": "Take a slow breath, and breathe in this place.",
        "hold": 1.6
      },
      {
        "text": "Now find somewhere to rest here. Somewhere that feels just right.",
        "hold": 1.4
      },
      {
        "text": "Settle into it, and notice how your body feels in this place.",
        "hold": 1.6
      },
      {
        "text": "Relaxed. Unhurried. At ease.",
        "hold": 1.8
      },
      {
        "text": "Nothing here can hurt you. Nothing here needs anything from you.",
        "hold": 1.8
      },
      {
        "text": "This place is yours. You can make it however you like.",
        "hold": 1.6
      },
      {
        "text": "If you want, you can invite someone here who makes you feel safe. A person, or an animal. Or you can be here alone.",
        "hold": 1.8
      },
      {
        "text": "Rest here for a while, and let yourself feel completely safe.",
        "hold": 2.4
      },
      {
        "text": "Now choose a word that captures this place. Something simple. Maybe its name, or a feeling.",
        "hold": 1.6
      },
      {
        "text": "Say the word quietly to yourself, as you breathe in the feeling of this place.",
        "hold": 1.6
      },
      {
        "text": "Say it once more, and feel how it links to the calm.",
        "hold": 1.8
      },
      {
        "text": "Whenever you need to, you can return here, just by closing your eyes and remembering that word.",
        "hold": 1.4
      },
      {
        "text": "The more often you visit, the easier it will be to find your way back.",
        "hold": 1.4
      },
      {
        "text": "Take one last look around. Notice anything you haven't noticed before.",
        "hold": 1.6
      },
      {
        "text": "Now let the place begin to fade, knowing it will be here whenever you need it.",
        "hold": 1.4
      },
      {
        "text": "Come back to your body, and the room around you.",
        "hold": 1
      },
      {
        "text": "Take a deep breath in… and let it go.",
        "hold": 0.8
      },
      {
        "text": "Move your fingers and toes.",
        "hold": 0.6
      },
      {
        "text": "When you're ready, open your eyes, bringing that feeling of safety with you.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "10 min  ·  Visualization"
  },
  {
    "id": "be-present",
    "title": "Be Present",
    "summary": "Five minutes to arrive in your own life.",
    "minutes": 5,
    "kind": "meditation",
    "scene": "lake",
    "seed": 1,
    "ambience": null,
    "breath": null,
    "script": [
      {
        "text": "Welcome. For the next five minutes, let whatever you were doing wait.",
        "hold": 0.4
      },
      {
        "text": "Sit comfortably, and let your eyes close, or soften your gaze.",
        "hold": 0.5
      },
      {
        "text": "Take a slow breath in… and let it go.",
        "hold": 0.8
      },
      {
        "text": "Now notice your breath. Not the idea of breathing. The actual feeling of air moving in and out.",
        "hold": 1.2
      },
      {
        "text": "Notice the rise of the in-breath… and the fall of the out-breath.",
        "hold": 1.2
      },
      {
        "text": "Now notice what you can hear. The closest sound. The farthest sound.",
        "hold": 1.4
      },
      {
        "text": "Notice what you can feel. The weight of your body. The air on your skin.",
        "hold": 1.4
      },
      {
        "text": "Notice the temperature of the room. Is it warm, or cool?",
        "hold": 1.2
      },
      {
        "text": "The past is a memory. The future is a guess. This breath is real.",
        "hold": 1.4
      },
      {
        "text": "Right now, you don't need to be anywhere else.",
        "hold": 1.4
      },
      {
        "text": "When your mind drifts to what's next, or what just happened, gently come back. Here. Now.",
        "hold": 1.4
      },
      {
        "text": "Come back to this breath.",
        "hold": 1.6
      },
      {
        "text": "Notice one thing, right now, that is okay. Maybe just that you're breathing. That you're sitting here.",
        "hold": 1.6
      },
      {
        "text": "Let yourself rest in this one ordinary moment.",
        "hold": 2
      },
      {
        "text": "Nothing needs to change for this moment to be enough.",
        "hold": 2
      },
      {
        "text": "Notice how rarely we're fully here. And how simple it is to come back.",
        "hold": 1.4
      },
      {
        "text": "One breath. That's all it takes.",
        "hold": 1.6
      },
      {
        "text": "Take one more full breath, and really feel it.",
        "hold": 1.2
      },
      {
        "text": "Now begin to notice the room around you again.",
        "hold": 0.8
      },
      {
        "text": "When you're ready, open your eyes.",
        "hold": 0.5
      },
      {
        "text": "Meet the next moment just as it is.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "5 min  ·  Guided Meditation"
  },
  {
    "id": "muscle-release",
    "title": "Tense and Release",
    "summary": "Tighten, then let go, one part at a time, until the whole body is loose.",
    "minutes": 10,
    "kind": "bodyScan",
    "scene": "night",
    "seed": 71,
    "ambience": "softRain",
    "breath": null,
    "script": [
      {
        "text": "Welcome. Lie down and get comfortable. This is progressive muscle relaxation.",
        "hold": 0.6
      },
      {
        "text": "You'll gently tighten a group of muscles for a few seconds, then let them go. Never to the point of pain.",
        "hold": 1
      },
      {
        "text": "Take a slow breath in… and a long breath out.",
        "hold": 1.2
      },
      {
        "text": "Start with your feet. Curl your toes down, and hold… two… three… four…",
        "hold": 1
      },
      {
        "text": "And release. Feel the warmth flow back in.",
        "hold": 2
      },
      {
        "text": "Now your calves. Point your toes up toward you, and hold… two… three… four…",
        "hold": 1
      },
      {
        "text": "And let go. Notice the difference between tight and loose.",
        "hold": 2
      },
      {
        "text": "Your thighs. Press your knees together, and hold… two… three… four…",
        "hold": 1
      },
      {
        "text": "And release. Let your legs grow heavy.",
        "hold": 2
      },
      {
        "text": "Your hands. Make two fists, and squeeze… two… three… four…",
        "hold": 1
      },
      {
        "text": "And open them. Let your fingers lie soft.",
        "hold": 2
      },
      {
        "text": "Your arms. Bend your elbows and tighten your upper arms… two… three… four…",
        "hold": 1
      },
      {
        "text": "And let them drop. Heavy, and still.",
        "hold": 2
      },
      {
        "text": "Your shoulders. Lift them up toward your ears, and hold… two… three… four…",
        "hold": 1
      },
      {
        "text": "And let them fall. All the way down.",
        "hold": 2.2
      },
      {
        "text": "Your face. Scrunch your eyes and your forehead, and hold… two… three… four…",
        "hold": 1
      },
      {
        "text": "And release. Let your jaw hang loose and your brow go smooth.",
        "hold": 2.2
      },
      {
        "text": "Now your whole body is a little heavier than when you began.",
        "hold": 2
      },
      {
        "text": "If any spot still feels tight, breathe into it, and let it soften on the out-breath.",
        "hold": 2.4
      },
      {
        "text": "Let the breath do the rest now. In… and out.",
        "hold": 2.4
      },
      {
        "text": "There's nothing left to do. Just rest.",
        "hold": 2.4
      },
      {
        "text": "Sleep well.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "10 min  ·  Body Scan"
  },
  {
    "id": "drifting-pictures",
    "title": "Drifting Pictures",
    "summary": "A gentle way to quiet a busy mind: picture simple, unrelated things until sleep takes over.",
    "minutes": 8,
    "kind": "visualization",
    "scene": "night",
    "seed": 72,
    "ambience": "lightRain",
    "breath": null,
    "script": [
      {
        "text": "Welcome. This one is for nights when your mind won't stop planning or replaying.",
        "hold": 0.6
      },
      {
        "text": "Lie down, close your eyes, and let your breath slow.",
        "hold": 1.2
      },
      {
        "text": "Instead of following your thoughts, you'll picture simple things that have nothing to do with each other.",
        "hold": 1
      },
      {
        "text": "A busy mind settles more easily when it isn't solving anything.",
        "hold": 1.4
      },
      {
        "text": "Picture a red apple. Its shine. Its weight in your hand.",
        "hold": 2.2
      },
      {
        "text": "A wooden spoon.",
        "hold": 2.2
      },
      {
        "text": "A blue door, half open.",
        "hold": 2.2
      },
      {
        "text": "A snowflake landing on a mitten.",
        "hold": 2.4
      },
      {
        "text": "A lighthouse, far away.",
        "hold": 2.4
      },
      {
        "text": "A cup of tea, steam rising.",
        "hold": 2.4
      },
      {
        "text": "Now pick a word, any calm word. Like bread.",
        "hold": 1.4
      },
      {
        "text": "For each letter, picture things that begin with it. B… a bicycle. A boat. A button.",
        "hold": 3
      },
      {
        "text": "R… a river. A rope. A robin.",
        "hold": 3
      },
      {
        "text": "Take your time. If a picture fades, let it, and find another.",
        "hold": 3
      },
      {
        "text": "If your mind wanders back to the day, that's fine. Just picture the next thing.",
        "hold": 3
      },
      {
        "text": "E… an envelope. An egg. An evergreen.",
        "hold": 3.2
      },
      {
        "text": "Keep going on your own, as slowly as you like.",
        "hold": 3.6
      },
      {
        "text": "Let the pictures blur together. There's nowhere they need to go.",
        "hold": 3.6
      },
      {
        "text": "Sleep well.",
        "hold": 0.3
      }
    ],
    "useFor": null,
    "recording": null,
    "meta": "8 min  ·  Visualization"
  }
];

// Library.featured
export const featuredPracticeID = "calmer-mind";

// Focus.all (Today's focus), with computed pages: "The idea" card + the two FocusPage lessons
export const focus = [
  {
    "title": "Be Present",
    "line": "Small steps. Real change.",
    "reflection": "Most of our stress lives in the future or the past. Today, try to catch yourself a few times and come back to what's actually in front of you: the cup in your hand, the person talking, the walk you're on.",
    "intentions": [
      "Eat one meal without your phone",
      "Take three slow breaths before opening email",
      "Notice one beautiful thing on a walk"
    ],
    "practiceID": "be-present",
    "scene": "lake",
    "seed": 1,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Small steps. Real change.",
        "body": "Most of our stress lives in the future or the past. Today, try to catch yourself a few times and come back to what's actually in front of you: the cup in your hand, the person talking, the walk you're on.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "A wandering mind is a restless one.",
        "body": "Asked at random moments through the day, people's minds were somewhere else almost half the time — and they were measurably less happy while they wandered, even when the thoughts were pleasant.",
        "source": "Killingsworth & Gilbert, Science, 2010"
      },
      {
        "eyebrow": "In your day",
        "heading": "You don't need a quiet hour.",
        "body": "Presence isn't a retreat you schedule. It's the ten seconds you spend actually tasting the coffee, or actually listening when your kid tells you something. Catch it a few times today. That's the whole practice.",
        "source": null
      }
    ]
  },
  {
    "title": "Let It Be Light",
    "line": "Not everything needs fixing.",
    "reflection": "Some days the kindest thing you can do is lower the bar. Do the next right thing, and let the rest be unfinished without making it mean something about you.",
    "intentions": [
      "Pick one priority, not five",
      "Say no to one small thing",
      "Rest before you're exhausted"
    ],
    "practiceID": "letting-go",
    "scene": "forest",
    "seed": 3,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Not everything needs fixing.",
        "body": "Some days the kindest thing you can do is lower the bar. Do the next right thing, and let the rest be unfinished without making it mean something about you.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "“Good enough” people are happier.",
        "body": "People who chase the best possible outcome in every choice report more regret and less satisfaction than people who stop at good enough — even when the maximizers do objectively better.",
        "source": "Schwartz et al., J. Personality & Social Psychology, 2002"
      },
      {
        "eyebrow": "In your day",
        "heading": "Lowering the bar isn't quitting.",
        "body": "Carrying everything at full weight isn't strength; it's how things break. Pick the one thing that has to be done well today. Let the rest be done, or done later, and don't make it mean anything about you.",
        "source": null
      }
    ]
  },
  {
    "title": "Soften",
    "line": "Tension is information.",
    "reflection": "Check in with your body a few times today. Where are you holding on — jaw, shoulders, hands? You don't have to fix it. Noticing is often enough to let it loosen.",
    "intentions": [
      "Drop your shoulders every hour",
      "Stretch for two minutes at lunch",
      "Unclench your jaw right now"
    ],
    "practiceID": "body-scan",
    "scene": "valley",
    "seed": 2,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Tension is information.",
        "body": "Check in with your body a few times today. Where are you holding on — jaw, shoulders, hands? You don't have to fix it. Noticing is often enough to let it loosen.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "The body holds what the mind won't say.",
        "body": "Deliberately tensing and releasing muscle groups lowers anxiety and physical arousal; it's one of the most studied relaxation methods there is, and it works because the body and the alarm system talk both ways.",
        "source": "Progressive muscle relaxation — Jacobson, 1938; many trials since"
      },
      {
        "eyebrow": "In your day",
        "heading": "Check the usual places.",
        "body": "Jaw, shoulders, hands, stomach. Stress tends to park in the same spots. When you notice one clenched, breathe out and let it drop an inch. You're not fixing anything — just letting go of a grip you didn't need.",
        "source": null
      }
    ]
  },
  {
    "title": "Kindness Inward",
    "line": "Talk to yourself like a friend.",
    "reflection": "Notice your inner voice today. When it gets harsh, pause and ask what you'd say to someone you love in the same spot. Then say that instead.",
    "intentions": [
      "Catch one self-critical thought",
      "Write down one thing you did well",
      "Forgive one small mistake"
    ],
    "practiceID": "self-compassion",
    "scene": "hills",
    "seed": 5,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Talk to yourself like a friend.",
        "body": "Notice your inner voice today. When it gets harsh, pause and ask what you'd say to someone you love in the same spot. Then say that instead.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "Being kind to yourself makes you try harder.",
        "body": "After a failure, people nudged toward self-compassion spent more time studying to improve and were more willing to own their mistakes than people nudged toward self-esteem — not less.",
        "source": "Breines & Chen, Personality & Social Psychology Bulletin, 2012"
      },
      {
        "eyebrow": "In your day",
        "heading": "Coach, not critic.",
        "body": "You wouldn't get the best out of a teammate by telling him he's useless. Same rule applies inside your own head. When the voice gets harsh, ask what a good coach would say instead — honest, but on your side.",
        "source": null
      }
    ]
  },
  {
    "title": "One Thing",
    "line": "Clarity is a quiet mind.",
    "reflection": "Attention is your most valuable resource. Today, try doing one thing at a time, and letting it have your whole attention until it's done.",
    "intentions": [
      "Close every tab you aren't using",
      "Work in one 25-minute block",
      "Finish before you start something new"
    ],
    "practiceID": "focus-clarity",
    "scene": "valley",
    "seed": 7,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Clarity is a quiet mind.",
        "body": "Attention is your most valuable resource. Today, try doing one thing at a time, and letting it have your whole attention until it's done.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "Switching leaves a residue.",
        "body": "When people moved from an unfinished task to a new one, part of their attention stayed stuck on the first, and they did worse on the second. Finishing, or clearly parking, the first task cleared it.",
        "source": "Leroy, Organizational Behavior & Human Decision Processes, 2009"
      },
      {
        "eyebrow": "In your day",
        "heading": "Close the loop, then move.",
        "body": "Before you switch, write one line: where you stopped and what's next. It parks the task so your head can let it go. Then give the next thing your whole attention until it's done or parked too.",
        "source": null
      }
    ]
  },
  {
    "title": "Rest Is Productive",
    "line": "Recovery is part of the work.",
    "reflection": "You don't have to earn rest. A good night's sleep, a slow evening, a short walk — these are what let you show up well tomorrow.",
    "intentions": [
      "Set a wind-down alarm tonight",
      "Put screens away 30 minutes before bed",
      "Go outside in daylight"
    ],
    "practiceID": "better-sleep",
    "scene": "lake",
    "seed": 12,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Recovery is part of the work.",
        "body": "You don't have to earn rest. A good night's sleep, a slow evening, a short walk — these are what let you show up well tomorrow.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "You can't feel how tired you are.",
        "body": "People kept to six hours a night for two weeks performed as badly on attention tests as people who'd missed a full night's sleep — yet rated themselves only slightly sleepy. The cost builds quietly.",
        "source": "Van Dongen et al., Sleep, 2003"
      },
      {
        "eyebrow": "In your day",
        "heading": "Rest is part of the job.",
        "body": "Athletes plan recovery like training, because that's where the gains show up. Treat tonight the same way: a set time to stop, screens down, lights low. It isn't lost time. It's what makes tomorrow work.",
        "source": null
      }
    ]
  },
  {
    "title": "Steady Ground",
    "line": "Feet first.",
    "reflection": "When things feel like too much, come back to your body. Feel your feet on the floor. Name what you can see. The ground is always there.",
    "intentions": [
      "Try 5-4-3-2-1 once today",
      "Walk slowly for five minutes",
      "Drink a full glass of water, slowly"
    ],
    "practiceID": "reduce-anxiety",
    "scene": "lake",
    "seed": 6,
    "pages": [
      {
        "eyebrow": "The idea",
        "heading": "Feet first.",
        "body": "When things feel like too much, come back to your body. Feel your feet on the floor. Name what you can see. The ground is always there.",
        "source": null
      },
      {
        "eyebrow": "Why it matters",
        "heading": "Naming it turns the volume down.",
        "body": "Simply putting a feeling into words — “that's anger”, “that's fear” — reduced activity in the brain's alarm center and increased activity in the regions that regulate it.",
        "source": "Lieberman et al., Psychological Science, 2007"
      },
      {
        "eyebrow": "In your day",
        "heading": "Ground first, then deal with it.",
        "body": "When it's too much, you don't have to solve it on the spot. Feet on the floor. Name five things you can see. Say to yourself what you're feeling, in one word. Then decide what to do — from steadier ground.",
        "source": null
      }
    ]
  }
];

// Affirmations.all (~line 751): the small line under the name on Home, one a day
export const affirmations = [
  "Small steps still move you forward.",
  "Start where you are.",
  "Breathe first. Then begin.",
  "Today only asks for today.",
  "Progress, not perfection.",
  "Be gentle. You're still growing.",
  "The next step is enough."
];

// JournalPrompts.themed (~line 773; JournalPrompts.all at ~816 is these texts): themed journal prompts, one a day
export const journalPrompts = [
  {
    "theme": "Clear your head",
    "text": "What's taking up the most space in your mind right now?"
  },
  {
    "theme": "Clear your head",
    "text": "What's a worry you can let go of, just for tonight?"
  },
  {
    "theme": "Clear your head",
    "text": "Write down everything you're carrying today. Then circle the one thing you can act on."
  },
  {
    "theme": "Clear your head",
    "text": "What's something you've been avoiding, and why?"
  },
  {
    "theme": "Clear your head",
    "text": "If this problem were a friend's, what would you tell them to do first?"
  },
  {
    "theme": "Gratitude",
    "text": "What are three small things you're grateful for?"
  },
  {
    "theme": "Gratitude",
    "text": "What's one thing that went better than expected today?"
  },
  {
    "theme": "Gratitude",
    "text": "Who made your week a little easier? What did they do?"
  },
  {
    "theme": "Gratitude",
    "text": "What's something ordinary you'd miss if it were gone?"
  },
  {
    "theme": "Self-kindness",
    "text": "What would you tell a friend who felt the way you feel now?"
  },
  {
    "theme": "Self-kindness",
    "text": "What are you proud of that nobody else noticed?"
  },
  {
    "theme": "Self-kindness",
    "text": "Where are you being harder on yourself than the facts deserve?"
  },
  {
    "theme": "Self-kindness",
    "text": "What do you need to hear today? Write it to yourself."
  },
  {
    "theme": "Energy",
    "text": "What drained your energy today? What gave you energy?"
  },
  {
    "theme": "Energy",
    "text": "What do you need more of this week? Less of?"
  },
  {
    "theme": "Energy",
    "text": "When did you last feel properly rested? What made it possible?"
  },
  {
    "theme": "Energy",
    "text": "What's one thing you could say no to this week?"
  },
  {
    "theme": "Values",
    "text": "When did you feel most like yourself recently?"
  },
  {
    "theme": "Values",
    "text": "What kind of person do you want to be in the hard moments? When were you that?"
  },
  {
    "theme": "Values",
    "text": "What would you do this week if you weren't worried what people would think?"
  },
  {
    "theme": "Values",
    "text": "What's one small thing you did today that matched what matters to you?"
  },
  {
    "theme": "Relationships",
    "text": "Who do you want to be closer to? What's one small step toward them?"
  },
  {
    "theme": "Relationships",
    "text": "Is there a conversation you've been putting off? What's the first sentence?"
  },
  {
    "theme": "Relationships",
    "text": "Who brings out the best in you? What is it about them?"
  },
  {
    "theme": "Relationships",
    "text": "Where did you feel misunderstood lately? What did you want them to know?"
  },
  {
    "theme": "Work",
    "text": "What part of your work would you keep if you could only keep one?"
  },
  {
    "theme": "Work",
    "text": "What's the pressure you're under right now, and how much of it is yours to carry?"
  },
  {
    "theme": "Work",
    "text": "What did you get done this week that you haven't given yourself credit for?"
  },
  {
    "theme": "Work",
    "text": "What would make tomorrow ten percent easier?"
  },
  {
    "theme": "The body",
    "text": "Where in your body do you feel today's stress? Describe it without judging it."
  },
  {
    "theme": "The body",
    "text": "Describe a moment today when you felt calm."
  },
  {
    "theme": "The body",
    "text": "How have you been sleeping, and what's been on your mind at night?"
  },
  {
    "theme": "Looking back",
    "text": "If today had a title, what would it be?"
  },
  {
    "theme": "Looking back",
    "text": "What's something you understand now that you didn't a year ago?"
  },
  {
    "theme": "Looking back",
    "text": "What's a hard thing you got through? What got you through it?"
  },
  {
    "theme": "Looking back",
    "text": "What did this week teach you?"
  },
  {
    "theme": "Looking ahead",
    "text": "What are you looking forward to, even a little?"
  },
  {
    "theme": "Looking ahead",
    "text": "Picture a good day six months from now. What's different?"
  },
  {
    "theme": "Looking ahead",
    "text": "What's one habit you'd like to start, and what's the smallest version of it?"
  },
  {
    "theme": "Looking ahead",
    "text": "What do you want to remember about this season of your life?"
  }
];

// MindMood: 1–5 check-in words, symbols, tags, and what the app says back (headline, lede, suggested practice id)
export const mindMood = {
  "words": [
    "Very low",
    "Low",
    "Okay",
    "Good",
    "Great"
  ],
  "symbols": [
    "cloud.bolt.rain",
    "cloud.rain",
    "cloud",
    "cloud.sun",
    "sun.max"
  ],
  "tags": [
    "Work",
    "Sleep",
    "Family",
    "Friends",
    "Health",
    "Exercise",
    "Money",
    "Weather",
    "Food",
    "Relationship",
    "Alone time",
    "Outdoors"
  ],
  "levels": [
    {
      "level": 1,
      "word": "Very low",
      "symbol": "cloud.bolt.rain",
      "headline": "That sounds really hard.",
      "lede": "Feelings like this pass, even when it doesn't seem like they will. Be gentle with yourself today.",
      "suggestion": "self-compassion"
    },
    {
      "level": 2,
      "word": "Low",
      "symbol": "cloud.rain",
      "headline": "Thanks for being honest.",
      "lede": "Feelings like this pass, even when it doesn't seem like they will. Be gentle with yourself today.",
      "suggestion": "reduce-anxiety"
    },
    {
      "level": 3,
      "word": "Okay",
      "symbol": "cloud",
      "headline": "Okay is okay.",
      "lede": "Not every day needs to be great. Noticing how you feel is already a skill.",
      "suggestion": "deep-breathing"
    },
    {
      "level": 4,
      "word": "Good",
      "symbol": "cloud.sun",
      "headline": "Good to hear.",
      "lede": "Take a second to notice what's helping, so you can come back to it.",
      "suggestion": "focus-clarity"
    },
    {
      "level": 5,
      "word": "Great",
      "symbol": "sun.max",
      "headline": "Lovely.",
      "lede": "Savor it. What made today feel this way?",
      "suggestion": "be-present"
    }
  ]
};
