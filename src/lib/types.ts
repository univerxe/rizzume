export interface Experience {
  title?: string;
  companyName?: string;
  dates?: string;
  description?: string;
}

export interface TrimmedProfile {
  firstName?: string;
  lastName?: string;
  headline?: string;
  avatar?: string; // resolved public avatar url (may be overridden by avatar_url)
  city?: string;
  currentPosition?: Experience | null;
  experience?: Experience[];
  about?: string;
  topSkills?: string[];
  honorsAndAwards?: string[];
  certifications?: string[];
  languages?: string[];
  interests?: string[];
  connectionsCount?: number;
}

export interface Prediction {
  current_role: string;
  next_career: {
    title: string;
    company: string;
    year: string | number;
    reason: string;
  };
  next_post: string;
  future_2035: {
    title: string;
    description: string;
  };
  roast_line: string;
}

export interface PredictResult {
  public_identifier: string;
  profile: TrimmedProfile;
  prediction: Prediction;
  avatar_url: string | null;
}
