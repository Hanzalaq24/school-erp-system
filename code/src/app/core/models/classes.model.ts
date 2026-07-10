export interface ClassRecord {
  id: string;
  name: string;
  section: string;
  status: 'Active' | 'Inactive';
}

export interface ClassRoomRecord {
  id: number;
  sl?: string;
  roomNo: string;
  capacity: number;
  status: 'Active' | 'Inactive';
}

export interface SubjectRecord {
  id: number;
  sl?: string;
  name: string;
  code: string;
  subjectType?: string;
  status: 'Active' | 'Inactive';
}

export interface SectionRecord {
  id: number;
  sl?: string;
  name: string;
  status: 'Active' | 'Inactive';
}
