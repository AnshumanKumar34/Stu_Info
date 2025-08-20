export interface Student {
  id?: number;
  rollNo: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  password?: string; // only used during register or password change
}
