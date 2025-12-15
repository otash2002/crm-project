import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';

@Injectable()
export class TeacherService {
  constructor(private prisma: PrismaService) {}

  async create(createTeacherDto: CreateTeacherDto) {
    return this.prisma.teacher.create({
      data: {
        userId: createTeacherDto.userId,
        subject: createTeacherDto.subject,
        phone: createTeacherDto.phone,
      },
      include: { user: true },
    });
  }

  async findAll() {
    return this.prisma.teacher.findMany({
      include: { user: true, students: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.teacher.findUnique({
      where: { id },
      include: { user: true, students: true },
    });
  }

  async update(id: number, updateTeacherDto: UpdateTeacherDto) {
    return this.prisma.teacher.update({
      where: { id },
      data: updateTeacherDto,
      include: { user: true },
    });
  }

  async remove(id: number) {
    return this.prisma.teacher.delete({
      where: { id },
    });
  }
}
