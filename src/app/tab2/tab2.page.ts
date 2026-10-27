import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { environment } from '../../environments/environment';

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc
} from 'firebase/firestore';

const app = initializeApp(environment.firebaseConfig);
const db = getFirestore(app);
const tasksCol = collection(db, 'tasks');

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  tasks: any[] = [];
  filteredTasks: any[] = [];

  searchText = '';
  selectedFilter = 'All';

  showEditModal = false;

editingTask = {
  id: '',
  title: '',
  description: '',
  category: 'School',
  dueDate: '',
  priority: 'Medium',
  completed: false
};

  constructor(private alertController: AlertController) {}

  ionViewWillEnter() {
    this.subscribeToTasks();
  }

  subscribeToTasks() {
    onSnapshot(tasksCol, (snapshot) => {

      this.tasks = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }));

      this.filterTasks();
    });
  }

  filterTasks() {

    this.filteredTasks = this.tasks.filter((task) => {

      const matchesSearch =
        task.title?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        task.description?.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesFilter =
        this.selectedFilter === 'All' ||
        (this.selectedFilter === 'Completed' && task.completed === true) ||
        (this.selectedFilter === 'Pending' && task.completed === false);

      return matchesSearch && matchesFilter;
    });

  }

  async deleteTask(taskId: string) {

    await deleteDoc(doc(db, 'tasks', taskId));

    alert('Task deleted successfully');
  }

  async updateTask(task: any) {

  this.editingTask = {
    id: task.id,
    title: task.title,
    description: task.description,
    category: task.category,
    dueDate: task.dueDate,
    priority: task.priority,
    completed: task.completed
  };

  this.showEditModal = true;
}

  async saveUpdatedTask() {

  await updateDoc(
    doc(db, 'tasks', this.editingTask.id),
    {
      title: this.editingTask.title,
      description: this.editingTask.description,
      category: this.editingTask.category,
      dueDate: this.editingTask.dueDate,
      priority: this.editingTask.priority,
      completed: this.editingTask.completed
    }
  );

  this.showEditModal = false;
}

  refreshTasks(event: any) {

    this.subscribeToTasks();

    setTimeout(() => {
      event.target.complete();
    }, 500);
  }
}