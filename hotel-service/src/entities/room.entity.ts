import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'rooms' })
@Index('idx_hotel_room', ['hotelId', 'roomNumber'], { unique: true })
export class Room {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  hotelId!: number;

  @Column()
  roomNumber!: string;

  @Column()
  capacity!: number;

  @Column('decimal')
  pricePerNight!: number;

  @Column()
  createdBy!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
