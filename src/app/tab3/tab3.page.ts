import { Component, ChangeDetectorRef } from '@angular/core';
import { environment } from '../../environments/environment';

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  onSnapshot
} from 'firebase/firestore';

const app = initializeApp(environment.firebaseConfig);
const db = getFirestore(app);
const tasksCol = collection(db, 'tasks');

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {

  tasks: any[] = [];

  totalTasks = 0;
  completedTasks = 0;
  pendingTasks = 0;
  completionRate = 0;

  constructor(private cdr: ChangeDetectorRef) {}

  ionViewWillEnter() {

    console.log('Tab 3 opened');

    onSnapshot(
      tasksCol,

      (snapshot) => {

        console.log('Tab 3 Firestore snapshot received');
        console.log('Number of documents:', snapshot.size);

        this.tasks = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }));

        console.log('Tab 3 tasks:', this.tasks);

        this.totalTasks = this.tasks.length;

        this.completedTasks = this.tasks.filter(
          task => task.completed === true
        ).length;

        this.pendingTasks = this.tasks.filter(
          task => task.completed !== true
        ).length;

        if (this.totalTasks > 0) {
          this.completionRate =
            this.completedTasks / this.totalTasks;
        } else {
          this.completionRate = 0;
        }

        this.cdr.detectChanges();

        console.log('Total:', this.totalTasks);
        console.log('Completed:', this.completedTasks);
        console.log('Pending:', this.pendingTasks);
        console.log('Progress:', this.completionRate);

      },

      (error) => {

        console.error('Tab 3 Firestore ERROR:', error);

      }
    );

  }

}