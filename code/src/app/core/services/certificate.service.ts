import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CertificateRecord } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {
  private certificates$ = new BehaviorSubject<CertificateRecord[]>([
    {
      id: 1,
      name: 'Marvin McKinney',
      rollNo: 12,
      avatar: 'assets/images/thumbs/avatar-img1.png',
      class: 'Class 1 (A)',
      certificateName: 'Transfer Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 2,
      name: 'Kathryn Murphy',
      rollNo: 18,
      avatar: 'assets/images/thumbs/avatar-img2.png',
      class: 'Class 2 (B)',
      certificateName: 'Character Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 3,
      name: 'Devon Lane',
      rollNo: 21,
      avatar: 'assets/images/thumbs/avatar-img3.png',
      class: 'Class 3 (A)',
      certificateName: 'Sports Achievement Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 4,
      name: 'Cody Fisher',
      rollNo: 9,
      avatar: 'assets/images/thumbs/avatar-img4.png',
      class: 'Class 4 (C)',
      certificateName: 'Merit Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 5,
      name: 'Theresa Webb',
      rollNo: 15,
      avatar: 'assets/images/thumbs/avatar-img5.png',
      class: 'Class 5 (B)',
      certificateName: 'Attendance Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 6,
      name: 'Darrell Steward',
      rollNo: 5,
      avatar: 'assets/images/thumbs/avatar-img6.png',
      class: 'Class 6 (A)',
      certificateName: 'Scholarship Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 7,
      name: 'Leslie Alexander',
      rollNo: 11,
      avatar: 'assets/images/thumbs/avatar-img7.png',
      class: 'Class 7 (B)',
      certificateName: 'Excellence Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 8,
      name: 'Guy Hawkins',
      rollNo: 17,
      avatar: 'assets/images/thumbs/avatar-img8.png',
      class: 'Class 8 (A)',
      certificateName: 'Science Fair Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 9,
      name: 'Brooklyn Simmons',
      rollNo: 22,
      avatar: 'assets/images/thumbs/avatar-img9.png',
      class: 'Class 9 (C)',
      certificateName: 'Best Student Award',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
    {
      id: 10,
      name: 'Kristin Watson',
      rollNo: 19,
      avatar: 'assets/images/thumbs/avatar-img10.png',
      class: 'Class 10 (A)',
      certificateName: 'Completion Certificate',
      backgroundImage: 'assets/images/thumbs/background-img.png'
    },
  ]);

  getCertificates(): Observable<CertificateRecord[]> {
    return this.certificates$.asObservable();
  }

  addCertificate(cert: CertificateRecord) {
    this.certificates$.next([...this.certificates$.value, cert]);
  }

  updateCertificate(cert: CertificateRecord) {
    const current = this.certificates$.value;
    const index = current.findIndex(c => c.id === cert.id);
    if (index !== -1) {
      current[index] = cert;
      this.certificates$.next([...current]);
    }
  }

  deleteCertificate(id: number) {
    this.certificates$.next(this.certificates$.value.filter(c => c.id !== id));
  }
}
