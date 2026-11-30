import { getTodayDateString } from './formatters';

const KEYWORDS_TO_CATEGORY = [
  {
    category: 'Food & Mess',
    keywords: ['zomato', 'swiggy', 'canteen', 'mess', 'chai', 'tea', 'coffee', 'snack', 'dhaba', 'restaurant', 'pizza', 'burger', 'bakery', 'food', 'dining', 'cafe', 'sharma canteen', 'ccd']
  },
  {
    category: 'Transport',
    keywords: ['metro', 'bus', 'uber', 'ola', 'rapido', 'auto', 'petrol', 'fuel', 'irctc', 'railway', 'transit', 'toll', 'dmrc', 'bmrc']
  },
  {
    category: 'Academics',
    keywords: ['xerox', 'print', 'printout', 'book', 'stationery', 'library', 'exam', 'fee', 'college', 'notes', 'coaching', 'pen', 'copy', 'binding']
  },
  {
    category: 'Utilities',
    keywords: ['recharge', 'wifi', 'broadband', 'airtel', 'jio', 'vi', 'vodafone', 'electricity', 'laundry', 'water', 'bill', 'mobile']
  },
  {
    category: 'Leisure',
    keywords: ['movie', 'cinema', 'pvr', 'inox', 'netflix', 'spotify', 'game', 'steam', 'outing', 'pubg', 'concert', 'match']
  }
];

export const autoDetectCategory = (text) => {
  const lower = text.toLowerCase();
  for (const item of KEYWORDS_TO_CATEGORY) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.category;
    }
  }
  return 'Other';
};

export const parseUpiReceiptText = (rawText) => {
  if (!rawText || typeof rawText !== 'string') return null;

  const text = rawText.trim();
  if (!text) return null;

  // 1. Extract Amount
  // Matches: ₹ 240, ₹240.50, Rs 240, Rs. 240, INR 240, paid 240, debited 240
  let amount = null;
  const amountPatterns = [
    /(?:₹|Rs\.?|INR)\s*([0-9]+(?:,[0-9]+)*(?:\.[0-9]{1,2})?)/i,
    /(?:paid|debited|sent|transferred)\s+(?:₹|Rs\.?|INR)?\s*([0-9]+(?:,[0-9]+)*(?:\.[0-9]{1,2})?)/i,
    /([0-9]+(?:\.[0-9]{1,2})?)\s*(?:INR|Rs|rupees)/i
  ];

  for (const pattern of amountPatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const cleanNum = parseFloat(match[1].replace(/,/g, ''));
      if (!isNaN(cleanNum) && cleanNum > 0) {
        amount = cleanNum;
        break;
      }
    }
  }

  // 2. Extract Merchant / Receiver Name
  // e.g. "Paid ₹150 to Sharma Canteen via Google Pay UPI"
  // "Sent Rs. 300 to Metro Card Recharge using GPay"
  let merchant = 'Google Pay UPI Expense';
  const merchantPatterns = [
    /(?:paid|sent|transferred)\s+(?:₹|Rs\.?|INR)?\s*[0-9,.]*\s+to\s+([^,.\n]+?)(?:\s+(?:via|using|on|through|ref|upi|with|at)|\.|$)/i,
    /(?:for|at)\s+([^,.\n]+?)(?:\s+(?:via|using|on|through|ref|upi|with)|\.|$)/i,
    /(?:to|towards)\s+([^,.\n]+?)(?:\s+(?:via|using|on|through|ref|upi|with)|\.|$)/i
  ];

  for (const pattern of merchantPatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const cleaned = match[1]
        .replace(/Google Pay|GPay|UPI|PhonePe|Paytm/gi, '')
        .trim();
      if (cleaned.length >= 2) {
        merchant = cleaned;
        break;
      }
    }
  }

  // 3. Extract Category
  const category = autoDetectCategory(`${merchant} ${text}`);

  // 4. Extract UPI Ref number if present
  const refMatch = text.match(/(?:UPI Ref|Ref No|Txn ID|UTR)[:\s]+([0-9A-Za-z]+)/i);
  const ref = refMatch ? refMatch[1] : null;

  return {
    amount: amount || 0,
    title: merchant,
    category,
    date: getTodayDateString(),
    ref,
    rawText: text
  };
};
