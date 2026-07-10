export interface Teacher {
  id: string;
  name: string;
  image: string;
  subject: string;
  class: string;
  email: string;
  phone: string;
  joinDate: string;
  status: 'Active' | 'Inactive';
}

export interface TeacherTimeTableEntry {
  id: number;
  subject: string;
  class: string;
  time: string;
  room: string;
  day: string;
}
