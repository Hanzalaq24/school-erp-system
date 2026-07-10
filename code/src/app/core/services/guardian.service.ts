import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Guardian } from '../models/guardian.model';

@Injectable({
  providedIn: 'root'
})
export class GuardianService {
  private guardians$ = new BehaviorSubject<Guardian[]>([
    {
      id: 'AD52365',
      name: 'Marvin McKinney',
      image: 'assets/images/thumbs/teacher-avatar-img1.png',
      child: 'Darlene Robertson',
      childImage: 'assets/images/thumbs/avatar-img1.png',
      childClass: 'Class: 1 (A)',
      email: 'chinthaka@hotmail.com',
      phone: '209.555.0104',
      joinDate: '05 May 2012'
    },
    {
      id: 'AD65412',
      name: 'Esther Howard',
      image: 'assets/images/thumbs/teacher-avatar-img2.png',
      child: 'Jane Cooper',
      childImage: 'assets/images/thumbs/avatar-img2.png',
      childClass: 'Class: 2 (B)',
      email: 'esther@example.com',
      phone: '305.442.0899',
      joinDate: '10 Feb 2014'
    },
    {
      id: 'AD76548',
      name: 'Cody Fisher',
      image: 'assets/images/thumbs/teacher-avatar-img3.png',
      child: 'Robert Fox',
      childImage: 'assets/images/thumbs/avatar-img3.png',
      childClass: 'Class: 3 (A)',
      email: 'codyf@example.com',
      phone: '312.900.0981',
      joinDate: '08 Mar 2016'
    },
    {
      id: 'AD33221',
      name: 'Jenny Wilson',
      image: 'assets/images/thumbs/teacher-avatar-img4.png',
      child: 'Albert Flores',
      childImage: 'assets/images/thumbs/avatar-img4.png',
      childClass: 'Class: 4 (B)',
      email: 'jenny@example.com',
      phone: '404.788.1120',
      joinDate: '15 Aug 2017'
    },
    {
      id: 'AD77231',
      name: 'Theresa Webb',
      image: 'assets/images/thumbs/teacher-avatar-img5.png',
      child: 'Leslie Alexander',
      childImage: 'assets/images/thumbs/avatar-img5.png',
      childClass: 'Class: 5 (A)',
      email: 'theresa.webb@example.com',
      phone: '213.987.7770',
      joinDate: '22 Sep 2018'
    },
    {
      id: 'AD52366',
      name: 'John Smith',
      image: 'assets/images/thumbs/teacher-avatar-img2.png',
      child: 'Kathryn Murphy',
      childImage: 'assets/images/thumbs/avatar-img2.png',
      childClass: 'Class: 2 (B)',
      email: 'kathryn.murphy@example.com',
      phone: '208.555.1122',
      joinDate: '12 Jan 2013'
    },
    {
      id: 'AD52367',
      name: 'Theresa Webb',
      image: 'assets/images/thumbs/teacher-avatar-img3.png',
      child: 'Guy Hawkins',
      childImage: 'assets/images/thumbs/avatar-img3.png',
      childClass: 'Class: 3 (C)',
      email: 'guy.hawkins@example.com',
      phone: '203.555.2145',
      joinDate: '27 Mar 2014'
    },
    {
      id: 'AD52368',
      name: 'Courtney Henry',
      image: 'assets/images/thumbs/teacher-avatar-img4.png',
      child: 'Eleanor Pena',
      childImage: 'assets/images/thumbs/avatar-img4.png',
      childClass: 'Class: 4 (A)',
      email: 'eleanor.pena@example.com',
      phone: '210.555.1098',
      joinDate: '08 Sep 2014'
    },
    {
      id: 'AD52369',
      name: 'Albert Flores',
      image: 'assets/images/thumbs/teacher-avatar-img5.png',
      child: 'Jenny Wilson',
      childImage: 'assets/images/thumbs/avatar-img5.png',
      childClass: 'Class: 5 (B)',
      email: 'jenny.wilson@example.com',
      phone: '212.555.3223',
      joinDate: '11 Nov 2015'
    },
    {
      id: 'AD52370',
      name: 'Jerome Bell',
      image: 'assets/images/thumbs/teacher-avatar-img6.png',
      child: 'Esther Howard',
      childImage: 'assets/images/thumbs/avatar-img6.png',
      childClass: 'Class: 6 (A)',
      email: 'esther.howard@example.com',
      phone: '210.555.7766',
      joinDate: '22 Feb 2016'
    },
    {
      id: 'AD52371',
      name: 'Devon Lane',
      image: 'assets/images/thumbs/teacher-avatar-img7.png',
      child: 'Robert Fox',
      childImage: 'assets/images/thumbs/avatar-img7.png',
      childClass: 'Class: 7 (C)',
      email: 'robert.fox@example.com',
      phone: '202.555.8974',
      joinDate: '10 Jul 2017'
    },
    {
      id: 'AD52372',
      name: 'Floyd Miles',
      image: 'assets/images/thumbs/teacher-avatar-img8.png',
      child: 'Leslie Alexander',
      childImage: 'assets/images/thumbs/avatar-img8.png',
      childClass: 'Class: 8 (A)',
      email: 'leslie.alexander@example.com',
      phone: '205.555.6742',
      joinDate: '21 Oct 2018'
    }
  ]);

  getGuardians(): Observable<Guardian[]> {
    return this.guardians$.asObservable();
  }

  addGuardian(guardian: Guardian) {
    this.guardians$.next([...this.guardians$.value, guardian]);
  }

  updateGuardian(guardian: Guardian) {
    const current = this.guardians$.value;
    const index = current.findIndex(g => g.id === guardian.id);
    if (index !== -1) {
      current[index] = guardian;
      this.guardians$.next([...current]);
    }
  }

  deleteGuardian(id: string) {
    this.guardians$.next(this.guardians$.value.filter(g => g.id !== id));
  }
}
