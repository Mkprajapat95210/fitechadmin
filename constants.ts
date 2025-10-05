import { LoanCategory, LoanOption, AppliedLoan, WalletTransaction, PromoCard } from './types';
import {
  HorizonBankLogo,
  UnityTrustLogo,
  CapitalCrestLogo,
  ShoppingBagIcon,
  ReceiptRefundIcon,
} from './components/Icons';

export const LOAN_CATEGORIES_DATA: LoanCategory[] = [
  { id: 1, name: 'Personal Loan', icon: 'PersonalLoanIcon', tagline: 'Your personal goals, funded. Quick, easy, and tailored for you.' },
  { id: 2, name: 'Home Loan', icon: 'HomeLoanIcon', tagline: 'Unlock the door to your dream home with our competitive rates.' },
  { id: 3, name: 'Car Loan', icon: 'CarLoanIcon', tagline: 'Get behind the wheel faster with our flexible car financing options.' },
  { id: 4, name: 'Business Loan', icon: 'BusinessLoanIcon', tagline: 'Fuel your business growth and reach new heights with our support.' },
  { id: 5, name: 'Micro Loan', icon: 'MicroLoanIcon', tagline: 'Small loans for big dreams. Get the boost you need, today.' },
  { id: 6, name: 'Education Loan', icon: 'EducationLoanIcon', tagline: 'Invest in your future. We make funding your education simple.' },
  { id: 7, name: 'Mortgage Loan', icon: 'MortgageLoanIcon', tagline: 'Smart mortgage solutions to secure your valuable property.' },
  { id: 8, name: 'Loan against FD', icon: 'LoanAgainstFDIcon', tagline: 'Leverage your savings. Get instant cash against your fixed deposits.' },
  { id: 9, name: 'Loan on Property', icon: 'LoanOnPropertyIcon', tagline: 'Monetize your property assets without selling them.' },
  { id: 10, name: 'Emergency Loans', icon: 'EmergencyLoanIcon', tagline: 'When life happens unexpectedly, we\'re here to help you financially.' },
  { id: 11, name: 'Secured Loans', icon: 'SecuredLoanIcon', tagline: 'Get higher loan amounts at lower interest by backing it with an asset.' },
  { id: 12, name: 'Travel Loans', icon: 'TravelLoanIcon', tagline: 'Don\'t just dream about it. Pack your bags and fund your next adventure.' },
];

export const LOAN_OPTIONS_DATA: Record<number, LoanOption[]> = {
  1: [
    { 
      id: 101, name: 'Flexi Personal Loan', interestRate: '10.5%', maxTenure: '5 Years', processingFee: '1%', highlight: 'Instant Approval', color: 'indigo', isFeatured: true, image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'A flexible loan option with minimal documentation and quick disbursal, perfect for weddings, vacations, or any personal need. No restrictions on end-use.',
      eligibility: ['Salaried individuals aged 21-60', 'Minimum monthly income of ₹25,000', 'Good credit score (700+)'],
      documents: ['PAN Card', 'Aadhaar Card', 'Last 3 months salary slips', 'Bank statement (6 months)']
    },
    { 
      id: 102, name: 'Salaried Personal Loan', interestRate: '9.8%', maxTenure: '7 Years', processingFee: '0.5%', highlight: 'Low Processing Fee', color: 'sky', image: 'https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'An exclusive offer for salaried employees with attractive interest rates and a longer repayment tenure. Ideal for planned large expenses.',
      eligibility: ['Confirmed employee of a reputed company', 'Age between 23 and 58', 'Minimum 2 years of work experience'],
      documents: ['PAN Card', 'Address Proof', 'Employment Certificate', 'Bank statement (1 year)']
    },
  ],
  2: [
    { 
      id: 201, name: 'Prime Home Loan', interestRate: '8.5%', maxTenure: '30 Years', processingFee: '0.5%', highlight: 'Lowest Interest', color: 'emerald', isFeatured: true, image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Our flagship home loan product with the most competitive interest rates in the market. Make your dream home a reality with flexible EMI options.',
      eligibility: ['Indian Resident, 21-65 years', 'Salaried or Self-Employed', 'Good credit history'],
      documents: ['Identity & Address Proof', 'Proof of Income', 'Property Documents (Allotment Letter, Sale Agreement)']
    },
    { 
      id: 202, name: 'Home Renovation Loan', interestRate: '9.2%', maxTenure: '15 Years', processingFee: '1%', highlight: 'Top-Up Available', color: 'amber', image: 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Upgrade your living space with our home renovation loans. Covers all costs from painting and repairs to major remodeling.',
      eligibility: ['Existing home owner', 'Clear repayment track record', 'Age: 25-60 years'],
      documents: ['KYC Documents', 'Estimate of renovation costs', 'Proof of property ownership']
    },
    { 
      id: 203, name: 'Plot Purchase Loan', interestRate: '8.9%', maxTenure: '20 Years', processingFee: '0.75%', highlight: 'Quick Disbursal', color: 'rose', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Secure the land for your future home. We provide financing for the purchase of residential plots for self-construction.',
      eligibility: ['Salaried or self-employed individuals', 'Age: 21-65 years', 'Good credit score'],
      documents: ['KYC Documents', 'Income Proof', 'Plot documents (Title deed, etc.)']
    },
  ],
  3: [
    { 
      id: 301, name: 'New Car Loan', interestRate: '9.0%', maxTenure: '7 Years', processingFee: 'Up to 1%', highlight: '100% On-Road Price', color: 'indigo', image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Drive home your brand new car with our hassle-free loan process. We finance up to 100% of the on-road price for select models.',
      eligibility: ['Age: 21-65 years', 'Minimum annual income of ₹4,00,000', 'Stable employment for at least 1 year'],
      documents: ['ID Proof (Aadhaar, Passport)', 'Address Proof', 'Income Proof', 'Proforma Invoice from Dealer']
    },
    { 
      id: 302, name: 'Used Car Loan', interestRate: '11.5%', maxTenure: '5 Years', processingFee: '1.5%', highlight: 'Easy Documentation', color: 'sky', isFeatured: true, image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Get financing for pre-owned cars at attractive interest rates. We ensure a smooth process with minimal paperwork.',
      eligibility: ['Age: 21-70 years', 'Good credit history', 'Car should not be older than 5 years'],
      documents: ['KYC Documents', 'Income Proof', 'RC copy of the vehicle', 'Valuation report']
    },
  ],
  4: [
    { 
      id: 401, name: 'SME Business Loan', interestRate: '12%', maxTenure: '10 Years', processingFee: '1.25%', highlight: 'Working Capital', color: 'emerald', image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Tailored financial solutions for Small and Medium Enterprises. Use it for business expansion, working capital, or equipment purchase.',
      eligibility: ['Business with minimum 3 years of operation', 'Profitable for the last 2 years', 'Minimum annual turnover of ₹15,00,000'],
      documents: ['Business Registration Proof', 'GST Returns', 'Bank statements (1 year)', 'Audited financials']
    },
    { 
      id: 402, name: 'Startup Funding Loan', interestRate: '14%', maxTenure: '8 Years', processingFee: '2%', highlight: 'For New Ventures', color: 'amber', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Fuel your innovative ideas with our startup loans. We support new businesses with a strong vision and a viable business plan.',
      eligibility: ['Registered as Private Ltd. or Partnership', 'Innovative business model', 'Promoter contribution required'],
      documents: ['Detailed Business Plan', 'Promoter KYC', 'Company Registration documents', 'Projected financials']
    },
  ],
  5: [
    { 
      id: 501, name: 'Small Ticket Loan', interestRate: '1.5% p.m.', maxTenure: '24 Months', processingFee: '2%', highlight: 'Digital Process', color: 'rose', image: 'https://images.pexels.com/photos/6457544/pexels-photo-6457544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Quick and easy micro-loans for your immediate needs. The entire process is digital, from application to disbursal.',
      eligibility: ['Age: 18+', 'Must have a bank account', 'Regular source of income'],
      documents: ['PAN Card', 'Aadhaar Card', 'Selfie']
    },
    { 
      id: 502, name: 'Artisan Credit', interestRate: '1.2% p.m.', maxTenure: '36 Months', processingFee: '1.5%', highlight: 'For Craftsmen', color: 'indigo', image: 'https://images.pexels.com/photos/159519/pottery-artisan-craft-ceramics-159519.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Special credit line for artisans and craftsmen to purchase raw materials and tools, helping them grow their trade.',
      eligibility: ['Registered artisan/craftsman', 'Member of a self-help group (preferred)', 'Age: 21-60 years'],
      documents: ['Artisan Card', 'KYC Documents', 'Proof of business']
    },
  ],
  6: [
    { 
      id: 601, name: 'Domestic Education Loan', interestRate: '10.2%', maxTenure: '15 Years', processingFee: 'Nil', highlight: 'No Processing Fee', color: 'sky', image: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Finance your higher education in India with our student-friendly loans. Covers tuition fees, accommodation, and other expenses.',
      eligibility: ['Indian citizen', 'Secured admission in a recognized institution', 'Co-applicant required'],
      documents: ['Admission Letter', 'Fee Structure', 'Academic Records', 'Co-applicant KYC & Income Proof']
    },
    { 
      id: 602, name: 'Study Abroad Loan', interestRate: '11.1%', maxTenure: '20 Years', processingFee: '0.5%', highlight: 'Covers Living Costs', color: 'emerald', image: 'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Chase your dream of studying abroad. We provide comprehensive loan solutions covering tuition, travel, and living expenses.',
      eligibility: ['Secured admission in a foreign university', 'Co-applicant with stable income', 'Valid Passport and Visa'],
      documents: ['Admission Letter (I-20/CAS)', 'GRE/GMAT/IELTS Scorecard', 'Academic Transcripts', 'Co-applicant financials']
    },
  ],
  7: [
    { 
      id: 701, name: 'Residential Mortgage', interestRate: '9.5%', maxTenure: '25 Years', processingFee: '1%', highlight: 'High Loan Value', color: 'amber', image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Leverage your residential property to get a high-value loan for any personal or business need. Attractive interest rates and long tenure.',
      eligibility: ['Owner of the property', 'Clear property title', 'Regular source of income'],
      documents: ['Complete Property Paper Chain', 'Income Proof', 'KYC Documents', 'No Encumbrance Certificate']
    },
    { 
      id: 702, name: 'Commercial Mortgage', interestRate: '10.8%', maxTenure: '18 Years', processingFee: '1.5%', highlight: 'For Business Premises', color: 'rose', image: 'https://images.pexels.com/photos/262333/pexels-photo-262333.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Finance the purchase of your office, shop, or other commercial space with our specialized mortgage loans for businesses.',
      eligibility: ['Self-employed professionals or businesses', 'Property for commercial use', 'Good business financials'],
      documents: ['Business financials for 3 years', 'Property Documents', 'KYC of promoters/partners']
    },
  ],
  8: [
    { 
      id: 801, name: 'Loan Against Deposits', interestRate: 'FD Rate + 2%', maxTenure: 'FD Tenure', processingFee: '0.25%', highlight: 'Instant Liquidity', color: 'indigo', image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Get an instant overdraft facility against your fixed deposits. Pay interest only on the amount you use. No need to break your FD.',
      eligibility: ['Must hold a Fixed Deposit with us', 'FD should not be under lien', 'Single or joint holders'],
      documents: ['Signed Application Form', 'Original FD Receipt', 'Loan Agreement']
    },
  ],
  9: [
    { 
      id: 901, name: 'Loan on Residential Property', interestRate: '9.8%', maxTenure: '15 Years', processingFee: '1%', highlight: 'Unlock Property Value', color: 'sky', image: 'https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Get a loan against your self-occupied or rented residential property to meet your financial needs, be it business or personal.',
      eligibility: ['Property owner', 'Stable income source', 'Clear property title'],
      documents: ['KYC Documents', 'Income Proof', 'Property Title Deeds']
    },
    { 
      id: 902, name: 'Loan on Commercial Property', interestRate: '10.5%', maxTenure: '12 Years', processingFee: '1.2%', highlight: 'Expand Your Business', color: 'emerald', image: 'https://images.pexels.com/photos/288477/pexels-photo-288477.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Utilize your commercial property to get the funds required for expanding your business, renovating your premises, or any other venture.',
      eligibility: ['Owner of commercial property', 'Business with vintage of 3+ years', 'Positive cash flow'],
      documents: ['Business Proof', 'Property Ownership Documents', 'Financial Statements']
    },
  ],
  10: [
    { 
      id: 1001, name: 'Instant Cash Loan', interestRate: '18%', maxTenure: '3 Years', processingFee: '2.5%', highlight: '24/7 Disbursal', color: 'amber', isFeatured: true, image: 'https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Facing a cash crunch? Get an instant loan disbursed to your account within minutes. Perfect for unforeseen expenses.',
      eligibility: ['Age 21+', 'Minimum monthly income of ₹20,000', 'Good credit score'],
      documents: ['PAN Card', 'Aadhaar Card', 'Bank Statement']
    },
    { 
      id: 1002, name: 'Medical Emergency Loan', interestRate: '11%', maxTenure: '5 Years', processingFee: '1%', highlight: 'Priority Processing', color: 'rose', image: 'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Health emergencies require immediate attention. Our medical loans are processed on priority to ensure you get funds when you need them most.',
      eligibility: ['Proof of medical emergency (Hospital admission)', 'Co-applicant may be required', 'Indian resident'],
      documents: ['KYC of applicant and co-applicant', 'Hospital Estimate/Bills', 'Income Proof']
    },
  ],
  11: [
    { 
      id: 1101, name: 'Loan Against Securities', interestRate: '10%', maxTenure: 'On Demand', processingFee: '0.5%', highlight: 'Use Your Portfolio', color: 'indigo', image: 'https://images.pexels.com/photos/6801642/pexels-photo-6801642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Don\'t sell your shares or mutual funds. Get an overdraft against your investment portfolio to meet your liquidity needs.',
      eligibility: ['Must have a Demat account', 'Approved securities in portfolio', 'Minimum portfolio value may apply'],
      documents: ['Demat Account Statement', 'Pledge Request Form', 'KYC Documents']
    },
    { 
      id: 1102, name: 'Gold Loan', interestRate: '9.9%', maxTenure: '3 Years', processingFee: '0.75%', highlight: 'Instant Cash for Gold', color: 'sky', isFeatured: true, image: 'https://images.pexels.com/photos/2793442/pexels-photo-2793442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Get instant cash by pledging your gold ornaments. We offer high loan-to-value with complete safety and security for your assets.',
      eligibility: ['Age 18+', 'Must own gold ornaments', 'Purity of gold should be 18 carats or more'],
      documents: ['ID Proof', 'Address Proof', 'Photograph']
    },
  ],
  12: [
    { 
      id: 1201, name: 'Holiday Package Loan', interestRate: '13%', maxTenure: '4 Years', processingFee: '1.5%', highlight: 'Fund Your Vacation', color: 'emerald', image: 'https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'Your dream vacation is just a loan away. Finance your entire trip, from flights and hotels to activities, with our easy travel loans.',
      eligibility: ['Salaried or Self-Employed', 'Minimum income of ₹30,000 per month', 'Good credit history'],
      documents: ['KYC Documents', 'Income Proof', 'Travel Itinerary/Bookings']
    },
    { 
      id: 1202, name: 'Travel Advance Loan', interestRate: '12.5%', maxTenure: '3 Years', processingFee: '1%', highlight: 'For Flights & Hotels', color: 'amber', image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      description: 'A quick personal loan to cover your immediate travel booking expenses. Plan your trip now and pay later in easy EMIs.',
      eligibility: ['Age: 21-58 years', 'Stable employment', 'Valid passport for international travel'],
      documents: ['PAN Card', 'Salary Slips', 'Bank Statement']
    },
  ],
};

export const APPLIED_LOANS: AppliedLoan[] = [
    { 
      id: 1, 
      loanOptionId: 101,
      applicantName: 'John Doe', 
      dob: '1990-05-15',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      employmentType: 'Salaried',
      monthlyIncome: '₹ 80,000',
      bankName: 'Horizon Bank', 
      bankLogo: HorizonBankLogo, 
      amount: '₹ 1,00,000', 
      interest: '10.50%', 
      tenure: '60 month', 
      emi: '₹ 2,149', 
      status: 'Pending',
      isAutopayEnabled: false,
      emiSchedule: [
        { date: '05 Sep 2024', amount: '₹ 2,149', status: 'Upcoming' },
        { date: '05 Aug 2024', amount: '₹ 2,149', status: 'Upcoming' },
        { date: '05 Jul 2024', amount: '₹ 2,149', status: 'Paid' },
        { date: '05 Jun 2024', amount: '₹ 2,149', status: 'Paid' },
      ],
      submittedDocuments: [
        { name: 'PAN Card', url: '#' },
        { name: 'Aadhaar Card', url: '#' },
        { name: 'Salary Slips (3 months)', url: '#' },
        { name: 'Bank Statement (6 months)', url: '#' },
      ]
    },
    { 
      id: 2, 
      loanOptionId: 302,
      applicantName: 'Jane Smith', 
      dob: '1985-11-20',
      email: 'jane.smith@example.com',
      phone: '+91 91234 56789',
      employmentType: 'Self-Employed',
      monthlyIncome: '₹ 1,50,000',
      bankName: 'Unity Trust', 
      bankLogo: UnityTrustLogo, 
      amount: '₹ 50,000', 
      interest: '12.50%', 
      tenure: '24 month', 
      emi: '₹ 2,365', 
      status: 'Approved',
      isAutopayEnabled: true,
      emiSchedule: [
        { date: '10 Aug 2024', amount: '₹ 2,365', status: 'Due' },
        { date: '10 Jul 2024', amount: '₹ 2,365', status: 'Paid' },
        { date: '10 Jun 2024', amount: '₹ 2,365', status: 'Paid' },
        { date: '10 May 2024', amount: '₹ 2,365', status: 'Paid' },
        { date: '10 Apr 2024', amount: '₹ 2,365', status: 'Paid' },
        { date: '10 Mar 2024', amount: '₹ 2,365', status: 'Paid' },
        { date: '10 Feb 2024', amount: '₹ 2,365', status: 'Paid' },
      ],
      submittedDocuments: [
        { name: 'KYC Documents', url: '#' },
        { name: 'Income Proof', url: '#' },
        { name: 'Vehicle RC Copy', url: '#' },
      ]
    },
    { 
      id: 3, 
      loanOptionId: 201,
      applicantName: 'Peter Jones', 
      dob: '1992-02-10',
      email: 'peter.jones@example.com',
      phone: '+91 99887 76655',
      employmentType: 'Business Owner',
      monthlyIncome: '₹ 2,50,000',
      bankName: 'Capital Crest Bank', 
      bankLogo: CapitalCrestLogo, 
      amount: '₹ 1,00,000', 
      interest: '16.00%', 
      tenure: '60 month', 
      emi: '₹ 2,431', 
      status: 'Rejected',
      isAutopayEnabled: false,
      emiSchedule: [],
      submittedDocuments: [
        { name: 'Identity & Address Proof', url: '#' },
        { name: 'Proof of Income', url: '#' },
        { name: 'Property Documents', url: '#' },
      ]
    },
];

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
    { id: 1, description: 'Shopping', amount: 2500, type: 'debit', date: '2024-07-28', icon: ShoppingBagIcon },
    { id: 2, description: 'Loan Disbursal', amount: 50000, type: 'credit', date: '2024-07-25', icon: ReceiptRefundIcon },
    { id: 3, description: 'Online Purchase', amount: 1200, type: 'debit', date: '2024-07-22', icon: ShoppingBagIcon },
    { id: 4, description: 'Cashback Received', amount: 150, type: 'credit', date: '2024-07-20', icon: ReceiptRefundIcon },
    { id: 5, description: 'Grocery Store', amount: 850, type: 'debit', date: '2024-07-18', icon: ShoppingBagIcon },
];

export const PROMO_CARDS_DATA: PromoCard[] = [
  {
    id: 1,
    title: ['Get instant', 'Loan in 5 MIN'],
    buttonText: 'Apply Now',
    bgColor: 'from-blue-700 to-indigo-800',
    imageUrl: 'https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    isActive: true,
  },
  {
    id: 2,
    title: ['Easy Repayment'],
    subtitle: 'Flexible EMI options available.',
    buttonText: 'Learn More',
    bgColor: 'from-green-500 to-emerald-600',
    imageUrl: 'https://images.pexels.com/photos/5849573/pexels-photo-5849573.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    isActive: true,
  },
  {
    id: 3,
    title: ['100% Digital Process'],
    subtitle: 'Apply from anywhere, anytime.',
    buttonText: 'Get Started',
    bgColor: 'from-purple-500 to-violet-600',
    imageUrl: 'https://images.pexels.com/photos/4386341/pexels-photo-4386341.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    isActive: true,
  }
];
