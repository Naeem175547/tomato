import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('riders')
export class Rider {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  userId: number;

  @Column({ type: 'varchar', length: 500, nullable: true })
  picture: string | null;

  @Column({ length: 15 })
  phone: string;

  @Column({ length: 12 })
  aadharNumber: string;

  @Column({ length: 20 })
  drivingLicenseNumber: string;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ default: false })
  isAvailable: boolean;

  @Column({ type: 'double', nullable: true })
  latitude: number | null;

  @Column({ type: 'double', nullable: true })
  longitude: number | null;

  @Column({ type: 'datetime', precision: 6, nullable: true })
  lastActiveAt: Date | null;

  @Column({ default: true })
  status: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
