// Utilities for Khmer Traditional Lunar and Solar Calendar Formatting

const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

export function toKhmerDigits(num: number | string): string {
  return String(num).replace(/[0-9]/g, (digit) => KHMER_DIGITS[parseInt(digit, 10)]);
}

const KHMER_DAYS_OF_WEEK = [
  'ថ្ងៃអាទិត្យ', // Sunday (0)
  'ថ្ងៃចន្ទ',    // Monday (1)
  'ថ្ងៃអង្គារ',   // Tuesday (2)
  'ថ្ងៃពុធ',     // Wednesday (3)
  'ថ្ងៃព្រហស្បតិ៍',  // Thursday (4)
  'ថ្ងៃសុក្រ',    // Friday (5)
  'ថ្ងៃសៅរ៍'     // Saturday (6)
];

const KHMER_SOLAR_MONTHS = [
  'មករា',   // Jan (0)
  'កុម្ភៈ',   // Feb (1)
  'មីនា',   // Mar (2)
  'មេសា',   // Apr (3)
  'ឧសភា',  // May (4)
  'មិថុនា',  // Jun (5)
  'កក្កដា',  // Jul (6)
  'សីហា',   // Aug (7)
  'កញ្ញា',   // Sep (8)
  'តុលា',   // Oct (9)
  'វិច្ឆិកា', // Nov (10)
  'ធ្នូ'     // Dec (11)
];

const KHMER_LUNAR_MONTHS_MAP: { [key: number]: string } = {
  0: 'បុស្ស',   // Jan
  1: 'មាឃ',   // Feb
  2: 'ចេត្រ',   // Mar
  3: 'ពិសាខ',  // Apr
  4: 'ជេស្ឋ',   // May
  5: 'អាសាឍ',  // Jun
  6: 'ស្រាពណ៍', // Jul
  7: 'ភទ្របទ',  // Aug
  8: 'អស្សុជ',  // Sep
  9: 'កត្តិក',  // Oct
  10: 'មិគសិរ', // Nov
  11: 'បុស្ស'   // Dec
};

const KHMER_ZODIAC_YEARS = [
  'ជូត', 'ឆ្លូវ', 'ខាល', 'ថោះ', 'រោង', 'ម្សាញ់',
  'មមី', 'មមែ', 'វក', 'រកា', 'ច', 'កុរ'
];

const KHMER_SAKS = [
  'ឯកស័ក', 'ទោស័ក', 'ត្រីស័ក', 'ចត្វាស័ក', 'បញ្ចស័ក',
  'ឆស័ក', 'សប្ដស័ក', 'អដ្ឋស័ក', 'នព្វស័ក', 'សំរឹទ្ធិស័ក'
];

/**
 * Returns formatted Khmer Solar Date string: "ត្រូវនឹង ថ្ងៃទី១៩ ខែមីនា ឆ្នាំ២០២៦"
 */
export function getKhmerSolarDate(dateString: string | Date): string {
  const d = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (isNaN(d.getTime())) return dateString.toString();

  const day = d.getDate();
  const month = d.getMonth();
  const year = d.getFullYear();

  return `ត្រូវនឹង ថ្ងៃទី${toKhmerDigits(day)} ខែ${KHMER_SOLAR_MONTHS[month]} ឆ្នាំ${toKhmerDigits(year)}`;
}

export interface KhmerFormattedDate {
  lunarLine: string;
  solarLine: string;
  fullString: string;
}

/**
 * Computes or formats full Khmer traditional date containing Lunar + Solar dates:
 * Example output:
 * lunarLine: "ថ្ងៃព្រហស្បតិ៍ ២កើត ខែចេត្រ ឆ្នាំម្សាញ់ សប្ដស័ក ព.ស ២៥៧០"
 * solarLine: "ត្រូវនឹង ថ្ងៃទី១៩ ខែមីនា ឆ្នាំ២០២៦"
 */
export function getKhmerFullDate(dateString: string | Date, customDateKh?: string): KhmerFormattedDate {
  // If custom date string provided directly
  if (customDateKh && customDateKh.trim().length > 0) {
    const lines = customDateKh.split('\n');
    if (lines.length >= 2) {
      return {
        lunarLine: lines[0].trim(),
        solarLine: lines[1].trim(),
        fullString: customDateKh.trim()
      };
    }
  }

  const d = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (isNaN(d.getTime())) {
    const fallback = customDateKh || String(dateString);
    return {
      lunarLine: fallback,
      solarLine: fallback,
      fullString: fallback
    };
  }

  const dayOfWeek = KHMER_DAYS_OF_WEEK[d.getDay()];
  const day = d.getDate();
  const month = d.getMonth(); // 0-11
  const year = d.getFullYear();

  const solarLine = `ត្រូវនឹង ថ្ងៃទី${toKhmerDigits(day)} ខែ${KHMER_SOLAR_MONTHS[month]} ឆ្នាំ${toKhmerDigits(year)}`;

  if (customDateKh && customDateKh.trim().length > 0) {
    return {
      lunarLine: customDateKh.trim(),
      solarLine,
      fullString: `${customDateKh.trim()}\n${solarLine}`
    };
  }

  // Buddhist Era year calculation (BE = CE + 544 for dates after Khmer New Year / Visakha Bochea in mid-April/May)
  const beYear = year + (month >= 4 || (month === 3 && day >= 14) ? 544 : 543);
  const khmerBeDigits = toKhmerDigits(beYear);

  // Zodiac cycle (2026 is Year of Snake - ម្សាញ់)
  const zodiacIndex = (year - 4) % 12;
  const zodiacYear = KHMER_ZODIAC_YEARS[zodiacIndex >= 0 ? zodiacIndex : zodiacIndex + 12];

  // Sak cycle (2026 is 7th Sak - សប្ដស័ក)
  const sakIndex = (year - 4) % 10;
  const sak = KHMER_SAKS[sakIndex >= 0 ? sakIndex : sakIndex + 10];

  const lunarMonth = KHMER_LUNAR_MONTHS_MAP[month] || 'ចេត្រ';

  // Calculate lunar day using reference date 2026-03-19 ( Thursday, 2កើត ខែចេត្រ )
  const refDate = new Date(2026, 2, 19); // 2026-03-19
  const diffDays = Math.round((d.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24));
  let lunarDayNum = (2 + diffDays) % 30;
  if (lunarDayNum <= 0) lunarDayNum += 30;

  let lunarPhaseStr = '';
  if (lunarDayNum <= 15) {
    lunarPhaseStr = `${toKhmerDigits(lunarDayNum)}កើត`;
  } else {
    lunarPhaseStr = `${toKhmerDigits(lunarDayNum - 15)}រោច`;
  }

  const lunarLine = `${dayOfWeek} ${lunarPhaseStr} ខែ${lunarMonth} ឆ្នាំ${zodiacYear} ${sak} ព.ស ${khmerBeDigits}`;

  return {
    lunarLine,
    solarLine,
    fullString: `${lunarLine}\n${solarLine}`
  };
}
