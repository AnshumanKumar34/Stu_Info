import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.html'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  searchText = '';
  loading = false;
  error = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.error = '';
    this.studentService.getAll().subscribe({
      next: (data) => { this.students = data; this.loading = false; },
      error: (err) => { this.error = 'Failed to load students'; this.loading = false; }
    });
  }

  search(): void {
    const q = this.searchText.trim();
    if (!q) { this.loadStudents(); return; }

    // Try roll number first; if that fails, search by name.
    this.error = '';
    this.students = [];
    this.studentService.getByRollNo(q).subscribe({
      next: (s) => { this.students = s ? [s] : []; },
      error: () => {
        // fallback: name search
        this.studentService.searchByName(q).subscribe({
          next: list => this.students = list,
          error: () => this.error = 'No results found'
        });
      }
    });
  }

  reset(): void {
    this.searchText = '';
    this.loadStudents();
  }

  delete(id: number): void {
    if (!confirm('Delete this student?')) return;
    this.studentService.deleteStudent(id).subscribe({
      next: () => this.loadStudents(),
      error: () => alert('Delete failed')
    });
  }
}
