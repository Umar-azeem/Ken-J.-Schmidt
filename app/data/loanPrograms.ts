// app/data/loanPrograms.ts

export interface LoanProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  icon: string;
  benefits: string[];
  features?: string[];
  idealFor?: string[];
  steps: {
    step: number;
    title: string;
    description: string;
  }[];
  testimonials: {
    name: string;
    text: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  ctaText: string;
  ctaLink: string;
}

export const loanPrograms: LoanProgram[] = [
  {
    id: "conventional",
    title: "Conventional Financing",
    subtitle: "Conventional home financing made simple, for buying or refinancing.",
    description:
      "A conventional loan is a mortgage that is not insured or guaranteed by the federal government. It can be used to buy or refinance eligible primary residences, second homes, and investment properties.",
    longDescription:
      "A conventional mortgage is a home loan that is not insured or guaranteed by the federal government. A bank or other private lender provides the money, you repay it with interest over an agreed term, and the home secures the loan. Many conventional loans follow standards set by Fannie Mae and Freddie Mac. Ken J. Schmidt, Mortgage Banker, helps borrowers understand their options and find their way through the lending process. Eligibility and terms depend on lender guidelines and individual circumstances, and all loans are subject to approval.",
    icon: "Landmark",
    benefits: [
      "Flexible loan terms and structures for a purchase or a refinance",
      "Different down payment possibilities, with 20% down not always required",
      "Competitive rates for qualified borrowers",
      "Fixed-rate and adjustable-rate options",
      "Available for eligible primary residences, second homes, and investment properties",
      "Private mortgage insurance (PMI) may be removable once requirements are met",
    ],
    features: [
      "Conventional Home Purchase: finance a home you plan to live in",
      "Rate and Term Refinance: change your interest rate, loan length, or both",
      "Cash-Out Refinance: replace your mortgage with a larger one and receive the difference in cash",
      "Second Home Financing: finance a home you will use for part of the year",
      "Investment Property Financing: finance an eligible residential property to rent or hold",
    ],
    idealFor: [
      "First-time homebuyers",
      "Existing homeowners",
      "Homeowners upgrading to another home",
      "Eligible second-home buyers",
      "Eligible investment property buyers",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "Talk through your goals, timeline, and price range, and get your first questions answered.",
      },
      {
        step: 2,
        title: "Financial Review",
        description:
          "Look at income, assets, debts, and credit to understand what may be realistic.",
      },
      {
        step: 3,
        title: "Loan Options",
        description:
          "Compare terms, rate types, down payments, and estimated costs side by side.",
      },
      {
        step: 4,
        title: "Application and Documentation",
        description:
          "Complete the application and provide items such as pay stubs, tax forms, and bank statements.",
      },
      {
        step: 5,
        title: "Underwriting and Appraisal",
        description:
          "The lender verifies your information, and the property's value is typically confirmed by an appraisal.",
      },
      {
        step: 6,
        title: "Closing",
        description:
          "Review and sign the final documents, pay closing costs, and complete your loan.",
      },
    ],
    testimonials: [],
    faqs: [
      {
        question: "What is a conventional mortgage?",
        answer:
          "A conventional mortgage is a home loan that is not insured or guaranteed by a federal agency. Many conventional loans are \"conforming,\" which means they follow the guidelines set by Fannie Mae and Freddie Mac. Others are held by the lender or sold to private investors and follow different rules.",
      },
      {
        question: "How is it different from FHA, VA, and USDA loans?",
        answer:
          "FHA loans are insured by the Federal Housing Administration, VA loans are partly guaranteed by the Department of Veterans Affairs for eligible veterans, service members, and certain surviving spouses, and USDA loans support income-eligible buyers in qualifying rural areas. Conventional loans have no government backing, can be used for more property types, and rely on lender guidelines.",
      },
      {
        question: "How is a conventional loan different from an FHA loan?",
        answer:
          "FHA loans are intended for primary residences and can be more flexible on credit, but they carry an upfront and an annual mortgage insurance premium. Conventional loans have no upfront FHA premium and use private mortgage insurance that can often be removed. The better choice depends on your credit, down payment, and plans.",
      },
      {
        question: "What conventional financing options are available?",
        answer:
          "The main options are a home purchase, a rate and term refinance, a cash-out refinance, second home financing, and investment property financing. A rate and term refinance changes your rate, loan length, or both. A cash-out refinance gives you cash from your equity, but your loan balance increases and your home secures the full amount.",
      },
      {
        question: "Who can benefit from conventional financing?",
        answer:
          "It can suit first-time homebuyers, existing homeowners who want to refinance, homeowners moving up to another home, and eligible buyers of second homes or investment properties. Whether it fits you depends on your finances and the property.",
      },
      {
        question: "What down payment is required?",
        answer:
          "There is no single amount for every borrower. Some conventional programs allow eligible buyers of a primary residence to put down as little as 3%, while second homes and investment properties generally require more. Putting down 20% typically avoids private mortgage insurance.",
      },
      {
        question: "What credit score is needed?",
        answer:
          "No one score guarantees approval or applies to everyone. Lenders and mortgage insurers can set their own standards, and your credit history can affect your rate and mortgage insurance cost. Lenders also weigh income, debts, assets, and the property itself.",
      },
      {
        question: "What is PMI?",
        answer:
          "PMI stands for private mortgage insurance. It protects the lender, not the borrower, if the loan is not repaid. It is generally required on a conventional loan when the down payment is less than 20%, and it is often paid monthly.",
      },
      {
        question: "Can PMI be removed?",
        answer:
          "Often, yes. For many loans on a single-family primary residence, you can ask your servicer in writing to cancel borrower-paid PMI once the balance reaches 80% of the home's original value, if you are current, have a good payment history, and meet the other requirements. PMI must generally end automatically when the balance is scheduled to reach 78% of the original value, provided you are current. Different rules apply to lender-paid insurance and to other property types.",
      },
      {
        question: "What is the difference between fixed and adjustable rates?",
        answer:
          "With a fixed-rate mortgage, the interest rate and the principal and interest payment stay the same for the whole term. With an adjustable-rate mortgage, the rate is fixed for an initial period and then changes on a schedule, based on a market index plus a margin and limited by caps. A fixed rate suits people who want predictable payments. An adjustable rate may suit people who expect to move or refinance and can accept that payments may rise.",
      },
      {
        question: "Can conventional loans be used for investment properties?",
        answer:
          "Yes, for eligible borrowers and properties. Investment property loans usually require a larger down payment and may require cash reserves, and rates are typically higher than for a primary residence.",
      },
      {
        question: "Can I refinance with a conventional loan?",
        answer:
          "Yes. You can refinance to change your rate or loan length, or to access equity. Some homeowners with an FHA loan refinance into a conventional loan to end FHA mortgage insurance. Refinancing has closing costs and can extend your repayment period, so compare the total cost as well as the monthly payment.",
      },
      {
        question: "How long does the mortgage process take?",
        answer:
          "It often takes several weeks from a complete application to closing. Timing depends on how quickly documents are provided, the appraisal, the title work, underwriting conditions, and the closing date in your purchase contract.",
      },
    ],
    ctaText: "Schedule a Consultation",
    ctaLink: "/contact",
  },
  {
    id: "traditional",
    title: "Traditional Financing",
    subtitle:
      "Conventional home loans for purchasing or refinancing, with fixed and adjustable rate options.",
    description:
      "Traditional financing, also called a conventional loan, is a mortgage that is not insured by a government agency. It is a strong fit for borrowers with solid credit and steady income.",
    longDescription:
      "Traditional financing, also called a conventional loan, is a mortgage that is not insured or guaranteed by a government agency such as the FHA or VA. It can be used to purchase or refinance a home and is available with fixed or adjustable rates and a range of repayment terms. It is a strong fit for borrowers with solid credit, steady income, and manageable debt. Private mortgage insurance (PMI) is generally required when the down payment is less than 20%.",
    icon: "Landmark",
    benefits: [
      "Fixed-rate and adjustable-rate options",
      "A choice of repayment terms to fit your budget",
      "Generally no private mortgage insurance with 20% or more down",
      "PMI can typically be removed once you reach the required home equity",
      "Can be used for primary residences, second homes, and investment properties",
    ],
    features: [
      "Purchase and refinance options",
      "Fixed or adjustable interest rates",
      "Multiple loan terms available",
      "Not limited to first-time buyers or specific professions",
    ],
    idealFor: [
      "Borrowers with solid credit and steady income",
      "Buyers with savings for a down payment",
      "Homeowners looking to refinance",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Your file is reviewed so a final loan decision can be issued.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and complete your purchase or refinance.",
      },
    ],
    testimonials: [],
    faqs: [
      {
        question: "What is the difference between traditional and FHA financing?",
        answer:
          "FHA loans are insured by the Federal Housing Administration and often have more flexible credit guidelines. Traditional loans are not government insured, usually look for stronger credit, and generally do not require mortgage insurance when you put 20% or more down.",
      },
      {
        question: "Do I need a 20% down payment?",
        answer:
          "Not always. Some traditional loan options allow a smaller down payment for qualified borrowers, but private mortgage insurance is generally required below 20%.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll typically need proof of income (pay stubs, W-2s, or tax returns), bank statements, identification, and information about your employment history.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "fha",
    title: "FHA Loans",
    subtitle:
      "FHA loans are mortgages insured by the Federal Housing Administration (FHA).",
    description:
      "FHA loans are a popular option for first-time homebuyers because of their low down payment requirements and more lenient credit and income qualifications.",
    longDescription:
      "FHA loans are mortgages insured by the Federal Housing Administration (FHA). They are a popular option for first-time homebuyers because of their low down payment requirements and more lenient credit and income qualifications. FHA loans provide a clear path forward with competitive terms and tailored conditions for borrowers who may not qualify for conventional financing.",
    icon: "Home",
    benefits: [
      "FHA loans typically have great interest rates",
      "Less than perfect credit: A FICO score as low as 580 may be accepted for a 3.5% down payment",
      "Low down payment: Borrowers with a credit score of 580+ can qualify for as little as 3.5% down",
      "Ask about our Down Payment Assistance programs",
      "Closing costs can be factored into the Contract as Seller Concession",
    ],
    features: [
      "Down payment as low as 3.5%",
      "Credit scores as low as 580 may qualify",
      "Competitive, fixed interest rates",
      "Can be used for single-family homes, multi-unit properties, and more",
    ],
    idealFor: [
      "First-time home buyers",
      "Borrowers with limited savings for a down payment",
      "Those with credit scores below 700",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Alex & Jamie R.",
        text: "Tristan made the process of getting our FHA loan incredibly simple. His communication was top-notch, and we closed faster than we ever thought possible. Highly recommend!",
      },
      {
        name: "Samantha P.",
        text: "As a self-employed individual, I thought getting a mortgage would be a nightmare. Tristan guided me through the FHA loan options and found the perfect fit. I couldn't be happier.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for an FHA loan?",
        answer:
          "FHA loans are available to borrowers with a credit score of 580 or higher and a down payment of at least 3.5%. Borrowers with lower credit scores may still qualify with a higher down payment.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income (pay stubs, W-2s, or tax returns), bank statements, identification, and information about your employment history.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "va",
    title: "VA Home Loans",
    subtitle:
      "VA Loans offer options for veterans, service members, and their surviving spouses.",
    description:
      "The VA Loan is a Zero Down Payment loan for eligible veterans. Purchase or refinance up to 100% of your homes value with no monthly mortgage insurance.",
    longDescription:
      "VA Loans offer options for veterans, service members, and their surviving spouses. The VA Loan is a Zero Down Payment loan for eligible veterans. Purchase or refinance up to 100% of your homes value with no monthly mortgage insurance. This exclusive benefit provides competitive rates and flexible credit guidelines for those who have served our country.",
    icon: "Shield",
    benefits: [
      "VA loans typically have great interest rates",
      "VA Loans have $0 down payment up to the Veteran's remaining VA eligibility",
      "Less than perfect credit: A FICO score as low as 580 may be accepted",
      "No PMI so the monthly mortgage payment for Veterans is lower than traditional loans",
      "Closing costs can be factored into the Contract as Seller Concession",
    ],
    features: [
      "Zero down payment required",
      "No private mortgage insurance (PMI)",
      "Competitive interest rates",
      "Limited closing costs",
    ],
    idealFor: [
      "Active-duty service members",
      "Veterans",
      "Eligible surviving spouses",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Michael T.",
        text: "As a veteran, the VA loan process was seamless. Tristan understood the unique requirements and made sure everything went smoothly. I'm now in my dream home with zero down.",
      },
      {
        name: "Sarah & James K.",
        text: "We were able to purchase our home with no down payment and no PMI. Tristan's expertise with VA loans was invaluable throughout the entire process.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a VA loan?",
        answer:
          "Active-duty service members, veterans, and eligible surviving spouses may qualify for VA loans. You'll need a Certificate of Eligibility from the VA.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need your DD-214, Certificate of Eligibility, proof of income, bank statements, and identification.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "dpa",
    title: "DPA Loans",
    subtitle:
      "A Down Payment Assistance (DPA) loan helps cover a portion of the down payment on a home.",
    description:
      "DPA loans are often provided by government agencies, non-profits, or private lenders with favorable terms and can lower the amount needed for a down payment.",
    longDescription:
      "A Down Payment Assistance (DPA) loan helps cover a portion of the down payment on a home, making homeownership easier for the borrower. DPA loans are often provided by government agencies, non-profits, or private lenders with favorable terms and can lower the amount needed for a down payment. This assistance can be structured as a grant, forgivable loan, or deferred payment loan.",
    icon: "Building2",
    benefits: [
      "Reduces the amount of cash needed to purchase a home",
      "Can be used in combination with FHA, VA, and conventional loans",
      "May be available as a grant that doesn't need to be repaid",
      "Helps make homeownership more accessible for first-time buyers",
      "Can be structured as a forgivable or deferred payment loan",
    ],
    features: [
      "Covers a portion of the down payment",
      "Often provided by government agencies or non-profits",
      "Favorable terms available",
      "Can be combined with other loan programs",
    ],
    idealFor: [
      "First-time homebuyers with limited savings",
      "Borrowers who qualify for a mortgage but lack down payment funds",
      "Low-to-moderate income families",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Emily R.",
        text: "The DPA program was a lifesaver. I never thought I could afford a home, but with down payment assistance, I'm now a proud homeowner!",
      },
      {
        name: "David & Maria L.",
        text: "We had the income for a mortgage but not the savings for a down payment. Tristan found us a DPA program that made everything possible.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for DPA loans?",
        answer:
          "Eligibility varies by program but typically includes first-time homebuyers, low-to-moderate income borrowers, and those with good credit.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, tax returns, and identification. Additional documentation may be required for the DPA program.",
      },
    ],
    ctaText: "Learn More About DPA",
    ctaLink: "/contact",
  },
  {
    id: "jumbo",
    title: "Jumbo Loans",
    subtitle:
      "Financing solutions for high-value properties that exceed conforming loan limits.",
    description:
      "A jumbo loan is a great option for someone who is looking to finance a high-end property that exceeds the conforming loan limit and requires a loan amount larger than what is typically offered by government-sponsored enterprises.",
    longDescription:
      "A jumbo loan is a great option for someone who is looking to finance a high-end property that exceeds the conforming loan limit and requires a loan amount larger than what is typically offered by government-sponsored enterprises. These loans are ideal for borrowers who have a strong financial profile, including a high credit score and a significant down payment, and who are looking for a loan that offers a competitive interest rate and flexible terms.",
    icon: "TrendingUp",
    benefits: [
      "Finances high-value properties beyond conventional limits",
      "Competitive interest rates for qualified borrowers",
      "Flexible terms available",
      "Ideal for luxury homes and expensive markets",
    ],
    features: [
      "Financing for high-value properties",
      "Competitive interest rates available",
      "Flexible loan terms",
      "Strong financial profile required",
    ],
    idealFor: [
      "Buyers purchasing luxury homes",
      "Those in high-cost real estate markets",
      "Borrowers with strong credit and significant assets",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Robert H.",
        text: "Purchasing our luxury home required a jumbo loan. Tristan's expertise made the process smooth and stress-free.",
      },
      {
        name: "Jennifer W.",
        text: "We needed financing that exceeded conventional limits. Tristan found us a great jumbo loan with competitive terms.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a jumbo loan?",
        answer:
          "Borrowers with excellent credit, significant assets, and a larger down payment typically qualify for jumbo loans.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need extensive documentation including tax returns, bank statements, proof of assets, and detailed employment history.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "refinance",
    title: "Refinance",
    subtitle:
      "Refinance and cash-out refinance loans can be beneficial for clients by potentially lowering their monthly payments, decreasing their interest rate, and providing access to additional cash.",
    description:
      "A mortgage refinance is the replacement of an existing mortgage with another mortgage under different terms. Mortgage refinancing can lower your rate, which can add up to significant savings.",
    longDescription:
      "A mortgage refinance is the replacement of an existing mortgage with another mortgage under different terms. Mortgage refinancing can lower your rate, which can add up to significant savings. By refinancing your existing loan, the total finance charges may be higher over the life of the loan, but the monthly savings can provide immediate relief and financial flexibility.",
    icon: "RefreshCw",
    benefits: [
      "Lower your interest rate",
      "Reduce your monthly payment",
      "Shorten your loan term",
      "Access cash for home improvements or debt consolidation",
    ],
    features: [
      "Lower your interest rate",
      "Reduce your monthly payment",
      "Shorten your loan term",
      "Access cash for home improvements or debt consolidation",
    ],
    idealFor: [
      "Homeowners looking to save money with a lower rate",
      "Those wanting to consolidate high-interest debt",
      "Borrowers who need to access home equity",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Mark & Lisa D.",
        text: "Refinancing with Tristan saved us hundreds of dollars a month. The process was quick and easy!",
      },
      {
        name: "Carol S.",
        text: "I was able to access my home equity for renovations. Tristan made the cash-out refinance process simple and transparent.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for refinancing?",
        answer:
          "Homeowners with sufficient equity and good credit typically qualify for refinancing. Lenders will evaluate your debt-to-income ratio and home value.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need recent pay stubs, tax returns, bank statements, and information about your current mortgage.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "cash-out-refinance",
    title: "Cash Out Refinance",
    subtitle:
      "A loan in which the borrower takes out a new loan to pay off the original mortgage and also receive extra cash in hand.",
    description:
      "A cash-out refinance is a good option for homeowners who have built up equity in their homes and want to use some of that equity to pay off high-interest debt, make home improvements, or have additional funds for other expenses.",
    longDescription:
      "A loan in which the borrower takes out a new loan to pay off the original mortgage and also receive extra cash in hand. It is a good option for homeowners who have built up equity in their homes and want to use some of that equity to pay off high-interest debt, make home improvements, or have additional funds for other expenses. By refinancing at a lower interest rate, homeowners can also lower their monthly mortgage payments.",
    icon: "CreditCard",
    benefits: [
      "Access cash from your home equity",
      "Pay off high-interest debt",
      "Make home improvements and increase property value",
      "Potential tax benefits (consult a tax advisor)",
      "Consolidate multiple debts into one payment",
    ],
    features: [
      "Access your home equity",
      "Consolidate high-interest debts",
      "Fund home improvements",
      "Flexible use of cash",
    ],
    idealFor: [
      "Homeowners with significant equity",
      "Those with high-interest debt to consolidate",
      "Borrowers planning major home improvements",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Thomas R.",
        text: "Cash-out refinance allowed me to consolidate all my high-interest debt and save money every month.",
      },
      {
        name: "Patricia M.",
        text: "Used the cash to renovate our kitchen and bathroom. The increased home value was an added bonus!",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a cash-out refinance?",
        answer:
          "Homeowners with sufficient equity and good credit typically qualify. Most lenders require you to maintain at least 20% equity after the cash-out.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, tax returns, and information about your current mortgage.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "non-qm",
    title: "Non-QM",
    subtitle:
      "A Non-QM loan is a type of mortgage loan that does not meet the standards set by government-sponsored enterprises.",
    description:
      "A Non-QM loan is a type of mortgage loan that does not meet the standards set by government-sponsored enterprises (GSEs) for a qualified mortgage. This type of loan is ideal for borrowers who do not meet the strict guidelines of a qualified mortgage.",
    longDescription:
      "A Non-QM loan, or Non-Qualified Mortgage loan, is a type of mortgage loan that does not meet the standards set by the government-sponsored enterprises (GSEs) for a qualified mortgage. This type of loan is ideal for borrowers who do not meet the strict guidelines of a qualified mortgage, such as those with irregular income or a high debt-to-income ratio. Non-QM loans offer flexible underwriting and alternative documentation options.",
    icon: "Landmark",
    benefits: [
      "Flexible qualification guidelines",
      "Alternative income verification options",
      "Ideal for self-employed and irregular income borrowers",
      "Higher debt-to-income ratios may be accepted",
      "Bank statement and asset-based qualification available",
    ],
    features: [
      "Flexible qualification guidelines",
      "Alternative income verification",
      "Higher DTI accepted",
      "Ideal for borrowers with irregular income",
    ],
    idealFor: [
      "Self-employed borrowers",
      "Borrowers with irregular income",
      "Those with high debt-to-income ratios",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "David K.",
        text: "As a self-employed business owner, I thought I couldn't qualify for a mortgage. Tristan found me a Non-QM solution that worked perfectly.",
      },
      {
        name: "Rachel M.",
        text: "Non-QM was the answer for my irregular income situation. Tristan explained everything clearly and made it work.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a Non-QM loan?",
        answer:
          "Borrowers who don't meet traditional qualified mortgage guidelines, including self-employed individuals, investors, and those with unique income situations.",
      },
      {
        question: "What documents do I need?",
        answer:
          "Documentation varies by program but may include bank statements, asset verification, or alternative income proof.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "rehab",
    title: "Rehab Loans",
    subtitle:
      "A rehab loan is used to finance the purchase and renovation of a property.",
    description:
      "A rehab loan, also known as a renovation loan, is a type of loan used to finance the purchase and renovation of a property. It is a good option for someone who wants to buy a fixer-upper or an older property in need of repairs and upgrades.",
    longDescription:
      "A rehab loan, also known as a renovation loan, is a type of loan used to finance the purchase and renovation of a property. It is a good option for someone who wants to buy a fixer-upper or an older property in need of repairs and upgrades, as it allows them to combine the cost of the purchase and the renovation into one loan. Rehab loans typically offer flexible terms and may include various options for financing the renovation, making it a convenient and cost-effective way to finance a home renovation project.",
    icon: "BarChart3",
    benefits: [
      "Finances both purchase and renovation costs",
      "One loan for the entire project",
      "Flexible terms available",
      "Suitable for fixer-uppers and older properties",
      "Streamlined renovation financing",
    ],
    features: [
      "Purchase and renovation in one loan",
      "Available for various property types",
      "Flexible terms and options",
      "Suitable for fixer-uppers",
    ],
    idealFor: [
      "Buyers looking at fixer-uppers",
      "Those wanting to renovate an older property",
      "Investors seeking value-add opportunities",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Sarah J.",
        text: "The rehab loan allowed us to buy our dream fixer-upper and renovate it exactly how we wanted.",
      },
      {
        name: "Tom & Lisa R.",
        text: "We couldn't have afforded both the purchase and renovation separately. The rehab loan made it all possible.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a rehab loan?",
        answer:
          "Borrowers looking to purchase and renovate a property with good credit and sufficient income qualify for rehab loans.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, renovation plans and estimates, and property information.",
      },
    ],
    ctaText: "Learn More About Rehab Loans",
    ctaLink: "/contact",
  },
  {
    id: "usda",
    title: "USDA Loans",
    subtitle:
      "USDA loans are designed to help low- and moderate-income individuals and families buy homes in rural areas.",
    description:
      "USDA loans are designed to help low- and moderate-income individuals and families buy homes in rural areas. They are particularly well-suited for first-time homebuyers who have limited savings.",
    longDescription:
      "USDA loans are designed to help low- and moderate-income individuals and families buy homes in rural areas. They are particularly well-suited for first-time homebuyers who have limited savings or who are unable to secure conventional financing. These government-backed loans offer zero down payment options and competitive rates for eligible borrowers in designated rural areas.",
    icon: "FileText",
    benefits: [
      "Zero down payment required",
      "Low interest rates",
      "Flexible credit requirements",
      "Designed for rural and suburban areas",
      "No private mortgage insurance",
    ],
    features: [
      "Zero down payment available",
      "Low interest rates",
      "Flexible credit guidelines",
      "No PMI required",
    ],
    idealFor: [
      "Low-to-moderate income families",
      "First-time homebuyers",
      "Those purchasing in rural areas",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Elizabeth H.",
        text: "The USDA loan made it possible for us to buy our first home with zero down payment.",
      },
      {
        name: "Michael & Sarah T.",
        text: "We didn't have a lot of savings, but USDA made homeownership possible for our family.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a USDA loan?",
        answer:
          "Low-to-moderate income individuals and families purchasing homes in eligible rural areas typically qualify.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, tax returns, and property eligibility verification.",
      },
    ],
    ctaText: "Check USDA Eligibility",
    ctaLink: "/contact",
  },
  {
    id: "arm",
    title: "Adjustable-Rate (ARM) Loans",
    subtitle: "Start with lower rates that adjust over time.",
    description:
      "An adjustable rate loan offers lower initial interest rates and monthly payments, making it a good option for those willing to accept the risk of rising interest rates and not staying in their home long-term.",
    longDescription:
      "An adjustable rate loan offers lower initial interest rates and monthly payments, making it a good option for those willing to accept the risk of rising interest rates and not staying in their home long-term. Good for borrowers expecting income growth who can afford higher monthly payments if interest rates increase. This flexible mortgage solution features rate adjustment periods and provides a clear path forward with terms tailored to your needs.",
    icon: "Activity",
    benefits: [
      "Lower initial interest rates compared to fixed-rate mortgages",
      "Reduced monthly payments during the initial fixed period",
      "Ideal for borrowers planning to sell or refinance before rate adjustments",
      "Potential to benefit from falling interest rates over time",
      "More purchasing power with lower initial payments",
    ],
    features: [
      "Lower initial interest rate",
      "Lower initial monthly payments",
      "Rate adjusts periodically after the initial fixed period",
      "Can be a good fit for short-term ownership",
    ],
    idealFor: [
      "Homeowners who plan to move within 3-7 years",
      "Borrowers expecting significant income growth",
      "Those who want lower payments in the near term",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Jennifer K.",
        text: "The ARM was perfect for our situation since we knew we'd be moving in 5 years. The lower initial payment helped us afford more house.",
      },
      {
        name: "Brian & Christine L.",
        text: "We wanted lower payments now while we grow our income. Tristan explained the ARM options clearly and we felt confident in our choice.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for an ARM loan?",
        answer:
          "Borrowers who plan to sell or refinance within the initial fixed period typically benefit most from ARM loans.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, tax returns, and identification.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
  {
    id: "fixed-rate",
    title: "Fixed Rate Mortgage",
    subtitle:
      "A fixed rate loan provides stability with a set interest rate that remains unchanged for the life of the loan.",
    description:
      "A fixed rate loan provides stability with a set interest rate that remains unchanged for the life of the loan, offering a predictable monthly payment. Good for borrowers who want stability and security in their monthly housing costs, especially those staying in their home long-term.",
    longDescription:
      "A fixed rate loan provides stability with a set interest rate that remains unchanged for the life of the loan, offering a predictable monthly payment. Good for borrowers who want stability and security in their monthly housing costs, especially those staying in their home long-term. With consistent monthly payments throughout the loan term, fixed-rate loans provide a clear path forward with terms and conditions tailored to your needs.",
    icon: "Lock",
    benefits: [
      "Predictable monthly payments that never change throughout the loan term",
      "Protection against rising interest rates in the market",
      "Easier budgeting and financial planning with consistent payments",
      "Available in 15-year and 30-year terms to fit your financial goals",
      "Competitive interest rates for qualified borrowers",
    ],
    features: [
      "Fixed interest rate for the life of the loan",
      "Predictable monthly payments",
      "Available in various terms (10, 15, 20, 30 years)",
      "Ideal for long-term financial planning",
    ],
    idealFor: [
      "Homeowners who prefer payment stability",
      "Those planning to stay in their home long-term",
      "Borrowers who want to lock in a low rate",
    ],
    steps: [
      {
        step: 1,
        title: "Initial Consultation",
        description:
          "We start with a conversation to understand your goals and financial picture.",
      },
      {
        step: 2,
        title: "Application & Documentation",
        description:
          "Complete the online application and provide necessary financial documents.",
      },
      {
        step: 3,
        title: "Underwriting & Approval",
        description:
          "Our team reviews your file to issue a final loan approval.",
      },
      {
        step: 4,
        title: "Closing",
        description:
          "Sign the final documents and get instant access to your funds.",
      },
    ],
    testimonials: [
      {
        name: "Karen M.",
        text: "I love knowing exactly what my mortgage payment will be every month for the next 30 years. The fixed rate gave me peace of mind.",
      },
      {
        name: "James & Emily P.",
        text: "We locked in a great rate and now we can budget with confidence. Tristan made the process simple and transparent.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible for a fixed-rate loan?",
        answer:
          "Most borrowers with good credit and stable income qualify for fixed-rate loans. Terms vary based on the lender and your financial profile.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need proof of income, bank statements, tax returns, and identification.",
      },
    ],
    ctaText: "Get Your Personalized Rate",
    ctaLink: "/contact",
  },
];