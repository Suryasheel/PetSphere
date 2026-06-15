import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { VetService, Appointment } from '../../pages/find-vets/vet.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss',
})
export class Appointments implements OnInit {
  appointments$: Observable<Appointment[]>;

  constructor(private vetService: VetService) {
    this.appointments$ = this.vetService.getAppointments();
  }

  ngOnInit(): void {}
}
