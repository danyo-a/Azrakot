import { SyllabusUnitId, Topic } from '../types/civics';
import { CH01_KEY_TERMS } from './chapters/ch01_historical_background';
import { CH02_KEY_TERMS } from './chapters/ch02_declaration_of_independence';
import { CH03_KEY_TERMS } from './chapters/ch03_national_idea';
import { CH04_KEY_TERMS } from './chapters/ch04_desired_character';
import { CH05_KEY_TERMS } from './chapters/ch05_jewish_characteristics';
import { CH06_KEY_TERMS } from './chapters/ch06_israel_diaspora';
import { CH07_KEY_TERMS } from './chapters/ch07_minorities';
import { CH08_KEY_TERMS } from './chapters/ch08_national_cleavage';
import { CH09_KEY_TERMS } from './chapters/ch09_what_is_democracy';
import { CH11_KEY_TERMS } from './chapters/ch11_political_culture';
import { CH12_KEY_TERMS } from './chapters/ch12_majority_rule';
import { CH13_KEY_TERMS } from './chapters/ch13_human_rights';
import { CH14_KEY_TERMS } from './chapters/ch14_political_rights';
import { CH15_KEY_TERMS } from './chapters/ch15_group_rights';
import { CH16_KEY_TERMS } from './chapters/ch16_duties_and_clashes';
import { CH17_KEY_TERMS } from './chapters/ch17_socio_economic';
import { CH19_KEY_TERMS } from './chapters/ch19_limitation_of_power';
import { CH20_KEY_TERMS } from './chapters/ch20_rule_of_law';
import { CH21_KEY_TERMS } from './chapters/ch21_defensive_democracy';
import { CH22_KEY_TERMS } from './chapters/ch22_security_and_democracy';
import { CH23_KEY_TERMS } from './chapters/ch23_constitutional_foundations';
import { CH24_KEY_TERMS } from './chapters/ch24_constitutional_revolution';
import { CH25_KEY_TERMS } from './chapters/ch25_legislative_branch';
import { CH26_KEY_TERMS } from './chapters/ch26_executive_branch';
import { CH27_KEY_TERMS } from './chapters/ch27_judicial_branch';
import { CH28_KEY_TERMS } from './chapters/ch28_cluster_jewish_world';
import { CH29_KEY_TERMS } from './chapters/ch29_cluster_media_politics';
import { CH30_KEY_TERMS } from './chapters/ch30_cluster_elections_parties';
import { CH31_KEY_TERMS } from './chapters/ch31_cluster_citizen_oversight';
import { CH32_KEY_TERMS } from './chapters/ch32_cluster_local_government';

export const SYLLABUS_UNITS: { id: SyllabusUnitId; title: string; subtitle: string }[] = [
  {
    id: 'foundations',
    title: 'חלק א׳: הכרזת העצמאות, לאומיות וזהות המדינה',
    subtitle: 'פרקים 1–4 · יסודות מדינת ישראל כמדינה יהודית ודמוקרטית',
  },
  {
    id: 'jewish_state',
    title: 'חלק ב׳: מדינת ישראל כמדינה יהודית, מיעוטים ושסעים',
    subtitle: 'פרקים 5–8 · מאפיינים משפטיים, מרחב ציבורי, תפוצות ומיעוטים',
  },
  {
    id: 'democracy_rights',
    title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    subtitle: 'פרקים 9–18 · בחירות, תרבות פוליטית, הכרעת הרוב וזכויות יסוד',
  },
  {
    id: 'regime_institutions',
    title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    subtitle: 'פרקים 19–27 · הגבלת השלטון, שלטון החוק, חוקי יסוד ורשויות',
  },
  {
    id: 'elective_clusters',
    title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    subtitle: 'פרקים 28–32 · העולם היהודי, תקשורת, בחירות, פיקוח, רשויות מקומיות',
  },
];

export const OFFICIAL_SYLLABUS_34281: Topic[] = [
  {
    topic_id: 'ch-01-historical-background',
    chapter_number: 1,
    unit_id: 'foundations',
    unit_title: 'חלק א׳: הכרזת העצמאות, לאומיות וזהות המדינה',
    title: 'הרקע ההיסטורי להקמת המדינה',
    description:
      'התנועה הציונית ותוכנית באזל, בניין היישוב ומוסדות "המדינה בדרך", הכרה בינלאומית (בלפור, כתב המנדט, כ"ט בנובמבר), מדיניות הספר הלבן, השואה והמעבר לעצמאות ב-1948.',
    included_in_exam: true,
    subtopics: [{ title: 'הרקע ההיסטורי להקמת המדינה', included: true }],
    key_terms: CH01_KEY_TERMS,
  },
  {
    topic_id: 'ch-02-declaration-of-independence',
    chapter_number: 2,
    unit_id: 'foundations',
    unit_title: 'חלק א׳: הכרזת העצמאות, לאומיות וזהות המדינה',
    title: 'הכרזת העצמאות',
    description: 'מבנה ההכרזה (היסטורי, אופרטיבי והצהרתי), הצדקות להקמת המדינה ומאפייני מדינה יהודית ודמוקרטית.',
    included_in_exam: true,
    subtopics: [
      {
        title: 'חלק היסטורי – תוכן ההכרזה, הצדקה היסטורית-בין-לאומית (הצהרת בלפור, כתב המנדט) וטבעית-אוניברסלית',
        included: true,
      },
      {
        title: 'חלק אופרטיבי-מעשי – הקמת המדינה ("לפיכך נתכנסנו... אשר תיקרא בשם ישראל")',
        included: true,
      },
      {
        title: 'חלק הצהרתי – אופי המדינה, ארבע פניות והתחייבות לגורמים שונים, מאפייני מדינה יהודית ודמוקרטית',
        included: true,
      },
    ],
    key_terms: CH02_KEY_TERMS,
  },
  {
    topic_id: 'ch-03-national-idea',
    chapter_number: 3,
    unit_id: 'foundations',
    unit_title: 'חלק א׳: הכרזת העצמאות, לאומיות וזהות המדינה',
    title: 'הרעיון הלאומי',
    description: 'קבוצה אתנית ולאום, סוגי לאומיות: לאומיות אתנית-תרבותית ולאומיות אזרחית.',
    included_in_exam: true,
    subtopics: [
      { title: 'א. התנאים ההכרחיים לקיומה של מדינה', included: false },
      { title: 'ב. לאומיות ומדינת לאום: קבוצה אתנית, לאום', included: true },
      { title: 'סוגי לאומיות: לאומיות אתנית-תרבותית, לאומיות אזרחית', included: true },
      { title: 'משמעויות שונות של מדינת הלאום (רצף המדינות)', included: false },
      { title: 'ג. ההצדקות למדינת לאום', included: false },
    ],
    key_terms: CH03_KEY_TERMS,
  },
  {
    topic_id: 'ch-04-desired-character',
    chapter_number: 4,
    unit_id: 'foundations',
    unit_title: 'חלק א׳: הכרזת העצמאות, לאומיות וזהות המדינה',
    title: 'עמדות שונות בנוגע לאופייה הרצוי של מדינת ישראל',
    description: 'העמדות ("החלומות") בנושא הזהות הדתית-תרבותית והזהות הלאומית הרצויה של ישראל.',
    included_in_exam: true,
    subtopics: [
      {
        title: 'זהות דתית-תרבותית רצויה: מדינה מסורתית-מורשתית, חקיקה דתית חלקית, מדינת הלכה, מדינה חילונית עם הפרדה מלאה',
        included: true,
      },
      {
        title: 'זהות לאומית רצויה: מדינת לאום יהודית אתנית-תרבותית דמוקרטית מול עמדות שאינן תואמות (לא-דמוקרטית, דו-לאומית, אזרחית דמוקרטית)',
        included: true,
      },
      {
        title: 'זהות אזרחית רצויה: תפיסות דמוקרטיות ליברליות (אינדיווידואלית, רפובליקנית, רב-תרבותית)',
        included: false,
      },
    ],
    key_terms: CH04_KEY_TERMS,
  },
  {
    topic_id: 'ch-05-jewish-characteristics',
    chapter_number: 5,
    unit_id: 'jewish_state',
    unit_title: 'חלק ב׳: מדינת ישראל כמדינה יהודית, מיעוטים ושסעים',
    title: 'המאפיינים היהודיים של המדינה',
    description: 'הביטוי המשפטי-נורמטיבי, המרחב הציבורי (שפה, לוח, סמלים) והסדר הסטטוס קוו.',
    included_in_exam: true,
    subtopics: [
      {
        title: 'א. היבט משפטי נורמטיבי: חוק יסוד: הלאום, חוק השבות, חוק שעות עבודה ומנוחה, יסודות המשפט, חג המצות, בתי הדין הרבניים, עשיית דין בנאצים',
        included: true,
      },
      {
        title: 'חוק האזרחות, חוק יסוד מקרקעי ישראל, חינוך ממלכתי, יום השואה, השידור הציבורי, איסור גידול חזיר',
        included: false,
      },
      { title: 'ב. המרחב הציבורי: השפה העברית, לוח השנה העברי, סמלי המדינה (סמל, דגל, המנון)', included: true },
      { title: 'ג. בין הציבורי לפרטי: הסדר הסטטוס קוו', included: true },
    ],
    key_terms: CH05_KEY_TERMS,
  },
  {
    topic_id: 'ch-06-israel-diaspora',
    chapter_number: 6,
    unit_id: 'jewish_state',
    unit_title: 'חלק ב׳: מדינת ישראל כמדינה יהודית, מיעוטים ושסעים',
    title: 'מדינת ישראל והעם היהודי בתפוצות',
    description: 'האחריות והמחויבות ההדדית בין מדינת ישראל לבין יהדות התפוצות.',
    included_in_exam: true,
    subtopics: [{ title: 'האחריות והמחויבות ההדדית של מדינת ישראל והעם היהודי בתפוצות', included: true }],
    key_terms: CH06_KEY_TERMS,
  },
  {
    topic_id: 'ch-07-minorities',
    chapter_number: 7,
    unit_id: 'jewish_state',
    unit_title: 'חלק ב׳: מדינת ישראל כמדינה יהודית, מיעוטים ושסעים',
    title: 'המיעוטים בישראל',
    description: 'מעמד המיעוטים, היבט דמוגרפי-סוציולוגי, ביטויים במרחב הציבורי והכרה מוסדית.',
    included_in_exam: true,
    subtopics: [
      { title: 'א. מעמד המיעוטים במדינת ישראל', included: true },
      { title: 'ב. היבט דמוגרפי-סוציולוגי: ערבים, דרוזים ואחרים', included: true },
      { title: 'ג. היבט המרחב הציבורי: שפה, תרבות ודת', included: true },
      { title: 'ד. היבט מוסדי: מעמד מוסדות המיעוטים בחינוך, דת ובתי דין', included: true },
    ],
    key_terms: CH07_KEY_TERMS,
  },
  {
    topic_id: 'ch-08-national-cleavage',
    chapter_number: 8,
    unit_id: 'jewish_state',
    unit_title: 'חלק ב׳: מדינת ישראל כמדינה יהודית, מיעוטים ושסעים',
    title: 'השסע הלאומי',
    description: 'הכרת הקבוצות השונות בשסע הלאומי ודרכי ההתמודדות לקידום חיים משותפים.',
    included_in_exam: true,
    subtopics: [
      { title: 'השסע הלאומי: הצגת הקבוצות ודרכי התמודדות (חיים משותפים, הסכמות ופשרות)', included: true },
      { title: 'גורמים וביטויים לשסע הלאומי', included: false },
    ],
    key_terms: CH08_KEY_TERMS,
  },
  {
    topic_id: 'ch-09-what-is-democracy',
    chapter_number: 9,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'מהי דמוקרטיה? ערכים, עקרונות ומאפיינים',
    description: 'עקרון שלטון העם, תנאי היסוד לבחירות דמוקרטיות ושיטת הבחירות בישראל.',
    included_in_exam: true,
    subtopics: [
      { title: 'עקרון שלטון העם', included: true },
      { title: 'דמוקרטיה ישירה, עקיפה/ייצוגית, משאל עם', included: false },
      { title: 'תנאי יסוד לבחירות דמוקרטיות: כלליות, חשאיות, מחזוריות, שוות, מאפשרות התמודדות חופשית', included: true },
      { title: 'שיטת הבחירות בישראל ורכיביה: רשימתית, יחסית, ארצית', included: true },
    ],
    key_terms: CH09_KEY_TERMS,
  },
  {
    topic_id: 'ch-10-liberal-conceptions',
    chapter_number: 10,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'תפיסות דמוקרטיות ליברליות',
    description: 'תפיסה ליברלית אינדיווידואלית, תפיסה רפובליקנית ותפיסה רב-תרבותית.',
    included_in_exam: false,
    subtopics: [
      { title: 'תפיסה ליברלית אינדיווידואלית, רפובליקנית ורב-תרבותית', included: false },
    ],
    key_terms: [],
  },
  {
    topic_id: 'ch-11-political-culture',
    chapter_number: 11,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'תרבות פוליטית דמוקרטית',
    description: 'עקרונות הסובלנות, הפלורליזם וההסכמיות כבסיס לחיים דמוקרטיים.',
    included_in_exam: true,
    subtopics: [
      { title: 'תרבות פוליטית דמוקרטית, עקרון הסובלנות, עקרון הפלורליזם, עקרון ההסכמיות', included: true },
    ],
    key_terms: CH11_KEY_TERMS,
  },
  {
    topic_id: 'ch-12-majority-rule',
    chapter_number: 12,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'עקרון הכרעת הרוב ושמירה על זכויות המיעוט',
    description: 'קבלת החלטות בהצבעת רוב והגבלת הרוב למניעת עריצות הרוב.',
    included_in_exam: true,
    subtopics: [{ title: 'עקרון הכרעת הרוב, עריצות הרוב', included: true }],
    key_terms: CH12_KEY_TERMS,
  },
  {
    topic_id: 'ch-13-human-rights',
    chapter_number: 13,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'זכויות האדם והאזרח',
    description: 'חירות ושוויון כערכי יסוד, זכויות טבעיות בסיסיות והבחנה בין אפליה, הבחנה והעדפה מתקנת.',
    included_in_exam: true,
    subtopics: [
      { title: 'חירות ושוויון כערכי יסוד', included: true },
      { title: 'רעיון הזכויות הטבעיות', included: true },
      {
        title: 'זכויות טבעיות בסיסיות: חיים וביטחון, קניין, הליך הוגן, חירות ונגזרותיה, שוויון (אפליה, הבחנה, העדפה מתקנת), כבוד ונגזרותיה',
        included: true,
      },
      { title: 'זכויות חברתיות וכלכליות (קיום בכבוד, בריאות, דיור, חינוך, עובדים)', included: false },
    ],
    key_terms: CH13_KEY_TERMS,
  },
  {
    topic_id: 'ch-14-political-rights',
    chapter_number: 14,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'זכויות פוליטיות / זכויות אזרח',
    description: 'הזכות לבחור ולהיבחר, חופש ההפגנה והמחאה וחופש ההתאגדות הפוליטית.',
    included_in_exam: true,
    subtopics: [
      { title: 'הזכות לבחור ולהיבחר, חופש ההפגנה והמחאה, חופש ההתאגדות הפוליטית', included: true },
    ],
    key_terms: CH14_KEY_TERMS,
  },
  {
    topic_id: 'ch-15-group-rights',
    chapter_number: 15,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'זכויות קבוצתיות',
    description: 'דוגמאות לזכויות קבוצה: הזכות לשפה, הזכות לקיום מצוות הדת וחופש הפולחן.',
    included_in_exam: true,
    subtopics: [
      { title: 'דוגמאות לזכויות קבוצה: הזכות לשפה, הזכות לקיום מצוות הדת וחופש הפולחן', included: true },
    ],
    key_terms: CH15_KEY_TERMS,
  },
  {
    topic_id: 'ch-16-duties-and-clashes',
    chapter_number: 16,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'חובות האדם כאדם וכאזרח והתנגשות זכויות',
    description: 'חובות מוסריות ואזרחיות, זכויות מתנגשות והקשר בין חובות לזכויות.',
    included_in_exam: true,
    subtopics: [
      { title: 'חובות האדם כאדם וכאזרח, זכויות מתנגשות, הקשר בין חובות לזכויות', included: true },
    ],
    key_terms: CH16_KEY_TERMS,
  },
  {
    topic_id: 'ch-17-socio-economic-approaches',
    chapter_number: 17,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'גישות כלכליות-חברתיות במדינה הדמוקרטית',
    description: 'הרצף בין הגישה הליברלית (שוק חופשי) לגישה הסוציאל-דמוקרטית (מדינת רווחה).',
    included_in_exam: true,
    subtopics: [{ title: 'הרצף בין הגישה הליברלית לגישה הסוציאל-דמוקרטית', included: true }],
    key_terms: CH17_KEY_TERMS,
  },
  {
    topic_id: 'ch-18-globalization',
    chapter_number: 18,
    unit_id: 'democracy_rights',
    unit_title: 'חלק ג׳: המשטר הדמוקרטי, זכויות אדם וחובות',
    title: 'גלובליזציה',
    description: 'נושא הגלובליזציה והשפעותיה (לא נכלל בבחינה בשאלון 34281).',
    included_in_exam: false,
    subtopics: [{ title: 'גלובליזציה', included: false }],
    key_terms: [],
  },
  {
    topic_id: 'ch-19-limitation-of-power',
    chapter_number: 19,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'עקרון הגבלת השלטון',
    description: 'הפרדת רשויות, מנגנוני פיקוח מוסדיים ומנגנוני פיקוח חוץ-מוסדיים.',
    included_in_exam: true,
    subtopics: [
      { title: 'עקרון הגבלת השלטון ועקרון הפרדת רשויות', included: true },
      { title: 'חוקה (חוקה פורמלית ומטריאלית)', included: false },
      { title: 'מנגנוני פיקוח מוסדיים ומנגנוני פיקוח חוץ-מוסדיים', included: true },
    ],
    key_terms: CH19_KEY_TERMS,
  },
  {
    topic_id: 'ch-20-rule-of-law',
    chapter_number: 20,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'עקרון שלטון החוק',
    description: 'שלטון החוק במובנו הפורמלי והמהותי, עבריינות פלילית ושלטונית, פקודה בלתי חוקית ובלתי חוקית בעליל.',
    included_in_exam: true,
    subtopics: [
      {
        title: 'עקרון שלטון החוק, סוגי עבריינות (פלילית רגילה, שלטונית אישית וציבורית), פקודה בלתי חוקית ובלתי חוקית בעליל',
        included: true,
      },
      { title: 'עבריינות פוליטית/אידיאולוגית וסירוב מטעמי מצפון', included: false },
    ],
    key_terms: CH20_KEY_TERMS,
  },
  {
    topic_id: 'ch-21-defensive-democracy',
    chapter_number: 21,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'דמוקרטיה מתגוננת',
    description: 'זכות הדמוקרטיה להגן על עצמה מפני איומים על שיטת המשטר ועל אופייה היהודי והדמוקרטי של ישראל.',
    included_in_exam: true,
    subtopics: [{ title: 'דמוקרטיה מתגוננת', included: true }],
    key_terms: CH21_KEY_TERMS,
  },
  {
    topic_id: 'ch-22-security-and-democracy',
    chapter_number: 22,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'ביטחון ודמוקרטיה',
    description: 'חקיקת חירום ומעצר מנהלי והמתח שבינם לבין שמירה על זכויות האדם.',
    included_in_exam: true,
    subtopics: [{ title: 'זכות המדינה להגן על עצמה ואזרחיה – חקיקת חירום, מעצר מנהלי', included: true }],
    key_terms: CH22_KEY_TERMS,
  },
  {
    topic_id: 'ch-23-constitutional-foundations',
    chapter_number: 23,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'יסודות חוקתיים',
    description: 'מעמד חוקי היסוד, חוק יסוד: כבוד האדם וחירותו, חוק יסוד: הלאום וחוק השבות.',
    included_in_exam: true,
    subtopics: [
      { title: 'המעמד המשפטי של מגילת העצמאות', included: false },
      { title: 'חוקי היסוד: מעמד, תוכן, צורה וייחוד חוק יסוד: כבוד האדם וחירותו', included: true },
      { title: 'חוק יסוד: חופש העיסוק', included: false },
      { title: 'ייחוד חוק יסוד: ישראל – מדינת הלאום של העם היהודי, וחוק השבות', included: true },
      { title: 'חוק האזרחות', included: false },
    ],
    key_terms: CH23_KEY_TERMS,
  },
  {
    topic_id: 'ch-24-constitutional-revolution',
    chapter_number: 24,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'מהפכה חוקתית',
    description: 'המהפכה החוקתית והוויכוח הציבורי והמשפטי על סמכויות בג"ץ לפסול חוקים.',
    included_in_exam: true,
    subtopics: [{ title: 'המהפכה החוקתית והוויכוח על סמכויות בג"ץ', included: true }],
    key_terms: CH24_KEY_TERMS,
  },
  {
    topic_id: 'ch-25-legislative-branch',
    chapter_number: 25,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'הרשות המחוקקת (הכנסת)',
    description: 'עבודת הכנסת (קואליציה, אופוזיציה, מליאה וועדות) ותפקידי הכנסת.',
    included_in_exam: true,
    subtopics: [
      { title: 'עבודת הכנסת (קואליציה, אופוזיציה, מליאה, ועדות) ותפקידי הכנסת', included: true },
      { title: 'חקיקה ראשית: תהליך חקיקה', included: false },
    ],
    key_terms: CH25_KEY_TERMS,
  },
  {
    topic_id: 'ch-26-executive-branch',
    chapter_number: 26,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'הרשות המבצעת (הממשלה)',
    description: 'תפקידי הממשלה, חקיקת משנה, סמכות שיורית, תקנות שעת חירום ואחריות משותפת ומיניסטריאלית.',
    included_in_exam: true,
    subtopics: [
      {
        title: 'תפקידי הממשלה: מדיניות וביצוע, תקנות (חקיקת משנה), סמכות שיורית, תקנות שעת חירום, אחריות משותפת ומיניסטריאלית',
        included: true,
      },
    ],
    key_terms: CH26_KEY_TERMS,
  },
  {
    topic_id: 'ch-27-judicial-branch',
    chapter_number: 27,
    unit_id: 'regime_institutions',
    unit_title: 'חלק ד׳: עקרונות המשטר, יסודות חוקתיים ורשויות השלטון',
    title: 'הרשות השופטת ובג"ץ',
    description: 'אי-תלות הרשות השופטת, בג"ץ, ביקורת שיפוטית ואקטיביזם שיפוטי.',
    included_in_exam: true,
    subtopics: [
      { title: 'אי-תלותה ועצמאותה של הרשות השופטת בישראל', included: true },
      { title: 'סוגי המשפט: משפט פלילי, משפט אזרחי', included: false },
      { title: 'בג"ץ, ביקורת שיפוטית, אקטיביזם שיפוטי', included: true },
    ],
    key_terms: CH27_KEY_TERMS,
  },
  {
    topic_id: 'ch-28-cluster-jewish-world',
    chapter_number: 28,
    unit_id: 'elective_clusters',
    unit_title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    title: 'אשכול העולם היהודי',
    description: 'זהות יהודי התפוצות והשסע הדתי בישראל: קבוצות, הגורמים לשסע ואתגר החיים המשותפים.',
    included_in_exam: true,
    is_elective_cluster: true,
    subtopics: [
      {
        title: 'זהות אזרחית, זהות לאומית, זהות דתית · דילמות שאיתן הקהילות מתמודדות: 1. רכיבי הזהות של יהודי התפוצות',
        included: true,
      },
      {
        title: 'הגדרה הלכתית, הגדרה עצמית, הגדרה משפטית · 2. מגמות ודמוגרפיה של העם היהודי בעולם',
        included: false,
      },
      {
        title: 'זרמים דתיים ואורתודוקסיים: אורתודוקסים, קונסרבטיבים, רפורמים · שאלת "מיהו יהודי?"',
        included: false,
      },
      { title: 'השסע הדתי', included: true },
      { title: 'תיאור הקבוצות השונות: חרדים, דתיים, מסורתיים, חילוניים', included: true },
      {
        title:
          'הגורמים לשסע: הוויכוח על גיוס בחורי ישיבות, הוויכוח על המעמד האישי בישראל (נישואין וגירושין), הוויכוח על הכרה בזרמים בישראל (כולל הוויכוח על הגיור), הוויכוח על צביון השבת במרחב הציבורי, הוויכוח על חקיקה דתית',
        included: true,
      },
      {
        title: 'אתגר החיים המשותפים: הסדרים מקומיים, אוטונומיה חינוכית, אומנות והתארגנויות חברתיות',
        included: true,
      },
    ],
    key_terms: CH28_KEY_TERMS,
  },
  {
    topic_id: 'ch-29-cluster-media-politics',
    chapter_number: 29,
    unit_id: 'elective_clusters',
    unit_title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    title: 'אשכול תקשורת ופוליטיקה בישראל',
    description: 'חופש הביטוי וזכות הציבור לדעת, תיווך התקשורת, יחסי הגומלין עם השלטון וצינורות מידע פתוחים.',
    included_in_exam: true,
    is_elective_cluster: true,
    subtopics: [
      { title: 'התנגשות בין חופש הביטוי וזכות הציבור לדעת ובין זכויות אחרות', included: true },
      { title: 'אמצעי התקשורת כמתווכים בין השלטון לאזרחים', included: true },
      { title: 'יחסי הגומלין בין אמצעי התקשורת לשלטון', included: true },
      {
        title: 'אמצעים המאפשרים / השומרים על העצמאות של התקשורת: תקשורת גלובלית, מעורבות בית המשפט',
        included: false,
      },
      { title: 'קביעת סדר יום, הבניית המציאות', included: false },
      { title: 'צינורות מידע פתוחים', included: true },
    ],
    key_terms: CH29_KEY_TERMS,
  },
  {
    topic_id: 'ch-30-cluster-elections-parties',
    chapter_number: 30,
    unit_id: 'elective_clusters',
    unit_title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    title: 'אשכול שיטת הבחירות ומפלגות',
    description: 'שיטת ממשל, שיטות בחירות, אחוז החסימה, גיבוש רשימות מועמדים ותהליך כינון ממשלה קואליציונית.',
    included_in_exam: true,
    is_elective_cluster: true,
    subtopics: [
      {
        title:
          'שיטת ממשל: פרלמנטרי, נשיאותי, מעורב, יתרונות של כל אחת מן השיטות · שיטות הבחירות: רובית – אישית – אזורית (כולל השוואה לשיטה היחסית-רשימתית-ארצית), יתרונות וחסרונות של שתי השיטות, אחוז החסימה, מערכת דו-מפלגתית ורב-מפלגתית',
        included: true,
      },
      {
        title:
          'מפת המפלגות: האידאולוגיה בתחומי רצף חוץ וביטחון, רצף כלכלי-חברתי, רצף דת ומדינה, רצף בזהותה היהודית של המדינה',
        included: false,
      },
      {
        title:
          'שיטות לגיבוש רשימת מועמדים: האידאולוגיה והפרגמטיזם במפלגות השונות · מנהיג, גוף בוחר, פריימריז – כולל יתרונות וחסרונות',
        included: true,
      },
      {
        title:
          'תהליך כינון ממשלה והקשיים בהרכבת ממשלה, סוגי ממשלות קואליציוניות: ממשלה קואליציונית, קואליציה צרה, קואליציה רחבה, ממשלת אחדות לאומית, קואליציית מיעוט',
        included: true,
      },
    ],
    key_terms: CH30_KEY_TERMS,
  },
  {
    topic_id: 'ch-31-cluster-citizen-oversight',
    chapter_number: 31,
    unit_id: 'elective_clusters',
    unit_title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    title: 'אשכול מעורבות אזרחים ופיקוח על רשויות השלטון',
    description: 'מעורבות פוליטית של האזרחים ומנגנוני פיקוח וביקורת של רשויות השלטון.',
    included_in_exam: true,
    is_elective_cluster: true,
    subtopics: [
      {
        title: 'מעורבות פוליטית של האזרחים: קבוצות אינטרס/לחץ, ארגונים חוץ-ממשלתיים',
        included: true,
      },
      {
        title:
          'פיקוח וביקורת של רשויות השלטון: מבקר המדינה – תפקידים ודרכי פעולה, נציב תלונות הציבור, ועדת חקירה ממלכתית, ועדת חקירה פרלמנטרית, היועץ המשפטי לממשלה – תפקידים ודרכי פעולה, הגישות ביחס לסמכויות היועץ המשפטי, תקשורת',
        included: true,
      },
    ],
    key_terms: CH31_KEY_TERMS,
  },
  {
    topic_id: 'ch-32-cluster-local-government',
    chapter_number: 32,
    unit_id: 'elective_clusters',
    unit_title: 'חלק ה׳: אשכולות לבחירה והעמקה (נדרש אשכול אחד)',
    title: 'אשכול רשויות מקומיות',
    description: 'תפקידים וסמכויות הרשות המקומית, מקורות הכנסה, מבנה הרשויות המקומיות ושיטת הבחירות לרשות מקומית.',
    included_in_exam: true,
    is_elective_cluster: true,
    subtopics: [
      {
        title:
          'תפקידים/סמכויות הרשות המקומית: חלוקת תפקידים והסמכויות בין השלטון המרכזי למקומי, מקורות ההכנסה של הרשות המקומית, מנגנוני פיקוח וביקורת על הרשות המקומית, קשיים בניהול הרשויות המקומיות, ועדה קרואה',
        included: true,
      },
      {
        title:
          'מודל השליטה מן המרכז (כולל יתרונות וביטויים), מודל האוטונומיה המקומית (כולל יתרונות וביטויים)',
        included: false,
      },
      {
        title:
          'מבנה הרשויות המקומיות: תפקידי ראש מועצה וסמכויותיו, תפקידי מועצת הרשות וסמכויותיה, מרכז השלטון המקומי',
        included: true,
      },
      {
        title:
          'שיטת הבחירות לרשות מקומית: בחירות לרשות המקומית, בחירת ראש הרשות, בחירת מועצת הרשות',
        included: true,
      },
    ],
    key_terms: CH32_KEY_TERMS,
  },
];
