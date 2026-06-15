import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pet {
  name: string;
  breed: string;
  gender: 'Male' | 'Female';
  age: string;
  healthScore: number;
  healthStatus: 'Excellent' | 'Good' | 'Fair';
  image: string;
}

@Component({
  selector: 'app-pet-summary',
  imports: [FormsModule, CommonModule],
  templateUrl: './pet-summary.html',
  styleUrl: './pet-summary.scss',
})

export class PetSummaryComponent implements OnInit {
  
  // 🕒 Control Flag to Open/Close Modal
  isModalOpen: boolean = false;

  // 📂 Live Pet Dataset Array
  petList: Pet[] = [
    {
      name: 'Bruno',
      breed: 'Golden Retriever',
      gender: 'Male',
      age: '3 Years',
      healthScore: 92,
      healthStatus: 'Excellent',
      image: 'assets/images/service-dog.png'
    },
    {
      name: 'Luna',
      breed: 'Persian Cat',
      gender: 'Female',
      age: '2 Years',
      healthScore: 88,
      healthStatus: 'Good',
      image: 'assets/images/service-dog3.png'
    },
    {
      name: 'Max',
      breed: 'Beagle',
      gender: 'Male',
      age: '4 Years',
      healthScore: 78,
      healthStatus: 'Good',
      image: 'assets/images/service-dog2.png'
    }
  ];

  // 📝 Fresh Data Container Form Object
  newPet: Pet = this.getResetForm();

  constructor() {}

  ngOnInit(): void {}

  // Trigger Modal Visibility State
  toggleModal(isOpen: boolean): void {
    this.isModalOpen = isOpen;
    if (!isOpen) this.newPet = this.getResetForm(); // Reset on close
  }

  // Form Field Validation Check
  private getResetForm(): Pet {
    return {
      name: '',
      breed: '',
      gender: 'Male',
      age: '',
      healthScore: 100, // Default perfect core health for new entries
      healthStatus: 'Excellent',
      image: ''
    };
  }

  // 🚀 CORE EXECUTION ACTION - ON SAVE CLICK
  onAddPetSubmit(): void {
    if (!this.newPet.name || !this.newPet.breed || !this.newPet.age) {
      alert('Bhai, please enter Name, Breed, and Age fields!');
      return;
    }

    // Assigning generic avatar placeholder based on gender if no image upload selected
    this.newPet.image = this.newPet.image || (this.newPet.gender === 'Male' ? 'assets/images/dog-placeholder.png' : 'assets/images/cat-placeholder.png');
    
    // Dynamically calculate status tag via incoming scores
    if (this.newPet.healthScore >= 90) this.newPet.healthStatus = 'Excellent';
    else if (this.newPet.healthScore >= 75) this.newPet.healthStatus = 'Good';
    else this.newPet.healthStatus = 'Fair';

    // 🌟 Pushing data directly into reactive local stream array
    this.petList.push({ ...this.newPet });

    // Close the interface viewport seamlessly
    this.toggleModal(false);
  }
}
