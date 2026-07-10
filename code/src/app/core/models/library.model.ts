export interface BookRecord {
  id: number;
  subject: string;
  bookName: string;
  publisher: string;
  author: string;
  number: number;
  rackNo: string;
  qty: number;
  available: number;
  price: number;
  postDate: string;
  status: 'Active' | 'Inactive';
}

export interface LibraryMember {
  id: number;
  memberId: string;
  libraryCardNo: string;
  name: string;
  email: string;
  dateOfBirth: string;
  phone: string;
  joinDate: string;
}

export interface LibraryMemberRecord {
  id: number;
  joinDate: string;
  cardNo: string;
  studentName: string;
  class: string;
  phoneNumber: string;
  bookIssue: number;
  issueDate: string;
  returnDate: string;
}

export interface IssueReturnRecord {
  id: number;
  bookName: string;
  bookNo: string;
  issueDate: string;
  returnDate: string;
  memberId: string;
  libraryCardNo: string;
  admissionNo: string;
  status: 'Issued' | 'Returned';
}

export interface BookIssueDetail {
  id: number;
  bookName: string;
  number: string;
  issueDate: string;
  returnDate: string;
}
