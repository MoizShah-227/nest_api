import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import  type { Request } from 'express';
import { JwtGuard } from '../../src/auth/guard';
import { EditUserDto } from './dto';

@Controller('user')
export class UserController {
    constructor(private userService: UserService){}
    @UseGuards(JwtGuard)
    @Get('me')
    async getUsers(@Req() req:Request){
        return req.user
    }
    
    @UseGuards(JwtGuard)
    @Patch()

    async editUser(@Body() dto: EditUserDto,@Req() req: Request) {
    
    const user = req.user as { id: number; email: string};
    return this.userService.editUser(user.id, dto);
    }

}