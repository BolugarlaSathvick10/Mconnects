import { randomUUID } from 'crypto';
import { hashPassword } from './password';

const DEFAULT_STUDENT = {
  name: 'Demo Student',
  email: 'student@mbu.com',
  password: 'Student@123',
  role: 'student' as const,
  phone: '+91 90000 00000',
  rollNumber: 'MBU-DEMO-001',
};

export async function seedDefaultUsers(sql: any) {
  const existingUsers = await sql`SELECT id FROM users LIMIT 1`;

  if (existingUsers.length > 0) {
    return;
  }

  await sql`
    INSERT INTO users (id, name, email, password_hash, role, phone, roll_number)
    VALUES (
      ${randomUUID()},
      ${DEFAULT_STUDENT.name},
      ${DEFAULT_STUDENT.email},
      ${hashPassword(DEFAULT_STUDENT.password)},
      ${DEFAULT_STUDENT.role},
      ${DEFAULT_STUDENT.phone},
      ${DEFAULT_STUDENT.rollNumber}
    )
  `;
}

export const DEFAULT_LOGIN_CREDENTIALS = {
  email: DEFAULT_STUDENT.email,
  password: DEFAULT_STUDENT.password,
  role: DEFAULT_STUDENT.role,
};