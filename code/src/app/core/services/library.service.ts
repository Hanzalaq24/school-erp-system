import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BookRecord, LibraryMemberRecord } from '../models/library.model';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {
  private bookData$ = new BehaviorSubject<BookRecord[]>([
    { id: 1, subject: 'Art', bookName: 'The Little Prince', publisher: 'Devon Lane', author: 'Darrell Steward', number: 101, rackNo: '1234', qty: 60, available: 20, price: 250, postDate: '05 Jun 2015', status: 'Active' },
    { id: 2, subject: 'Mathematics', bookName: 'Advanced Algebra', publisher: 'Penguin Books', author: 'Jane Cooper', number: 102, rackNo: '5678', qty: 40, available: 18, price: 300, postDate: '10 Jul 2016', status: 'Active' },
    { id: 3, subject: 'Science', bookName: 'Physics for Beginners', publisher: 'HarperCollins', author: 'Guy Hawkins', number: 103, rackNo: '8790', qty: 55, available: 30, price: 280, postDate: '15 Mar 2017', status: 'Active' },
    { id: 4, subject: 'History', bookName: 'World Wars', publisher: 'Oxford Press', author: 'Leslie Alexander', number: 104, rackNo: '3210', qty: 35, available: 12, price: 200, postDate: '21 Sep 2018', status: 'Inactive' },
    { id: 5, subject: 'Geography', bookName: 'Earth & Beyond', publisher: 'Macmillan', author: 'Robert Fox', number: 105, rackNo: '4311', qty: 45, available: 10, price: 310, postDate: '08 Jan 2019', status: 'Active' },
    { id: 6, subject: 'Biology', bookName: 'Human Anatomy', publisher: 'Cambridge House', author: 'Annette Black', number: 106, rackNo: '2915', qty: 70, available: 35, price: 400, postDate: '11 Dec 2020', status: 'Active' },
    { id: 7, subject: 'Economics', bookName: 'Money & Markets', publisher: 'Random House', author: 'Esther Howard', number: 107, rackNo: '3425', qty: 50, available: 28, price: 270, postDate: '19 Mar 2021', status: 'Active' },
    { id: 8, subject: 'Computer Science', bookName: 'JavaScript Essentials', publisher: 'TechWorld', author: 'Kathryn Murphy', number: 108, rackNo: '5320', qty: 80, available: 60, price: 500, postDate: '05 Apr 2022', status: 'Active' },
    { id: 9, subject: 'English', bookName: "Shakespeare's Works", publisher: 'Vintage Books', author: 'Courtney Henry', number: 109, rackNo: '1567', qty: 65, available: 45, price: 350, postDate: '12 May 2023', status: 'Inactive' },
    { id: 10, subject: 'Chemistry', bookName: 'Organic Compounds', publisher: 'Scholastic', author: 'Wade Warren', number: 110, rackNo: '4879', qty: 75, available: 55, price: 420, postDate: '10 Feb 2024', status: 'Active' }
  ]);

  private memberData$ = new BehaviorSubject<LibraryMemberRecord[]>([
    { id: 1, joinDate: '05 Jun 2015', cardNo: '12563', studentName: 'Jon Dev', class: 'Class 1 (A)', phoneNumber: '(+33)6 55 56 56 33', bookIssue: 2, issueDate: '01 Jun 2015', returnDate: '01 Feb 2015' },
    { id: 2, joinDate: '15 Jan 2016', cardNo: '12890', studentName: 'Emily Johnson', class: 'Class 2 (B)', phoneNumber: '(+1) 205 555 7821', bookIssue: 3, issueDate: '12 Jan 2016', returnDate: '20 Jan 2016' },
    { id: 3, joinDate: '10 Feb 2017', cardNo: '14250', studentName: 'Michael Brown', class: 'Class 3 (C)', phoneNumber: '(+44) 745 987 3210', bookIssue: 1, issueDate: '05 Feb 2017', returnDate: '15 Feb 2017' },
    { id: 4, joinDate: '22 Mar 2018', cardNo: '15642', studentName: 'Sarah Lee', class: 'Class 4 (A)', phoneNumber: '(+49) 178 556 9876', bookIssue: 4, issueDate: '15 Mar 2018', returnDate: '25 Mar 2018' },
    { id: 5, joinDate: '09 Apr 2019', cardNo: '16580', studentName: 'William Smith', class: 'Class 5 (B)', phoneNumber: '(+91) 98765 43210', bookIssue: 2, issueDate: '05 Apr 2019', returnDate: '10 Apr 2019' },
    { id: 6, joinDate: '20 May 2020', cardNo: '17690', studentName: 'Olivia White', class: 'Class 6 (C)', phoneNumber: '(+971) 55 432 7890', bookIssue: 3, issueDate: '18 May 2020', returnDate: '28 May 2020' },
    { id: 7, joinDate: '01 Jun 2021', cardNo: '18950', studentName: 'James Wilson', class: 'Class 7 (A)', phoneNumber: '(+92) 333 456 7890', bookIssue: 5, issueDate: '25 May 2021', returnDate: '05 Jun 2021' },
    { id: 8, joinDate: '17 Jul 2022', cardNo: '19560', studentName: 'Emma Garcia', class: 'Class 8 (B)', phoneNumber: '(+880) 1712 567 890', bookIssue: 1, issueDate: '10 Jul 2022', returnDate: '20 Jul 2022' },
    { id: 9, joinDate: '08 Aug 2023', cardNo: '20540', studentName: 'Liam Martinez', class: 'Class 9 (A)', phoneNumber: '(+880) 1785 112 223', bookIssue: 2, issueDate: '01 Aug 2023', returnDate: '12 Aug 2023' },
    { id: 10, joinDate: '02 Sep 2024', cardNo: '21500', studentName: 'Noah Anderson', class: 'Class 10 (C)', phoneNumber: '(+880) 1990 998 877', bookIssue: 6, issueDate: '28 Aug 2024', returnDate: '10 Sep 2024' }
  ]);

  private issuesReturnData$ = new BehaviorSubject<any[]>([
    { id: 1, cardNo: '12563', issueTo: 'Jon Dev', class: 'Class 1 (A)', bookName: 'The Little Prince', number: '101', issueDate: '01 Jun 2015', returnDate: '01 Feb 2015' },
    { id: 2, cardNo: '12874', issueTo: 'Sarah Khan', class: 'Class 2 (B)', bookName: 'To Kill a Mockingbird', number: '102', issueDate: '10 Jul 2016', returnDate: '25 Jul 2016' },
    { id: 3, cardNo: '13345', issueTo: 'Michael Lee', class: 'Class 3 (C)', bookName: '1984', number: '103', issueDate: '12 Mar 2017', returnDate: '02 Apr 2017' },
    { id: 4, cardNo: '14122', issueTo: 'Emma Watson', class: 'Class 4 (A)', bookName: 'Pride and Prejudice', number: '104', issueDate: '05 Aug 2018', returnDate: '28 Aug 2018' },
    { id: 5, cardNo: '14567', issueTo: 'David Miller', class: 'Class 5 (C)', bookName: 'The Great Gatsby', number: '105', issueDate: '11 Nov 2018', returnDate: '05 Dec 2018' },
    { id: 6, cardNo: '15231', issueTo: 'Olivia Brown', class: 'Class 6 (B)', bookName: 'The Hobbit', number: '106', issueDate: '22 May 2019', returnDate: '10 Jun 2019' },
    { id: 7, cardNo: '15890', issueTo: 'Lucas Smith', class: 'Class 7 (A)', bookName: 'Jane Eyre', number: '107', issueDate: '03 Apr 2020', returnDate: '20 Apr 2020' },
    { id: 8, cardNo: '16324', issueTo: 'Ella Johnson', class: 'Class 8 (B)', bookName: 'The Alchemist', number: '108', issueDate: '09 Oct 2021', returnDate: '28 Oct 2021' },
    { id: 9, cardNo: '17215', issueTo: 'Noah Wilson', class: 'Class 9 (C)', bookName: 'Brave New World', number: '109', issueDate: '05 Jan 2022', returnDate: '28 Jan 2022' },
    { id: 10, cardNo: '18009', issueTo: 'Sophia Davis', class: 'Class 10 (A)', bookName: "Harry Potter and the Sorcerer's Stone", number: '110', issueDate: '15 Mar 2023', returnDate: '10 Apr 2023' }
  ]);

  getBooks(): Observable<BookRecord[]> { return this.bookData$.asObservable(); }
  getMembers(): Observable<LibraryMemberRecord[]> { return this.memberData$.asObservable(); }
  getIssuesReturn(): Observable<any[]> { return this.issuesReturnData$.asObservable(); }

  addBook(data: BookRecord) {
    const current = this.bookData$.value;
    this.bookData$.next([...current, data]);
  }
  updateBook(data: BookRecord) {
    const current = this.bookData$.value;
    const index = current.findIndex(b => b.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.bookData$.next([...current]);
    }
  }
  deleteBook(id: number) {
    this.bookData$.next(this.bookData$.value.filter(b => b.id !== id));
  }

  addMember(data: LibraryMemberRecord) {
    const current = this.memberData$.value;
    this.memberData$.next([...current, data]);
  }
  updateMember(data: LibraryMemberRecord) {
    const current = this.memberData$.value;
    const index = current.findIndex(m => m.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.memberData$.next([...current]);
    }
  }
  deleteMember(id: number) {
    this.memberData$.next(this.memberData$.value.filter(m => m.id !== id));
  }

  addIssue(data: any) {
    const current = this.issuesReturnData$.value;
    this.issuesReturnData$.next([...current, data]);
  }
  deleteIssue(id: number) {
    this.issuesReturnData$.next(this.issuesReturnData$.value.filter(i => i.id !== id));
  }
}
