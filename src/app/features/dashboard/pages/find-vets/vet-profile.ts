import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { VetService, Vet, Appointment } from './vet.service';

@Component({
  selector: 'app-vet-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './vet-profile.html',
  styleUrl: './vet-profile.scss',
})
export class VetProfile implements OnInit {
  vet: Vet | undefined;
  selectedSlot: string | null = null;

  bookingData = {
    petName: '',
    reason: ''
  };

  constructor(private route: ActivatedRoute, private router: Router, private vetService: VetService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.vet = this.vetService.findById(id);
  }

  onBookAppointment(): void {
    if (!this.selectedSlot || !this.bookingData.petName) {
      alert('Bhai, please select a slot and enter pet name!');
      return;
    }
    
    const newAppointment: Appointment = {
      id: 'app_' + Math.random().toString(36).substr(2, 9),
      dateDay: '20', // derived from slot selection logic normally
      dateMonth: 'Jun',
      dateYear: '2026',
      petName: this.bookingData.petName,
      petBreed: 'Golden Retriever', 
      petThumb: 'assets/images/service-dog.png',
      doctorName: this.vet!.name,
      doctorThumb: this.vet!.image,
      appointmentType: this.bookingData.reason || 'General Checkup',
      clinicLocation: this.vet!.clinic + ', ' + this.vet!.location.split(',')[0],
      time: this.selectedSlot,
      status: 'Confirmed'
    };

    this.vetService.addAppointment(newAppointment);
    this.router.navigate(['/dashboard/appointments']);
  }
}