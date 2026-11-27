const form = document.querySelector("#bmi-form");
const ageInput = document.querySelector("#age");
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const errorMessage = document.querySelector("#form-error");
const result = document.querySelector("#result");
const bmiValue = document.querySelector("#bmi-value");
const bmiCategory = document.querySelector("#bmi-category");
const resultMessage = document.querySelector("#result-message");
const ageGuidance = document.querySelector("#age-guidance");
const tipCards = document.querySelectorAll(".tip-card");
const bmiGuidance = document.querySelector("#bmi-guidance");
const workoutPrompt = document.querySelector("#workout-prompt");
const workoutPlan = document.querySelector("#workout-plan");
const workoutThanks = document.querySelector("#workout-thanks");
const homeWorkoutsButton = document.querySelector("#home-workouts-button");
const gymWorkoutsButton = document.querySelector("#gym-workouts-button");
const homeWorkoutsPlan = document.querySelector("#home-workouts-plan");
const gymWorkoutsPlan = document.querySelector("#gym-workouts-plan");
const homePlanDays = document.querySelector("#home-plan-days");
const gymPlanDays = document.querySelector("#gym-plan-days");
const homePlanSummary = document.querySelector("#home-plan-summary");
const homePlanInstructions = document.querySelector("#home-plan-instructions");
const gymPlanSummary = document.querySelector("#gym-plan-summary");

const splitDefinitions = {
  underweight: {
    homeSummary: "BMI below 18.5: four short two-muscle sessions with one easy set per exercise. Check with a healthcare professional before starting, especially after unplanned weight changes.",
    gymSummary: "BMI below 18.5: four short two-muscle sessions with one light set per exercise. Ask gym staff for setup help and check with a healthcare professional before starting.",
    strengthTime: "1 easy set of 6–8 per exercise",
    cardioTime: "10–15 min",
    homeCardio: "Easy walk",
    gymCardio: "Easy stationary bike",
    home: {
      chestTriceps: [
        "Chest: feet-on-low-step push-up (upper emphasis), wall/counter push-up (middle), hands-elevated push-up (lower); use a comfortable version.",
        "Triceps: light overhead band extension (long head), band press-down (lateral head), reverse-grip band press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: chair squat (rectus femoris and all 3 vasti), towel hamstring curl, glute bridge (glute max), side-lying leg raise (glute med/min).",
        "Calves: straight-knee raise (medial/lateral gastrocnemius heads) and bent-knee raise (soleus).",
      ],
      backBiceps: [
        "Back: prone Y raise (lats) and band row (mid-back).",
        "Biceps: curl with arm slightly behind torso (long head), wide-grip curl (short head), hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: front raise (anterior delt), lateral raise (middle delt), band reverse fly (posterior delt).",
        "Core: dead bug (deep core), bird-dog (back/core control), side plank from knees (obliques).",
      ],
    },
    gym: {
      chestTriceps: [
        "Chest: light incline press (upper), flat chest press (middle), decline or high-to-low cable press (lower emphasis).",
        "Triceps: light overhead cable extension (long head), press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: light leg press and leg extension (rectus femoris and all 3 vasti), seated leg curl plus light hip hinge (hamstrings), hip abduction (glute med/min).",
        "Calves: standing raise (medial/lateral gastrocnemius heads) and seated raise (soleus).",
      ],
      backBiceps: [
        "Back: light lat pulldown (lats) and seated cable row (mid-back).",
        "Biceps: incline curl (long head), preacher curl (short head), light hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: front raise (anterior delt), lateral raise (middle delt), reverse-fly machine (posterior delt).",
        "Core: dead bug (deep core), cable anti-rotation press (obliques), light back extension (spinal erectors).",
      ],
    },
  },
  healthy: {
    homeSummary: "BMI 18.5–24.9: a balanced four-day split, two sets per exercise, plus moderate cardio. Add resistance gradually while keeping good form.",
    gymSummary: "BMI 18.5–24.9: a balanced four-day split with machine and free-weight options, two sets per exercise, plus moderate cardio.",
    strengthTime: "2 sets of 8–12 per exercise",
    cardioTime: "20–30 min",
    homeCardio: "Brisk walk, cycling, or dancing",
    gymCardio: "Stationary bike, elliptical, or treadmill walk",
    home: {
      chestTriceps: [
        "Chest: feet-elevated push-up (upper), standard push-up (middle), hands-elevated push-up (lower emphasis).",
        "Triceps: overhead band extension (long head), band press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: squat and step-up (rectus femoris and all 3 vasti), towel curl and hip hinge (hamstrings), bridge and side raise (glute max/med/min).",
        "Calves: straight-knee raise (medial/lateral gastrocnemius heads) and bent-knee raise (soleus).",
      ],
      backBiceps: [
        "Back: prone Y raise (lats), band row (mid-back), band pull-apart (upper-back).",
        "Biceps: incline curl (long head), wide-grip curl (short head), hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: front raise (anterior delt), lateral raise (middle delt), reverse fly (posterior delt).",
        "Core: dead bug (deep core), side plank (obliques), controlled curl-up (front core).",
      ],
    },
    gym: {
      chestTriceps: [
        "Chest: incline press (upper), flat press (middle), decline or high-to-low cable press (lower emphasis).",
        "Triceps: overhead cable extension (long head), press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: squat or leg press and leg extension (rectus femoris and all 3 vasti), seated curl and Romanian deadlift (hamstrings), hip thrust and abduction (glutes).",
        "Calves: standing raise (medial/lateral gastrocnemius heads) and seated raise (soleus).",
      ],
      backBiceps: [
        "Back: lat pulldown (lats), seated cable row (mid-back), straight-arm pulldown (lats/teres emphasis).",
        "Biceps: incline curl (long head), preacher curl (short head), hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: front raise (anterior delt), cable lateral raise (middle delt), reverse-fly machine (posterior delt).",
        "Core: dead bug (deep core), cable anti-rotation press (obliques), controlled cable crunch (front core).",
      ],
    },
  },
  overweight: {
    homeSummary: "BMI 25–29.9: a four-day split with supported, joint-friendly options and 1–2 sets per exercise, plus low-impact cardio at a comfortable pace.",
    gymSummary: "BMI 25–29.9: a four-day split with stable machine options and 1–2 sets per exercise, plus low-impact cardio.",
    strengthTime: "1–2 comfortable sets of 8–10 per exercise",
    cardioTime: "15–20 min",
    homeCardio: "Easy flat-ground walk or seated cardio",
    gymCardio: "Stationary bike or easy treadmill walk",
    home: {
      chestTriceps: [
        "Chest: wall/counter push-up at different comfortable angles for upper-, middle-, and lower-chest emphasis.",
        "Triceps: seated band overhead extension (long head), band press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: chair sit-to-stand (rectus femoris and all 3 vasti), supported step-up and towel hamstring curl (legs), bridge and side raise (glutes).",
        "Calves: supported straight-knee raise (medial/lateral gastrocnemius heads) and seated bent-knee raise (soleus).",
      ],
      backBiceps: [
        "Back: prone Y raise (lats) and supported seated band row (mid-back).",
        "Biceps: seated curl with elbow slightly behind torso (long head), wide-grip curl (short head), hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: seated front raise (anterior delt), lateral raise (middle delt), seated band reverse fly (posterior delt).",
        "Core: seated brace and march (deep core), supported anti-rotation press (obliques), bird-dog (back/core control).",
      ],
    },
    gym: {
      chestTriceps: [
        "Chest: comfortable-range incline press (upper), seated chest press (middle), high-to-low cable press (lower emphasis).",
        "Triceps: seated overhead cable extension (long head), press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: supported leg press and leg extension (rectus femoris and all 3 vasti), seated curl (hamstrings), hip abduction and light hip thrust (glutes).",
        "Calves: supported standing raise (medial/lateral gastrocnemius heads) and seated raise (soleus).",
      ],
      backBiceps: [
        "Back: seated lat pulldown (lats) and chest-supported row (mid-back).",
        "Biceps: seated incline curl (long head), preacher curl (short head), light hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: light front raise (anterior delt), cable lateral raise (middle delt), reverse-fly machine (posterior delt).",
        "Core: dead bug (deep core), seated anti-rotation press (obliques), controlled cable crunch (front core).",
      ],
    },
  },
  "higher-bmi": {
    homeSummary: "BMI 30 or above: a gentle four-day split with one easy set per exercise, supported movements, and short low-impact cardio. Adjust or stop if uncomfortable.",
    gymSummary: "BMI 30 or above: a gentle four-day split with one light set per exercise, stable machine choices, and short low-impact cardio. Ask gym staff for setup help.",
    strengthTime: "1 easy set of 6–8 per exercise",
    cardioTime: "5–10 min",
    homeCardio: "Comfortable indoor walk or seated movement",
    gymCardio: "Easy stationary bike or pool walking",
    home: {
      chestTriceps: [
        "Chest: wall push-up variations at comfortable angles for upper-, middle-, and lower-chest emphasis.",
        "Triceps: seated light-band overhead extension (long head), band press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: supported chair sit-to-stand (rectus femoris and all 3 vasti), seated towel curl (hamstrings), glute squeeze and side leg raise.",
        "Calves: seated straight-knee raise (medial/lateral gastrocnemius heads) and bent-knee raise (soleus).",
      ],
      backBiceps: [
        "Back: prone Y raise (lats) and supported band row (mid-back).",
        "Biceps: seated curl with elbow slightly behind torso (long head), wide-grip curl (short head), light hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: seated front raise (anterior delt), lateral raise (middle delt), seated band reverse fly (posterior delt).",
        "Core: seated brace and march (deep core), seated anti-rotation press (obliques), gentle bird-dog (back/core control).",
      ],
    },
    gym: {
      chestTriceps: [
        "Chest: light incline press (upper), seated chest press (middle), high-to-low cable press (lower emphasis); use a comfortable range.",
        "Triceps: light overhead cable extension (long head), press-down (lateral), reverse-grip press-down (medial-head emphasis).",
      ],
      legsCalves: [
        "Legs: comfortable-range seated leg press and extension (rectus femoris and all 3 vasti), seated curl (hamstrings), light hip abduction (glutes).",
        "Calves: seated raise (soleus) and supported standing raise (medial/lateral gastrocnemius heads).",
      ],
      backBiceps: [
        "Back: light seated lat pulldown (lats) and chest-supported row (mid-back).",
        "Biceps: seated curl with elbow slightly behind torso (long head), wide-grip curl (short head), light hammer curl (brachialis).",
      ],
      shouldersCore: [
        "Shoulders: light front raise (anterior delt), seated lateral raise (middle delt), reverse-fly machine (posterior delt).",
        "Core: dead bug (deep core), seated anti-rotation press (obliques), gentle cable crunch (front core).",
      ],
    },
  },
  "age-based": {
    homeSummary: "For ages 13–19, adult BMI categories do not apply. This is a general supervised beginner split—not a BMI-based prescription. Review it with a parent or guardian and a healthcare professional.",
    gymSummary: "For ages 13–19, adult BMI categories do not apply. This is a general supervised beginner split—not a BMI-based prescription. Review it with a parent or guardian and ask gym staff for supervision.",
    strengthTime: "1 supervised, comfortable set of 8",
    cardioTime: "15–20 min",
    homeCardio: "Walk, dance, or play a sport",
    gymCardio: "Easy stationary bike or walk",
    home: {
      chestTriceps: ["Chest: wall/counter push-up variations for upper-, middle-, and lower-chest emphasis.", "Triceps: light overhead band extension (long head), press-down (lateral), and reverse-grip press-down (medial-head emphasis) with adult guidance."],
      legsCalves: ["Legs: chair squat (rectus femoris and all 3 vasti), low-step-up, towel hamstring curl, and glute bridge.", "Calves: straight-knee raise (medial/lateral gastrocnemius heads) and bent-knee raise (soleus)."],
      backBiceps: ["Back: light band row and prone Y raise.", "Biceps: light curl with the elbow slightly behind torso (long head), wide-grip curl (short head), and hammer curl (brachialis)."],
      shouldersCore: ["Shoulders: front raise (anterior delt), lateral raise (middle delt), and band reverse fly (posterior delt).", "Core: dead bug, bird-dog, and side plank from knees."],
    },
    gym: {
      chestTriceps: ["Chest: light incline, seated, and decline chest-press variations with staff supervision.", "Triceps: light overhead cable extension and press-down variations with staff supervision."],
      legsCalves: ["Legs: light leg press (rectus femoris and all 3 vasti), seated leg curl, and hip abduction with staff supervision.", "Calves: standing raise (medial/lateral gastrocnemius heads) and seated raise (soleus)."],
      backBiceps: ["Back: light lat pulldown and seated cable row with staff supervision.", "Biceps: incline curl (long head), preacher curl (short head), and hammer curl (brachialis)."],
      shouldersCore: ["Shoulders: front raise (anterior delt), lateral raise (middle delt), and reverse fly (posterior delt) with staff supervision.", "Core: dead bug, cable anti-rotation press, and side plank from knees."],
    },
  },
};

const splitDays = [
  { day: "Monday", pair: "chestTriceps", focus: "Chest + triceps" },
  { day: "Tuesday", pair: "legsCalves", focus: "Legs + calves" },
  { day: "Wednesday", focus: "Easy cardio" },
  { day: "Thursday", pair: "backBiceps", focus: "Back + biceps" },
  { day: "Friday", focus: "Recovery", recoveryActivity: "Rest or gentle mobility" },
  { day: "Saturday", pair: "shouldersCore", focus: "Shoulders + core" },
  { day: "Sunday", focus: "Rest", recoveryActivity: "Rest" },
];

function createSplitWeek(plan, setting) {
  const cardio = setting === "home" ? plan.homeCardio : plan.gymCardio;
  if (setting === "home") {
    const homeStrengthTime = `Warm up 5 min; ${plan.strengthTime}; rest 60–90 sec`;
    return [
      {
        day: "Monday",
        focus: "Push: chest + triceps",
        activities: [
          "Chest: wall push-up, incline kitchen-counter push-up, and hands-elevated push-up.",
          "Triceps: chair dip to a comfortable depth, band kickback, and towel isometric press.",
        ],
        time: homeStrengthTime,
      },
      {
        day: "Tuesday",
        focus: "Lower body",
        activities: [
          "Legs: chair squat, low step-up, reverse lunge, and towel hamstring curl.",
          "Calves: straight-knee raise and bent-knee raise.",
        ],
        time: homeStrengthTime,
      },
      {
        day: "Wednesday",
        focus: "Low-impact cardio",
        activities: [`Cardio: ${plan.homeCardio}`],
        time: `Warm up 3 min; ${plan.cardioTime}; cool down 3 min`,
      },
      {
        day: "Thursday",
        focus: "Pull: back + biceps",
        activities: [
          "Back: resistance-band row, floor superman, and standing band pull-apart.",
          "Biceps: standing resistance-band curl and hammer-style resistance-band curl.",
        ],
        time: homeStrengthTime,
      },
      {
        day: "Friday",
        focus: "Core + mobility",
        activities: [
          "Core: dead bug, bird-dog, side plank from knees, and glute bridge.",
          "Mobility: gentle hip, chest, and shoulder stretches.",
        ],
        time: "Warm up 3 min; 15–20 min",
      },
      {
        day: "Saturday",
        focus: "Full body",
        activities: [
          "Full body: chair squat, wall push-up, band row, glute bridge, and farmer carry with light bags.",
          "Core: front plank against a wall or kitchen counter.",
        ],
        time: "Warm up 5 min; 2 gentle circuits; rest 60 sec",
      },
      {
        day: "Sunday",
        focus: "Rest",
        activities: ["Rest: easy walking or gentle stretching if desired"],
        time: "Rest",
      },
    ];
  }
  return splitDays.map(({ day, pair, focus, recoveryActivity }) => {
    const isStrengthDay = Boolean(pair);
    const isCardioDay = day === "Wednesday";
    const strengthTime = setting === "home"
      ? `Warm up 5 min; ${plan.strengthTime}; rest 60–90 sec`
      : plan.strengthTime;
    const cardioTime = setting === "home"
      ? `Warm up 3 min; ${plan.cardioTime}; cool down 3 min`
      : plan.cardioTime;
    return {
      day,
      focus,
      activities: isStrengthDay ? plan[setting][pair] : [isCardioDay ? cardio : recoveryActivity],
      time: isStrengthDay ? strengthTime : isCardioDay ? cardioTime : "Rest",
    };
  });
}

function pexelsImage(photoId) {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=360`;
}

const exercisePhotoMatchers = [
  { groups: ["Full body"], pattern: /\bchair squat\b/gi, photoId: 4662331, alt: "Person performing a chair squat" },
  { groups: ["Full body"], pattern: /\bwall push-up\b/gi, photoId: 4720311, alt: "Person performing a wall push-up" },
  { groups: ["Full body"], pattern: /\bband row\b/gi, photoId: 5769127, alt: "Person performing a resistance-band row" },
  { groups: ["Full body"], pattern: /\bglute bridge\b/gi, photoId: 36400032, alt: "Person performing a glute bridge" },
  { groups: ["Full body"], pattern: /\bfarmer carry\b/gi, photoId: 14578428, alt: "Person carrying light weights for a home farmer carry" },
  { groups: ["Chest", "Triceps"], pattern: /\b(?:feet-on-low-step|feet-elevated|wall\/counter|standard|hands-elevated|wall|counter|close-grip|incline)?\s*push-up(?:s)?\b/gi, photoId: 4720311, alt: "Person performing a push-up" },
  { groups: ["Chest"], pattern: /\b(?:light )?(?:incline|flat|decline|seated|machine|high-to-low cable)(?: chest)?(?:[- ]press)?\b/gi, photoId: 6539838, alt: "Person using a chest press machine" },
  { groups: ["Triceps"], pattern: /\b(?:light |seated |band )?(?:overhead|band overhead|overhead band|overhead cable|seated overhead|light overhead)(?: band| cable)? extension\b/gi, photoId: 29218854, alt: "Person performing a cable triceps extension" },
  { groups: ["Triceps"], pattern: /\b(?:reverse-grip )?(?:band |cable )?press-down\b/gi, photoId: 29218854, alt: "Person performing a triceps press-down" },
  { groups: ["Triceps"], pattern: /\bchair dip\b/gi, photoId: 4047105, alt: "Person performing a supported chair triceps dip" },
  { groups: ["Triceps"], pattern: /\b(?:band kickback|towel isometric press)\b/gi, photoId: 8401806, alt: "Person exercising with a resistance band" },
  { groups: ["Legs"], pattern: /\b(?:chair |supported )?squat(?:s)?\b|\bsit-to-stand\b/gi, photoId: 4662331, alt: "Person performing a squat" },
  { groups: ["Legs"], pattern: /\bstep-up\b/gi, photoId: 6285220, alt: "Person performing a step-up on a platform" },
  { groups: ["Legs", "Full body"], pattern: /\breverse lunge\b/gi, photoId: 4662331, alt: "Person performing a supported reverse lunge" },
  { groups: ["Legs"], pattern: /\b(?:light |seated |supported |comfortable-range )?leg press\b/gi, photoId: 6844939, alt: "Person using a leg press machine" },
  { groups: ["Legs"], pattern: /\b(?:leg )?extension\b/gi, photoId: 19722966, alt: "Person performing a leg extension" },
  { groups: ["Legs"], pattern: /\b(?:towel |seated |supported )?(?:hamstring |leg )?curl\b/gi, photoId: 13965338, alt: "Person performing a leg curl" },
  { groups: ["Legs"], pattern: /\bhip hinge\b|\bRomanian deadlift\b/gi, photoId: 4853280, alt: "Person performing a deadlift" },
  { groups: ["Legs"], pattern: /\bglute bridge\b|\bbridge\b/gi, photoId: 36400032, alt: "Person performing a glute bridge" },
  { groups: ["Legs"], pattern: /\bhip thrust\b/gi, photoId: 14004691, alt: "Person performing a hip thrust" },
  { groups: ["Legs"], pattern: /\bglute squeeze\b/gi, photoId: 36400032, alt: "Person performing a glute activation exercise" },
  { groups: ["Legs"], pattern: /\bside-lying leg raise\b|\bside leg raise\b|\bside raise\b/gi, photoId: 7530002, alt: "Person performing a leg raise" },
  { groups: ["Legs"], pattern: /\bhip abduction\b|\babduction\b/gi, photoId: 6539843, alt: "Person using a hip abduction machine" },
  { groups: ["Calves"], pattern: /\b(?:straight-knee|bent-knee|seated|standing|supported)(?: calf)? raise\b/gi, photoId: 13965339, alt: "Person performing a calf raise" },
  { groups: ["Back"], pattern: /\b(?:lat )?pulldown\b/gi, photoId: 17706037, alt: "Person performing a lat pulldown" },
  { groups: ["Back"], pattern: /\bprone Y raise\b/gi, photoId: 8401806, alt: "Person performing a prone resistance-band back raise" },
  { groups: ["Back"], pattern: /\bfloor superman\b/gi, photoId: 6454196, alt: "Person performing a floor superman back exercise" },
  { groups: ["Back"], pattern: /\b(?:seated cable|chest-supported|supported seated|seated|band|light)? row\b/gi, photoId: 5769127, alt: "Person performing a rowing exercise" },
  { groups: ["Back"], pattern: /\bresistance-band row\b/gi, photoId: 5769127, alt: "Person performing a resistance-band row" },
  { groups: ["Back"], pattern: /\bpull-apart\b/gi, photoId: 8401806, alt: "Person exercising with a resistance band" },
  { groups: ["Biceps"], pattern: /\bconcentration curl\b/gi, photoId: 29780130, alt: "Person performing a concentration biceps curl" },
  { groups: ["Biceps"], pattern: /\bband curl\b/gi, photoId: 29780130, alt: "Person performing a resistance-band biceps curl" },
  { groups: ["Biceps"], pattern: /\btowel curl\b/gi, photoId: 5648354, alt: "Person performing a towel-assisted biceps curl" },
  { groups: ["Biceps"], pattern: /\bhammer-style band curl\b/gi, photoId: 841130, alt: "Person performing a hammer-style resistance-band curl" },
  { groups: ["Biceps"], pattern: /\b(?:incline dumbbell|incline|wide-grip|preacher|hammer|light hammer|palm-up|supinated|seated|light)?\s*curl\b/gi, photoId: 29780130, alt: "Person performing a biceps curl" },
  { groups: ["Shoulders"], pattern: /\bfront raise\b|\b(?:cable |seated )?lateral raise\b|\b(?:band )?reverse[- ]fly(?: machine)?\b/gi, photoId: 6339688, alt: "Person performing a shoulder exercise" },
  { groups: ["Core"], pattern: /\bdead bug\b/gi, photoId: 8038640, alt: "Person performing an abdominal exercise on a mat" },
  { groups: ["Core"], pattern: /\bbird-dog\b/gi, photoId: 6454196, alt: "Person performing a bird-dog exercise" },
  { groups: ["Core"], pattern: /\bside plank(?: from knees)?\b/gi, photoId: 9645062, alt: "Person performing a side plank" },
  { groups: ["Core"], pattern: /\b(?:front )?plank against (?:a wall|a kitchen counter)\b/gi, photoId: 4047105, alt: "Person performing an elevated plank" },
  { groups: ["Core"], pattern: /\b(?:cable|seated band|seated cable)? ?anti-rotation press\b|\bseated brace and march\b|\b(?:controlled |gentle |light )?(?:curl-up|cable crunch|back extension)\b/gi, photoId: 4047105, alt: "Person performing a core exercise" },
  { groups: ["Easy cardio"], pattern: /\bwalk(?:ing)?\b/gi, photoId: 14578428, alt: "Person walking for exercise" },
  { groups: ["Easy cardio"], pattern: /\b(?:stationary )?bike\b|\bcycling\b/gi, photoId: 19254708, alt: "Person exercising on a stationary bike" },
  { groups: ["Easy cardio"], pattern: /\belliptical\b/gi, photoId: 3931064, alt: "Person exercising on an elliptical trainer" },
  { groups: ["Easy cardio"], pattern: /\bseated cardio\b|\bseated movement\b/gi, photoId: 12085616, alt: "People doing seated exercises" },
  { groups: ["Easy cardio"], pattern: /\bdanc(?:e|ing)\b/gi, photoId: 4090012, alt: "People dancing for exercise" },
  { groups: ["Easy cardio"], pattern: /\bsport\b/gi, photoId: 6339477, alt: "Person doing a fitness activity" },
  { groups: ["Recovery"], pattern: /\b(?:gentle )?(?:mobility|stretching)\b/gi, photoId: 4534605, alt: "Person doing a gentle mobility exercise" },
];

const exercisePhotoOverrides = [
  { pattern: /\bwall(?:\/counter)? push-up/i, photoId: 4720311, alt: "Person performing wall or counter push-ups" },
  { pattern: /\bincline kitchen-counter push-up/i, photoId: 4720311, alt: "Person performing an incline counter push-up" },
  { pattern: /\b(?:hands-elevated|standard|feet-elevated|feet-on-low-step) push-up/i, photoId: 4720311, alt: "Person performing a push-up" },
  { pattern: /\bincline (?:chest[- ])?press/i, photoId: 6539838, alt: "Person using an incline chest press" },
  { pattern: /\b(?:flat|decline|seated|machine|chest) (?:chest[- ])?press/i, photoId: 6539838, alt: "Person using a chest press machine" },
  { pattern: /\bhigh-to-low cable press/i, photoId: 29218854, alt: "Person performing a cable chest press" },
  { pattern: /\boverhead (?:cable |band )?extension/i, photoId: 29218854, alt: "Person performing an overhead triceps extension" },
  { pattern: /\b(?:reverse-grip )?(?:band |cable )?press-down/i, photoId: 8401806, alt: "Person using a resistance band or cable" },
  { pattern: /\b(?:chair |supported )?squat/i, photoId: 4662331, alt: "Person performing a squat" },
  { pattern: /\bsit-to-stand/i, photoId: 4662331, alt: "Person doing a supported sit-to-stand" },
  { pattern: /\bstep-up/i, photoId: 6285220, alt: "Person stepping onto a platform" },
  { pattern: /\bleg press/i, photoId: 6844939, alt: "Person using a seated leg press" },
  { pattern: /\bleg extension/i, photoId: 19722966, alt: "Person using a leg extension machine" },
  { pattern: /\b(?:seated |towel |supported )?(?:leg|hamstring) curl/i, photoId: 13965338, alt: "Person performing a leg curl" },
  { pattern: /\b(?:glute )?bridge/i, photoId: 36400032, alt: "Person performing a glute bridge" },
  { pattern: /\bhip thrust/i, photoId: 14004691, alt: "Person performing a hip thrust" },
  { pattern: /\bhip abduction/i, photoId: 6539843, alt: "Person using a hip abduction machine" },
  { pattern: /\bstanding (?:calf )?raise/i, photoId: 13965339, alt: "Person performing a standing calf raise" },
  { pattern: /\b(?:seated|bent-knee) (?:calf )?raise/i, photoId: 3768916, alt: "Person performing a seated calf raise" },
  { pattern: /\blat pulldown/i, photoId: 17706037, alt: "Person using a lat pulldown machine" },
  { pattern: /\b(?:seated cable|chest-supported|supported seated|seated|band) row/i, photoId: 5769127, alt: "Person performing a rowing exercise" },
  { pattern: /\bincline curl/i, photoId: 29780130, alt: "Person performing an incline biceps curl" },
  { pattern: /\bpreacher curl/i, photoId: 841130, alt: "Person using a preacher curl setup" },
  { pattern: /\b(?:wide-grip|supinated|seated|light)?\s*(?:biceps )?curl/i, photoId: 5648354, alt: "Person performing a biceps curl" },
  { pattern: /\bhammer curl/i, photoId: 5648354, alt: "Person performing a hammer curl" },
  { pattern: /\bfront raise/i, photoId: 6339688, alt: "Person performing a front shoulder raise" },
  { pattern: /\b(?:cable |seated )?lateral raise/i, photoId: 8095610, alt: "Person performing a lateral shoulder raise" },
  { pattern: /\breverse[- ]fly/i, photoId: 4140296, alt: "Person performing a reverse fly" },
  { pattern: /\bdead bug/i, photoId: 8038640, alt: "Person performing a dead bug exercise" },
  { pattern: /\bbird-dog/i, photoId: 6454196, alt: "Person performing a bird-dog exercise" },
  { pattern: /\bside plank/i, photoId: 9645062, alt: "Person performing a side plank" },
  { pattern: /\b(?:cable|seated|controlled|gentle|light)?[ -]*(?:anti-rotation press|cable crunch|curl-up|back extension)/i, photoId: 4047105, alt: "Person performing a core exercise" },
  { pattern: /\bstationary bike/i, photoId: 19254708, alt: "Person exercising on a stationary bike" },
  { pattern: /\b(?:walking|walk)\b/i, photoId: 14578428, alt: "Person walking for exercise" },
];

function getExercisePhotos(activity, focus, setting) {
  let group = activity.includes(":") ? activity.slice(0, activity.indexOf(":")).trim() : focus;
  if (group === "Cardio") group = "Easy cardio";
  if (setting === "home" && activity.startsWith("Back: resistance-band row")) {
    return [
      { title: "resistance-band row", src: pexelsImage(5769127), alt: "Person performing a resistance-band row" },
      { title: "floor superman", src: pexelsImage(6454196), alt: "Person performing a floor superman back exercise" },
      { title: "standing band pull-apart", src: pexelsImage(8401806), alt: "Person performing a standing band pull-apart" },
    ];
  }
  if (setting === "home" && activity.startsWith("Biceps: standing resistance-band curl")) {
    return [
      { title: "standing resistance-band curl", src: pexelsImage(6339608), alt: "Person performing a standing resistance-band biceps curl" },
      { title: "hammer-style resistance-band curl", src: pexelsImage(5714259), alt: "Person performing a hammer-style resistance-band curl" },
    ];
  }
  const matches = [];

  exercisePhotoMatchers.forEach((matcher) => {
    if (!matcher.groups.includes(group)) return;
    const pattern = new RegExp(matcher.pattern.source, matcher.pattern.flags);
    for (const match of activity.matchAll(pattern)) {
      matches.push({
        index: match.index,
        title: match[0].trim(),
        src: pexelsImage(matcher.photoId),
        alt: matcher.alt,
      });
    }
  });

  matches.forEach((match) => {
    const override = exercisePhotoOverrides.find(({ pattern }) => {
      const exactPattern = new RegExp(pattern.source, pattern.flags);
      return exactPattern.test(match.title) || exactPattern.test(activity);
    });
    if (override) {
      match.src = pexelsImage(override.photoId);
      match.alt = override.alt;
    }
  });

  const uniqueMatches = [];
  const seenSources = new Set();
  matches
    .sort((first, second) => first.index - second.index)
    .forEach((match) => {
      if (seenSources.has(match.src)) return;
      seenSources.add(match.src);
      uniqueMatches.push(match);
    });

  return uniqueMatches;
}

function renderExercisePhotos(activity, focus, setting) {
  const photos = getExercisePhotos(activity, focus, setting);
  if (photos.length === 0) return null;

  const gallery = document.createElement("div");
  gallery.className = "exercise-photo-gallery";
  gallery.setAttribute("aria-label", `Exercise photos for ${focus}`);
  photos.forEach(({ title, src, alt }) => {
    const figure = document.createElement("figure");
    figure.className = "exercise-photo-card";
    const image = document.createElement("img");
    image.className = "exercise-photo";
    image.src = src;
    image.alt = alt;
    image.loading = "lazy";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    const caption = document.createElement("figcaption");
    caption.textContent = title;
    figure.append(image, caption);
    gallery.append(figure);
  });
  return gallery;
}

function renderWorkoutSchedule(tbody, days, setting) {
  const rows = days.map(({ day, focus, activities, time }) => {
    const row = document.createElement("tr");
    const dayCell = document.createElement("th");
    dayCell.scope = "row";
    dayCell.textContent = day;
    row.append(dayCell);

    const focusCell = document.createElement("td");
    focusCell.textContent = focus;
    row.append(focusCell);

    const activitiesCell = document.createElement("td");
    const activityList = document.createElement("ul");
    activityList.className = "exercise-list";
    activities.forEach((activity) => {
      const item = document.createElement("li");
      item.textContent = activity;
      const photoGallery = renderExercisePhotos(activity, focus, setting);
      if (photoGallery) item.append(photoGallery);
      activityList.append(item);
    });
    activitiesCell.append(activityList);
    row.append(activitiesCell);

    const timeCell = document.createElement("td");
    timeCell.textContent = time;
    row.append(timeCell);
    return row;
  });
  tbody.replaceChildren(...rows);
}

function renderWorkoutPlan(categoryKey) {
  const plan = splitDefinitions[categoryKey];
  homePlanSummary.textContent = plan.homeSummary;
  homePlanInstructions.textContent =
    "How to do it at home: move through 4 strength sessions, using slow controlled repetitions and stopping 2–3 reps before failure. Equipment: a sturdy chair or wall, resistance band, towel, and water bottle optional. Keep 60–90 seconds between sets and avoid pushing through pain.";
  gymPlanSummary.textContent = plan.gymSummary;
  renderWorkoutSchedule(homePlanDays, createSplitWeek(plan, "home"), "home");
  renderWorkoutSchedule(gymPlanDays, createSplitWeek(plan, "gym"), "gym");
}

function resetWorkoutSelection() {
  homeWorkoutsPlan.hidden = true;
  gymWorkoutsPlan.hidden = true;
  homeWorkoutsButton.setAttribute("aria-pressed", "false");
  gymWorkoutsButton.setAttribute("aria-pressed", "false");
}

function getCategory(bmi) {
  if (bmi < 18.5) {
    return {
      name: "Below healthy range",
      key: "underweight",
      message: "Your BMI is below the standard adult healthy range.",
    };
  }

  if (bmi < 25) {
    return {
      name: "Healthy range",
      key: "healthy",
      message: "Your BMI is within the standard adult healthy range.",
    };
  }

  if (bmi < 30) {
    return {
      name: "Above healthy range",
      key: "overweight",
      message: "Your BMI is above the standard adult healthy range.",
    };
  }

  return {
    name: "Higher BMI range",
    key: "overweight",
    planKey: "higher-bmi",
    message: "Your BMI is in a higher range of the standard adult categories.",
  };
}

function isOutOfRangeBmi(bmi) {
  return bmi < 18.5 || bmi >= 25;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.hidden = true;
  ageInput.removeAttribute("aria-invalid");
  heightInput.removeAttribute("aria-invalid");
  weightInput.removeAttribute("aria-invalid");

  const age = Number(ageInput.value);
  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);
  const invalidAge = !ageInput.value || !Number.isInteger(age) || age < 2 || age > 120;
  const invalidHeight = !heightInput.value || !Number.isFinite(height) || height < 50 || height > 300;
  const invalidWeight = !weightInput.value || !Number.isFinite(weight) || weight < 10 || weight > 500;

  if (invalidAge || invalidHeight || invalidWeight) {
    errorMessage.textContent = "Enter an age from 2 to 120, a height from 50 to 300 cm, and a weight from 10 to 500 kg.";
    errorMessage.hidden = false;
    if (invalidAge) ageInput.setAttribute("aria-invalid", "true");
    if (invalidHeight) heightInput.setAttribute("aria-invalid", "true");
    if (invalidWeight) weightInput.setAttribute("aria-invalid", "true");
    (invalidAge ? ageInput : invalidHeight ? heightInput : weightInput).focus();
    result.hidden = true;
    ageGuidance.hidden = true;
    workoutPrompt.hidden = true;
    workoutPlan.hidden = true;
    workoutThanks.hidden = true;
    bmiGuidance.hidden = false;
    resetWorkoutSelection();
    return;
  }

  const bmi = weight / ((height / 100) ** 2);
  const needsAgeBasedInterpretation = age < 20;
  const canShowWorkoutPlan = age >= 13;
  const category = needsAgeBasedInterpretation
    ? {
        name: "BMI-for-age needed",
        key: "age-based",
        message: "Your BMI number is shown, but adult BMI categories do not apply under age 20.",
      }
    : getCategory(bmi);
  renderWorkoutPlan(category.planKey || category.key);
  bmiValue.textContent = bmi.toFixed(1);
  bmiValue.dataset.status =
    !needsAgeBasedInterpretation && isOutOfRangeBmi(bmi)
      ? "out-of-range"
      : "normal";
  bmiCategory.textContent = category.name;
  bmiCategory.dataset.category = category.key;
  resultMessage.textContent = category.message;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
  ageGuidance.hidden = !needsAgeBasedInterpretation;
  if (needsAgeBasedInterpretation) {
    ageGuidance.textContent = age < 13
      ? "For ages under 20, BMI needs age- and sex-specific growth percentiles; this calculator does not calculate them. This general workout timetable is not designed for children under 13. Ask a parent or guardian and a pediatric healthcare professional about age-appropriate activities."
      : "For ages 13–19, BMI needs age- and sex-specific growth percentiles; this calculator does not calculate them. The optional workout week is general, not a medical or age-specific prescription. Teens should review it with a parent or guardian or healthcare professional; use qualified supervision for gym equipment.";
  }
  bmiGuidance.hidden = needsAgeBasedInterpretation;
  workoutPrompt.hidden = !canShowWorkoutPlan;
  workoutPlan.hidden = true;
  workoutThanks.hidden = true;
  resetWorkoutSelection();

  tipCards.forEach((card) => {
    const isMatch = !needsAgeBasedInterpretation && card.dataset.category === category.key;
    card.classList.toggle("is-highlighted", isMatch);
    if (isMatch) {
      card.setAttribute("aria-current", "true");
    } else {
      card.removeAttribute("aria-current");
    }
  });
});

document.querySelector("#workout-yes").addEventListener("click", () => {
  workoutPrompt.hidden = true;
  workoutPlan.hidden = false;
  workoutThanks.hidden = true;
  resetWorkoutSelection();
  result.focus({ preventScroll: true });
});

document.querySelector("#workout-no").addEventListener("click", () => {
  workoutPlan.hidden = true;
  workoutPrompt.hidden = true;
  workoutThanks.hidden = false;
  workoutThanks.focus({ preventScroll: true });
});

homeWorkoutsButton.addEventListener("click", () => {
  homeWorkoutsPlan.hidden = false;
  gymWorkoutsPlan.hidden = true;
  homeWorkoutsButton.setAttribute("aria-pressed", "true");
  gymWorkoutsButton.setAttribute("aria-pressed", "false");
  document.querySelector("#home-plan-title").focus({ preventScroll: true });
});

gymWorkoutsButton.addEventListener("click", () => {
  gymWorkoutsPlan.hidden = false;
  homeWorkoutsPlan.hidden = true;
  gymWorkoutsButton.setAttribute("aria-pressed", "true");
  homeWorkoutsButton.setAttribute("aria-pressed", "false");
  document.querySelector("#gym-plan-title").focus({ preventScroll: true });
});
