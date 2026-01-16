import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../../src/auth/guard';
import { BookmarkService } from './bookmark.service';
import { GetUser } from '../../src/auth/decorator';
import { CreateBookmarkDto, EditBookmarkDto } from './dto';

@Controller('bookmarks')
@UseGuards(JwtGuard)
export class BookmarkController {

    constructor(private bookmarks:BookmarkService){}
    @Get()
    getBookmarks(@GetUser('id') userId:number){
        return this.bookmarks.getBookmarks(userId)
    }
    @Get(':id')
    getBookmarkById(@GetUser('id') userId:number,@Param('id',ParseIntPipe) bookmarkId:number){
        return this.bookmarks.getBookmarkById(userId,bookmarkId)

    }

    @Post()
    createBookmark(@GetUser('id') userId:number,@Body() dto:CreateBookmarkDto){
        return this.bookmarks.createBookmark(userId,dto)
    }
    
    @Patch(":id")
    editBookmarkById(@GetUser('id') userId:number,@Body() dto:EditBookmarkDto,@Param('id',ParseIntPipe) bookmarkId:number){
        return this.bookmarks.editBookmarkById(userId,dto,bookmarkId)
    }
    @Delete(':id')
    deleteBookmarkById(@GetUser('id') userId:number,@Param('id',ParseIntPipe) bookmarkId:number){
        return this.bookmarks.deleteBookmarkById(userId,bookmarkId)
        
    }
    
}
