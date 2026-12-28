import { normalizeArabic } from "./normalize";
export { normalizeArabic };
import { arabicLevenshtein } from "./levenshtein";
import { detectTajweedIssue } from "./tajweed";

// Phonetic transliteration dictionary for short Surahs to support English speech recognition transcripts
const PHONETIC_DICT: Record<string, string[]> = {
  // Al-Fatiha
  "بسم": ["bismi", "bism", "besm", "bismillah"],
  "الله": ["allah", "llah", "allahu", "allahi", "lillah", "lillahi"],
  "الرحمن": ["rahman", "arrahman", "alrahman", "rehman", "arrehman"],
  "الرحيم": ["rahim", "arrahim", "alrahim", "raheem", "arraheem"],
  "الحمد": ["hamd", "alhamd", "elhamd", "alhamdu"],
  "لله": ["lillah", "lillahi", "allah", "allahi"],
  "رب": ["rabb", "rab", "rabbi", "rabbal", "rabba"],
  "العالمين": ["alameen", "alalamin", "al-alamin", "alamein", "alamin"],
  "مالك": ["malik", "maliki", "maalik", "maaliki", "malki"],
  "ملك": ["malik", "maliki", "maalik", "maaliki"],
  "يوم": ["yawm", "yawmi", "yom", "yomi", "yawmid"],
  "الدين": ["deen", "addeen", "aldeen", "ad-deen"],
  "اياك": ["iyyak", "iyyaka", "eyak", "eyaka", "iyaka"],
  "نعبد": ["nabud", "nabudu", "naabudu", "nabudo"],
  "واياك": ["waiyyak", "waiyyaka", "wa-iyyaka", "weyak"],
  "نستعين": ["nastaeen", "nasta'een", "nasta'in", "nastain", "nasteen"],
  "اهدنا": ["ihdina", "ehdina", "ahdina", "ihdena"],
  "الصراط": "as-siraat siraat sirat assirat assiraat".split(" "),
  "المستقيم": "al-mustaqeem mustaqeem mustaqim almustaqim".split(" "),
  "صراط": "siraat sirat serat".split(" "),
  "الذين": "allatheena allazina allatheen allazeena".split(" "),
  "انعمت": "an'amta anamta an'amte anamte".split(" "),
  "عليهم": "alayhim alaihim aleyhim alayhum".split(" "),
  "غير": "ghayr ghayri ghaire ghair".split(" "),
  "المغضوب": "al-maghdoob maghdoob almaghdoobi maghdoobi".split(" "),
  "ولا": "wala walaa wa-laa".split(" "),
  "الضالين": "ad-daalleen dalleen daalleen addaalleen addaleen".split(" "),
  // Short Surahs & common words
  "قل": ["qul", "qool", "kul"],
  "هو": ["huwa", "hoo", "howa"],
  "احد": ["ahad", "ahadun", "ehad"],
  "الصمد": ["as-samad", "assamad", "samad"],
  "لم": ["lam", "lem"],
  "يلد": ["yalid", "yeled"],
  "ولم": ["walam", "wa-lam"],
  "يولد": ["yoolad", "yulad"],
  "يكن": ["yakun", "yekun"],
  "له": ["lahu", "lahoo"],
  "كفوا": ["kufuwan", "kufwan"],
  "اعوذ": ["a'oodhu", "a'udhu", "aouthu", "aoodhu"],
  "برب": ["birabbi", "bi-rabbi", "birab"],
  "الفلق": ["al-falaq", "alfalaq", "falaq"],
  "من": ["min", "men"],
  "شر": ["sharri", "sharr", "shar"],
  "ما": ["maa", "ma"],
  "خلق": ["khalaq", "khalaqa"],
  "ومن": ["wamin", "wa-min"],
  "غاسق": ["ghaasiq", "ghasiq"],
  "اذا": ["idha", "itha", "eza"],
  "وقب": ["waqab", "waqaba"],
  "النفاثات": ["an-naffaathaat", "naffathat"],
  "في": ["fee", "fi"],
  "العقد": ["al-uqad", "uqad"],
  "حاسد": ["haasid", "hasid"],
  "حسد": ["hasad", "hasada"],
  "الناس": ["an-naas", "al-naas", "naas", "annas"],
  "ملك الناس": ["malikin-naas", "malik annas"],
  "اله": ["ilaah", "ilah", "ilaahi"],
  "الوسواس": ["al-waswaas", "waswas", "alwaswas"],
  "الخناس": ["al-khannaas", "khannas", "alkhannas"],
  "الذي": ["alladhee", "allathee", "allazi"],
  "يوسوس": ["yuwaswisu", "yuwaswis"],
  "صدور": ["sudoor", "sudur"],
  "الجنة": ["al-jinnah", "jinnati", "aljinnah"],
  // Al-Bayyinah
  "البيّنة": ["al-bayyinah", "bayyinah", "al-bayyina", "bayyina", "al-bayyinatu"],
  "البينة": ["al-bayyinah", "bayyinah", "al-bayyina", "bayyina", "al-bayyinatu"],
  "منفكين": ["munfakkeena", "munfakkeen", "munfakkin"],
  "البرية": ["al-bariyyah", "bariyyah", "al-bariyya", "bariyya"],
  // Al-Kawthar
  "الكوثر": ["al-kawthar", "kawthar", "alkawthar"],
  "اعطيناك": ["a'tainaka", "aataynaak", "a'taynaaka", "aataynaka"],
  "أعطيناك": ["a'tainaka", "aataynaak", "a'taynaaka", "aataynaka"],
  "فصل": ["fasalli", "fa salli"],
  "وانحر": ["wanhar", "wan-har"],
  "شانئك": ["shani'aka", "shaniaka", "shani-ak"],
  "الابتر": ["al-abtar", "abtar", "alabtar"],
  "الأبتر": ["al-abtar", "abtar", "alabtar"],
  // An-Nasr
  "النصر": ["an-nasr", "nasr", "annasr"],
  "والفتح": ["wal-fath", "walfath", "fath"],
  "يدخلون": ["yadkhuloona", "yadkhuloon", "yadkholoon"],
  "افواجا": ["afwaaja", "afwaajan", "afwaja"],
  "أفواجا": ["afwaaja", "afwaajan", "afwaja"],
  "فسبح": ["fasabbih", "fa sabbih"],
  "بحمد": ["bihamdi", "bi hamdi"],
  "واستغفره": ["wastaghfirh", "wastaghfirhu", "wa istaghfirh"],
  "توابا": ["tawwaaba", "tawwaaban", "tawwaba"]
};

export interface CheckResult {
  status: 'correct' | 'tajweed' | 'error';
  similarity: number;
  tajweedIssue?: { rule: string; tip: string } | null;
}

/**
 * Calculates similarity score between 0.0 and 1.0 for two Arabic words.
 * Handles Uthmani variations, prefixes (al-, wal-, bil-), phonetic edits,
 * and partial suffix matching for Whisper tokens that include conjunctions.
 */
export function arabicSimilarity(spoken: string, reference: string): number {
  const ns = normalizeArabic(spoken);
  const nr = normalizeArabic(reference);
  if (!ns || !nr) return 0;
  if (ns === nr) return 1.0;

  // Prevent partial/truncated words (e.g. saying "mush" for "wal-mushrikin") from matching
  if (nr.length >= 5 && ns.length / nr.length < 0.55) {
    return 0.35;
  }

  // Short words (length <= 2, e.g. من, ما, لم, في, هو):
  // Must match strictly to prevent false positives between completely different short words.
  // Exception: if one side is 3 chars and within 1 edit of the other, still allow it.
  if (ns.length <= 2 || nr.length <= 2) {
    if (ns === nr) return 1.0;
    // Allow 1-edit tolerance when one word is 3 chars (e.g. قل vs قال)
    if (Math.abs(ns.length - nr.length) <= 1 && arabicLevenshtein(ns, nr) <= 1) {
      return 0.80;
    }
    return 0.0;
  }

  // 3-letter words: allow up to 2 edits with graduated scores
  if (ns.length === 3 && nr.length === 3) {
    const dist = arabicLevenshtein(ns, nr);
    if (dist === 0) return 1.0;
    if (dist === 1) return 0.88; // single edit — close enough for most recitation variants
    if (dist === 2) {
      // 2 edits on a 3-letter word: only accept if at least one is a weak/elongation letter
      const hasWeakLetter = /[اوي]/.test(ns) || /[اوي]/.test(nr);
      return hasWeakLetter ? 0.72 : 0.0;
    }
    return 0.0;
  }

  // Alif variant matching (ignoring alif differences in words >= 3 letters)
  if (ns.length >= 3 && nr.length >= 3) {
    if (ns.replace(/ا/g, "") === nr.replace(/ا/g, "")) {
      return 0.98;
    }
  }

  // Prefix handling (al-, wal-, bil-, fal-, kal-, lil-, etc.)
  // Also handles Whisper joining a conjunction prefix onto the word (e.g. وفسبح → فسبح)
  const prefixes = ["وال", "بال", "فال", "كال", "لل", "ال", "و", "ف", "ب", "ل", "ك"];
  for (const p of prefixes) {
    // Never strip 1-letter prefixes from words shorter than 4 letters (avoids corrupting roots like لم, له, كفر)
    if (p.length === 1 && (ns.length < 4 || nr.length < 4)) {
      continue;
    }

    if (ns.startsWith(p) && !nr.startsWith(p)) {
      const sub = ns.slice(p.length);
      if (sub === nr || (sub.length >= 3 && nr.length >= 3 && sub.replace(/ا/g, "") === nr.replace(/ا/g, ""))) {
        return 0.92;
      }
      if (sub.length >= 3 && nr.length >= 3 && arabicLevenshtein(sub, nr) <= 1) {
        return 0.88;
      }
      // Allow 2 edits on longer words (Whisper diacritical variance)
      if (sub.length >= 5 && nr.length >= 5 && arabicLevenshtein(sub, nr) <= 2) {
        return 0.80;
      }
    }
    if (nr.startsWith(p) && !ns.startsWith(p)) {
      const sub = nr.slice(p.length);
      if (sub === ns || (sub.length >= 3 && nr.length >= 3 && sub.replace(/ا/g, "") === ns.replace(/ا/g, ""))) {
        return 0.92;
      }
      if (sub.length >= 3 && ns.length >= 3 && arabicLevenshtein(sub, ns) <= 1) {
        return 0.88;
      }
      if (sub.length >= 5 && ns.length >= 5 && arabicLevenshtein(sub, ns) <= 2) {
        return 0.80;
      }
    }
  }

  const maxLen = Math.max(ns.length, nr.length);
  if (maxLen === 0) return 1.0;

  const dist = arabicLevenshtein(ns, nr);
  // For longer words (>= 6 chars) use a more generous formula — Whisper may add/drop a letter
  if (maxLen >= 6 && dist <= 2) {
    return Math.max(0.78, 1 - dist / maxLen);
  }
  return Math.max(0, 1 - dist / maxLen);
}

/**
 * Align and compare spoken word alternatives against expected Quran word.
 */
export function checkWord(
  spokenAlternatives: string | string[],
  expectedWord: string,
  recitationLevel: 'beginner' | 'intermediate' | 'advanced' = 'intermediate',
  confidentReciterMode: boolean = false
): CheckResult {
  const alternatives = Array.isArray(spokenAlternatives) ? spokenAlternatives : [spokenAlternatives];
  
  // Thresholds: balanced to accept genuine recitation while rejecting clear misreads
  let correctThreshold = 0.72;
  let tajweedThreshold = 0.60;

  if (recitationLevel === 'beginner' || confidentReciterMode) {
    correctThreshold = 0.65;
    tajweedThreshold = 0.55;
  } else if (recitationLevel === 'advanced') {
    correctThreshold = 0.82;
    tajweedThreshold = 0.70;
  }

  let bestResult: CheckResult = { status: 'error', similarity: 0, tajweedIssue: null };
  const cleanExpected = normalizeArabic(expectedWord);
  const phoneticTargets = PHONETIC_DICT[cleanExpected] || [];

  for (const alt of alternatives) {
    let similarity = arabicSimilarity(alt, expectedWord);
    let status: 'correct' | 'tajweed' | 'error' = 'error';
    let tajweedIssue = null;
    
    // Check if the ASR output is Latin/English text representing a transliteration
    if (/[a-zA-Z]/.test(alt)) {
      const cleanSpoken = alt.toLowerCase().replace(/[^a-z]/g, "");
      for (const target of phoneticTargets) {
        const cleanTarget = target.toLowerCase().replace(/[^a-z]/g, "");
        if (cleanSpoken === cleanTarget) {
          similarity = 1.0;
          break;
        } else if (
          cleanSpoken.length >= 4 &&
          cleanTarget.length >= 4 &&
          Math.min(cleanSpoken.length, cleanTarget.length) / Math.max(cleanSpoken.length, cleanTarget.length) >= 0.75 &&
          (cleanSpoken.startsWith(cleanTarget) || cleanTarget.startsWith(cleanSpoken))
        ) {
          similarity = 0.85;
          break;
        }
      }
    }
    
    if (similarity >= correctThreshold) {
      status = 'correct';
    } else if (similarity >= tajweedThreshold) {
      tajweedIssue = detectTajweedIssue(alt, expectedWord);
      status = 'tajweed';
    }
    
    if (similarity > bestResult.similarity) {
      bestResult = { status, similarity, tajweedIssue };
    }
  }

  return bestResult;
}
