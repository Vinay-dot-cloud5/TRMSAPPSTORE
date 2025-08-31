export interface App {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  screenshotUrls: string[];
  websiteLink?: string;
  downloadLink: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  uid: string;
  email: string;
  isAdmin: boolean;
}

export interface AppFormData {
  name: string;
  description: string;
  logoUrl: string;
  screenshotUrls: string[];
  websiteLink?: string;
  downloadLink: string;
  category: string;
}