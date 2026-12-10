// Extracted from Mull/Frameworks.swift (Framework.all), Mull/Clinical.swift (ClinicalExercise.guided, FeelingFamily, CareNote, RatingsBlock), Mull/ExerciseFlow.swift (UI strings)

// ClinicalExercise.opening
export const openingExercise = "How are you, really?";

// ClinicalExercise.guided: multi-step exercises. Step types: text(question, hint), scale(question, low, high), feelings(question), ratings(question), choices(question, hint, options)
export const guidedExercises = [
  {
    "name": "How are you, really?",
    "summary": "A quick, honest check-in.",
    "steps": [
      {
        "type": "ratings",
        "question": "How are you, really?"
      },
      {
        "type": "feelings",
        "question": "What are you feeling?"
      },
      {
        "type": "text",
        "question": "Anything you want to say about it?",
        "hint": "A line is plenty."
      }
    ]
  },
  {
    "name": "Name the feeling",
    "summary": "Putting a word to it takes some of its weight.",
    "steps": [
      {
        "type": "feelings",
        "question": "What are you feeling?"
      },
      {
        "type": "text",
        "question": "What happened?",
        "hint": "Just the facts, the way a camera would have seen it."
      },
      {
        "type": "text",
        "question": "Where do you feel it in your body?",
        "hint": "A tight chest, heavy shoulders, a knot in your stomach…"
      },
      {
        "type": "text",
        "question": "What might this feeling need?",
        "hint": "Rest, reassurance, a conversation, or simply to be let be."
      }
    ]
  },
  {
    "name": "Thought record",
    "summary": "Catch a thought and test it against the evidence.",
    "steps": [
      {
        "type": "text",
        "question": "What was the situation?",
        "hint": "Where you were, when, and who was there."
      },
      {
        "type": "text",
        "question": "What went through your mind?",
        "hint": "The automatic thought, word for word if you can."
      },
      {
        "type": "feelings",
        "question": "What did you feel?"
      },
      {
        "type": "text",
        "question": "What supports that thought?",
        "hint": "Facts only, not feelings or guesses."
      },
      {
        "type": "text",
        "question": "What doesn't fit it?",
        "hint": "What would a friend point out? What have you overlooked?"
      },
      {
        "type": "text",
        "question": "What's a more balanced way to see it?",
        "hint": "Not forced positivity. Just fairer."
      },
      {
        "type": "scale",
        "question": "How strong is the feeling now?",
        "low": "gone",
        "high": "as strong"
      }
    ]
  },
  {
    "name": "Mood check",
    "summary": "Rate the day, then notice what's driving it.",
    "steps": [
      {
        "type": "ratings",
        "question": "How's today?"
      },
      {
        "type": "text",
        "question": "What's shaping your mood?",
        "hint": "Sleep, people, work, weather, your body…"
      },
      {
        "type": "text",
        "question": "What's one small thing that would help?",
        "hint": "Something you could actually do in the next hour."
      }
    ]
  },
  {
    "name": "Worry log",
    "summary": "Get the worry on paper and sort what you can change.",
    "steps": [
      {
        "type": "text",
        "question": "What's the worry?",
        "hint": "Write it as plainly as you can."
      },
      {
        "type": "scale",
        "question": "Honestly, how likely is it?",
        "low": "very unlikely",
        "high": "certain"
      },
      {
        "type": "text",
        "question": "What's in your control?",
        "hint": "Even a small part counts."
      },
      {
        "type": "text",
        "question": "What isn't?",
        "hint": "Naming it can make it easier to set down."
      },
      {
        "type": "text",
        "question": "What's one small next step?",
        "hint": "Or: when will you come back to this worry?"
      }
    ]
  },
  {
    "name": "Behavioral activation",
    "summary": "Low mood shrinks life down. Do small things that serve what you value, and watch how they shift your mood.",
    "steps": [
      {
        "type": "values",
        "key": "values",
        "question": "Which of your values do you want to live by right now?",
        "hint": "Pick the ones that matter most. Activities that serve a value lift mood more than ones that just fill time."
      },
      {
        "type": "text",
        "question": "What did you do today that served those values?",
        "hint": "Big or small, all of it counts. Name the value each one served, e.g. \"Walked with Sam: connection, health.\""
      },
      {
        "type": "scale",
        "key": "mastery",
        "question": "How much of a sense of accomplishment did it give you?",
        "low": "none",
        "high": "a lot"
      },
      {
        "type": "scale",
        "key": "pleasure",
        "question": "How much did you enjoy it?",
        "low": "not at all",
        "high": "loved it"
      },
      {
        "type": "text",
        "question": "What did you avoid or put off, and what did it cost you?",
        "hint": "Avoidance brings short relief and keeps low mood going. Just notice it."
      },
      {
        "type": "text",
        "question": "One small activity for tomorrow, and the value it serves",
        "hint": "Make it specific: what, when and where. E.g. \"Call Mom at 6pm: family.\" Start smaller than feels necessary."
      }
    ]
  },
  {
    "name": "Self-compassion break",
    "summary": "Three steps for meeting a hard moment kindly.",
    "steps": [
      {
        "type": "text",
        "question": "What's hard right now?",
        "hint": "This is a moment of difficulty. Say what it is."
      },
      {
        "type": "text",
        "question": "Who else might feel this way?",
        "hint": "Difficulty is part of being human. You're not alone in it."
      },
      {
        "type": "text",
        "question": "What would you say to a friend in your place?",
        "hint": "Now say it to yourself."
      }
    ]
  },
  {
    "name": "5-4-3-2-1 grounding",
    "summary": "Come back to the room through your senses.",
    "steps": [
      {
        "type": "text",
        "question": "Five things you can see",
        "hint": "Look slowly. Name them."
      },
      {
        "type": "text",
        "question": "Four things you can feel",
        "hint": "Your feet on the floor, the air on your skin…"
      },
      {
        "type": "text",
        "question": "Three things you can hear",
        "hint": "Near and far."
      },
      {
        "type": "text",
        "question": "Two things you can smell",
        "hint": "Or two smells you like."
      },
      {
        "type": "text",
        "question": "One thing you can taste",
        "hint": "Or take a sip of water and notice it."
      }
    ]
  },
  {
    "name": "Spot the thinking trap",
    "summary": "Name the pattern your mind fell into, then step out of it.",
    "steps": [
      {
        "type": "text",
        "question": "What happened?",
        "hint": "The situation, just the facts."
      },
      {
        "type": "text",
        "question": "The thought",
        "hint": "Word for word."
      },
      {
        "type": "choices",
        "question": "Which traps does it fall into?",
        "hint": "Choose any that fit.",
        "options": [
          "All-or-nothing",
          "Catastrophizing",
          "Mind reading",
          "Fortune telling",
          "Should statements",
          "Labeling",
          "Discounting the positive",
          "Emotional reasoning",
          "Personalizing",
          "Overgeneralizing"
        ]
      },
      {
        "type": "text",
        "question": "A fairer way to put it",
        "hint": "Rewrite the thought without the trap."
      }
    ]
  },
  {
    "name": "Decatastrophizing",
    "summary": "When your mind races to the worst case, walk it all the way through.",
    "steps": [
      {
        "type": "text",
        "question": "What are you afraid will happen?",
        "hint": "The fear, in one sentence."
      },
      {
        "type": "text",
        "question": "The worst that could realistically happen",
        "hint": "Say it plainly."
      },
      {
        "type": "text",
        "question": "The best that could happen",
        "hint": "Allow yourself the good version too."
      },
      {
        "type": "text",
        "question": "What's most likely",
        "hint": "Based on what usually happens."
      },
      {
        "type": "text",
        "question": "If the worst happened, how would you cope?",
        "hint": "Who'd help? What would you do first?"
      },
      {
        "type": "text",
        "question": "Will this matter in a year?",
        "hint": "In five?"
      }
    ]
  },
  {
    "name": "Behavioral experiment",
    "summary": "Test a belief in real life instead of arguing with it in your head.",
    "steps": [
      {
        "type": "text",
        "question": "The belief",
        "hint": "e.g. \"If I speak up, people will think I'm stupid.\""
      },
      {
        "type": "scale",
        "question": "How strongly do you believe it?",
        "low": "not at all",
        "high": "completely"
      },
      {
        "type": "text",
        "question": "The experiment",
        "hint": "What will you do, where and when?"
      },
      {
        "type": "text",
        "question": "What do you predict will happen?",
        "hint": "Be specific enough to check."
      },
      {
        "type": "text",
        "question": "What actually happened?",
        "hint": "Fill this in afterwards."
      },
      {
        "type": "text",
        "question": "What did you learn?",
        "hint": "And how strongly do you believe it now?"
      }
    ]
  },
  {
    "name": "Problem solving",
    "summary": "Turn a problem going round in your head into a plan.",
    "steps": [
      {
        "type": "text",
        "question": "The problem, in one sentence",
        "hint": "Specific, not \"everything\"."
      },
      {
        "type": "text",
        "question": "Every option you can think of",
        "hint": "Don't judge them yet — even the silly ones."
      },
      {
        "type": "text",
        "question": "The best two, pros and cons",
        "hint": "What would each cost you? What would it get you?"
      },
      {
        "type": "text",
        "question": "Your plan",
        "hint": "Which option, and the very first step."
      },
      {
        "type": "text",
        "question": "When will you do the first step?",
        "hint": "A day and a time."
      }
    ]
  },
  {
    "name": "Worry sort",
    "summary": "Sort a worry into something to act on or something to set down.",
    "steps": [
      {
        "type": "text",
        "question": "The worry",
        "hint": "What's on your mind?"
      },
      {
        "type": "choices",
        "question": "Is it a problem now, or a \"what if\"?",
        "hint": "Real and current, or hypothetical?",
        "options": [
          "A problem now",
          "A \"what if\""
        ]
      },
      {
        "type": "choices",
        "question": "Can you do anything about it?",
        "hint": "Even something small.",
        "options": [
          "Yes",
          "Partly",
          "No"
        ]
      },
      {
        "type": "text",
        "question": "If yes: what, and when?",
        "hint": "Make it concrete."
      },
      {
        "type": "text",
        "question": "If not: how will you set it down?",
        "hint": "e.g. save it for a 15-minute worry time, go for a walk."
      }
    ]
  },
  {
    "name": "Check the facts",
    "summary": "Ask whether an emotion, and how strong it is, fits what actually happened.",
    "steps": [
      {
        "type": "text",
        "question": "The emotion, and how intense",
        "hint": "e.g. anger 80%"
      },
      {
        "type": "text",
        "question": "What prompted it?",
        "hint": "Only what a camera would have recorded."
      },
      {
        "type": "text",
        "question": "Your interpretations",
        "hint": "What are you assuming about it?"
      },
      {
        "type": "text",
        "question": "Are you assuming a threat?",
        "hint": "What is it? How likely is it, really?"
      },
      {
        "type": "choices",
        "question": "Does the emotion fit the facts?",
        "hint": "Does its intensity?",
        "options": [
          "Fits",
          "Partly fits",
          "Doesn't fit"
        ]
      },
      {
        "type": "text",
        "question": "What would fit better?",
        "hint": "A different emotion, or a smaller dose of this one."
      }
    ]
  },
  {
    "name": "Opposite action",
    "summary": "When an emotion's urge isn't helping, do the opposite, all the way.",
    "steps": [
      {
        "type": "text",
        "question": "The emotion",
        "hint": "Name it."
      },
      {
        "type": "text",
        "question": "What is it urging you to do?",
        "hint": "Fear: avoid. Sadness: withdraw. Anger: attack. Shame: hide."
      },
      {
        "type": "text",
        "question": "Would acting on the urge help here?",
        "hint": "Does the emotion fit the facts?"
      },
      {
        "type": "text",
        "question": "The opposite action",
        "hint": "What's the opposite of the urge, all the way?"
      },
      {
        "type": "text",
        "question": "How will you do it?",
        "hint": "Posture, voice, words, when."
      },
      {
        "type": "text",
        "question": "Afterwards: what happened to the emotion?",
        "hint": "Fill this in later."
      }
    ]
  },
  {
    "name": "DEAR MAN",
    "summary": "Plan a hard conversation: ask for what you need or say no, and keep the relationship.",
    "steps": [
      {
        "type": "text",
        "question": "Describe",
        "hint": "The situation, just the facts."
      },
      {
        "type": "text",
        "question": "Express",
        "hint": "How you feel about it: \"I feel…\""
      },
      {
        "type": "text",
        "question": "Assert",
        "hint": "Ask clearly for what you want, or say no."
      },
      {
        "type": "text",
        "question": "Reinforce",
        "hint": "Why it's good for them too."
      },
      {
        "type": "text",
        "question": "stay Mindful",
        "hint": "Your one point to keep coming back to."
      },
      {
        "type": "text",
        "question": "Appear confident",
        "hint": "How you'll hold yourself and sound."
      },
      {
        "type": "text",
        "question": "Negotiate",
        "hint": "What you'd be willing to give, or settle for."
      }
    ]
  },
  {
    "name": "Chain analysis",
    "summary": "Trace how a moment you regret came about, link by link, to break the chain next time.",
    "steps": [
      {
        "type": "text",
        "question": "What did you do that you want to understand?",
        "hint": "The behavior, specifically."
      },
      {
        "type": "text",
        "question": "What made you vulnerable beforehand?",
        "hint": "Sleep, hunger, stress, alcohol, earlier events."
      },
      {
        "type": "text",
        "question": "What set it off?",
        "hint": "The prompting event."
      },
      {
        "type": "text",
        "question": "The links in between",
        "hint": "Thoughts, feelings, body sensations, actions — in order."
      },
      {
        "type": "text",
        "question": "What happened afterwards?",
        "hint": "For you and for others."
      },
      {
        "type": "text",
        "question": "Where could you break the chain next time?",
        "hint": "Pick one link and what you'd do instead."
      },
      {
        "type": "text",
        "question": "Repair",
        "hint": "Anything you want to put right?"
      }
    ]
  },
  {
    "name": "Pros and cons",
    "summary": "Weigh acting on an urge against riding it out, before you decide.",
    "steps": [
      {
        "type": "text",
        "question": "The urge",
        "hint": "What you feel like doing."
      },
      {
        "type": "text",
        "question": "Pros of acting on it",
        "hint": "Short and long term."
      },
      {
        "type": "text",
        "question": "Cons of acting on it",
        "hint": "Short and long term."
      },
      {
        "type": "text",
        "question": "Pros of riding it out",
        "hint": "Short and long term."
      },
      {
        "type": "text",
        "question": "Cons of riding it out",
        "hint": "Short and long term."
      },
      {
        "type": "text",
        "question": "What will you do?",
        "hint": "Looking at all four."
      }
    ]
  },
  {
    "name": "Unhook from a thought",
    "summary": "Hold a sticky thought a little further away, and do what matters anyway.",
    "steps": [
      {
        "type": "text",
        "question": "The sticky thought",
        "hint": "Word for word."
      },
      {
        "type": "text",
        "question": "Now write: \"I'm noticing I'm having the thought that…\"",
        "hint": "Write it out in full."
      },
      {
        "type": "text",
        "question": "What has this thought been asking you to do?",
        "hint": "Avoid, give up, snap, hide…"
      },
      {
        "type": "text",
        "question": "What matters to you here?",
        "hint": "The kind of person you want to be in this."
      },
      {
        "type": "text",
        "question": "One small step toward that, today",
        "hint": "Even with the thought along for the ride."
      }
    ]
  },
  {
    "name": "Values in action",
    "summary": "Pick a value and turn it into something you'll actually do this week.",
    "steps": [
      {
        "type": "values",
        "key": "values",
        "question": "A value that matters to you",
        "hint": "Choose one or two. A value is a direction, not a goal you finish."
      },
      {
        "type": "text",
        "question": "Why it matters",
        "hint": "In your own words."
      },
      {
        "type": "scale",
        "question": "How fully are you living it right now?",
        "low": "not at all",
        "high": "fully"
      },
      {
        "type": "text",
        "question": "What gets in the way?",
        "hint": "Thoughts, feelings, situations."
      },
      {
        "type": "text",
        "question": "One action this week",
        "hint": "Small, specific, and doable."
      }
    ]
  },
  {
    "name": "A letter from a friend",
    "summary": "Write to yourself as a kind, wise friend who knows everything and still has your back.",
    "steps": [
      {
        "type": "text",
        "question": "What are you being hard on yourself about?",
        "hint": "The thing you keep coming back to."
      },
      {
        "type": "text",
        "question": "The letter",
        "hint": "\"Dear …\" — what would they want you to know?"
      }
    ]
  },
  {
    "name": "Three good things",
    "summary": "Three things that went well today, and why they happened.",
    "steps": [
      {
        "type": "text",
        "question": "One good thing",
        "hint": "Big or small."
      },
      {
        "type": "text",
        "question": "Why did it happen?",
        "hint": "What part did you play?"
      },
      {
        "type": "text",
        "question": "A second good thing",
        "hint": "Big or small."
      },
      {
        "type": "text",
        "question": "Why did it happen?",
        "hint": "What part did you play?"
      },
      {
        "type": "text",
        "question": "A third good thing",
        "hint": "Big or small."
      },
      {
        "type": "text",
        "question": "Why did it happen?",
        "hint": "What part did you play?"
      }
    ]
  },
  {
    "name": "Expressive writing",
    "summary": "Fifteen minutes on what's really weighing on you. No one else will read it.",
    "steps": [
      {
        "type": "text",
        "question": "What's weighing on you?",
        "hint": "A word or two, to name it."
      },
      {
        "type": "text",
        "question": "Write",
        "hint": "Your deepest thoughts and feelings about it. Don't worry about spelling or sense — just keep writing."
      },
      {
        "type": "text",
        "question": "How do you feel having written it?",
        "hint": "Anything you noticed?"
      }
    ]
  }
];

// Framework.all. `exercises` is the computed Framework.exercises: its guided exercises, then one single-question exercise per prompt
export const frameworks = [
  {
    "id": "CBT",
    "short": "CBT",
    "full": "Cognitive behavioral therapy",
    "blurb": "Notice thoughts, test them against the evidence, and try small experiments.",
    "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet.",
    "guided": [
      "Thought record",
      "Worry log",
      "Behavioral activation",
      "Spot the thinking trap",
      "Decatastrophizing",
      "Behavioral experiment",
      "Problem solving",
      "Worry sort"
    ],
    "prompts": [
      "What's a thought that kept coming back today?",
      "What would you tell a friend who had this thought?",
      "Which thinking trap showed up today?",
      "What's the worst, best and most likely outcome?",
      "What evidence would change your mind?",
      "What did you avoid today, and what did avoiding it cost?",
      "What small experiment could test a belief this week?",
      "What did you predict would happen, and what actually happened?",
      "What's a 'should' you told yourself today?",
      "What would you think if this happened to someone else?",
      "What's another way to look at this?",
      "What's one helpful thing you did today, however small?",
      "What thought made a feeling stronger today?",
      "What are you assuming others think of you?",
      "What's a fact here, and what's a guess?",
      "What would you try if you were a little braver?"
    ],
    "exercises": [
      {
        "name": "Thought record",
        "summary": "Catch a thought and test it against the evidence.",
        "steps": [
          {
            "type": "text",
            "question": "What was the situation?",
            "hint": "Where you were, when, and who was there."
          },
          {
            "type": "text",
            "question": "What went through your mind?",
            "hint": "The automatic thought, word for word if you can."
          },
          {
            "type": "feelings",
            "question": "What did you feel?"
          },
          {
            "type": "text",
            "question": "What supports that thought?",
            "hint": "Facts only, not feelings or guesses."
          },
          {
            "type": "text",
            "question": "What doesn't fit it?",
            "hint": "What would a friend point out? What have you overlooked?"
          },
          {
            "type": "text",
            "question": "What's a more balanced way to see it?",
            "hint": "Not forced positivity. Just fairer."
          },
          {
            "type": "scale",
            "question": "How strong is the feeling now?",
            "low": "gone",
            "high": "as strong"
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Worry log",
        "summary": "Get the worry on paper and sort what you can change.",
        "steps": [
          {
            "type": "text",
            "question": "What's the worry?",
            "hint": "Write it as plainly as you can."
          },
          {
            "type": "scale",
            "question": "Honestly, how likely is it?",
            "low": "very unlikely",
            "high": "certain"
          },
          {
            "type": "text",
            "question": "What's in your control?",
            "hint": "Even a small part counts."
          },
          {
            "type": "text",
            "question": "What isn't?",
            "hint": "Naming it can make it easier to set down."
          },
          {
            "type": "text",
            "question": "What's one small next step?",
            "hint": "Or: when will you come back to this worry?"
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Behavioral activation",
        "summary": "Notice what lifts you, and plan a little more of it.",
        "steps": [
          {
            "type": "text",
            "question": "What did you do today?",
            "hint": "Big or small, all of it counts."
          },
          {
            "type": "scale",
            "question": "How capable did it make you feel?",
            "low": "not at all",
            "high": "very"
          },
          {
            "type": "scale",
            "question": "How much did you enjoy it?",
            "low": "not at all",
            "high": "loved it"
          },
          {
            "type": "text",
            "question": "What's one thing you'll plan for tomorrow?",
            "hint": "Something with a little mastery or pleasure in it."
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Spot the thinking trap",
        "summary": "Name the pattern your mind fell into, then step out of it.",
        "steps": [
          {
            "type": "text",
            "question": "What happened?",
            "hint": "The situation, just the facts."
          },
          {
            "type": "text",
            "question": "The thought",
            "hint": "Word for word."
          },
          {
            "type": "choices",
            "question": "Which traps does it fall into?",
            "hint": "Choose any that fit.",
            "options": [
              "All-or-nothing",
              "Catastrophizing",
              "Mind reading",
              "Fortune telling",
              "Should statements",
              "Labeling",
              "Discounting the positive",
              "Emotional reasoning",
              "Personalizing",
              "Overgeneralizing"
            ]
          },
          {
            "type": "text",
            "question": "A fairer way to put it",
            "hint": "Rewrite the thought without the trap."
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Decatastrophizing",
        "summary": "When your mind races to the worst case, walk it all the way through.",
        "steps": [
          {
            "type": "text",
            "question": "What are you afraid will happen?",
            "hint": "The fear, in one sentence."
          },
          {
            "type": "text",
            "question": "The worst that could realistically happen",
            "hint": "Say it plainly."
          },
          {
            "type": "text",
            "question": "The best that could happen",
            "hint": "Allow yourself the good version too."
          },
          {
            "type": "text",
            "question": "What's most likely",
            "hint": "Based on what usually happens."
          },
          {
            "type": "text",
            "question": "If the worst happened, how would you cope?",
            "hint": "Who'd help? What would you do first?"
          },
          {
            "type": "text",
            "question": "Will this matter in a year?",
            "hint": "In five?"
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Behavioral experiment",
        "summary": "Test a belief in real life instead of arguing with it in your head.",
        "steps": [
          {
            "type": "text",
            "question": "The belief",
            "hint": "e.g. \"If I speak up, people will think I'm stupid.\""
          },
          {
            "type": "text",
            "question": "How strongly do you believe it?",
            "hint": "0–100%"
          },
          {
            "type": "text",
            "question": "The experiment",
            "hint": "What will you do, where and when?"
          },
          {
            "type": "text",
            "question": "What do you predict will happen?",
            "hint": "Be specific enough to check."
          },
          {
            "type": "text",
            "question": "What actually happened?",
            "hint": "Fill this in afterwards."
          },
          {
            "type": "text",
            "question": "What did you learn?",
            "hint": "And how strongly do you believe it now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Problem solving",
        "summary": "Turn a problem going round in your head into a plan.",
        "steps": [
          {
            "type": "text",
            "question": "The problem, in one sentence",
            "hint": "Specific, not \"everything\"."
          },
          {
            "type": "text",
            "question": "Every option you can think of",
            "hint": "Don't judge them yet — even the silly ones."
          },
          {
            "type": "text",
            "question": "The best two, pros and cons",
            "hint": "What would each cost you? What would it get you?"
          },
          {
            "type": "text",
            "question": "Your plan",
            "hint": "Which option, and the very first step."
          },
          {
            "type": "text",
            "question": "When will you do the first step?",
            "hint": "A day and a time."
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "Worry sort",
        "summary": "Sort a worry into something to act on or something to set down.",
        "steps": [
          {
            "type": "text",
            "question": "The worry",
            "hint": "What's on your mind?"
          },
          {
            "type": "choices",
            "question": "Is it a problem now, or a \"what if\"?",
            "hint": "Real and current, or hypothetical?",
            "options": [
              "A problem now",
              "A \"what if\""
            ]
          },
          {
            "type": "choices",
            "question": "Can you do anything about it?",
            "hint": "Even something small.",
            "options": [
              "Yes",
              "Partly",
              "No"
            ]
          },
          {
            "type": "text",
            "question": "If yes: what, and when?",
            "hint": "Make it concrete."
          },
          {
            "type": "text",
            "question": "If not: how will you set it down?",
            "hint": "e.g. save it for a 15-minute worry time, go for a walk."
          }
        ],
        "framework": "CBT",
        "isPrompt": false
      },
      {
        "name": "What's a thought that kept coming back today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a thought that kept coming back today?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What would you tell a friend who had this thought?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you tell a friend who had this thought?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "Which thinking trap showed up today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which thinking trap showed up today?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What's the worst, best and most likely outcome?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's the worst, best and most likely outcome?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What evidence would change your mind?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What evidence would change your mind?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What did you avoid today, and what did avoiding it cost?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you avoid today, and what did avoiding it cost?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What small experiment could test a belief this week?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What small experiment could test a belief this week?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What did you predict would happen, and what actually happened?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you predict would happen, and what actually happened?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What's a 'should' you told yourself today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a 'should' you told yourself today?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What would you think if this happened to someone else?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you think if this happened to someone else?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What's another way to look at this?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's another way to look at this?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What's one helpful thing you did today, however small?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's one helpful thing you did today, however small?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What thought made a feeling stronger today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What thought made a feeling stronger today?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What are you assuming others think of you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you assuming others think of you?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What's a fact here, and what's a guess?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a fact here, and what's a guess?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      },
      {
        "name": "What would you try if you were a little braver?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you try if you were a little braver?",
            "hint": "Write it as plainly as you can. You're looking at the thought, not arguing with it yet."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "CBT",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "DBT",
    "short": "DBT",
    "full": "Dialectical behavior therapy",
    "blurb": "Name emotions, ride them out without making things worse, and hold two truths at once.",
    "hint": "There's no wrong answer. Notice it, name it, and let it be what it is.",
    "guided": [
      "Name the feeling",
      "5-4-3-2-1 grounding",
      "Check the facts",
      "Opposite action",
      "DEAR MAN",
      "Chain analysis",
      "Pros and cons"
    ],
    "prompts": [
      "What emotion was strongest today, and what set it off?",
      "What did the emotion urge you to do, and what did you do?",
      "What would opposite action look like right now?",
      "What two things are both true for you right now?",
      "What got you through a hard moment without making it worse?",
      "Which skills did you reach for today, and how did they work?",
      "What's one thing you can accept today that you can't change?",
      "What did you need from someone today, and how did you ask?",
      "How can you look after your body tomorrow?",
      "What gave you a moment of pleasure today?",
      "What would wise mind say right now?",
      "Rate your distress from 0 to 10. What brought it up or down?",
      "What urge did you ride out today?",
      "What's one thing you can do to soothe yourself with your senses?",
      "Where did you validate yourself today?",
      "What did you do today to build a life worth living?",
      "What helped you stay in the present when things got hard?",
      "What would make tonight a little calmer?"
    ],
    "exercises": [
      {
        "name": "Name the feeling",
        "summary": "Putting a word to it takes some of its weight.",
        "steps": [
          {
            "type": "feelings",
            "question": "What are you feeling?"
          },
          {
            "type": "text",
            "question": "What happened?",
            "hint": "Just the facts, the way a camera would have seen it."
          },
          {
            "type": "text",
            "question": "Where do you feel it in your body?",
            "hint": "A tight chest, heavy shoulders, a knot in your stomach…"
          },
          {
            "type": "text",
            "question": "What might this feeling need?",
            "hint": "Rest, reassurance, a conversation, or simply to be let be."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "5-4-3-2-1 grounding",
        "summary": "Come back to the room through your senses.",
        "steps": [
          {
            "type": "text",
            "question": "Five things you can see",
            "hint": "Look slowly. Name them."
          },
          {
            "type": "text",
            "question": "Four things you can feel",
            "hint": "Your feet on the floor, the air on your skin…"
          },
          {
            "type": "text",
            "question": "Three things you can hear",
            "hint": "Near and far."
          },
          {
            "type": "text",
            "question": "Two things you can smell",
            "hint": "Or two smells you like."
          },
          {
            "type": "text",
            "question": "One thing you can taste",
            "hint": "Or take a sip of water and notice it."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "Check the facts",
        "summary": "Ask whether an emotion, and how strong it is, fits what actually happened.",
        "steps": [
          {
            "type": "text",
            "question": "The emotion, and how intense",
            "hint": "e.g. anger 80%"
          },
          {
            "type": "text",
            "question": "What prompted it?",
            "hint": "Only what a camera would have recorded."
          },
          {
            "type": "text",
            "question": "Your interpretations",
            "hint": "What are you assuming about it?"
          },
          {
            "type": "text",
            "question": "Are you assuming a threat?",
            "hint": "What is it? How likely is it, really?"
          },
          {
            "type": "choices",
            "question": "Does the emotion fit the facts?",
            "hint": "Does its intensity?",
            "options": [
              "Fits",
              "Partly fits",
              "Doesn't fit"
            ]
          },
          {
            "type": "text",
            "question": "What would fit better?",
            "hint": "A different emotion, or a smaller dose of this one."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "Opposite action",
        "summary": "When an emotion's urge isn't helping, do the opposite, all the way.",
        "steps": [
          {
            "type": "text",
            "question": "The emotion",
            "hint": "Name it."
          },
          {
            "type": "text",
            "question": "What is it urging you to do?",
            "hint": "Fear: avoid. Sadness: withdraw. Anger: attack. Shame: hide."
          },
          {
            "type": "text",
            "question": "Would acting on the urge help here?",
            "hint": "Does the emotion fit the facts?"
          },
          {
            "type": "text",
            "question": "The opposite action",
            "hint": "What's the opposite of the urge, all the way?"
          },
          {
            "type": "text",
            "question": "How will you do it?",
            "hint": "Posture, voice, words, when."
          },
          {
            "type": "text",
            "question": "Afterwards: what happened to the emotion?",
            "hint": "Fill this in later."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "DEAR MAN",
        "summary": "Plan a hard conversation: ask for what you need or say no, and keep the relationship.",
        "steps": [
          {
            "type": "text",
            "question": "Describe",
            "hint": "The situation, just the facts."
          },
          {
            "type": "text",
            "question": "Express",
            "hint": "How you feel about it: \"I feel…\""
          },
          {
            "type": "text",
            "question": "Assert",
            "hint": "Ask clearly for what you want, or say no."
          },
          {
            "type": "text",
            "question": "Reinforce",
            "hint": "Why it's good for them too."
          },
          {
            "type": "text",
            "question": "stay Mindful",
            "hint": "Your one point to keep coming back to."
          },
          {
            "type": "text",
            "question": "Appear confident",
            "hint": "How you'll hold yourself and sound."
          },
          {
            "type": "text",
            "question": "Negotiate",
            "hint": "What you'd be willing to give, or settle for."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "Chain analysis",
        "summary": "Trace how a moment you regret came about, link by link, to break the chain next time.",
        "steps": [
          {
            "type": "text",
            "question": "What did you do that you want to understand?",
            "hint": "The behavior, specifically."
          },
          {
            "type": "text",
            "question": "What made you vulnerable beforehand?",
            "hint": "Sleep, hunger, stress, alcohol, earlier events."
          },
          {
            "type": "text",
            "question": "What set it off?",
            "hint": "The prompting event."
          },
          {
            "type": "text",
            "question": "The links in between",
            "hint": "Thoughts, feelings, body sensations, actions — in order."
          },
          {
            "type": "text",
            "question": "What happened afterwards?",
            "hint": "For you and for others."
          },
          {
            "type": "text",
            "question": "Where could you break the chain next time?",
            "hint": "Pick one link and what you'd do instead."
          },
          {
            "type": "text",
            "question": "Repair",
            "hint": "Anything you want to put right?"
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "Pros and cons",
        "summary": "Weigh acting on an urge against riding it out, before you decide.",
        "steps": [
          {
            "type": "text",
            "question": "The urge",
            "hint": "What you feel like doing."
          },
          {
            "type": "text",
            "question": "Pros of acting on it",
            "hint": "Short and long term."
          },
          {
            "type": "text",
            "question": "Cons of acting on it",
            "hint": "Short and long term."
          },
          {
            "type": "text",
            "question": "Pros of riding it out",
            "hint": "Short and long term."
          },
          {
            "type": "text",
            "question": "Cons of riding it out",
            "hint": "Short and long term."
          },
          {
            "type": "text",
            "question": "What will you do?",
            "hint": "Looking at all four."
          }
        ],
        "framework": "DBT",
        "isPrompt": false
      },
      {
        "name": "What emotion was strongest today, and what set it off?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What emotion was strongest today, and what set it off?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What did the emotion urge you to do, and what did you do?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did the emotion urge you to do, and what did you do?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What would opposite action look like right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would opposite action look like right now?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What two things are both true for you right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What two things are both true for you right now?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What got you through a hard moment without making it worse?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What got you through a hard moment without making it worse?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "Which skills did you reach for today, and how did they work?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which skills did you reach for today, and how did they work?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What's one thing you can accept today that you can't change?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's one thing you can accept today that you can't change?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What did you need from someone today, and how did you ask?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you need from someone today, and how did you ask?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "How can you look after your body tomorrow?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How can you look after your body tomorrow?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What gave you a moment of pleasure today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What gave you a moment of pleasure today?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What would wise mind say right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would wise mind say right now?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "Rate your distress from 0 to 10. What brought it up or down?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Rate your distress from 0 to 10. What brought it up or down?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What urge did you ride out today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What urge did you ride out today?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What's one thing you can do to soothe yourself with your senses?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's one thing you can do to soothe yourself with your senses?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "Where did you validate yourself today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Where did you validate yourself today?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What did you do today to build a life worth living?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you do today to build a life worth living?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What helped you stay in the present when things got hard?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What helped you stay in the present when things got hard?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      },
      {
        "name": "What would make tonight a little calmer?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would make tonight a little calmer?",
            "hint": "There's no wrong answer. Notice it, name it, and let it be what it is."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "DBT",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "ACT",
    "short": "ACT",
    "full": "Acceptance and commitment therapy",
    "blurb": "Make room for hard feelings and move toward what matters to you.",
    "hint": "Don't try to fix it. Just notice, and come back to what matters.",
    "guided": [
      "Unhook from a thought",
      "Values in action"
    ],
    "prompts": [
      "What are you struggling against right now?",
      "Write a hard thought as \"I'm having the thought that…\"",
      "What matters most to you this week?",
      "What small step today moved you toward something you care about?",
      "What are you willing to feel in order to do what matters?",
      "When did a thought hook you today, and what brought you back?",
      "If this feeling were a passenger on your bus, what would it say?",
      "What would you do if this worry weren't in charge?",
      "Describe this moment as a calm observer would.",
      "Who do you want to be in the hard thing you're facing?",
      "What would you do today if you were living your values?",
      "What feeling have you been trying to get rid of?",
      "What's a story your mind tells you that you've heard many times?",
      "What can you make room for today?",
      "What matters to you in your relationships right now?",
      "What did you do today that felt true to you?",
      "If you were 80, what would you want to have stood for?",
      "What's one small committed action for tomorrow?"
    ],
    "exercises": [
      {
        "name": "Unhook from a thought",
        "summary": "Hold a sticky thought a little further away, and do what matters anyway.",
        "steps": [
          {
            "type": "text",
            "question": "The sticky thought",
            "hint": "Word for word."
          },
          {
            "type": "text",
            "question": "Now write: \"I'm noticing I'm having the thought that…\"",
            "hint": "Write it out in full."
          },
          {
            "type": "text",
            "question": "What has this thought been asking you to do?",
            "hint": "Avoid, give up, snap, hide…"
          },
          {
            "type": "text",
            "question": "What matters to you here?",
            "hint": "The kind of person you want to be in this."
          },
          {
            "type": "text",
            "question": "One small step toward that, today",
            "hint": "Even with the thought along for the ride."
          }
        ],
        "framework": "ACT",
        "isPrompt": false
      },
      {
        "name": "Values in action",
        "summary": "Pick a value and turn it into something you'll actually do this week.",
        "steps": [
          {
            "type": "text",
            "question": "A value that matters to you",
            "hint": "e.g. connection, courage, health"
          },
          {
            "type": "text",
            "question": "Why it matters",
            "hint": "In your own words."
          },
          {
            "type": "text",
            "question": "How you're living it now",
            "hint": "0–10, and why."
          },
          {
            "type": "text",
            "question": "What gets in the way?",
            "hint": "Thoughts, feelings, situations."
          },
          {
            "type": "text",
            "question": "One action this week",
            "hint": "Small, specific, and doable."
          }
        ],
        "framework": "ACT",
        "isPrompt": false
      },
      {
        "name": "What are you struggling against right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you struggling against right now?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "Write a hard thought as \"I'm having the thought that…\"",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Write a hard thought as \"I'm having the thought that…\"",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What matters most to you this week?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What matters most to you this week?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What small step today moved you toward something you care about?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What small step today moved you toward something you care about?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What are you willing to feel in order to do what matters?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you willing to feel in order to do what matters?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "When did a thought hook you today, and what brought you back?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When did a thought hook you today, and what brought you back?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "If this feeling were a passenger on your bus, what would it say?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If this feeling were a passenger on your bus, what would it say?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What would you do if this worry weren't in charge?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you do if this worry weren't in charge?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "Describe this moment as a calm observer would.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Describe this moment as a calm observer would.",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "Who do you want to be in the hard thing you're facing?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who do you want to be in the hard thing you're facing?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What would you do today if you were living your values?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you do today if you were living your values?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What feeling have you been trying to get rid of?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What feeling have you been trying to get rid of?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What's a story your mind tells you that you've heard many times?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a story your mind tells you that you've heard many times?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What can you make room for today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What can you make room for today?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What matters to you in your relationships right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What matters to you in your relationships right now?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What did you do today that felt true to you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you do today that felt true to you?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "If you were 80, what would you want to have stood for?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If you were 80, what would you want to have stood for?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      },
      {
        "name": "What's one small committed action for tomorrow?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's one small committed action for tomorrow?",
            "hint": "Don't try to fix it. Just notice, and come back to what matters."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "ACT",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "IFS",
    "short": "IFS",
    "full": "Internal Family Systems",
    "blurb": "Get to know the different parts of you, with curiosity rather than judgment.",
    "hint": "Let the part speak in its own words. Stay curious about it.",
    "guided": [],
    "prompts": [
      "Which part of you was loudest today?",
      "What is that part trying to protect you from?",
      "How old does that part feel?",
      "What does this part want you to know?",
      "How do you feel toward this part right now?",
      "Is there a part working hard to keep you busy, perfect or in control?",
      "What would this part need in order to relax a little?",
      "Which part shows up when you feel criticized?",
      "If you could thank one of your parts, what would you say?",
      "What do you notice when you speak from your calm, curious self?",
      "Which part of you wants to write right now?",
      "What does the part that's worried need to hear?",
      "Which part takes over when you're stressed?",
      "What would happen if this part stepped back a little?",
      "Is there a younger part of you that needs attention?",
      "What two parts of you are in conflict today?",
      "What does your most tender part need?",
      "When did you feel most like your whole self today?"
    ],
    "exercises": [
      {
        "name": "Which part of you was loudest today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which part of you was loudest today?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What is that part trying to protect you from?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What is that part trying to protect you from?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "How old does that part feel?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How old does that part feel?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What does this part want you to know?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What does this part want you to know?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "How do you feel toward this part right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How do you feel toward this part right now?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "Is there a part working hard to keep you busy, perfect or in control?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Is there a part working hard to keep you busy, perfect or in control?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What would this part need in order to relax a little?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would this part need in order to relax a little?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "Which part shows up when you feel criticized?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which part shows up when you feel criticized?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "If you could thank one of your parts, what would you say?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If you could thank one of your parts, what would you say?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What do you notice when you speak from your calm, curious self?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you notice when you speak from your calm, curious self?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "Which part of you wants to write right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which part of you wants to write right now?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What does the part that's worried need to hear?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What does the part that's worried need to hear?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "Which part takes over when you're stressed?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which part takes over when you're stressed?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What would happen if this part stepped back a little?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would happen if this part stepped back a little?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "Is there a younger part of you that needs attention?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Is there a younger part of you that needs attention?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What two parts of you are in conflict today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What two parts of you are in conflict today?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "What does your most tender part need?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What does your most tender part need?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      },
      {
        "name": "When did you feel most like your whole self today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When did you feel most like your whole self today?",
            "hint": "Let the part speak in its own words. Stay curious about it."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "IFS",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "Compassion",
    "short": "Compassion",
    "full": "Compassion-focused therapy",
    "blurb": "Meet yourself with the warmth you'd offer someone you love.",
    "hint": "Write it in the voice of someone who is on your side.",
    "guided": [
      "Self-compassion break",
      "A letter from a friend"
    ],
    "prompts": [
      "Where were you hard on yourself today?",
      "What would a kind, wise friend say about this?",
      "Write to yourself as you would to someone you love who's struggling.",
      "What is your inner critic afraid would happen if it stopped?",
      "What does comfort feel like in your body?",
      "Who has been kind to you, and how did it feel?",
      "How could you look after yourself tonight?",
      "What part of this struggle is simply part of being human?",
      "What are you doing your best with right now?",
      "What would kindness toward yourself look like here?",
      "What do you need to hear right now?",
      "What would you say to a child feeling what you feel?",
      "What are you blaming yourself for that isn't all your fault?",
      "Who makes you feel safe, and what do they do?",
      "How could you soften the way you speak to yourself?",
      "What's a kind thing you did for yourself today?",
      "Picture your most compassionate self. What do they notice about you?",
      "What do you wish someone would say to you?"
    ],
    "exercises": [
      {
        "name": "Self-compassion break",
        "summary": "Three steps for meeting a hard moment kindly.",
        "steps": [
          {
            "type": "text",
            "question": "What's hard right now?",
            "hint": "This is a moment of difficulty. Say what it is."
          },
          {
            "type": "text",
            "question": "Who else might feel this way?",
            "hint": "Difficulty is part of being human. You're not alone in it."
          },
          {
            "type": "text",
            "question": "What would you say to a friend in your place?",
            "hint": "Now say it to yourself."
          }
        ],
        "framework": "Compassion",
        "isPrompt": false
      },
      {
        "name": "A letter from a friend",
        "summary": "Write to yourself as a kind, wise friend who knows everything and still has your back.",
        "steps": [
          {
            "type": "text",
            "question": "What are you being hard on yourself about?",
            "hint": "The thing you keep coming back to."
          },
          {
            "type": "text",
            "question": "The letter",
            "hint": "\"Dear …\" — what would they want you to know?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": false
      },
      {
        "name": "Where were you hard on yourself today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Where were you hard on yourself today?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What would a kind, wise friend say about this?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would a kind, wise friend say about this?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "Write to yourself as you would to someone you love who's struggling.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Write to yourself as you would to someone you love who's struggling.",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What is your inner critic afraid would happen if it stopped?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What is your inner critic afraid would happen if it stopped?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What does comfort feel like in your body?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What does comfort feel like in your body?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "Who has been kind to you, and how did it feel?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who has been kind to you, and how did it feel?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "How could you look after yourself tonight?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How could you look after yourself tonight?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What part of this struggle is simply part of being human?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What part of this struggle is simply part of being human?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What are you doing your best with right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you doing your best with right now?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What would kindness toward yourself look like here?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would kindness toward yourself look like here?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What do you need to hear right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you need to hear right now?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What would you say to a child feeling what you feel?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you say to a child feeling what you feel?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What are you blaming yourself for that isn't all your fault?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you blaming yourself for that isn't all your fault?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "Who makes you feel safe, and what do they do?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who makes you feel safe, and what do they do?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "How could you soften the way you speak to yourself?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How could you soften the way you speak to yourself?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What's a kind thing you did for yourself today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a kind thing you did for yourself today?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "Picture your most compassionate self. What do they notice about you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Picture your most compassionate self. What do they notice about you?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      },
      {
        "name": "What do you wish someone would say to you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you wish someone would say to you?",
            "hint": "Write it in the voice of someone who is on your side."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Compassion",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "Mindfulness",
    "short": "Mindfulness",
    "full": "Mindfulness-based cognitive therapy",
    "blurb": "Step out of autopilot and notice what's here, without needing to change it.",
    "hint": "Describe rather than judge. Slow is fine.",
    "guided": [
      "How are you, really?",
      "Mood check"
    ],
    "prompts": [
      "What do you notice right now, without changing it?",
      "Describe your breath for three breaths.",
      "What sensations are in your body right now?",
      "What thoughts are passing through, like weather?",
      "What did you do on autopilot today?",
      "Describe one ordinary moment from today in detail.",
      "What feeling is here, and where does it sit in your body?",
      "What happens if you let this be here for a minute?",
      "What did you notice when you slowed down?",
      "What early signs tell you your mood is dipping?",
      "What can you hear right now?",
      "What did you taste or smell today that you really noticed?",
      "What urge came up today that you watched without acting on?",
      "Where in your body do you feel most at ease?",
      "What moment today felt fully present?",
      "What do you notice when you look around the room?",
      "What thought keeps pulling you away from now?",
      "What does this moment ask of you, if anything?"
    ],
    "exercises": [
      {
        "name": "How are you, really?",
        "summary": "A quick, honest check-in.",
        "steps": [
          {
            "type": "ratings",
            "question": "How are you, really?"
          },
          {
            "type": "feelings",
            "question": "What are you feeling?"
          },
          {
            "type": "text",
            "question": "Anything you want to say about it?",
            "hint": "A line is plenty."
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": false
      },
      {
        "name": "Mood check",
        "summary": "Rate the day, then notice what's driving it.",
        "steps": [
          {
            "type": "ratings",
            "question": "How's today?"
          },
          {
            "type": "text",
            "question": "What's shaping your mood?",
            "hint": "Sleep, people, work, weather, your body…"
          },
          {
            "type": "text",
            "question": "What's one small thing that would help?",
            "hint": "Something you could actually do in the next hour."
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": false
      },
      {
        "name": "What do you notice right now, without changing it?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you notice right now, without changing it?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "Describe your breath for three breaths.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Describe your breath for three breaths.",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What sensations are in your body right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What sensations are in your body right now?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What thoughts are passing through, like weather?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What thoughts are passing through, like weather?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What did you do on autopilot today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you do on autopilot today?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "Describe one ordinary moment from today in detail.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Describe one ordinary moment from today in detail.",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What feeling is here, and where does it sit in your body?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What feeling is here, and where does it sit in your body?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What happens if you let this be here for a minute?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What happens if you let this be here for a minute?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What did you notice when you slowed down?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you notice when you slowed down?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What early signs tell you your mood is dipping?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What early signs tell you your mood is dipping?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What can you hear right now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What can you hear right now?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What did you taste or smell today that you really noticed?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you taste or smell today that you really noticed?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What urge came up today that you watched without acting on?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What urge came up today that you watched without acting on?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "Where in your body do you feel most at ease?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Where in your body do you feel most at ease?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What moment today felt fully present?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What moment today felt fully present?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What do you notice when you look around the room?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you notice when you look around the room?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What thought keeps pulling you away from now?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What thought keeps pulling you away from now?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      },
      {
        "name": "What does this moment ask of you, if anything?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What does this moment ask of you, if anything?",
            "hint": "Describe rather than judge. Slow is fine."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Mindfulness",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "Narrative",
    "short": "Narrative",
    "full": "Narrative therapy",
    "blurb": "You are not the problem. Look at the stories you live by, and the ones you'd rather tell.",
    "hint": "Tell it like a story. You're the author, not just the character.",
    "guided": [
      "Expressive writing"
    ],
    "prompts": [
      "If your life were a book, what would this chapter be called?",
      "What story have you been telling about yourself lately?",
      "When did the problem have less power over you?",
      "When did you surprise yourself?",
      "Who wouldn't be surprised by your strengths, and what would they say?",
      "If you gave this problem a name, what would it be?",
      "How has this problem tried to tell you who you are?",
      "What story would you rather be living?",
      "What value has shown up all through your life?",
      "Tell today's story as the person you're becoming.",
      "Who are the important people in the story of your life?",
      "What's a turning point you rarely talk about?",
      "What would someone who loves you say your story is about?",
      "What's a story you inherited from your family?",
      "Where did you stand up to the problem, even a little?",
      "What hidden skills got you through hard times?",
      "Which chapter of your life are you most proud of?",
      "What do you want the next chapter to be called?"
    ],
    "exercises": [
      {
        "name": "Expressive writing",
        "summary": "Fifteen minutes on what's really weighing on you. No one else will read it.",
        "steps": [
          {
            "type": "text",
            "question": "What's weighing on you?",
            "hint": "A word or two, to name it."
          },
          {
            "type": "text",
            "question": "Write",
            "hint": "Your deepest thoughts and feelings about it. Don't worry about spelling or sense — just keep writing."
          },
          {
            "type": "text",
            "question": "How do you feel having written it?",
            "hint": "Anything you noticed?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": false
      },
      {
        "name": "If your life were a book, what would this chapter be called?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If your life were a book, what would this chapter be called?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What story have you been telling about yourself lately?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What story have you been telling about yourself lately?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "When did the problem have less power over you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When did the problem have less power over you?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "When did you surprise yourself?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When did you surprise yourself?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "Who wouldn't be surprised by your strengths, and what would they say?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who wouldn't be surprised by your strengths, and what would they say?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "If you gave this problem a name, what would it be?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If you gave this problem a name, what would it be?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "How has this problem tried to tell you who you are?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How has this problem tried to tell you who you are?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What story would you rather be living?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What story would you rather be living?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What value has shown up all through your life?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What value has shown up all through your life?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "Tell today's story as the person you're becoming.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Tell today's story as the person you're becoming.",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "Who are the important people in the story of your life?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who are the important people in the story of your life?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What's a turning point you rarely talk about?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a turning point you rarely talk about?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What would someone who loves you say your story is about?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would someone who loves you say your story is about?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What's a story you inherited from your family?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a story you inherited from your family?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "Where did you stand up to the problem, even a little?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Where did you stand up to the problem, even a little?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What hidden skills got you through hard times?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What hidden skills got you through hard times?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "Which chapter of your life are you most proud of?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which chapter of your life are you most proud of?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      },
      {
        "name": "What do you want the next chapter to be called?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What do you want the next chapter to be called?",
            "hint": "Tell it like a story. You're the author, not just the character."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Narrative",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "Solution-focused",
    "short": "Solution-focused",
    "full": "Solution-focused brief therapy",
    "blurb": "Less about the problem, more about what's already working and the next small step.",
    "hint": "Think small and concrete: what would you actually see or do?",
    "guided": [],
    "prompts": [
      "If things were better tomorrow, what would you notice first?",
      "When is the problem a little less? What's different then?",
      "Where are you from 0 to 10, and what would one point higher look like?",
      "What's already working, even a little?",
      "How have you coped so far?",
      "What would the people close to you notice if things improved?",
      "What's the smallest sign things are moving the right way?",
      "What did you do today that you'd like to do more of?",
      "What will you keep doing because it helps?",
      "What's your best hope from writing this?",
      "What's one thing you'd like to be different by next week?",
      "When was the last time things went a bit better?",
      "What did you do that made a difference?",
      "What would a miracle morning look like?",
      "Who could help you take the next step?",
      "What's the first small sign you're on track?",
      "What have you already tried that worked a little?",
      "What would you say you're doing right, despite everything?"
    ],
    "exercises": [
      {
        "name": "If things were better tomorrow, what would you notice first?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "If things were better tomorrow, what would you notice first?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "When is the problem a little less? What's different then?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When is the problem a little less? What's different then?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "Where are you from 0 to 10, and what would one point higher look like?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Where are you from 0 to 10, and what would one point higher look like?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What's already working, even a little?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's already working, even a little?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "How have you coped so far?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How have you coped so far?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What would the people close to you notice if things improved?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would the people close to you notice if things improved?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What's the smallest sign things are moving the right way?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's the smallest sign things are moving the right way?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What did you do today that you'd like to do more of?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you do today that you'd like to do more of?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What will you keep doing because it helps?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What will you keep doing because it helps?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What's your best hope from writing this?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's your best hope from writing this?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What's one thing you'd like to be different by next week?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's one thing you'd like to be different by next week?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "When was the last time things went a bit better?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When was the last time things went a bit better?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What did you do that made a difference?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you do that made a difference?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What would a miracle morning look like?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would a miracle morning look like?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "Who could help you take the next step?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who could help you take the next step?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What's the first small sign you're on track?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's the first small sign you're on track?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What have you already tried that worked a little?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What have you already tried that worked a little?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      },
      {
        "name": "What would you say you're doing right, despite everything?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What would you say you're doing right, despite everything?",
            "hint": "Think small and concrete: what would you actually see or do?"
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Solution-focused",
        "isPrompt": true
      }
    ]
  },
  {
    "id": "Positive",
    "short": "Positive",
    "full": "Positive psychology",
    "blurb": "Build on what's good: strengths, gratitude, meaning and the moments that light you up.",
    "hint": "Be specific. Small and real beats big and vague.",
    "guided": [
      "Three good things"
    ],
    "prompts": [
      "What are three good things from today, and why did each happen?",
      "Which of your strengths did you use today?",
      "Who are you grateful for, and have you told them?",
      "What are you looking forward to?",
      "When did you lose track of time today?",
      "What gave today meaning?",
      "Describe your best possible self a year from now.",
      "What kindness did you give or receive today?",
      "What went better than you expected?",
      "What are you proud of this week?",
      "What's a moment of awe you had recently?",
      "Who brings out the best in you?",
      "What's something you're curious about?",
      "What did you savor today?",
      "What's a goal that excites you?",
      "What made you laugh this week?",
      "What did you learn today?",
      "How did you make someone's day better?"
    ],
    "exercises": [
      {
        "name": "Three good things",
        "summary": "Three things that went well today, and why they happened.",
        "steps": [
          {
            "type": "text",
            "question": "One good thing",
            "hint": "Big or small."
          },
          {
            "type": "text",
            "question": "Why did it happen?",
            "hint": "What part did you play?"
          },
          {
            "type": "text",
            "question": "A second good thing",
            "hint": "Big or small."
          },
          {
            "type": "text",
            "question": "Why did it happen?",
            "hint": "What part did you play?"
          },
          {
            "type": "text",
            "question": "A third good thing",
            "hint": "Big or small."
          },
          {
            "type": "text",
            "question": "Why did it happen?",
            "hint": "What part did you play?"
          }
        ],
        "framework": "Positive",
        "isPrompt": false
      },
      {
        "name": "What are three good things from today, and why did each happen?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are three good things from today, and why did each happen?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "Which of your strengths did you use today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Which of your strengths did you use today?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "Who are you grateful for, and have you told them?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who are you grateful for, and have you told them?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What are you looking forward to?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you looking forward to?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "When did you lose track of time today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "When did you lose track of time today?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What gave today meaning?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What gave today meaning?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "Describe your best possible self a year from now.",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Describe your best possible self a year from now.",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What kindness did you give or receive today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What kindness did you give or receive today?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What went better than you expected?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What went better than you expected?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What are you proud of this week?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What are you proud of this week?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What's a moment of awe you had recently?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a moment of awe you had recently?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "Who brings out the best in you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "Who brings out the best in you?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What's something you're curious about?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's something you're curious about?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What did you savor today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you savor today?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What's a goal that excites you?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What's a goal that excites you?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What made you laugh this week?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What made you laugh this week?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "What did you learn today?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "What did you learn today?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      },
      {
        "name": "How did you make someone's day better?",
        "summary": "",
        "steps": [
          {
            "type": "text",
            "question": "How did you make someone's day better?",
            "hint": "Be specific. Small and real beats big and vague."
          },
          {
            "type": "feelings",
            "question": "How do you feel now?"
          }
        ],
        "framework": "Positive",
        "isPrompt": true
      }
    ]
  }
];

// FeelingFamily (emotion labeling): raw value + words
export const feelingFamilies = [
  {
    "id": "happy",
    "raw": "Happy",
    "words": [
      "Content",
      "Calm",
      "Hopeful",
      "Grateful",
      "Proud",
      "Relieved",
      "Joyful",
      "Loved"
    ]
  },
  {
    "id": "sad",
    "raw": "Sad",
    "words": [
      "Lonely",
      "Disappointed",
      "Hurt",
      "Grieving",
      "Empty",
      "Discouraged",
      "Homesick",
      "Tired"
    ]
  },
  {
    "id": "angry",
    "raw": "Angry",
    "words": [
      "Frustrated",
      "Irritated",
      "Resentful",
      "Jealous",
      "Betrayed",
      "Impatient",
      "Bitter"
    ]
  },
  {
    "id": "afraid",
    "raw": "Afraid",
    "words": [
      "Anxious",
      "Worried",
      "Overwhelmed",
      "Insecure",
      "Nervous",
      "Panicky",
      "Helpless"
    ]
  },
  {
    "id": "ashamed",
    "raw": "Ashamed",
    "words": [
      "Guilty",
      "Embarrassed",
      "Inadequate",
      "Regretful",
      "Exposed",
      "Self-critical"
    ]
  },
  {
    "id": "surprised",
    "raw": "Surprised",
    "words": [
      "Confused",
      "Shocked",
      "Amazed",
      "Unsettled",
      "Curious",
      "Moved"
    ]
  }
];

// CareNote: the note shown with every clinical tool (includes the crisis line)
export const careNote = "Self-help exercises, not a diagnosis or treatment. In crisis? In the US call or text 988; elsewhere, your local emergency number.";

// Same text as careNote
export const crisisLine = "Self-help exercises, not a diagnosis or treatment. In crisis? In the US call or text 988; elsewhere, your local emergency number.";

// RatingsBlock 0–10 scales (plus sleep hours 0–14 in 0.5 steps)
export const ratingScales = [
  {
    "label": "Mood",
    "low": "low",
    "high": "great"
  },
  {
    "label": "Anxiety",
    "low": "calm",
    "high": "intense"
  },
  {
    "label": "Energy",
    "low": "drained",
    "high": "full"
  }
];

// FeelingsPicker intensity scale for named feelings (0–10)
export const intensityScale = {
  "label": "How strong",
  "low": "faint",
  "high": "overwhelming"
};

// TrendChart series colors (Mood uses the theme sage color)
export const trendColors = {
  "Mood": "Theme.sage",
  "Anxiety": "#C9826B",
  "Energy": "#C9A65E"
};

// ExerciseFlow UI strings ({n}/{total} are placeholders). Saved entry text: each answered step as "question\nanswer" joined by blank lines; scales as "n/10"; choices joined by ", "
export const flowStrings = {
  "leaveTitle": "Leave this exercise?",
  "saveWhatIHave": "Save what I have",
  "discard": "Discard",
  "close": "Close",
  "back": "Back",
  "next": "Next",
  "finish": "Finish",
  "progress": "{n} of {total}",
  "scaleEmpty": "Tap a dot",
  "scaleValue": "{n} of 10",
  "sleepLabel": "Sleep",
  "sleepNotLogged": "Not logged",
  "sleepHoursStepper": "Hours slept",
  "sleepRange": {
    "min": 0,
    "max": 14,
    "step": 0.5
  },
  "feelingPrefix": "Feeling "
};

/** Values a person can act on: used by behavioral activation and values work. */
export const valuesList = ['Connection', 'Family', 'Friendship', 'Kindness', 'Health', 'Rest', 'Courage', 'Honesty', 'Curiosity', 'Learning', 'Creativity', 'Play', 'Nature', 'Adventure', 'Calm', 'Growth', 'Responsibility', 'Independence', 'Contribution', 'Community', 'Gratitude', 'Patience', 'Fairness', 'Beauty'];

// Frameworks carry their own copies of the guided exercises; keep them the same as the list above.
{
  const byName = Object.fromEntries(guidedExercises.map((g) => [g.name, g]));
  for (const f of frameworks) {
    f.guided = f.guided.map((g) => byName[g.name] || g);
    f.exercises = f.exercises.map((g) => byName[g.name] || g);
  }
}
