import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '@app/common/constants/role.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  username!: string;

  @Column()
  password!: string;

  @Column()
  role!: Role;
}
