import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VetService, Vet } from './vet.service';

@Component({
  selector: 'app-find-vets',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './find-vets.html',
  styleUrl: './find-vets.scss',
})
export class FindVets implements OnInit {
  vetsList: Vet[] = [];

  protected readonly Math = Math;

  constructor(private vetService: VetService) {}

  ngOnInit(): void {
    this.vetsList = this.vetService.getVets();
  }
}
