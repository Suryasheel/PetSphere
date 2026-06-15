import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Vet {
  id: string;
  name: string;
  specialties: string[];
  clinic: string;
  location: string;
  rating: number;
  reviewsCount: number;
  experience: string;
  fees: number;
  image: string;
  bio: string;
  educations: string[];
  availableSlots: string[];
}

export interface Appointment {
  id: string;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
  petName: string;
  petBreed: string;
  petThumb: string;
  doctorName: string;
  doctorThumb: string;
  appointmentType: string;
  clinicLocation: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

@Injectable({ providedIn: 'root' })
export class VetService {
  private vets: Vet[] = [
    {
      id: 'vet_01',
      name: 'Dr. Priya Sharma',
      specialties: ['General Checkup', 'Surgery'],
      clinic: 'Paws & Claws Clinic',
      location: 'Sector 62, Noida, India',
      rating: 4.9,
      reviewsCount: 124,
      experience: '8+ Years',
      fees: 500,
      image: 'assets/images/vet2.png',
      bio: 'Dr. Priya is dedicated to providing high-quality comprehensive care for small animals. She specializes in advanced soft-tissue surgical operations and preemptive healthcare diagnostics.',
      educations: ['B.V.Sc & A.H - TANUVAS', 'M.V.Sc (Surgery) - IVRI Izatnagar'],
      availableSlots: ['09:00 AM', '11:30 AM', '04:00 PM', '05:30 PM']
    },
    {
      id: 'vet_02',
      name: 'Dr. Arjun Nair',
      specialties: ['Vaccination', 'Canine Specialist'],
      clinic: 'Happy Pets Clinic',
      location: 'Noida Extension, India',
      rating: 4.8,
      reviewsCount: 98,
      experience: '6+ Years',
      fees: 400,
      image: 'assets/images/vet1.png',
      bio: 'Dr. Arjun has extensive diagnostic training in critical infectious treatment patterns and preventative vaccination profiling for multiple dog breeds.',
      educations: ['B.V.Sc - GADVASU Ludhiana', 'Certified Canine Behaviorist'],
      availableSlots: ['10:00 AM', '11:30 AM', '02:15 PM', '06:00 PM']
    },
    {
      id: 'vet_03',
      name: 'Dr. Neha Verma',
      specialties: ['Skin Allergy', 'Dermatology'],
      clinic: 'PetCare Hospital',
      location: 'Noida, India',
      rating: 4.9,
      reviewsCount: 156,
      experience: '10+ Years',
      fees: 600,
      image: 'assets/images/vet4.png',
      bio: 'Dr. Neha is a senior veterinary dermatologist specializing in complex seasonal chronic pet allergies, ear infection drops management, and dietary optimization.',
      educations: ['B.V.Sc & A.H - Bombay Veterinary College', 'M.V.Sc (Medicine)'],
      availableSlots: ['12:00 PM', '02:30 PM', '04:45 PM']
    }
  ];

  private appointments$ = new BehaviorSubject<Appointment[]>([
    {
      id: 'app_1',
      dateDay: '12',
      dateMonth: 'Jun',
      dateYear: '2026',
      petName: 'Bruno',
      petBreed: 'Golden Retriever',
      petThumb: 'assets/images/service-dog.png',
      doctorName: 'Dr. Priya Sharma',
      doctorThumb: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80',
      appointmentType: 'General Checkup',
      clinicLocation: 'Paws & Claws Clinic, Noida',
      time: '04:00 PM',
      status: 'Confirmed'
    },
    {
      id: 'app_2',
      dateDay: '18',
      dateMonth: 'Jun',
      dateYear: '2026',
      petName: 'Luna',
      petBreed: 'Persian Cat',
      petThumb: 'assets/images/service-dog3.png',
      doctorName: 'Dr. Arjun Nair',
      doctorThumb: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80',
      appointmentType: 'Vaccination (Booster)',
      clinicLocation: 'Happy Pets Clinic, Noida',
      time: '11:30 AM',
      status: 'Pending'
    }
  ]);

  getVets(): Vet[] {
    return this.vets.slice();
  }

  findById(id: string): Vet | undefined {
    return this.vets.find(v => v.id === id);
  }

  getAppointments(): Observable<Appointment[]> {
    return this.appointments$.asObservable();
  }

  addAppointment(appointment: Appointment): void {
    const current = this.appointments$.value;
    this.appointments$.next([appointment, ...current]);
  }
}
