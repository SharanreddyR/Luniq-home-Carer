export type InsuranceStatus = 'active' | 'expired' | 'pending';

export interface UserInsurance {
  id: string;
  userId: string;
  status: InsuranceStatus;
  provider: string;
  planName: string;
  policyType: string;
  policyNumber: string;
  groupNumber: string;
  memberId: string;
  policyHolder: string;
  sumInsured: number;
  validFrom: string;
  validUntil: string;
  coveredMembers: string[];
  tpaName: string;
  helpline: string;
  coPay: string;
  networkHospitals: string;
  purchasedVia: string;
  email: string;
  website: string;
}
