/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { Task } from './task.model';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  @Post()
  create(@Body() dto: CreateTaskDto): Task {
    return this.tasksService.create(dto.title);
  }

  @Patch(':id/toggle')
  toggle(@Param('id') id: string): Task | undefined {
    return this.tasksService.toggle(Number(id));
  }

  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    this.tasksService.remove(Number(id));
    return { message: 'Task removida com sucesso!' };
  }
}
