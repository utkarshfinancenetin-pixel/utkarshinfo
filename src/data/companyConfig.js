/**
 * Centralized Verified Entity, MSME, RBI Compliance & Contact Configuration
 * for Utkarsh Finance Service (brand: Utkarsh Finance).
 */

export const COMPANY_CONFIG = {
  brandName: "Utkarsh Finance",
  legalEntityName: "Utkarsh Finance Service",
  organisationType: "Proprietary Enterprise",
  taglineHindi: "आपकी उम्मीद का फाइनेंस",
  taglineEnglish: "Aapki Umeed Ka Finance",

  // Official MSME / Udyam Registration Details
  udyamNumber: "UDYAM-UP-53-0047690",
  udyamEnterpriseType: "Micro Enterprise (FY 2026-27)",
  udyamMajorActivity: "Financial Service Activities (NIC 64300)",
  udyamRegDate: "17 Dec 2026",
  incorporationDate: "15 Nov 2026",

  // Official Inquiry & Support Contact Details
  phoneDisplay: "+91 8273078351",
  phoneRaw: "8273078351",
  phoneTel: "tel:+918273078351",
  email: "support@utkarshfinance.net",
  emailMailto: "mailto:support@utkarshfinance.net",
  websiteDomain: "www.utkarshfinance.info",
  workingHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",

  // Registered & Operational Addresses
  registeredOffice: {
    label: "Registered Head Office (Mainpuri)",
    line1: "646, South Chhapatti, Dr. Ambedkar Library",
    line2: "Mainpuri, Uttar Pradesh - 205001",
    full: "646, South Chhapatti, Dr. Ambedkar Library, Mainpuri, Uttar Pradesh - 205001",
  },
  branchOffice: {
    label: "Operations & Support Office (Ahmedabad)",
    line1: "11/27, Rudraksh Complex, Complex Road",
    line2: "Maninagar, Ahmedabad, Gujarat - 380008",
    full: "11/27, Rudraksh Complex, Complex Road, Maninagar, Ahmedabad, Gujarat - 380008",
  },

  // Grievance Redressal Officer (as per RBI Fair Practices & IT Rules)
  grievanceOfficer: {
    name: "Prateek Sagar",
    designation: "Proprietor & Nodal Grievance Redressal Officer",
    email: "support@utkarshfinance.net",
    phoneDisplay: "+91 8273078351",
    phoneTel: "tel:+918273078351",
    acknowledgementTat: "Within 24–48 business hours",
    resolutionTat: "Within 15–30 days from receipt of complaint",
    rbiCmsPortal: "https://cms.rbi.org.in",
    rbiSachetPortal: "https://sachet.rbi.org.in",
  },

  // Credit Score & Underwriting Policy
  creditPolicy: {
    minimumCibilScore: "650+",
    shortSummary:
      "Mandatory KYC, verifiable income, and a minimum CIBIL / credit bureau score of 650+ are required. Loans are NOT offered for low or defaulted CIBIL profiles.",
    detailedPolicy:
      "All credit applications undergo thorough verification including KYC (PAN & Aadhaar), income/bank statement validation, and formal Credit Information Company (CIBIL / Experian / Equifax / CRIF High Mark) bureau checks. Utkarsh Finance does NOT provide loans on low, severely delinquent, written-off, or defaulted CIBIL scores, nor do we claim guaranteed or instant credit approvals.",
  },

  // Meta Ads & RBI Representative Cost Disclosure
  representativeDisclosure: {
    tenureRange: "12 Months to 360 Months (Product Dependent; Minimum 12 Months)",
    interestRateRange: "8.50% to 24.00% p.a. (Reducing Balance)",
    aprRange: "8.83% to 26.50% Annual Percentage Rate (APR)",
    processingFeeRange: "0.50% to 2.50% of loan amount + 18% GST (deducted only upon sanction, never collected in advance)",
  },

  // General Representative Example (MSME / Business Loan Benchmark)
  generalExample: {
    product: "MSME / Business Loan (Representative Illustration)",
    principal: "₹5,00,000",
    tenure: "36 Months",
    interestRate: "12.50% p.a. (Reducing Balance)",
    processingFee: "₹10,000 (2.00%) + ₹1,800 (18% GST) = ₹11,800",
    monthlyEmi: "₹16,727",
    totalInterest: "₹1,02,172",
    totalRepayment: "₹6,02,172",
    totalCostInclFees: "₹6,13,972",
    indicativeApr: "14.17% p.a.",
  },
};
