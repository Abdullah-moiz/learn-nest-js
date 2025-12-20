import { Controller, Delete, Get, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
    @Get()
    findAll(): string {
        return 'This action returns all users';
    }

    @Get("interns")
    findInterns(): string {
        return 'This action returns all interns';
    }

    @Get(':id')
    findOne(@Param("id") id: string): { id: string } {
        return { id }
    }

  

    @Delete(':id')
    remove(@Param("id") id: string): { deletedId: string } {
        return { deletedId: id }
    }
}
