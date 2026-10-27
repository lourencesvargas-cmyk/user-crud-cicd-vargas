import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { environment } from '../../environments/environment';

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const app = initializeApp(environment.firebaseConfig);
const db = getFirestore(app);
const tasksCol = collection(db, 'tasks');

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor(private cdr: ChangeDetectorRef) {}

  newTask = {
    title: '',
    description: '',
    category: 'School',
    dueDate: new Date().toISOString(),
    priority: 'Medium',
    completed: false
  };

  isSaving = false;
  showToast = false;

  async addTask() {

    if (!this.newTask.title || !this.newTask.dueDate) {
      this.showToast = true;
      return;
    }

    this.isSaving = true;

    try {

  await addDoc(tasksCol, this.newTask);

this.isSaving = false;
this.cdr.detectChanges();

  this.newTask = {
    title: '',
    description: '',
    category: 'School',
    dueDate: new Date().toISOString(),
    priority: 'Medium',
    completed: false
  };

  this.showToast = true;
this.cdr.detectChanges();
    } catch (error) {

      console.error('Error adding task:', error);

      this.isSaving = false;
      this.showToast = true;

    }
  }
}