import { Module } from '@nestjs/common';
import { SHIFT_REPOSITORY } from './domain/repositories/shift.repository';
import { SupabaseShiftRepository } from './infrastructure/persistence/supabase-shift.repository';
import { CreateShiftUseCase } from './application/use-cases/create-shift.use-case';
import { FindShiftUseCase } from './application/use-cases/find-shift.use-case';
import { FindAllShiftsUseCase } from './application/use-cases/find-all-shifts.use-case';
import { UpdateShiftUseCase } from './application/use-cases/update-shift.use-case';
import { ShiftsController } from './shifts.controller';

@Module({
  controllers: [ShiftsController],
  providers: [
    { provide: SHIFT_REPOSITORY, useClass: SupabaseShiftRepository },
    CreateShiftUseCase,
    FindShiftUseCase,
    FindAllShiftsUseCase,
    UpdateShiftUseCase,
  ],
  exports: [SHIFT_REPOSITORY],
})
export class ShiftsModule {}
