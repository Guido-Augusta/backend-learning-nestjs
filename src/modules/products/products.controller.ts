import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Get()
    getAll() {
        const data = this.productsService.findAll();
        return {
            success: true,
            data,
        };
    }

    @Get(':id')
    getById(@Param('id') id: string) {
        const data = this.productsService.findOne(id);
        return {
            success: true,
            data,
        };
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() body: CreateProductDto) {
        const data = this.productsService.create(body);
        return {
            success: true,
            message: 'Product created successfully',
            data,
        };
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.productsService.delete(id);
    }
}
