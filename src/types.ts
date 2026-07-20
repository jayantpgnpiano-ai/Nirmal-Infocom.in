export interface TechSpecItem {
  label: string;
  value: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  category: 'compute' | 'network' | 'surveillance' | 'power';
  shortDesc: string;
  description: string;
  techSpecs: TechSpecItem[];
  subCapabilities: string[];
  iconName: string;
  architectureDetails: {
    input: string;
    processing: string;
    output: string;
    backup: string;
  };
}

export interface PartnerBrand {
  name: string;
  category: string;
  description: string;
  strength: string;
  logoColor: string;
}

export interface IndustryItem {
  name: string;
  iconName: string;
  description: string;
  useCase: string;
}

export interface ConsultationRequest {
  id: string;
  domain: string;
  scale: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  message: string;
  createdTime: string;
  status: 'Pending' | 'Scheduled' | 'Completed';
  ticketNumber: string;
}

export interface SlaTier {
  id: string;
  name: string;
  responseTime: string;
  guaranteedUptime: string;
  description: string;
  pricingEstimate: string;
  features: string[];
}
