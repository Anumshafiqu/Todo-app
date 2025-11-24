import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { single } from 'rxjs';

@Component({
  selector: 'app-todo-app',
  imports: [FormsModule],
  templateUrl: './todo-app.html',
  styleUrl: './todo-app.css',
})
export class TodoApp implements OnInit {
  taskList = signal<ITask[]>([]);
  filterTextList = signal<ITask[]>([]);
  isfilterRecordPresent = signal<boolean>(true);
  taskName: string = '';
  ngOnInit(): void {
    const localData = localStorage.getItem("taskList");
    if (localData != null) {
      const parsrData = JSON.parse(localData);
      this.taskList.set(parsrData);
      this.filterTextList.set(parsrData)
    }
  }

  onadd() {
    const taskObj: ITask = {
      taskName: this.taskName,
      taskStatus: 'New'   // default status
    };

    // Step 1: Push to the signal array
    this.taskList.update((oldList) => [...oldList, taskObj]);
    this.filterTextList.set(this.taskList())

    // Step 2: Save to localStorage
    localStorage.setItem("taskList", JSON.stringify(this.taskList()));

    // Step 3: Clear input
    this.taskName = "";
  }
  isTextfilter() {

    // If input box is empty → show full list
    // if (!searchText || searchText.trim() === "") {
    //   this.isfilterRecordPresent.set(true);
    //   this.filterTextList.set(this.taskList());
    //   return;
    // }

    const filterData = this.taskList().filter(item =>
      item.taskName.toLowerCase().startsWith(this.taskName.toLowerCase())
    );

    if (filterData.length > 0) {
      this.isfilterRecordPresent.set(true);
      this.filterTextList.set(filterData);
    } else {
      this.isfilterRecordPresent.set(false);
    }
  }
  onstatusfilter(event: any) {
    const status = event.target.value
    if (status == 'All') {
this.isfilterRecordPresent.set(true);
      const localData = this.taskList();
      this.filterTextList.set(localData)
    } else {
      const filterData = this.taskList().filter(item =>
        item.taskStatus.toLowerCase().startsWith(status)
      );

      if (filterData.length > 0) {
        this.isfilterRecordPresent.set(true);
        this.filterTextList.set(filterData);
      } else {
        this.isfilterRecordPresent.set(false);
      }
    }

  }
changestatus(taskData: ITask, event: any) {
  const status = event.target.value;  // FIXED SPELLING

  taskData.taskStatus = status;       // UPDATE STATUS

  // Update signal to trigger UI refresh
  this.taskList.update(list => [...list]);

  // Save updated list
  localStorage.setItem("taskList", JSON.stringify(this.taskList()));

  // Also update filtered list (if filter is active)
  this.filterTextList.set(this.taskList());
}
}

export interface ITask {
  taskName: string;
  taskStatus: string;
}
