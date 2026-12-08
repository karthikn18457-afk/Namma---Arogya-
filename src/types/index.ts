export type Language = 'en' | 'kn';

export interface Hospital {
  id: string;
  name: string;
  kannadaName: string;
  district: string;
  taluk: string;
  pincode: string;
  type: 'District Hospital' | 'Teaching Hospital' | 'Community Health Centre' | 'Primary Health Centre' | 'Super Specialty' | 'General Hospital';
  address: string;
  phone: string;
  emergencyPhone: string;
  image: string;
  imageAlt: string;
  facilities: string[];
  departments: string[];
  operatingHours: string;
  availabilityStatus: 'Not verified - contact hospital';
  emergency24x7: boolean;
  bloodBankAvailable: boolean;
  janAushadhiKendra: boolean;
  ayushmanBharatDesk: boolean;
  officialWebsite?: string;
  orsLink?: string;
  isDemoRecord?: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Doctor {
  id: string;
  name: string;
  kannadaName: string;
  specialty: string;
  qualification: string;
  hospitalId: string;
  hospitalName: string;
  roomNumber: string;
  opdDays: string[];
  opdHours: string;
  scheduleStatus: 'Not verified - contact hospital';
  phone: string;
  image: string;
  appointmentLink?: string;
  languages: string[];
  isDemoRecord?: boolean;
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface BloodBank {
  id: string;
  name: string;
  hospitalName: string;
  district: string;
  address: string;
  contactNumber: string;
  stockStatus: 'Not verified - contact hospital';
  isGovernmentAuthorized: boolean;
  eRaktKoshUrl: string;
  isDemoRecord?: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export type ComplaintCategory =
  | 'Hospital Cleanliness'
  | 'Drinking Water & Sanitation'
  | 'Staff Behavior'
  | 'Doctor Availability'
  | 'Medicine Availability'
  | 'Medical Equipment'
  | 'Infrastructure'
  | 'Long Waiting Times'
  | 'Patient Facilities'
  | 'Other Hospital Problems';

export type ComplaintStatus = 'Submitted' | 'Under Review' | 'Action in Progress' | 'Resolved' | 'Rejected';

export interface ComplaintTimelineEvent {
  status: ComplaintStatus;
  timestamp: string;
  description: string;
  actor: string;
}

export interface Complaint {
  id: string;
  citizenName: string;
  citizenPhone: string;
  hospitalId: string;
  hospitalName: string;
  category: ComplaintCategory;
  description: string;
  photoUrl?: string;
  status: ComplaintStatus;
  submittedAt: string;
  lastUpdatedAt: string;
  timeline: ComplaintTimelineEvent[];
  resolutionNotes?: string;
  isDemoRecord: boolean;
  isOfficialGovernmentComplaint: boolean;
}

export interface HealthSchemeGuide {
  id: string;
  schemeName: string;
  kannadaName: string;
  description: string;
  eligibility: string[];
  documentsRequired: string[];
  officialPortalName: string;
  officialPortalUrl: string;
  offlineHelpdesk: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  district: string;
  savedHospitals: string[];
  notificationCount: number;
  isGuestSession: boolean;
}
