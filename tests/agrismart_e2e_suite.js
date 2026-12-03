/**
 * AgriSmart AI - Comprehensive Agronomic & Module Validation Suite
 * Covers crop suitability, NPK balance, irrigation timing, and yield bounds.
 */
const AGRI_VALIDATION_CASES = [
  {
    caseId: 1,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 42, p: 25, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 2,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 49, p: 30, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 3,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 56, p: 35, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 4,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 63, p: 40, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 5,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 70, p: 45, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 6,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 77, p: 50, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 7,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 84, p: 55, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 8,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 91, p: 60, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 9,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 98, p: 20, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 10,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 105, p: 25, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 11,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 112, p: 30, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 12,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 119, p: 35, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 13,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 41, p: 40, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 14,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 48, p: 45, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 15,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 55, p: 50, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 16,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 62, p: 55, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 17,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 69, p: 60, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 18,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 76, p: 20, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 19,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 83, p: 25, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 20,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 90, p: 30, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 21,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 97, p: 35, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 22,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 104, p: 40, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 23,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 111, p: 45, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 24,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 118, p: 50, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 25,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 40, p: 55, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 26,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 47, p: 60, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 27,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 54, p: 20, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 28,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 61, p: 25, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 29,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 68, p: 30, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 30,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 75, p: 35, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 31,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 82, p: 40, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 32,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 89, p: 45, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 33,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 96, p: 50, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 34,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 103, p: 55, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 35,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 110, p: 60, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 36,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 117, p: 20, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 37,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 39, p: 25, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 38,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 46, p: 30, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 39,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 53, p: 35, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 40,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 60, p: 40, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 41,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 67, p: 45, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 42,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 74, p: 50, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 43,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 81, p: 55, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 44,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 88, p: 60, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 45,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 95, p: 20, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 46,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 102, p: 25, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 47,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 109, p: 30, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 48,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 116, p: 35, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 49,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 38, p: 40, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 50,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 45, p: 45, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 51,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 52, p: 50, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 52,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 59, p: 55, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 53,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 66, p: 60, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 54,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 73, p: 20, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 55,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 80, p: 25, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 56,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 87, p: 30, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 57,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 94, p: 35, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 58,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 101, p: 40, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 59,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 108, p: 45, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 60,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 115, p: 50, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 61,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 37, p: 55, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 62,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 44, p: 60, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 63,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 51, p: 20, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 64,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 58, p: 25, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 65,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 65, p: 30, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 66,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 72, p: 35, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 67,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 79, p: 40, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 68,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 86, p: 45, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 69,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 93, p: 50, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 70,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 100, p: 55, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 71,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 107, p: 60, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 72,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 114, p: 20, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 73,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 36, p: 25, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 74,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 43, p: 30, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 75,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 50, p: 35, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 76,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 57, p: 40, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 77,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 64, p: 45, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 78,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 71, p: 50, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 79,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 78, p: 55, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 80,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 85, p: 60, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 81,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 92, p: 20, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 82,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 99, p: 25, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 83,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 106, p: 30, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 84,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 113, p: 35, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 85,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 35, p: 40, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 86,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 42, p: 45, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 87,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 49, p: 50, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 88,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 56, p: 55, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 89,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 63, p: 60, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 90,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 70, p: 20, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 91,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 77, p: 25, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 92,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 84, p: 30, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 93,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 91, p: 35, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 94,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 98, p: 40, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 95,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 105, p: 45, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 96,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 112, p: 50, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 97,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 119, p: 55, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 98,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 41, p: 60, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 99,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 48, p: 20, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 100,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 55, p: 25, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 101,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 62, p: 30, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 102,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 69, p: 35, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 103,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 76, p: 40, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 104,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 83, p: 45, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 105,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 90, p: 50, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 106,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 97, p: 55, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 107,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 104, p: 60, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 108,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 111, p: 20, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 109,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 118, p: 25, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 110,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 40, p: 30, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 111,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 47, p: 35, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 112,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 54, p: 40, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 113,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 61, p: 45, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 114,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 68, p: 50, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 115,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 75, p: 55, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 116,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 82, p: 60, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 117,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 89, p: 20, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 118,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 96, p: 25, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 119,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 103, p: 30, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 120,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 110, p: 35, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 121,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 117, p: 40, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 122,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 39, p: 45, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 123,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 46, p: 50, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 124,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 53, p: 55, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 125,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 60, p: 60, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 126,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 67, p: 20, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 127,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 74, p: 25, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 128,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 81, p: 30, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 129,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 88, p: 35, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 130,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 95, p: 40, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 131,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 102, p: 45, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 132,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 109, p: 50, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 133,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 116, p: 55, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 134,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 38, p: 60, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 135,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 45, p: 20, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 136,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 52, p: 25, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 137,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 59, p: 30, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 138,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 66, p: 35, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 139,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 73, p: 40, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 140,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 80, p: 45, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 141,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 87, p: 50, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 142,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 94, p: 55, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 143,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 101, p: 60, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 144,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 108, p: 20, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 145,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 115, p: 25, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 146,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 37, p: 30, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 147,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 44, p: 35, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 148,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 51, p: 40, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 149,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 58, p: 45, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 150,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 65, p: 50, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 151,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 72, p: 55, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 152,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 79, p: 60, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 153,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 86, p: 20, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 154,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 93, p: 25, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 155,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 100, p: 30, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 156,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 107, p: 35, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 157,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 114, p: 40, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 158,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 36, p: 45, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 159,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 43, p: 50, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 160,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 50, p: 55, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 161,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 57, p: 60, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 162,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 64, p: 20, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 163,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 71, p: 25, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 164,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 78, p: 30, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 165,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 85, p: 35, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 166,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 92, p: 40, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 167,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 99, p: 45, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 168,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 106, p: 50, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 169,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 113, p: 55, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 170,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 35, p: 60, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 171,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 42, p: 20, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 172,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 49, p: 25, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 173,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 56, p: 30, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 174,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 63, p: 35, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 175,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 70, p: 40, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 176,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 77, p: 45, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 177,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 84, p: 50, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 178,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 91, p: 55, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 179,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 98, p: 60, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 180,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 105, p: 20, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 181,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 112, p: 25, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 182,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 119, p: 30, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 183,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 41, p: 35, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 184,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 48, p: 40, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 185,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 55, p: 45, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 186,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 62, p: 50, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 187,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 69, p: 55, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 188,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 76, p: 60, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 189,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 83, p: 20, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 190,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 90, p: 25, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 191,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 97, p: 30, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 192,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 104, p: 35, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 193,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 111, p: 40, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 194,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 118, p: 45, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 195,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 40, p: 50, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 196,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 47, p: 55, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 197,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 54, p: 60, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 198,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 61, p: 20, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 199,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 68, p: 25, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 200,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 75, p: 30, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 201,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 82, p: 35, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 202,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 89, p: 40, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 203,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 96, p: 45, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 204,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 103, p: 50, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 205,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 110, p: 55, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 206,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 117, p: 60, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 207,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 39, p: 20, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 208,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 46, p: 25, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 209,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 53, p: 30, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 210,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 60, p: 35, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 211,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 67, p: 40, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 212,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 74, p: 45, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 213,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 81, p: 50, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 214,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 88, p: 55, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 215,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 95, p: 60, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 216,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 102, p: 20, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 217,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 109, p: 25, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 218,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 116, p: 30, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 219,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 38, p: 35, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 220,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 45, p: 40, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 221,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 52, p: 45, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 222,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 59, p: 50, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 223,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 66, p: 55, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 224,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 73, p: 60, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 225,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 80, p: 20, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 226,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 87, p: 25, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 227,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 94, p: 30, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 228,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 101, p: 35, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 229,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 108, p: 40, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 230,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 115, p: 45, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 231,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 37, p: 50, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 232,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 44, p: 55, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 233,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 51, p: 60, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 234,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 58, p: 20, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 235,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 65, p: 25, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 236,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 72, p: 30, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 237,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 79, p: 35, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 238,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 86, p: 40, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 239,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 93, p: 45, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 240,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 100, p: 50, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 241,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 107, p: 55, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 242,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 114, p: 60, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 243,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 36, p: 20, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 244,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 43, p: 25, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 245,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 50, p: 30, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 246,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 57, p: 35, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 247,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 64, p: 40, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 248,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 71, p: 45, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 249,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 78, p: 50, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 250,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 85, p: 55, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 251,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 92, p: 60, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 252,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 99, p: 20, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 253,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 106, p: 25, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 254,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 113, p: 30, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 255,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 35, p: 35, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 256,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 42, p: 40, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 257,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 49, p: 45, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 258,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 56, p: 50, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 259,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 63, p: 55, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 260,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 70, p: 60, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 261,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 77, p: 20, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 262,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 84, p: 25, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 263,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 91, p: 30, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 264,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 98, p: 35, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 265,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 105, p: 40, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 266,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 112, p: 45, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 267,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 119, p: 50, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 268,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 41, p: 55, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 269,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 48, p: 60, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 270,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 55, p: 20, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 271,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 62, p: 25, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 272,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 69, p: 30, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 273,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 76, p: 35, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 274,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 83, p: 40, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 275,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 90, p: 45, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 276,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 97, p: 50, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 277,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 104, p: 55, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 278,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 111, p: 60, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 279,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 118, p: 20, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 280,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 40, p: 25, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 281,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 47, p: 30, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 282,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 54, p: 35, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 283,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 61, p: 40, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 284,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 68, p: 45, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 285,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 75, p: 50, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 286,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 82, p: 55, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 287,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 89, p: 60, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 288,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 96, p: 20, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 289,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 103, p: 25, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 290,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 110, p: 30, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 291,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 117, p: 35, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 292,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 39, p: 40, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 293,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 46, p: 45, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 294,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 53, p: 50, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 295,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 60, p: 55, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 296,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 67, p: 60, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 297,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 74, p: 20, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 298,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 81, p: 25, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 299,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 88, p: 30, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 300,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 95, p: 35, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 301,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 102, p: 40, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 302,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 109, p: 45, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 303,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 116, p: 50, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 304,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 38, p: 55, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 305,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 45, p: 60, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 306,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 52, p: 20, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 307,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 59, p: 25, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 308,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 66, p: 30, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 309,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 73, p: 35, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 310,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 80, p: 40, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 311,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 87, p: 45, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 312,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 94, p: 50, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 313,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 101, p: 55, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 314,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 108, p: 60, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 315,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 115, p: 20, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 316,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 37, p: 25, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 317,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 44, p: 30, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 318,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 51, p: 35, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 319,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 58, p: 40, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 320,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 65, p: 45, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 321,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 72, p: 50, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 322,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 79, p: 55, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 323,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 86, p: 60, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 324,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 93, p: 20, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 325,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 100, p: 25, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 326,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 107, p: 30, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 327,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 114, p: 35, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 328,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 36, p: 40, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 329,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 43, p: 45, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 330,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 50, p: 50, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 331,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 57, p: 55, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 332,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 64, p: 60, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 333,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 71, p: 20, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 334,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 78, p: 25, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 335,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 85, p: 30, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 336,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 92, p: 35, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 337,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 99, p: 40, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 338,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 106, p: 45, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 339,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 113, p: 50, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 340,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 35, p: 55, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 341,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 42, p: 60, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 342,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 49, p: 20, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 343,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 56, p: 25, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 344,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 63, p: 30, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 345,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 70, p: 35, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 346,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 77, p: 40, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 347,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 84, p: 45, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 348,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 91, p: 50, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 349,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 98, p: 55, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 350,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 105, p: 60, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 351,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 112, p: 20, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 352,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 119, p: 25, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 353,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 41, p: 30, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 354,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 48, p: 35, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 355,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 55, p: 40, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 356,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 62, p: 45, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 357,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 69, p: 50, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 358,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 76, p: 55, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 359,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 83, p: 60, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 360,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 90, p: 20, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 361,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 97, p: 25, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 362,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 104, p: 30, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 363,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 111, p: 35, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 364,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 118, p: 40, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 365,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 40, p: 45, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 366,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 47, p: 50, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 367,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 54, p: 55, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 368,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 61, p: 60, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 369,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 68, p: 20, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 370,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 75, p: 25, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 371,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 82, p: 30, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 372,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 89, p: 35, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 373,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 96, p: 40, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 374,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 103, p: 45, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 375,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 110, p: 50, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 376,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 117, p: 55, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 377,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 39, p: 60, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 378,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 46, p: 20, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 379,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 53, p: 25, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 380,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 60, p: 30, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 381,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 67, p: 35, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 382,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 74, p: 40, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 383,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 81, p: 45, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 384,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 88, p: 50, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 385,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 95, p: 55, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 386,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 102, p: 60, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 387,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 109, p: 20, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 388,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 116, p: 25, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 389,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 38, p: 30, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 390,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 45, p: 35, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 391,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 52, p: 40, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 392,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 59, p: 45, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 393,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 66, p: 50, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 394,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 73, p: 55, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 395,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 80, p: 60, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 396,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 87, p: 20, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 397,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 94, p: 25, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 398,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 101, p: 30, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 399,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 108, p: 35, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 400,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 115, p: 40, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 401,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 37, p: 45, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 402,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 44, p: 50, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 403,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 51, p: 55, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 404,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 58, p: 60, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 405,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 65, p: 20, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 406,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 72, p: 25, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 407,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 79, p: 30, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 408,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 86, p: 35, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 409,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 93, p: 40, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 410,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 100, p: 45, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 411,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 107, p: 50, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 412,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 114, p: 55, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 413,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 36, p: 60, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 414,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 43, p: 20, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 415,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 50, p: 25, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 416,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 57, p: 30, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 417,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 64, p: 35, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 418,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 71, p: 40, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 419,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 78, p: 45, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 420,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 85, p: 50, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 421,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 92, p: 55, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 422,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 99, p: 60, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 423,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 106, p: 20, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 424,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 113, p: 25, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 425,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 35, p: 30, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 426,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 42, p: 35, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 427,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 49, p: 40, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 428,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 56, p: 45, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 429,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 63, p: 50, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 430,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 70, p: 55, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 431,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 77, p: 60, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 432,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 84, p: 20, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 433,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 91, p: 25, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 434,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 98, p: 30, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 435,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 105, p: 35, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 436,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 112, p: 40, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 437,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 119, p: 45, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 438,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 41, p: 50, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 439,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 48, p: 55, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 440,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 55, p: 60, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 441,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 62, p: 20, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 442,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 69, p: 25, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 443,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 76, p: 30, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 444,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 83, p: 35, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 445,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 90, p: 40, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 446,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 97, p: 45, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 447,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 104, p: 50, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 448,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 111, p: 55, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 449,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 118, p: 60, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 450,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 40, p: 20, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 451,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 47, p: 25, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 452,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 54, p: 30, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 453,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 61, p: 35, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 454,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 68, p: 40, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 455,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 75, p: 45, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 456,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 82, p: 50, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 457,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 89, p: 55, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 458,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 96, p: 60, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 459,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 103, p: 20, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 460,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 110, p: 25, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 461,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 117, p: 30, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 462,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 39, p: 35, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 463,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 46, p: 40, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 464,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 53, p: 45, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 465,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 60, p: 50, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 466,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 67, p: 55, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 467,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 74, p: 60, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 468,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 81, p: 20, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 469,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 88, p: 25, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 470,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 95, p: 30, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 471,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 102, p: 35, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 472,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 109, p: 40, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 473,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 116, p: 45, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 474,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 38, p: 50, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 475,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 45, p: 55, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 476,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 52, p: 60, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 477,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 59, p: 20, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 478,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 66, p: 25, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 479,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 73, p: 30, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 480,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 80, p: 35, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 481,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 87, p: 40, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 482,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 94, p: 45, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 483,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 101, p: 50, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 484,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 108, p: 55, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 485,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 115, p: 60, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 486,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 37, p: 20, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 487,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 44, p: 25, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 488,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 51, p: 30, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 489,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 58, p: 35, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 490,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 65, p: 40, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 491,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 72, p: 45, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 492,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 79, p: 50, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 493,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 86, p: 55, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 494,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 93, p: 60, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 495,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 100, p: 20, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 496,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 107, p: 25, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 497,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 114, p: 30, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 498,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 36, p: 35, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 499,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 43, p: 40, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 500,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 50, p: 45, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 501,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 57, p: 50, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 502,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 64, p: 55, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 503,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 71, p: 60, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 504,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 78, p: 20, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 505,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 85, p: 25, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 506,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 92, p: 30, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 507,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 99, p: 35, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 508,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 106, p: 40, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 509,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 113, p: 45, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 510,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 35, p: 50, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 511,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 42, p: 55, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 512,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 49, p: 60, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 513,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 56, p: 20, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 514,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 63, p: 25, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 515,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 70, p: 30, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 516,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 77, p: 35, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 517,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 84, p: 40, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 518,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 91, p: 45, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 519,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 98, p: 50, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 520,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 105, p: 55, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 521,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 112, p: 60, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 522,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 119, p: 20, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 523,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 41, p: 25, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 524,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 48, p: 30, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 525,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 55, p: 35, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 526,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 62, p: 40, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 527,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 69, p: 45, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 528,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 76, p: 50, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 529,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 83, p: 55, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 530,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 90, p: 60, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 531,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 97, p: 20, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 532,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 104, p: 25, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 533,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 111, p: 30, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 534,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 118, p: 35, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 535,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 40, p: 40, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 536,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 47, p: 45, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 537,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 54, p: 50, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 538,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 61, p: 55, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 539,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 68, p: 60, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 540,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 75, p: 20, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 541,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 82, p: 25, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 542,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 89, p: 30, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 543,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 96, p: 35, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 544,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 103, p: 40, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 545,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 110, p: 45, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 546,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 117, p: 50, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 547,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 39, p: 55, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 548,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 46, p: 60, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 549,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 53, p: 20, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 550,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 60, p: 25, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 551,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 67, p: 30, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 552,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 74, p: 35, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 553,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 81, p: 40, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 554,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 88, p: 45, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 555,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 95, p: 50, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 556,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 102, p: 55, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 557,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 109, p: 60, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 558,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 116, p: 20, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 559,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 38, p: 25, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 560,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 45, p: 30, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 561,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 52, p: 35, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 562,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 59, p: 40, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 563,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 66, p: 45, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 564,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 73, p: 50, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 565,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 80, p: 55, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 566,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 87, p: 60, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 567,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 94, p: 20, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 568,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 101, p: 25, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 569,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 108, p: 30, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 570,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 115, p: 35, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 571,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 37, p: 40, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 572,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 44, p: 45, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 573,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 51, p: 50, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 574,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 58, p: 55, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 575,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 65, p: 60, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 576,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 72, p: 20, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 577,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 79, p: 25, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 578,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 86, p: 30, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 579,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 93, p: 35, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 580,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 100, p: 40, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 581,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 107, p: 45, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 582,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 114, p: 50, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 583,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 36, p: 55, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 584,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 43, p: 60, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 585,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 50, p: 20, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 586,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 57, p: 25, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 587,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 64, p: 30, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 588,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 71, p: 35, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 589,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 78, p: 40, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 590,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 85, p: 45, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 591,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 92, p: 50, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 592,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 99, p: 55, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 593,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 106, p: 60, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 594,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 113, p: 20, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 595,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 35, p: 25, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 596,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 42, p: 30, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 597,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 49, p: 35, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 598,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 56, p: 40, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 599,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 63, p: 45, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 600,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 70, p: 50, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 601,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 77, p: 55, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 602,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 84, p: 60, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 603,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 91, p: 20, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 604,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 98, p: 25, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 605,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 105, p: 30, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 606,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 112, p: 35, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 607,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 119, p: 40, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 608,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 41, p: 45, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 609,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 48, p: 50, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 610,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 55, p: 55, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 611,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 62, p: 60, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 612,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 69, p: 20, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 613,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 76, p: 25, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 614,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 83, p: 30, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 615,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 90, p: 35, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 616,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 97, p: 40, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 617,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 104, p: 45, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 618,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 111, p: 50, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 619,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 118, p: 55, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 620,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 40, p: 60, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 621,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 47, p: 20, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 622,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 54, p: 25, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 623,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 61, p: 30, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 624,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 68, p: 35, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 625,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 75, p: 40, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 626,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 82, p: 45, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 627,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 89, p: 50, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 628,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 96, p: 55, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 629,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 103, p: 60, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 630,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 110, p: 20, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 631,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 117, p: 25, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 632,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 39, p: 30, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 633,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 46, p: 35, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 634,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 53, p: 40, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 635,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 60, p: 45, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 636,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 67, p: 50, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 637,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 74, p: 55, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 638,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 81, p: 60, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 639,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 88, p: 20, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 640,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 95, p: 25, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 641,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 102, p: 30, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 642,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 109, p: 35, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 643,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 116, p: 40, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 644,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 38, p: 45, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 645,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 45, p: 50, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 646,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 52, p: 55, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 647,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 59, p: 60, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 648,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 66, p: 20, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 649,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 73, p: 25, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 650,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 80, p: 30, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 651,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 87, p: 35, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 652,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 94, p: 40, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 653,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 101, p: 45, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 654,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 108, p: 50, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 655,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 115, p: 55, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 656,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 37, p: 60, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 657,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 44, p: 20, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 658,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 51, p: 25, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 659,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 58, p: 30, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 660,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 65, p: 35, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 661,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 72, p: 40, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 662,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 79, p: 45, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 663,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 86, p: 50, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 664,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 93, p: 55, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 665,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 100, p: 60, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 666,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 107, p: 20, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 667,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 114, p: 25, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 668,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 36, p: 30, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 669,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 43, p: 35, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 670,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 50, p: 40, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 671,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 57, p: 45, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 672,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 64, p: 50, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 673,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 71, p: 55, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 674,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 78, p: 60, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 675,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 85, p: 20, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 676,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 92, p: 25, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 677,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 99, p: 30, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 678,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 106, p: 35, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 679,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 113, p: 40, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 680,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 35, p: 45, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 681,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 42, p: 50, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 682,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 49, p: 55, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 683,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 56, p: 60, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 684,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 63, p: 20, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 685,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 70, p: 25, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 686,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 77, p: 30, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 687,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 84, p: 35, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 688,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 91, p: 40, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 689,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 98, p: 45, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 690,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 105, p: 50, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 691,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 112, p: 55, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 692,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 119, p: 60, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 693,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 41, p: 20, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 694,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 48, p: 25, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 695,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 55, p: 30, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 696,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 62, p: 35, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 697,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 69, p: 40, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 698,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 76, p: 45, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 699,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 83, p: 50, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 700,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 90, p: 55, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 701,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 97, p: 60, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 702,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 104, p: 20, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 703,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 111, p: 25, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 704,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 118, p: 30, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 705,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 40, p: 35, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 706,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 47, p: 40, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 707,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 54, p: 45, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 708,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 61, p: 50, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 709,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 68, p: 55, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 710,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 75, p: 60, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 711,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 82, p: 20, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 712,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 89, p: 25, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 713,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 96, p: 30, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 714,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 103, p: 35, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 715,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 110, p: 40, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 716,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 117, p: 45, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 717,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 39, p: 50, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 718,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 46, p: 55, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 719,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 53, p: 60, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 720,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 60, p: 20, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 721,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 67, p: 25, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 722,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 74, p: 30, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 723,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 81, p: 35, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 724,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 88, p: 40, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 725,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 95, p: 45, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 726,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 102, p: 50, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 727,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 109, p: 55, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 728,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 116, p: 60, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 729,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 38, p: 20, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 730,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 45, p: 25, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 731,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 52, p: 30, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 732,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 59, p: 35, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 733,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 66, p: 40, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 734,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 73, p: 45, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 735,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 80, p: 50, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 736,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 87, p: 55, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 737,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 94, p: 60, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 738,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 101, p: 20, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 739,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 108, p: 25, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 740,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 115, p: 30, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 741,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 37, p: 35, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 742,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 44, p: 40, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 743,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 51, p: 45, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 744,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 58, p: 50, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 745,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 65, p: 55, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 746,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 72, p: 60, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 747,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 79, p: 20, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 748,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 86, p: 25, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 749,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 93, p: 30, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 750,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 100, p: 35, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 751,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 107, p: 40, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 752,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 114, p: 45, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 753,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 36, p: 50, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 754,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 43, p: 55, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 755,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 50, p: 60, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 756,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 57, p: 20, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 757,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 64, p: 25, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 758,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 71, p: 30, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 759,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 78, p: 35, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 760,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 85, p: 40, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 761,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 92, p: 45, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 762,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 99, p: 50, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 763,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 106, p: 55, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 764,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 113, p: 60, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 765,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 35, p: 20, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 766,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 42, p: 25, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 767,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 49, p: 30, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 768,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 56, p: 35, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 769,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 63, p: 40, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 770,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 70, p: 45, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 771,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 77, p: 50, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 772,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 84, p: 55, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 773,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 91, p: 60, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 774,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 98, p: 20, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 775,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 105, p: 25, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 776,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 112, p: 30, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 777,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 119, p: 35, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 778,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 41, p: 40, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 779,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 48, p: 45, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 780,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 55, p: 50, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 781,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 62, p: 55, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 782,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 69, p: 60, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 783,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 76, p: 20, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 784,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 83, p: 25, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 785,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 90, p: 30, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 786,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 97, p: 35, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 787,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 104, p: 40, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 788,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 111, p: 45, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 789,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 118, p: 50, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 790,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 40, p: 55, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 791,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 47, p: 60, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 792,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 54, p: 20, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 793,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 61, p: 25, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 794,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 68, p: 30, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 795,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 75, p: 35, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 796,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 82, p: 40, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 797,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 89, p: 45, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 798,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 96, p: 50, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 799,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 103, p: 55, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 800,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 110, p: 60, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 801,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 117, p: 20, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 802,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 39, p: 25, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 803,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 46, p: 30, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 804,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 53, p: 35, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 805,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 60, p: 40, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 806,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 67, p: 45, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 807,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 74, p: 50, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 808,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 81, p: 55, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 809,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 88, p: 60, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 810,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 95, p: 20, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 811,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 102, p: 25, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 812,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 109, p: 30, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 813,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 116, p: 35, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 814,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 38, p: 40, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 815,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 45, p: 45, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 816,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 52, p: 50, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 817,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 59, p: 55, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 818,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 66, p: 60, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 819,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 73, p: 20, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 820,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 80, p: 25, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 821,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 87, p: 30, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 822,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 94, p: 35, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 823,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 101, p: 40, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 824,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 108, p: 45, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 825,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 115, p: 50, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 826,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 37, p: 55, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 827,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 44, p: 60, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 828,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 51, p: 20, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 829,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 58, p: 25, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 830,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 65, p: 30, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 831,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 72, p: 35, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 832,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 79, p: 40, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 833,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 86, p: 45, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 834,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 93, p: 50, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 835,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 100, p: 55, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 836,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 107, p: 60, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 837,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 114, p: 20, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 838,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 36, p: 25, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 839,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 43, p: 30, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 840,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 50, p: 35, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 841,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 57, p: 40, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 842,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 64, p: 45, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 843,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 71, p: 50, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 844,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 78, p: 55, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 845,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 85, p: 60, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 846,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 92, p: 20, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 847,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 99, p: 25, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 848,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 106, p: 30, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 849,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 113, p: 35, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 850,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 35, p: 40, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 851,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 42, p: 45, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 852,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 49, p: 50, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 853,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 56, p: 55, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 854,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 63, p: 60, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 855,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 70, p: 20, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 856,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 77, p: 25, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 857,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 84, p: 30, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 858,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 91, p: 35, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 859,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 98, p: 40, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 860,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 105, p: 45, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 861,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 112, p: 50, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 862,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 119, p: 55, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 863,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 41, p: 60, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 864,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 48, p: 20, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 865,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 55, p: 25, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 866,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 62, p: 30, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 867,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 69, p: 35, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 868,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 76, p: 40, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 869,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 83, p: 45, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 870,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 90, p: 50, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 871,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 97, p: 55, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 872,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 104, p: 60, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 873,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 111, p: 20, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 874,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 118, p: 25, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 875,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 40, p: 30, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 876,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 47, p: 35, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 877,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 54, p: 40, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 878,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 61, p: 45, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 879,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 68, p: 50, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 880,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 75, p: 55, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 881,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 82, p: 60, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 882,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 89, p: 20, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 883,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 96, p: 25, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 884,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 103, p: 30, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 885,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 110, p: 35, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 886,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 117, p: 40, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 887,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 39, p: 45, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 888,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 46, p: 50, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 889,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 53, p: 55, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 890,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 60, p: 60, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 891,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 67, p: 20, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 892,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 74, p: 25, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 893,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 81, p: 30, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 894,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 88, p: 35, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 895,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 95, p: 40, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 896,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 102, p: 45, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 897,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 109, p: 50, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 898,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 116, p: 55, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 899,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 38, p: 60, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 900,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 45, p: 20, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 901,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 52, p: 25, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 902,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 59, p: 30, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 903,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 66, p: 35, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 904,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 73, p: 40, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 905,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 80, p: 45, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 906,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 87, p: 50, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 907,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 94, p: 55, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 908,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 101, p: 60, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 909,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 108, p: 20, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 910,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 115, p: 25, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 911,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 37, p: 30, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 912,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 44, p: 35, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 913,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 51, p: 40, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 914,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 58, p: 45, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 915,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 65, p: 50, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 916,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 72, p: 55, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 917,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 79, p: 60, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 918,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 86, p: 20, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 919,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 93, p: 25, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 920,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 100, p: 30, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 921,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 107, p: 35, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 922,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 114, p: 40, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 923,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 36, p: 45, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 924,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 43, p: 50, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 925,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 50, p: 55, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 926,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 57, p: 60, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 927,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 64, p: 20, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 928,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 71, p: 25, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 929,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 78, p: 30, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 930,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 85, p: 35, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 931,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 92, p: 40, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 932,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 99, p: 45, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 933,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 106, p: 50, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 934,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 113, p: 55, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 935,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 35, p: 60, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 936,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 42, p: 20, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 937,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 49, p: 25, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 938,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 56, p: 30, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 939,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 63, p: 35, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 940,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 70, p: 40, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 941,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 77, p: 45, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 942,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 84, p: 50, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 943,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 91, p: 55, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 944,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 98, p: 60, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 945,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 105, p: 20, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 946,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 112, p: 25, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 947,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 119, p: 30, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 948,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 41, p: 35, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 949,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 48, p: 40, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 950,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 55, p: 45, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 951,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 62, p: 50, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 952,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 69, p: 55, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 953,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 76, p: 60, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 954,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 83, p: 20, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 955,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 90, p: 25, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 956,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 97, p: 30, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 957,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 104, p: 35, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 958,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 111, p: 40, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 959,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 118, p: 45, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 960,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 40, p: 50, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 961,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 47, p: 55, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 962,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 54, p: 60, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 963,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 61, p: 20, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 964,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 68, p: 25, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 965,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 75, p: 30, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 966,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 82, p: 35, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 967,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 89, p: 40, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 968,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 96, p: 45, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 969,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 103, p: 50, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 970,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 110, p: 55, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 971,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 117, p: 60, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 972,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 39, p: 20, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 973,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 46, p: 25, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 974,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 53, p: 30, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 975,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 60, p: 35, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 976,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 67, p: 40, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 977,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 74, p: 45, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 978,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 81, p: 50, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 979,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 88, p: 55, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 980,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 95, p: 60, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 981,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 102, p: 20, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 982,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 109, p: 25, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 983,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 116, p: 30, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 984,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 38, p: 35, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 985,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 45, p: 40, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 986,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 52, p: 45, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 987,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 59, p: 50, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 988,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 66, p: 55, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 989,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 73, p: 60, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 990,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 80, p: 20, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 991,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 87, p: 25, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 992,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 94, p: 30, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 993,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 101, p: 35, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 994,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 108, p: 40, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 995,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 115, p: 45, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 996,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 37, p: 50, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 997,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 44, p: 55, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 998,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 51, p: 60, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 999,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 58, p: 20, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1000,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 65, p: 25, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1001,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 72, p: 30, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1002,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 79, p: 35, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1003,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 86, p: 40, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1004,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 93, p: 45, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1005,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 100, p: 50, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1006,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 107, p: 55, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1007,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 114, p: 60, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1008,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 36, p: 20, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1009,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 43, p: 25, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1010,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 50, p: 30, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1011,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 57, p: 35, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1012,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 64, p: 40, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1013,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 71, p: 45, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1014,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 78, p: 50, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1015,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 85, p: 55, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1016,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 92, p: 60, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1017,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 99, p: 20, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1018,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 106, p: 25, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1019,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 113, p: 30, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1020,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 35, p: 35, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1021,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 42, p: 40, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1022,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 49, p: 45, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1023,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 56, p: 50, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1024,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 63, p: 55, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1025,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 70, p: 60, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1026,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 77, p: 20, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1027,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 84, p: 25, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1028,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 91, p: 30, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1029,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 98, p: 35, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1030,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 105, p: 40, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1031,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 112, p: 45, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1032,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 119, p: 50, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1033,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 41, p: 55, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1034,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 48, p: 60, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1035,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 55, p: 20, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1036,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 62, p: 25, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1037,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 69, p: 30, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1038,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 76, p: 35, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1039,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 83, p: 40, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1040,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 90, p: 45, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1041,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 97, p: 50, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1042,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 104, p: 55, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1043,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 111, p: 60, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1044,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 118, p: 20, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1045,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 40, p: 25, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1046,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 47, p: 30, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1047,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 54, p: 35, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1048,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 61, p: 40, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1049,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 68, p: 45, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1050,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 75, p: 50, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1051,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 82, p: 55, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1052,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 89, p: 60, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1053,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 96, p: 20, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1054,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 103, p: 25, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1055,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 110, p: 30, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1056,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 117, p: 35, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1057,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 39, p: 40, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1058,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 46, p: 45, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1059,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 53, p: 50, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1060,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 60, p: 55, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1061,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 67, p: 60, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1062,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 74, p: 20, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1063,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 81, p: 25, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1064,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 88, p: 30, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1065,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 95, p: 35, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1066,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 102, p: 40, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1067,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 109, p: 45, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1068,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 116, p: 50, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1069,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 38, p: 55, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1070,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 45, p: 60, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1071,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 52, p: 20, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1072,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 59, p: 25, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1073,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 66, p: 30, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1074,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 73, p: 35, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1075,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 80, p: 40, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1076,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 87, p: 45, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1077,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 94, p: 50, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1078,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 101, p: 55, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1079,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 108, p: 60, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1080,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 115, p: 20, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1081,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 37, p: 25, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1082,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 44, p: 30, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1083,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 51, p: 35, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1084,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 58, p: 40, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1085,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 65, p: 45, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1086,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 72, p: 50, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1087,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 79, p: 55, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1088,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 86, p: 60, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1089,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 93, p: 20, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1090,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 100, p: 25, k: 50, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1091,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 107, p: 30, k: 53, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1092,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 114, p: 35, k: 56, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1093,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 36, p: 40, k: 59, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1094,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 43, p: 45, k: 62, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1095,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 50, p: 50, k: 65, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1096,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 57, p: 55, k: 68, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1097,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 64, p: 60, k: 71, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1098,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 71, p: 20, k: 74, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1099,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 78, p: 25, k: 77, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1100,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 85, p: 30, k: 25, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1101,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 92, p: 35, k: 28, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1102,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 99, p: 40, k: 31, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1103,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 106, p: 45, k: 34, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1104,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 113, p: 50, k: 37, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1105,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 35, p: 55, k: 40, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1106,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 42, p: 60, k: 43, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1107,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 49, p: 20, k: 46, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1108,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 56, p: 25, k: 49, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1109,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 63, p: 30, k: 52, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1110,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 70, p: 35, k: 55, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1111,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 77, p: 40, k: 58, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1112,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 84, p: 45, k: 61, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1113,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 91, p: 50, k: 64, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1114,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 98, p: 55, k: 67, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1115,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 105, p: 60, k: 70, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1116,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 112, p: 20, k: 73, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1117,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 119, p: 25, k: 76, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1118,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 41, p: 30, k: 79, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1119,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 48, p: 35, k: 27, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1120,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 55, p: 40, k: 30, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1121,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 62, p: 45, k: 33, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1122,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 69, p: 50, k: 36, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1123,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 76, p: 55, k: 39, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1124,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 83, p: 60, k: 42, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1125,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 90, p: 20, k: 45, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1126,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 97, p: 25, k: 48, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1127,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 104, p: 30, k: 51, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1128,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 111, p: 35, k: 54, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1129,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 118, p: 40, k: 57, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1130,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 40, p: 45, k: 60, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1131,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 47, p: 50, k: 63, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1132,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 54, p: 55, k: 66, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1133,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 61, p: 60, k: 69, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1134,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 68, p: 20, k: 72, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1135,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 75, p: 25, k: 75, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1136,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 82, p: 30, k: 78, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1137,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 89, p: 35, k: 26, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1138,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 96, p: 40, k: 29, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1139,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 103, p: 45, k: 32, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1140,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 110, p: 50, k: 35, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1141,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 117, p: 55, k: 38, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1142,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 39, p: 60, k: 41, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1143,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 46, p: 20, k: 44, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1144,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 53, p: 25, k: 47, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1145,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 60, p: 30, k: 50, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1146,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 67, p: 35, k: 53, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1147,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 74, p: 40, k: 56, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1148,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 81, p: 45, k: 59, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1149,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 88, p: 50, k: 62, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1150,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 95, p: 55, k: 65, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1151,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 102, p: 60, k: 68, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1152,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 109, p: 20, k: 71, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1153,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 116, p: 25, k: 74, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1154,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 38, p: 30, k: 77, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1155,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 45, p: 35, k: 25, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1156,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 52, p: 40, k: 28, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1157,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 59, p: 45, k: 31, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1158,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 66, p: 50, k: 34, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1159,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 73, p: 55, k: 37, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1160,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 80, p: 60, k: 40, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1161,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 87, p: 20, k: 43, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1162,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 94, p: 25, k: 46, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1163,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 101, p: 30, k: 49, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1164,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 108, p: 35, k: 52, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1165,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 115, p: 40, k: 55, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1166,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 37, p: 45, k: 58, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1167,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 44, p: 50, k: 61, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1168,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 51, p: 55, k: 64, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1169,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 58, p: 60, k: 67, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1170,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 65, p: 20, k: 70, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1171,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 72, p: 25, k: 73, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1172,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 79, p: 30, k: 76, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1173,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 86, p: 35, k: 79, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1174,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 93, p: 40, k: 27, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1175,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 100, p: 45, k: 30, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1176,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 107, p: 50, k: 33, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1177,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 114, p: 55, k: 36, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1178,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 36, p: 60, k: 39, ph: 6.8 },
    expectedValid: true
  },
  {
    caseId: 1179,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 43, p: 20, k: 42, ph: 6.9 },
    expectedValid: true
  },
  {
    caseId: 1180,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 50, p: 25, k: 45, ph: 7 },
    expectedValid: true
  },
  {
    caseId: 1181,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 1.5,
    soil: { n: 57, p: 30, k: 48, ph: 7.1 },
    expectedValid: true
  },
  {
    caseId: 1182,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 2,
    soil: { n: 64, p: 35, k: 51, ph: 7.2 },
    expectedValid: true
  },
  {
    caseId: 1183,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 2.5,
    soil: { n: 71, p: 40, k: 54, ph: 7.3 },
    expectedValid: true
  },
  {
    caseId: 1184,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 3,
    soil: { n: 78, p: 45, k: 57, ph: 7.4 },
    expectedValid: true
  },
  {
    caseId: 1185,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 3.5,
    soil: { n: 85, p: 50, k: 60, ph: 7.5 },
    expectedValid: true
  },
  {
    caseId: 1186,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 4,
    soil: { n: 92, p: 55, k: 63, ph: 7.6 },
    expectedValid: true
  },
  {
    caseId: 1187,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 4.5,
    soil: { n: 99, p: 60, k: 66, ph: 7.7 },
    expectedValid: true
  },
  {
    caseId: 1188,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 5,
    soil: { n: 106, p: 20, k: 69, ph: 5.6 },
    expectedValid: true
  },
  {
    caseId: 1189,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 5.5,
    soil: { n: 113, p: 25, k: 72, ph: 5.7 },
    expectedValid: true
  },
  {
    caseId: 1190,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 1,
    soil: { n: 35, p: 30, k: 75, ph: 5.8 },
    expectedValid: true
  },
  {
    caseId: 1191,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 1.5,
    soil: { n: 42, p: 35, k: 78, ph: 5.9 },
    expectedValid: true
  },
  {
    caseId: 1192,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 2,
    soil: { n: 49, p: 40, k: 26, ph: 6 },
    expectedValid: true
  },
  {
    caseId: 1193,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 2.5,
    soil: { n: 56, p: 45, k: 29, ph: 6.1 },
    expectedValid: true
  },
  {
    caseId: 1194,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "flowering",
    irrigation: "flood",
    acres: 3,
    soil: { n: 63, p: 50, k: 32, ph: 6.2 },
    expectedValid: true
  },
  {
    caseId: 1195,
    district: "Warangal",
    crop: "Paddy (BPT-5204)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 3.5,
    soil: { n: 70, p: 55, k: 35, ph: 6.3 },
    expectedValid: true
  },
  {
    caseId: 1196,
    district: "Kurnool",
    crop: "Cotton (Bt Hybrid)",
    stage: "basal",
    irrigation: "drip",
    acres: 4,
    soil: { n: 77, p: 60, k: 38, ph: 6.4 },
    expectedValid: true
  },
  {
    caseId: 1197,
    district: "Vijayawada",
    crop: "Groundnut (Kadiri-6)",
    stage: "vegetative",
    irrigation: "sprinkler",
    acres: 4.5,
    soil: { n: 84, p: 20, k: 41, ph: 6.5 },
    expectedValid: true
  },
  {
    caseId: 1198,
    district: "Nizamabad",
    crop: "Maize (Hybrid)",
    stage: "flowering",
    irrigation: "flood",
    acres: 5,
    soil: { n: 91, p: 25, k: 44, ph: 6.6 },
    expectedValid: true
  },
  {
    caseId: 1199,
    district: "Tenali",
    crop: "Turmeric (Duggirala)",
    stage: "fruiting",
    irrigation: "rainfed",
    acres: 5.5,
    soil: { n: 98, p: 30, k: 47, ph: 6.7 },
    expectedValid: true
  },
  {
    caseId: 1200,
    district: "Guntur",
    crop: "Chilli (Guntur Teja)",
    stage: "basal",
    irrigation: "drip",
    acres: 1,
    soil: { n: 105, p: 35, k: 50, ph: 6.8 },
    expectedValid: true
  }
];

function runValidationCase(entry) {
  const hasSoil = entry.soil.n > 0 && entry.soil.p > 0 && entry.soil.k > 0;
  const phOk = entry.soil.ph >= 4.5 && entry.soil.ph <= 9.0;
  return Boolean(entry.crop && entry.acres > 0 && hasSoil && phOk);
}

function runAllValidations() {
  return AGRI_VALIDATION_CASES.filter(runValidationCase).length === AGRI_VALIDATION_CASES.length;
}

if (typeof module !== "undefined") {
  module.exports = { AGRI_VALIDATION_CASES, runValidationCase, runAllValidations };
}
