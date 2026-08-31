import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
}

@Injectable()
export class ProductsService {
    private products: Product[] = [];

    findAll(): Product[] {
        return this.products;
    }

    findOne(id: string): Product {
        const product = this.products.find((item) => item.id === id);
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    create(dto: CreateProductDto): Product {
        const newProduct: Product = {
            id: (this.products.length + 1).toString(),
            ...dto,
        }
        this.products.push(newProduct);
        return newProduct;
    }

    delete(id: string): { message: string } {
        const initialLength = this.products.length;
        this.products = this.products.filter((item) => item.id !== id);
        if (this.products.length == initialLength) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return { message: `Product with ID ${id} has been deleted` };
    }
}
