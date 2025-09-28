
const conditions = [
  {
    name: "Eczema",
    description: "A chronic skin condition that causes redness, dryness, and itching. Often triggered by allergens or irritants.",
    otc: "Hydrocortisone cream, gentle moisturizers",
    disclaimer: "Consult a dermatologist if symptoms persist or worsen."
  },
  {
    name: "Allergic Reaction",
    description: "Skin may become red, itchy, or swollen after exposure to allergens such as pollen, food, or chemicals.",
    otc: "Antihistamines (e.g., cetirizine), calamine lotion",
    disclaimer: "Seek immediate medical help if you have breathing difficulty."
  },
  {
    name: "Psoriasis",
    description: "An autoimmune condition that causes thick, scaly patches of skin, often on elbows, knees, or scalp.",
    otc: "Coal tar shampoo, salicylic acid creams",
    disclaimer: "Medical treatment may be required for flare-ups."
  },
  {
    name: "Ringworm",
    description: "A fungal infection that creates a circular, itchy rash.",
    otc: "Antifungal creams (clotrimazole, terbinafine)",
    disclaimer: "Persistent infections may require prescription medication."
  },
  {
    name: "Acne",
    description: "Pimples, blackheads, or cysts caused by clogged pores and bacteria.",
    otc: "Benzoyl peroxide, salicylic acid washes",
    disclaimer: "Severe acne may need dermatologist treatment."
  },
  {
    name: "Hives",
    description: "Raised, itchy welts that may appear after allergic reactions, stress, or infections.",
    otc: "Antihistamines, soothing creams",
    disclaimer: "Seek urgent help if swelling affects breathing or throat."
  },
  {
    name: "Rosacea",
    description: "Facial redness, visible blood vessels, or small bumps often mistaken for acne.",
    otc: "Gentle cleansers, sunscreen",
    disclaimer: "Long-term treatment may require prescription creams."
  },
  {
    name: "Cold Sores",
    description: "Small blisters around the lips caused by the herpes simplex virus.",
    otc: "Topical antivirals (docosanol), lip balm",
    disclaimer: "Severe outbreaks may require prescription antivirals."
  },
  {
    name: "Contact Dermatitis",
    description: "Skin inflammation caused by direct contact with an irritant or allergen.",
    otc: "Hydrocortisone cream, barrier creams",
    disclaimer: "Avoid triggers and consult a doctor for severe cases."
  },
  {
    name: "Shingles",
    description: "A painful, blistering rash caused by reactivation of the chickenpox virus.",
    otc: "Pain relievers, soothing lotions (calamine)",
    disclaimer: "See a doctor for antiviral medication."
  },
  {
    name: "Athlete’s Foot",
    description: "A fungal infection between the toes, causing itching, redness, and cracked skin.",
    otc: "Antifungal powders or creams",
    disclaimer: "Persistent cases may need prescription antifungals."
  },
  {
    name: "Warts",
    description: "Small growths on the skin caused by the human papillomavirus (HPV).",
    otc: "Salicylic acid treatments, freezing kits",
    disclaimer: "Consult a doctor if warts spread or are painful."
  },
  {
    name: "Impetigo",
    description: "A contagious bacterial skin infection causing red sores and honey-colored crusts.",
    otc: "Keep area clean; OTC ointments for minor cases",
    disclaimer: "Often requires prescription antibiotics."
  },
  {
    name: "Folliculitis",
    description: "Inflammation of hair follicles, causing red bumps or pimples around hair roots.",
    otc: "Antibacterial washes, warm compresses",
    disclaimer: "Severe cases may need antibiotics."
  },
  {
    name: "Seborrheic Dermatitis",
    description: "Causes dandruff, scaly patches, and redness, often on the scalp or face.",
    otc: "Medicated shampoos (zinc pyrithione, ketoconazole)",
    disclaimer: "Persistent cases may need dermatologist care."
  },
  {
    name: "Melasma",
    description: "Dark patches on the skin, often triggered by sun exposure or hormones.",
    otc: "Sunscreen, gentle skin brightening creams",
    disclaimer: "Dermatological treatments may be required for lasting improvement."
  },
  {
    name: "Vitiligo",
    description: "Loss of skin pigment leading to white patches.",
    otc: "Strong sunscreen to protect affected areas",
    disclaimer: "Treatment requires dermatology care; OTC options are limited."
  },
  {
    name: "Scabies",
    description: "Caused by tiny mites burrowing into the skin, leading to intense itching and rash.",
    otc: "Soothing creams for itch",
    disclaimer: "Prescription creams are required to kill mites."
  },
  {
    name: "Cellulitis",
    description: "A bacterial skin infection causing redness, swelling, and pain.",
    otc: "Pain relievers, rest, elevation",
    disclaimer: "Requires immediate medical treatment with antibiotics."
  },
  {
    name: "Sunburn",
    description: "Red, painful skin caused by overexposure to UV radiation.",
    otc: "Aloe vera gel, cool compresses, pain relievers",
    disclaimer: "Severe burns may require urgent care."
  }
];

export function analyzeInput(answers, imageUri) {
  let guesses = [];

  const itchy = answers[2] === "Yes";
  const painful = answers[3] === "Yes";
  const durationShort = answers[1] === "<1 week";
  const spread = answers[5] === "Yes";

  if (itchy && durationShort && spread) {
    guesses = [
      { ...conditions.find(c => c.name === "Allergic Reaction"), probability: 40 },
      { ...conditions.find(c => c.name === "Hives"), probability: 35 },
      { ...conditions.find(c => c.name === "Eczema"), probability: 25 },
    ];
  } else if (itchy && !painful) {
    guesses = [
      { ...conditions.find(c => c.name === "Eczema"), probability: 40 },
      { ...conditions.find(c => c.name === "Psoriasis"), probability: 35 },
      { ...conditions.find(c => c.name === "Ringworm"), probability: 25 },
    ];
  } else if (painful && durationShort) {
    guesses = [
      { ...conditions.find(c => c.name === "Cold Sores"), probability: 40 },
      { ...conditions.find(c => c.name === "Shingles"), probability: 35 },
      { ...conditions.find(c => c.name === "Acne"), probability: 25 },
    ];
  } else if (!itchy && painful) {
    guesses = [
      { ...conditions.find(c => c.name === "Cellulitis"), probability: 45 },
      { ...conditions.find(c => c.name === "Folliculitis"), probability: 30 },
      { ...conditions.find(c => c.name === "Contact Dermatitis"), probability: 25 },
    ];
  } else {
    guesses = [
      { ...conditions.find(c => c.name === "Acne"), probability: 35 },
      { ...conditions.find(c => c.name === "Seborrheic Dermatitis"), probability: 35 },
      { ...conditions.find(c => c.name === "Rosacea"), probability: 30 },
    ];
  }

  return guesses;
}
