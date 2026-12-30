import { Controller, Get, NotFoundException, Param } from '@nestjs/common';

@Controller('products')
export class ProductsController {
    @Get(':id')
    getProduct(@Param('id')id:string){
        throw new   NotFoundException("user noot found")
    }
}
