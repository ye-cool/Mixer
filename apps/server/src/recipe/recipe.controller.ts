import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, Query, UseGuards, Req,
} from '@nestjs/common';
import { RecipeService } from './recipe.service';
import { RecipeSearchService } from './recipe-search.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Controller('recipes')
export class RecipeController {
  constructor(
    private readonly recipeService: RecipeService,
    private readonly searchService: RecipeSearchService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Req() req: any, @Body() dto: CreateRecipeDto) {
    const recipe = await this.recipeService.create(req.user.id, dto);
    return { status: 'ok', data: recipe };
  }

  @Get('search')
  async search(
    @Query('q') q = '',
    @Query('difficulty') difficulty?: string,
    @Query('taste') taste?: string,
    @Query('scene') scene?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    const result = await this.searchService.search(
      q,
      { difficulty, taste, scene },
      parseInt(page, 10),
      parseInt(limit, 10),
    );
    return { status: 'ok', data: result };
  }

  @Get()
  async list(@Query('page') page = '1', @Query('limit') limit = '20') {
    const result = await this.recipeService.findPublished(
      parseInt(page, 10),
      parseInt(limit, 10),
    );
    return { status: 'ok', data: result };
  }

  @Get(':id')
  async getDetail(@Param('id') id: string) {
    const detail = await this.recipeService.findDetail(id);
    return { status: 'ok', data: detail };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateRecipeDto) {
    const recipe = await this.recipeService.update(req.user.id, id, dto);
    return { status: 'ok', data: recipe };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Req() req: any, @Param('id') id: string) {
    await this.recipeService.delete(req.user.id, id);
    return { status: 'ok' };
  }
}
