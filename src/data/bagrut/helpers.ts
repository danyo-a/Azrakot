import { BagrutAnswerField } from '../../types/civics';

export function eventCitationFields(requiresQuote: boolean): BagrutAnswerField[] {
  if (requiresQuote) {
    return [
      {
        key: 'identify',
        label: 'ציינו (שם המושג / התפקיד / הפנייה / הזכות)',
        placeholder: 'ציינו במדויק את שם המושג הנדרש...',
        rows: 1,
      },
      {
        key: 'present',
        label: 'הציגו (הגדרת המושג מלימודי האזרחות)',
        placeholder: 'הגדירו והסבירו את המושג בלשון מקצועית...',
        rows: 2,
      },
      {
        key: 'quote',
        label: 'צטטו מן הקטע (משפט מדויק בין מירכאות)',
        placeholder: '"העתיקו מן הקטע משפט המוכיח כי המושג בא לידי ביטוי..."',
        rows: 2,
      },
      {
        key: 'explain',
        label: 'הסבירו (קישור בין המשפט שצוטט לבין המושג שהוצג)',
        placeholder: 'הסבירו כיצד המושג בא לידי ביטוי במשפט שציטטתם...',
        rows: 3,
      },
    ];
  }
  return [
    {
      key: 'identify',
      label: 'ציינו (שם המושג / התפקיד / הפנייה / הזכות)',
      placeholder: 'ציינו במדויק את שם המושג הנדרש...',
      rows: 1,
    },
    {
      key: 'present',
      label: 'הציגו (הגדרת המושג מלימודי האזרחות)',
      placeholder: 'הגדירו והסבירו את המושג בלשון מקצועית...',
      rows: 2,
    },
    {
      key: 'explain',
      label: 'הסבירו כיצד המושג בא לידי ביטוי בקטע',
      placeholder: 'בססו על עובדות ופרטים מתוך הקטע וקשרו להגדרה...',
      rows: 3,
    },
  ];
}

export function knowledgeFields(): BagrutAnswerField[] {
  return [
    {
      key: 'answer',
      label: 'תשובה מלאה (שניים–שלושה משפטים לפחות)',
      placeholder: 'נסחו הצגה מקצועית ומלאה לפי הסעיפים שנדרשו בשאלה...',
      rows: 4,
    },
  ];
}

export function clusterFields(
  firstLabel = '1. הצגת מושג האשכול',
  secondLabel = '2. הצגת העיקרון הדמוקרטי / הזכות',
  thirdLabel = '3. הסבר הקישור והמימוש ביניהם'
): BagrutAnswerField[] {
  return [
    {
      key: 'part1',
      label: firstLabel,
      placeholder: 'הציגו בפירוט לפי מה שלמדתם באשכול...',
      rows: 2,
    },
    {
      key: 'part2',
      label: secondLabel,
      placeholder: 'הציגו את העיקרון הדמוקרטי / הזכות שנדרשה...',
      rows: 2,
    },
    {
      key: 'part3',
      label: thirdLabel,
      placeholder: 'הסבירו כיצד המושג והעיקרון מתממשים זה בזה...',
      rows: 3,
    },
  ];
}

export function sourceTextFields(requiresQuote: boolean): BagrutAnswerField[] {
  if (requiresQuote) {
    return [
      {
        key: 'present',
        label: '1. הצגת המושג (על פי מה שלמדתם — ולא על פי הקטע)',
        placeholder: 'הגדירו את המושג / העיקרון / הזכות מידע קודם בלבד...',
        rows: 3,
      },
      {
        key: 'quote',
        label: '2. ציטוט מן הקטע (משפט אחד או יותר)',
        placeholder: '"צטטו משפט מדויק מן הקטע המתייחס למושג..."',
        rows: 2,
      },
      {
        key: 'explain',
        label: '3. הסבר על פי המשפט שציטטתם (מענה על פי הקטע)',
        placeholder: 'הסבירו כיצד המושג בא לידי ביטוי / נפגע / מיושם במשפט שצוטט...',
        rows: 3,
      },
    ];
  }
  return [
    {
      key: 'present',
      label: '1. הצגת המושג (על פי מה שלמדתם — ולא על פי הקטע)',
      placeholder: 'הגדירו את המושג / העיקרון מידע קודם בלבד...',
      rows: 3,
    },
    {
      key: 'explain',
      label: '2. הסבר על פי הקטע',
      placeholder: 'בססו והסבירו על פי הקטע כיצד המושג בא לידי ביטוי...',
      rows: 3,
    },
  ];
}

export function positionEssayFields(): BagrutAnswerField[] {
  return [
    {
      key: 'claim',
      label: 'א. טענה — הציגו את עמדתכם באופן ברור',
      placeholder: 'אני תומך/ת בהצעה ש... / אני מתנגד/ת להצעה ש...',
      rows: 2,
    },
    {
      key: 'for_claim',
      label: 'ב. הנמקת עמדתכם — ציון מושג באזרחות + הצגתו + הסבר הקישור לעמדה',
      placeholder: 'הנמקה על בסיס מושג באזרחות (ציון מושג ← הצגה ← הסבר מדוע תומך בטענה)...',
      rows: 4,
    },
    {
      key: 'counter_claim',
      label: 'ג. הנמקת העמדה המנוגדת — ציון מושג אחר + הצגתו + הסבר העמדה המנוגדת',
      placeholder: 'הנמקה לעמדה המנוגדת על בסיס מושג אחר (ציון מושג ← הצגה ← הסבר)...',
      rows: 4,
    },
  ];
}
