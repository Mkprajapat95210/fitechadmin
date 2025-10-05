import React from 'react';

export const BellIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a2 2 0 10-4 0v.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.436L2 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

export const PromoIllustration: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg width="150" height="100" viewBox="0 0 150 100" {...props}>
      <defs>
        <clipPath id="clipPath">
          <rect x="0" y="0" width="150" height="100" />
        </clipPath>
      </defs>
      <g clipPath="url(#clipPath)">
        <rect x="70" y="30" width="40" height="60" rx="5" fill="#A8B0C3" />
        <rect x="75" y="35" width="30" height="40" rx="3" fill="#D8DEE9" />
        <path d="M75 50 H 105 V 55 H 75 Z" fill="#606F8A" />
        <path d="M 72 30 Q 70 30, 70 32 L 70 90 Q 70 92, 72 92" fill="#8F9BB3"/>
        <path d="M 108 30 Q 110 30, 110 32 L 110 90 Q 110 92, 108 92" fill="#8F9BB3"/>
        <path d="M 70 32 Q 70 30, 72 30 L 108 30 Q 110 30, 110 32" fill="#8F9BB3"/>
        <circle cx="90" cy="42" r="2" fill="#606F8A" />
        
        <path d="M 45,95 C 50,80 60,85 65,95" stroke="#4A5568" fill="none" strokeWidth="2" />
        <rect x="48" y="55" width="10" height="20" fill="#3B82F6" />
        <circle cx="53" cy="50" r="5" fill="#FBBF24" />
        <rect x="115" y="60" width="10" height="25" fill="#4A5568" />
        <circle cx="120" cy="55" r="5" fill="#FBBF24" />

        <rect x="100" y="20" width="35" height="15" rx="7.5" fill="#FBBF24" />
        <text x="105" y="31" fill="#fff" fontSize="8" fontWeight="bold">APPROVED</text>

        <path d="M105,70 l20,-10 a10,10 0 0,1 10,0 l10,5" stroke="#A8B0C3" strokeWidth="3" fill="none"/>
        <circle cx="130" cy="80" r="5" fill="#F59E0B"/>
        <circle cx="135" cy="75" r="5" fill="#F59E0B"/>
        <circle cx="125" cy="75" r="5" fill="#F59E0B"/>
        <circle cx="130" cy="70" r="5" fill="#F59E0B"/>
      </g>
    </svg>
);


export const PersonalLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
    <path d="M44 34H8a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h36a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z" fill="#93c5fd"/>
    <path d="M30 18a8 8 0 0 0-16 0c0 4 8 12 8 12s8-8 8-12z" fill="#facc15"/>
    <path d="M29 18a7 7 0 0 0-14 0c0 3.5 7 10.5 7 10.5s7-7 7-10.5z" fill="#fde047"/>
    <text x="22" y="22" fontSize="12" fill="#ca8a04" fontWeight="bold">$</text>
  </svg>
);

export const HomeLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
     <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
     <path d="M32 10 l-20 16 v2 h40 v-2 z" fill="#ef4444"/>
     <rect x="18" y="30" width="8" height="10" fill="#fca5a5"/>
     <rect x="38" y="20" width="4" height="6" fill="#fca5a5"/>
  </svg>
);

export const CarLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
    <path d="M48 30 H8 l-4-8 h48 z" fill="#3b82f6"/>
    <path d="M52 22 H4 l-2-4 h52 z" fill="#60a5fa"/>
    <circle cx="12" cy="32" r="5" fill="#4b5563"/>
    <circle cx="42" cy="32" r="5" fill="#4b5563"/>
  </svg>
);

export const BusinessLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <rect x="10" y="20" width="44" height="30" rx="4" fill="#f97316"/>
    <rect x="10" y="24" width="44" height="22" fill="#fdba74"/>
    <path d="M24 20 v-4 a4 4 0 0 1 4 -4 h8 a4 4 0 0 1 4 4 v4" stroke="#f97316" strokeWidth="4" fill="none"/>
    <circle cx="42" cy="35" r="8" fill="#facc15"/>
    <text x="39" y="40" fontSize="10" fill="#ca8a04" fontWeight="bold">$</text>
  </svg>
);

export const MicroLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
    <circle cx="32" cy="22" r="10" fill="#facc15"/>
    <text x="29" y="27" fontSize="12" fill="#ca8a04" fontWeight="bold">$</text>
  </svg>
);

export const EducationLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
    <path d="M32 12 L8 24 l24 12 24-12 z" fill="#4b5563"/>
    <path d="M14 27 v10 l18 9 v-10 z" fill="#6b7280"/>
    <rect x="42" y="24" width="4" height="10" fill="#facc15"/>
  </svg>
);

export const MortgageLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M12 40h-2a4 4 0 0 1-4-4V26h20v10a4 4 0 0 1-4 4h-2" fill="#60a5fa"/>
    <path d="M52 40h2a4 4 0 0 0 4-4V26H38v10a4 4 0 0 0 4 4h2" fill="#fca5a5"/>
    <path d="M32 18 l-10 8 v1 h20 v-1 z" fill="#ef4444"/>
    <circle cx="46" cy="18" r="8" fill="#4ade80"/>
    <text x="43" y="22" fontSize="10" fill="#15803d" fontWeight="bold">$</text>
  </svg>
);

export const LoanAgainstFDIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <rect x="12" y="12" width="40" height="40" rx="4" fill="#9ca3af"/>
    <rect x="16" y="16" width="32" height="32" rx="2" fill="#e5e7eb"/>
    <circle cx="32" cy="32" r="10" fill="#d1d5db"/>
    <path d="M32 22 h8 v20 h-8 z" fill="#9ca3af"/>
    <circle cx="50" cy="14" r="8" fill="#facc15"/>
    <text x="47" y="18" fontSize="10" fill="#ca8a04" fontWeight="bold">$</text>
  </svg>
);

export const LoanOnPropertyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h20v12a8 8 0 0 1-8 8z" fill="#fca5a5"/>
    <path d="M56 36v8a8 8 0 0 1-8 8h-4v-20h20v4z" fill="#60a5fa"/>
    <path d="M42 12 l-12 10 v1 h24 v-1 z" fill="#ef4444"/>
    <rect x="12" y="12" width="14" height="6" fill="#4ade80"/>
    <rect x="10" y="20" width="18" height="6" fill="#4ade80"/>
  </svg>
);

export const EmergencyLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <circle cx="32" cy="32" r="18" fill="#e5e7eb"/>
    <circle cx="32" cy="32" r="15" fill="#f9fafb"/>
    <path d="M32 18 v14 h10" stroke="#4b5563" strokeWidth="3" fill="none"/>
    <circle cx="18" cy="40" r="10" fill="#facc15"/>
    <text x="15" y="45" fontSize="12" fill="#ca8a04" fontWeight="bold">$</text>
    <path d="M18 40 V30 A 6 6 0 0 1 18 18 A 6 6 0 0 1 24 24" stroke="#fde047" strokeWidth="2" fill="none"/>
  </svg>
);

export const SecuredLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <path d="M20 54h-4a8 8 0 0 1-8-8V34h36v12a8 8 0 0 1-8 8h-4" fill="#60a5fa"/>
    <path d="M32 10 l-20 16 v2 h40 v-2 z" fill="#a5f3fc"/>
    <circle cx="32" cy="18" r="8" fill="#facc15"/>
    <text x="29" y="22" fontSize="10" fill="#ca8a04" fontWeight="bold">$</text>
  </svg>
);

export const TravelLoanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 64 64" {...props}>
    <rect x="14" y="16" width="36" height="38" rx="6" fill="#60a5fa"/>
    <rect x="24" y="10" width="16" height="6" fill="#3b82f6"/>
    <rect x="18" y="24" width="28" height="6" fill="#93c5fd"/>
    <rect x="44" y="36" width="10" height="10" rx="2" fill="#4ade80"/>
    <text x="46" y="45" fontSize="9" fill="#15803d" fontWeight="bold">$</text>
  </svg>
);

export const NavHomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

export const NavMyLoansIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H3a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

export const NavOffersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

export const NavWalletIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export const NavProfileIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export const NavAdminIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h12M4 10h12M4 14h12M4 18h12" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3v14" />
      <path d="M12 5a1 1 0 11-2 0 1 1 0 012 0z" />
    </svg>
);

export const NavHomeIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
  </svg>
);

export const NavMyLoansIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13z" clipRule="evenodd" />
  </svg>
);

export const NavOffersIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
    <path fillRule="evenodd" d="M17.804 11.204a.75.75 0 01-.443.443l-2.66 1.064-1.064 2.66a.75.75 0 01-1.398 0l-1.064-2.66-2.66-1.064a.75.75 0 010-1.398l2.66-1.064 1.064-2.66a.75.75 0 011.398 0l1.064 2.66 2.66 1.064a.75.75 0 01.443.955zM4.177 2.177a.75.75 0 01.955.443l1.064 2.66 2.66 1.064a.75.75 0 010 1.398l-2.66 1.064-1.064 2.66a.75.75 0 01-1.398 0L3.113 8.804 1.45 7.74a.75.75 0 010-1.398l1.664-1.064 1.064-2.66a.75.75 0 01.955-.443z" clipRule="evenodd" />
  </svg>
);

export const NavWalletIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zm-2 3a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
  </svg>
);

export const NavProfileIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-5.5-2.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM10 12a5.99 5.99 0 00-4.793 2.39A6.483 6.483 0 0010 16.5a6.483 6.483 0 004.793-2.11A5.99 5.99 0 0010 12z" clipRule="evenodd" />
  </svg>
);

export const NavAdminIconSolid: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-7 w-7" {...props}>
        <path fillRule="evenodd" d="M3 4a2 2 0 012-2h10a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V4zm2 2a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
        <path d="M3 10a2 2 0 012-2h10a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zm2 2a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" />
    </svg>
);


export const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
  
  export const CreditScoreIllustration: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
      <svg viewBox="0 0 100 80" {...props}>
        <rect x="10" y="20" width="80" height="50" rx="5" fill="#e0e7ff"/>
        <path d="M10 25c0-2.76 2.24-5 5-5h70c2.76 0 5 2.24 5 5v5H10v-5z" fill="#4f46e5"/>
        <circle cx="20" cy="25" r="2" fill="white"/>
        <circle cx="27" cy="25" r="2" fill="white"/>
        <circle cx="34" cy="25" r="2" fill="white"/>
        <rect x="25" y="40" width="50" height="20" rx="3" fill="#c7d2fe"/>
        <rect x="30" y="45" width="40" height="3" fill="#a5b4fc"/>
        <rect x="30" y="52" width="25" height="3" fill="#a5b4fc"/>
        <path d="M60 50 L 75 35 L 90 50 L 85 55 L 75 45 L 65 55 Z" fill="#34d399" />
      </svg>
  );
  
export const BackArrowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

export const PendingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
);

export const ApprovedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a2 2 0 00-.8 1.4z" />
    </svg>
);

export const RejectedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.106-1.79l-.05-.025A4 4 0 0011.057 2H5.642a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l2.4-3.533a2 2 0 00.8-1.4z" />
    </svg>
);

export const HorizonBankLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" {...props}>
        <path d="M5 20 A 15 15 0 0 1 35 20" stroke="#FFFFFF" strokeWidth="6" fill="none" />
        <rect x="17" y="20" width="6" height="10" fill="#facc15" />
    </svg>
);

export const UnityTrustLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" {...props}>
        <path d="M 5,35 V 15 A 10 10 0 0 1 15,5 H 25 A 10 10 0 0 1 35,15 V 35" stroke="white" strokeWidth="6" fill="none" />
        <rect x="17" y="15" width="6" height="20" fill="white" />
    </svg>
);

export const CapitalCrestLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 40 40" {...props}>
        <path d="M 5,35 V 20 A 15 15 0 0 1 20,5 A 15 15 0 0 1 35,20 V 35" stroke="white" strokeWidth="6" fill="none" />
        <path d="M 12,35 V 20 A 8 8 0 0 1 20,12 A 8 8 0 0 1 28,20 V 35" stroke="white" strokeWidth="6" fill="none" />
    </svg>
);

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5.22 7.22a.75.75 0 011.06 0L8 8.94l1.72-1.72a.75.75 0 111.06 1.06L9.06 10l1.72 1.72a.75.75 0 11-1.06 1.06L8 11.06l-1.72 1.72a.75.75 0 01-1.06-1.06L6.94 10 5.22 8.28a.75.75 0 010-1.06zM14 10a1 1 0 011-1h.01a1 1 0 110 2H15a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);

export const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const UserIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

export const MailIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25-2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

export const BriefcaseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.075c0 1.313-.964 2.446-2.25 2.612A48.527 48.527 0 0112 21c-2.93 0-5.797-.3-8.5-1.163A2.625 2.625 0 011.25 18.225V14.15M3 5.625h18M3 5.625a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 5.625M3 5.625V14.15m18 0V5.625" />
    </svg>
);

export const DocumentTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
);

export const ArrowRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
);

export const PartyPopperIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.25 21.75l-.648-1.178a3.375 3.375 0 00-2.455-2.456L12 17.25l1.178-.648a3.375 3.375 0 002.455-2.456L16.25 13.5l.648 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.648a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
);

export const XCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export const CalendarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
    </svg>
);

export const LightningBoltIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);

export const ShieldCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
    </svg>
);

export const UpiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M11 5H3v1.5h8V5zM3 17.5h5V19H3v-1.5zM15.5 17.5H21V19h-5.5v-1.5z" fill="currentColor"></path>
        <path d="M12.5 11.25a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" fill="currentColor"></path>
        <path d="M18.25 10c.69 0 1.25.56 1.25 1.25s-.56 1.25-1.25 1.25-1.25-.56-1.25-1.25.56-1.25 1.25-1.25zM5.75 10c.69 0 1.25.56 1.25 1.25S6.44 12.5 5.75 12.5A1.25 1.25 0 014.5 11.25c0-.69.56-1.25 1.25-1.25z" fill="currentColor"></path>
        <path d="M3 8.25v6.5h1.5v-6.5H3zM8.5 8.25v6.5h1.5v-6.5H8.5zM14 8.25v6.5h1.5v-6.5H14zM19.5 8.25v6.5H21v-6.5h-1.5z" fill="currentColor"></path>
        <path d="M11 14.75a.75.75 0 000 1.5h2a.75.75 0 000-1.5h-2z" fill="currentColor"></path>
    </svg>
);

export const NetBankingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6h1.5m-1.5 3h1.5m-1.5 3h1.5M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
);

export const DebitCardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3M3.75 5.25h16.5a1.5 1.5 0 011.5 1.5v8.25a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5V6.75a1.5 1.5 0 011.5-1.5z" />
    </svg>
);

export const ShoppingBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
);

export const ReceiptRefundIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-4.991-2.69l-3.182-3.182a8.25 8.25 0 00-11.667 0L2.985 7.582z" />
    </svg>
);
  
export const PlusCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
  
export const ArrowUpRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
);

export const Cog6ToothIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995s.145.755.438.995l1.003.827c.424.35.534.954.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.075.124a6.57 6.57 0 01-.22.127c-.331.183-.581.495-.645.87l-.213 1.281c-.09.543-.56.94-1.11.94h-2.593c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.003-.827c.293-.24.438-.613-.438-.995s-.145-.755-.438-.995l-1.003-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.075-.124.073-.044.146-.087.22-.127.331-.183.581.495.645-.87l.213-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const QuestionMarkCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
);

export const ArrowLeftOnRectangleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
    </svg>
);

export const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
);

export const LoanAppAdminLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 120 30" fill="currentColor" {...props}>
      <path d="M6.3 23.33V6.66h3.41v14.19h8.32v2.48H6.3zM25.79 23.33V6.66h12.55v2.48h-9.14v4.51h8.2v2.48h-8.2v4.72h9.32v2.48H25.79zM43.2 23.33l-4.5-6.52-4.5 6.52h-3.94l6.47-9.35-6.2-7.32h3.94l4.23 5.48 4.23-5.48h3.94l-6.2 7.32 6.47 9.35h-3.94z" />
      <path d="M51.5 15a7.5 7.5 0 1115 0 7.5 7.5 0 01-15 0zm11.5 0a4 4 0 10-8 0 4 4 0 008 0z" />
      <text x="75" y="22" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold">Admin</text>
    </svg>
  );
  
  export const AdminDashboardIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );
  
  export const AdminLoansIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );

export const AdminActiveLoansIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>
);
  
  export const AdminUsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 00-3-3.87"></path>
      <path d="M16 3.13a4 4 0 010 7.75"></path>
    </svg>
  );
  
  export const AdminSettingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"></path>
    </svg>
  );
  
  export const StatPendingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

export const StatApprovedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

export const StatRejectedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
);

export const AdminCategoryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>
);

export const AdminProductIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

export const AdminPhotoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" {...props}>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
    </svg>
);

export const CATEGORY_ICONS: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
    PersonalLoanIcon,
    HomeLoanIcon,
    CarLoanIcon,
    BusinessLoanIcon,
    MicroLoanIcon,
    EducationLoanIcon,
    MortgageLoanIcon,
    LoanAgainstFDIcon,
    LoanOnPropertyIcon,
    EmergencyLoanIcon,
    SecuredLoanIcon,
    TravelLoanIcon,
    BriefcaseIcon,
    UserIcon,
    DocumentTextIcon,
    ShieldCheckIcon,
};
