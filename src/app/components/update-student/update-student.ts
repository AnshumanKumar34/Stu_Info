import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-update-student',
  templateUrl: './update-student.html'
})
export class UpdateStudentComponent implements OnInit {
  id!: number;
  student: Student = { rollNo: '', name: '', email: '', phone: '', course: '' };
  error = '';

  constructor(
    private route: ActivatedRoute,
    private service: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = +(this.route.snapshot.paramMap.get('id') || 0);
    if (this.id) {
      this.service.getById(this.id).subscribe({
        next: (s) => this.student = { ...s, password: undefined },
        error: () => this.error = 'Failed to load student'
      });
    }
  }

  update(): void {
    this.error = '';
    this.service.updateStudent(this.id, this.student).subscribe({
      next: () => {
        alert('Student updated!');
        this.router.navigate(['/students']);
      },
      error: () => this.error = 'Update failed'
    });
  }
}
