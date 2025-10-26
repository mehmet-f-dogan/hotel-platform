import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'reservations' })
@Index('idx_room_dates', ['roomId', 'checkInDate', 'checkOutDate'])
export class Reservation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  hotelId!: number;

  @Column()
  roomId!: number;

  @Column()
  guestName!: string;

  @Column()
  accountUsername!: string;

  @Column({ type: 'date' })
  checkInDate!: Date;

  @Column({ type: 'date' })
  checkOutDate!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
