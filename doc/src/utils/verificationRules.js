// Document verification rules with rejection criteria
export const verificationRules = {
  'Aadhaar Card': {
    checklist: [
      'Check if 12-digit Aadhaar number is clearly visible',
      'Verify name matches with other documents',
      'Ensure photo is clear and matches the applicant',
      'Check for any tampering or alterations',
      'Verify address is complete and readable'
    ],
    rejectionCriteria: [
      'Blurry or unclear 12-digit Aadhaar number',
      'Photo is too dark, pixelated, or doesn\'t match applicant',
      'Suspected tampering or digital manipulation',
      'Name doesn\'t match other submitted documents',
      'Address is incomplete or unreadable'
    ]
  },
  'PAN Card': {
    checklist: [
      'Check if 10-character PAN number is clearly visible',
      'Verify name matches with other documents',
      'Ensure photo is clear and matches the applicant',
      'Check date of birth format (DD/MM/YYYY)',
      'Verify father\'s name is clearly mentioned'
    ],
    rejectionCriteria: [
      'PAN number is not in correct format (ABCDE1234F)',
      'Missing or unclear PAN number',
      'Photo quality is poor or doesn\'t match applicant',
      'Father\'s name is missing or illegible',
      'Document appears expired or invalid'
    ]
  },
  'Passport': {
    checklist: [
      'Check passport number is clearly visible',
      'Verify name matches with other documents',
      'Ensure photo is clear and matches the applicant',
      'Check validity dates (issue and expiry)',
      'Verify place of birth and issue location'
    ],
    rejectionCriteria: [
      'Passport has expired',
      'Less than 6 months validity remaining',
      'Pages are damaged or torn',
      'Photo is faded or unclear',
      'Name doesn\'t match other identity documents'
    ]
  },
  'Driving License': {
    checklist: [
      'Check license number is clearly visible',
      'Verify name matches with other documents',
      'Ensure photo is clear and matches the applicant',
      'Check validity dates (issue and expiry)',
      'Verify vehicle categories/endorsements',
      'Check for any restrictions or conditions'
    ],
    rejectionCriteria: [
      'License has expired',
      'License number is unclear or missing',
      'Photo quality is poor or doesn\'t match applicant',
      'Vehicle categories are not clearly mentioned',
      'Document appears damaged or tampered',
      'Address is incomplete or illegible'
    ]
  },
  'Voter ID': {
    checklist: [
      'Check EPIC number is clearly visible',
      'Verify name matches with other documents',
      'Ensure photo is clear and matches the applicant',
      'Check age eligibility (18+ years)',
      'Verify address is complete and readable',
      'Check constituency details are mentioned'
    ],
    rejectionCriteria: [
      'EPIC number is missing or unclear',
      'Photo is blurry or doesn\'t match applicant',
      'Age shows below 18 years',
      'Address is incomplete or unreadable',
      'Document appears fake or tampered',
      'Constituency information is missing'
    ]
  },
  'Caste Certificate': {
    checklist: [
      'Check certificate number is clearly visible',
      'Verify issuing authority and official seal',
      'Ensure applicant name matches other documents',
      'Check caste category is clearly mentioned',
      'Verify issue date and validity period',
      'Check for authorized signatures'
    ],
    rejectionCriteria: [
      'Certificate number is missing or unclear',
      'No official seal or stamp from issuing authority',
      'Caste category is not clearly specified',
      'Certificate has expired',
      'Missing authorized signatures',
      'Document appears forged or tampered'
    ]
  },
  'Income Certificate': {
    checklist: [
      'Check certificate number is clearly visible',
      'Verify issuing authority and official seal',
      'Ensure applicant name matches other documents',
      'Check annual income amount is clearly mentioned',
      'Verify issue date and validity period',
      'Check for authorized signatures and stamps'
    ],
    rejectionCriteria: [
      'Certificate number is missing or unclear',
      'No official seal from competent authority',
      'Income amount is not clearly specified',
      'Certificate has expired (usually valid for 1 year)',
      'Missing revenue officer signatures',
      'Document appears forged or manipulated'
    ]
  },
  'Educational Certificate': {
    checklist: [
      'Check certificate/degree number is clearly visible',
      'Verify institution name and recognition status',
      'Ensure student name matches other documents',
      'Check course/degree details are complete',
      'Verify grades/marks/percentage clearly mentioned',
      'Check for official seal and signatures',
      'Verify completion/passing year'
    ],
    rejectionCriteria: [
      'Certificate number is missing or unclear',
      'Institution is not recognized or accredited',
      'Student name doesn\'t match other documents',
      'Course details are incomplete or unclear',
      'Grades/marks are missing or illegible',
      'No official seal from educational institution',
      'Missing registrar or principal signatures',
      'Completion year seems inconsistent with age',
      'Document appears fake or tampered'
    ]
  }
};
