/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/main-server/src/_infra/cache/redis.module.ts"
/*!***********************************************************!*\
  !*** ./apps/main-server/src/_infra/cache/redis.module.ts ***!
  \***********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RedisModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const ioredis_1 = __importDefault(__webpack_require__(/*! ioredis */ "ioredis"));
let RedisModule = class RedisModule {
};
exports.RedisModule = RedisModule;
exports.RedisModule = RedisModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            {
                provide: 'REDIS_CLIENT',
                useFactory: (config) => new ioredis_1.default(config.getOrThrow('REDIS_URL')),
                inject: [config_1.ConfigService],
            },
        ],
        exports: ['REDIS_CLIENT'],
    })
], RedisModule);


/***/ },

/***/ "./apps/main-server/src/_infra/database/supabase.module.ts"
/*!*****************************************************************!*\
  !*** ./apps/main-server/src/_infra/database/supabase.module.ts ***!
  \*****************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
let SupabaseModule = class SupabaseModule {
};
exports.SupabaseModule = SupabaseModule;
exports.SupabaseModule = SupabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            {
                provide: 'SUPABASE_CLIENT',
                useFactory: (config) => (0, supabase_js_1.createClient)(config.getOrThrow('SUPABASE_URL'), config.getOrThrow('SUPABASE_KEY')),
                inject: [config_1.ConfigService],
            },
        ],
        exports: ['SUPABASE_CLIENT'],
    })
], SupabaseModule);


/***/ },

/***/ "./apps/main-server/src/ai-analysis/ai-analysis.module.ts"
/*!****************************************************************!*\
  !*** ./apps/main-server/src/ai-analysis/ai-analysis.module.ts ***!
  \****************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AiAnalysisModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const ai_analysis_service_1 = __webpack_require__(/*! ./ai-analysis.service */ "./apps/main-server/src/ai-analysis/ai-analysis.service.ts");
let AiAnalysisModule = class AiAnalysisModule {
};
exports.AiAnalysisModule = AiAnalysisModule;
exports.AiAnalysisModule = AiAnalysisModule = __decorate([
    (0, common_1.Module)({
        providers: [ai_analysis_service_1.AiAnalysisService],
        exports: [ai_analysis_service_1.AiAnalysisService],
    })
], AiAnalysisModule);


/***/ },

/***/ "./apps/main-server/src/ai-analysis/ai-analysis.service.ts"
/*!*****************************************************************!*\
  !*** ./apps/main-server/src/ai-analysis/ai-analysis.service.ts ***!
  \*****************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AiAnalysisService_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AiAnalysisService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let AiAnalysisService = AiAnalysisService_1 = class AiAnalysisService {
    logger = new common_1.Logger(AiAnalysisService_1.name);
    async analyzeEvent(vehicleId, event, capacity, lat, lng) {
        this.logger.log(`🤖 AI Analysis Triggered for vehicle ${vehicleId}`);
        this.logger.log(`🤖 Event: ${event} | Capacity: ${capacity}`);
        this.logger.log(`🤖 Location: ${lat}, ${lng}`);
        if (event === 'bloqueo_ruta') {
            this.logger.warn(`🤖 [IA RECOMIENDA]: Recalculando ruta óptima para evadir el bloqueo en ${lat}, ${lng}...`);
        }
        if (event === 'solicitud_nueva_ruta' || capacity === 'lleno') {
            this.logger.warn(`🤖 [IA RECOMIENDA]: Camión lleno. Enviando ruta hacia el vertedero municipal más cercano.`);
        }
    }
};
exports.AiAnalysisService = AiAnalysisService;
exports.AiAnalysisService = AiAnalysisService = AiAnalysisService_1 = __decorate([
    (0, common_1.Injectable)()
], AiAnalysisService);


/***/ },

/***/ "./apps/main-server/src/app.module.ts"
/*!********************************************!*\
  !*** ./apps/main-server/src/app.module.ts ***!
  \********************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const schedule_1 = __webpack_require__(/*! @nestjs/schedule */ "@nestjs/schedule");
const throttler_1 = __webpack_require__(/*! @nestjs/throttler */ "@nestjs/throttler");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const supabase_module_1 = __webpack_require__(/*! ./_infra/database/supabase.module */ "./apps/main-server/src/_infra/database/supabase.module.ts");
const redis_module_1 = __webpack_require__(/*! ./_infra/cache/redis.module */ "./apps/main-server/src/_infra/cache/redis.module.ts");
const users_module_1 = __webpack_require__(/*! ./users/users.module */ "./apps/main-server/src/users/users.module.ts");
const vehicles_module_1 = __webpack_require__(/*! ./vehicles/vehicles.module */ "./apps/main-server/src/vehicles/vehicles.module.ts");
const routes_module_1 = __webpack_require__(/*! ./routes/routes.module */ "./apps/main-server/src/routes/routes.module.ts");
const shifts_module_1 = __webpack_require__(/*! ./shifts/shifts.module */ "./apps/main-server/src/shifts/shifts.module.ts");
const collections_module_1 = __webpack_require__(/*! ./collections/collections.module */ "./apps/main-server/src/collections/collections.module.ts");
const gps_module_1 = __webpack_require__(/*! ./gps/gps.module */ "./apps/main-server/src/gps/gps.module.ts");
const telemetry_module_1 = __webpack_require__(/*! ./telemetry/telemetry.module */ "./apps/main-server/src/telemetry/telemetry.module.ts");
const ai_analysis_module_1 = __webpack_require__(/*! ./ai-analysis/ai-analysis.module */ "./apps/main-server/src/ai-analysis/ai-analysis.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            schedule_1.ScheduleModule.forRoot(),
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 100,
                }]),
            supabase_module_1.SupabaseModule,
            redis_module_1.RedisModule,
            users_module_1.UsersModule,
            vehicles_module_1.VehiclesModule,
            routes_module_1.RoutesModule,
            shifts_module_1.ShiftsModule,
            collections_module_1.CollectionsModule,
            gps_module_1.GpsModule,
            telemetry_module_1.TelemetryModule,
            ai_analysis_module_1.AiAnalysisModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
    })
], AppModule);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/create-collection.use-case.ts"
/*!**********************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/create-collection.use-case.ts ***!
  \**********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateCollectionUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let CreateCollectionUseCase = class CreateCollectionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(dto) {
        return this.repo.create(dto);
    }
};
exports.CreateCollectionUseCase = CreateCollectionUseCase;
exports.CreateCollectionUseCase = CreateCollectionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateCollectionUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/end-collection.use-case.ts"
/*!*******************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/end-collection.use-case.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EndCollectionUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let EndCollectionUseCase = class EndCollectionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id) {
        return this.repo.end(id);
    }
};
exports.EndCollectionUseCase = EndCollectionUseCase;
exports.EndCollectionUseCase = EndCollectionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], EndCollectionUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/find-active-collections.use-case.ts"
/*!****************************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/find-active-collections.use-case.ts ***!
  \****************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindActiveCollectionsUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let FindActiveCollectionsUseCase = class FindActiveCollectionsUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findActive();
    }
};
exports.FindActiveCollectionsUseCase = FindActiveCollectionsUseCase;
exports.FindActiveCollectionsUseCase = FindActiveCollectionsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindActiveCollectionsUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/find-all-collections.use-case.ts"
/*!*************************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/find-all-collections.use-case.ts ***!
  \*************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindAllCollectionsUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let FindAllCollectionsUseCase = class FindAllCollectionsUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(filters) {
        return this.repo.findAll(filters);
    }
};
exports.FindAllCollectionsUseCase = FindAllCollectionsUseCase;
exports.FindAllCollectionsUseCase = FindAllCollectionsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllCollectionsUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/find-collection.use-case.ts"
/*!********************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/find-collection.use-case.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindCollectionUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let FindCollectionUseCase = class FindCollectionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id) {
        const collection = await this.repo.findById(id);
        if (!collection)
            throw new common_1.NotFoundException(`Collection ${id} not found`);
        return collection;
    }
};
exports.FindCollectionUseCase = FindCollectionUseCase;
exports.FindCollectionUseCase = FindCollectionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindCollectionUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/mark-incomplete-collection.use-case.ts"
/*!*******************************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/mark-incomplete-collection.use-case.ts ***!
  \*******************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MarkIncompleteCollectionUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let MarkIncompleteCollectionUseCase = class MarkIncompleteCollectionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, reason) {
        return this.repo.markIncomplete(id, reason);
    }
};
exports.MarkIncompleteCollectionUseCase = MarkIncompleteCollectionUseCase;
exports.MarkIncompleteCollectionUseCase = MarkIncompleteCollectionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], MarkIncompleteCollectionUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/application/use-cases/start-collection.use-case.ts"
/*!*********************************************************************************************!*\
  !*** ./apps/main-server/src/collections/application/use-cases/start-collection.use-case.ts ***!
  \*********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.StartCollectionUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ../../domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
let StartCollectionUseCase = class StartCollectionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id) {
        return this.repo.start(id);
    }
};
exports.StartCollectionUseCase = StartCollectionUseCase;
exports.StartCollectionUseCase = StartCollectionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(collection_repository_1.COLLECTION_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], StartCollectionUseCase);


/***/ },

/***/ "./apps/main-server/src/collections/collections.controller.ts"
/*!********************************************************************!*\
  !*** ./apps/main-server/src/collections/collections.controller.ts ***!
  \********************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CollectionsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/create-collection.use-case.ts");
const find_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/find-collection.use-case.ts");
const find_all_collections_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-collections.use-case */ "./apps/main-server/src/collections/application/use-cases/find-all-collections.use-case.ts");
const find_active_collections_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-active-collections.use-case */ "./apps/main-server/src/collections/application/use-cases/find-active-collections.use-case.ts");
const start_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/start-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/start-collection.use-case.ts");
const end_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/end-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/end-collection.use-case.ts");
const mark_incomplete_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/mark-incomplete-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/mark-incomplete-collection.use-case.ts");
let CollectionsController = class CollectionsController {
    createCollection;
    findCollection;
    findAllCollections;
    findActiveCollections;
    startCollection;
    endCollection;
    markIncompleteCollection;
    constructor(createCollection, findCollection, findAllCollections, findActiveCollections, startCollection, endCollection, markIncompleteCollection) {
        this.createCollection = createCollection;
        this.findCollection = findCollection;
        this.findAllCollections = findAllCollections;
        this.findActiveCollections = findActiveCollections;
        this.startCollection = startCollection;
        this.endCollection = endCollection;
        this.markIncompleteCollection = markIncompleteCollection;
    }
    create(dto) {
        return this.createCollection.execute(dto);
    }
    findOne(payload) {
        return this.findCollection.execute(payload.id);
    }
    findAll(filters) {
        return this.findAllCollections.execute(filters);
    }
    findActive() {
        return this.findActiveCollections.execute();
    }
    start(payload) {
        return this.startCollection.execute(payload.id);
    }
    end(payload) {
        return this.endCollection.execute(payload.id);
    }
    markIncomplete(payload) {
        return this.markIncompleteCollection.execute(payload.id, payload.reason);
    }
};
exports.CollectionsController = CollectionsController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof domain_1.CreateCollectionDto !== "undefined" && domain_1.CreateCollectionDto) === "function" ? _h : Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.FIND_ALL),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.FIND_ACTIVE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findActive", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.START),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "start", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.END),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "end", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.MARK_INCOMPLETE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "markIncomplete", null);
exports.CollectionsController = CollectionsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_collection_use_case_1.CreateCollectionUseCase !== "undefined" && create_collection_use_case_1.CreateCollectionUseCase) === "function" ? _a : Object, typeof (_b = typeof find_collection_use_case_1.FindCollectionUseCase !== "undefined" && find_collection_use_case_1.FindCollectionUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_collections_use_case_1.FindAllCollectionsUseCase !== "undefined" && find_all_collections_use_case_1.FindAllCollectionsUseCase) === "function" ? _c : Object, typeof (_d = typeof find_active_collections_use_case_1.FindActiveCollectionsUseCase !== "undefined" && find_active_collections_use_case_1.FindActiveCollectionsUseCase) === "function" ? _d : Object, typeof (_e = typeof start_collection_use_case_1.StartCollectionUseCase !== "undefined" && start_collection_use_case_1.StartCollectionUseCase) === "function" ? _e : Object, typeof (_f = typeof end_collection_use_case_1.EndCollectionUseCase !== "undefined" && end_collection_use_case_1.EndCollectionUseCase) === "function" ? _f : Object, typeof (_g = typeof mark_incomplete_collection_use_case_1.MarkIncompleteCollectionUseCase !== "undefined" && mark_incomplete_collection_use_case_1.MarkIncompleteCollectionUseCase) === "function" ? _g : Object])
], CollectionsController);


/***/ },

/***/ "./apps/main-server/src/collections/collections.module.ts"
/*!****************************************************************!*\
  !*** ./apps/main-server/src/collections/collections.module.ts ***!
  \****************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CollectionsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const collection_repository_1 = __webpack_require__(/*! ./domain/repositories/collection.repository */ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts");
const supabase_collection_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-collection.repository */ "./apps/main-server/src/collections/infrastructure/persistence/supabase-collection.repository.ts");
const create_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/create-collection.use-case.ts");
const find_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/find-collection.use-case.ts");
const find_all_collections_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-collections.use-case */ "./apps/main-server/src/collections/application/use-cases/find-all-collections.use-case.ts");
const find_active_collections_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-active-collections.use-case */ "./apps/main-server/src/collections/application/use-cases/find-active-collections.use-case.ts");
const start_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/start-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/start-collection.use-case.ts");
const end_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/end-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/end-collection.use-case.ts");
const mark_incomplete_collection_use_case_1 = __webpack_require__(/*! ./application/use-cases/mark-incomplete-collection.use-case */ "./apps/main-server/src/collections/application/use-cases/mark-incomplete-collection.use-case.ts");
const collections_controller_1 = __webpack_require__(/*! ./collections.controller */ "./apps/main-server/src/collections/collections.controller.ts");
let CollectionsModule = class CollectionsModule {
};
exports.CollectionsModule = CollectionsModule;
exports.CollectionsModule = CollectionsModule = __decorate([
    (0, common_1.Module)({
        controllers: [collections_controller_1.CollectionsController],
        providers: [
            { provide: collection_repository_1.COLLECTION_REPOSITORY, useClass: supabase_collection_repository_1.SupabaseCollectionRepository },
            create_collection_use_case_1.CreateCollectionUseCase,
            find_collection_use_case_1.FindCollectionUseCase,
            find_all_collections_use_case_1.FindAllCollectionsUseCase,
            find_active_collections_use_case_1.FindActiveCollectionsUseCase,
            start_collection_use_case_1.StartCollectionUseCase,
            end_collection_use_case_1.EndCollectionUseCase,
            mark_incomplete_collection_use_case_1.MarkIncompleteCollectionUseCase,
        ],
        exports: [collection_repository_1.COLLECTION_REPOSITORY],
    })
], CollectionsModule);


/***/ },

/***/ "./apps/main-server/src/collections/domain/entities/collection.entity.ts"
/*!*******************************************************************************!*\
  !*** ./apps/main-server/src/collections/domain/entities/collection.entity.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Collection = void 0;
class Collection {
    id;
    vehicleId;
    routeId;
    driverId;
    shiftId;
    status;
    priority;
    scheduledDate;
    startedAt;
    endedAt;
    incompleteReason;
    notes;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.Collection = Collection;


/***/ },

/***/ "./apps/main-server/src/collections/domain/repositories/collection.repository.ts"
/*!***************************************************************************************!*\
  !*** ./apps/main-server/src/collections/domain/repositories/collection.repository.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.COLLECTION_REPOSITORY = void 0;
exports.COLLECTION_REPOSITORY = 'COLLECTION_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/collections/infrastructure/persistence/supabase-collection.repository.ts"
/*!*******************************************************************************************************!*\
  !*** ./apps/main-server/src/collections/infrastructure/persistence/supabase-collection.repository.ts ***!
  \*******************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseCollectionRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const collection_entity_1 = __webpack_require__(/*! ../../domain/entities/collection.entity */ "./apps/main-server/src/collections/domain/entities/collection.entity.ts");
let SupabaseCollectionRepository = class SupabaseCollectionRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase
            .from('collections')
            .insert({
            vehicle_id: dto.vehicleId,
            route_id: dto.routeId,
            driver_id: dto.driverId,
            shift_id: dto.shiftId,
            scheduled_date: dto.scheduledDate,
            priority: dto.priority ?? 'normal',
            notes: dto.notes,
        })
            .select()
            .single();
        this.handleError(error);
        return new collection_entity_1.Collection(this.toEntity(data));
    }
    async findById(id) {
        const { data, error } = await this.supabase.from('collections').select().eq('id', id).maybeSingle();
        this.handleError(error);
        return data ? new collection_entity_1.Collection(this.toEntity(data)) : null;
    }
    async findAll(filters) {
        let query = this.supabase.from('collections').select().order('created_at', { ascending: false });
        if (filters?.status)
            query = query.eq('status', filters.status);
        if (filters?.priority)
            query = query.eq('priority', filters.priority);
        if (filters?.driverId)
            query = query.eq('driver_id', filters.driverId);
        if (filters?.vehicleId)
            query = query.eq('vehicle_id', filters.vehicleId);
        if (filters?.shiftId)
            query = query.eq('shift_id', filters.shiftId);
        if (filters?.date)
            query = query.eq('scheduled_date', filters.date);
        const { data, error } = await query;
        this.handleError(error);
        return (data ?? []).map((r) => new collection_entity_1.Collection(this.toEntity(r)));
    }
    async findActive() {
        return this.findAll({ status: 'in_progress' });
    }
    async start(id) {
        const { data, error } = await this.supabase
            .from('collections')
            .update({ status: 'in_progress', started_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();
        this.handleError(error);
        return new collection_entity_1.Collection(this.toEntity(data));
    }
    async end(id) {
        const { data, error } = await this.supabase
            .from('collections')
            .update({ status: 'completed', ended_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();
        this.handleError(error);
        return new collection_entity_1.Collection(this.toEntity(data));
    }
    async markIncomplete(id, reason) {
        const { data, error } = await this.supabase
            .from('collections')
            .update({
            status: 'incomplete',
            ended_at: new Date().toISOString(),
            incomplete_reason: reason,
        })
            .eq('id', id)
            .select()
            .single();
        this.handleError(error);
        return new collection_entity_1.Collection(this.toEntity(data));
    }
    toEntity(row) {
        return {
            id: row.id,
            vehicleId: row.vehicle_id,
            routeId: row.route_id,
            driverId: row.driver_id,
            shiftId: row.shift_id,
            status: row.status,
            priority: row.priority,
            scheduledDate: row.scheduled_date,
            startedAt: row.started_at ? new Date(row.started_at) : undefined,
            endedAt: row.ended_at ? new Date(row.ended_at) : undefined,
            incompleteReason: row.incomplete_reason,
            notes: row.notes,
            createdAt: new Date(row.created_at),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseCollectionRepository = SupabaseCollectionRepository;
exports.SupabaseCollectionRepository = SupabaseCollectionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseCollectionRepository);


/***/ },

/***/ "./apps/main-server/src/gps/application/gps-flush.service.ts"
/*!*******************************************************************!*\
  !*** ./apps/main-server/src/gps/application/gps-flush.service.ts ***!
  \*******************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var GpsFlushService_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsFlushService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_1 = __webpack_require__(/*! @nestjs/schedule */ "@nestjs/schedule");
const gps_log_entity_1 = __webpack_require__(/*! ../domain/entities/gps-log.entity */ "./apps/main-server/src/gps/domain/entities/gps-log.entity.ts");
const gps_realtime_repository_1 = __webpack_require__(/*! ../domain/repositories/gps-realtime.repository */ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts");
const gps_log_repository_1 = __webpack_require__(/*! ../domain/repositories/gps-log.repository */ "./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts");
let GpsFlushService = GpsFlushService_1 = class GpsFlushService {
    realtimeRepo;
    logRepo;
    logger = new common_1.Logger(GpsFlushService_1.name);
    safeDate(value) {
        const d = new Date(value);
        return isNaN(d.getTime()) ? new Date() : d;
    }
    constructor(realtimeRepo, logRepo) {
        this.realtimeRepo = realtimeRepo;
        this.logRepo = logRepo;
    }
    async flushGpsBuffer() {
        const vehicleIds = await this.realtimeRepo.getBufferedVehicleIds();
        if (vehicleIds.length === 0)
            return;
        const results = await Promise.allSettled(vehicleIds.map(id => this.flushVehicle(id)));
        const flushed = results.filter(r => r.status === 'fulfilled').length;
        const failed = results.filter(r => r.status === 'rejected').length;
        this.logger.log(`GPS flush: ${flushed} flushed, ${failed} failed`);
    }
    async flushVehicle(vehicleId) {
        const { count, pings } = await this.realtimeRepo.snapshotBuffer(vehicleId);
        if (count === 0)
            return;
        const logs = pings.map(p => new gps_log_entity_1.GpsLog({
            id: '',
            vehicleId,
            collectionId: p.collectionId,
            location: { type: 'Point', coordinates: [p.lng, p.lat] },
            accuracy: p.accuracy,
            batteryPct: p.batteryPct,
            gpsQuality: p.gpsQuality,
            gsmSignalDbm: p.gsmSignalDbm,
            timestamp: this.safeDate(p.timestamp),
            truckCapacity: p.truckCapacity,
            event: p.event,
        }));
        try {
            await this.logRepo.flush(logs);
        }
        catch (err) {
            this.logger.error(`Flush failed for vehicle ${vehicleId}, retrying next tick`, err);
            throw err;
        }
        try {
            await this.realtimeRepo.trimBuffer(vehicleId, count);
        }
        catch (trimErr) {
            this.logger.error(`trimBuffer failed for vehicle ${vehicleId} — duplicates possible next tick`, trimErr);
        }
    }
};
exports.GpsFlushService = GpsFlushService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_a = typeof Promise !== "undefined" && Promise) === "function" ? _a : Object)
], GpsFlushService.prototype, "flushGpsBuffer", null);
exports.GpsFlushService = GpsFlushService = GpsFlushService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_realtime_repository_1.GPS_REALTIME_REPOSITORY)),
    __param(1, (0, common_1.Inject)(gps_log_repository_1.GPS_LOG_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object])
], GpsFlushService);


/***/ },

/***/ "./apps/main-server/src/gps/application/use-cases/get-gps-history.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/gps/application/use-cases/get-gps-history.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetGpsHistoryUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const gps_log_repository_1 = __webpack_require__(/*! ../../domain/repositories/gps-log.repository */ "./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts");
let GetGpsHistoryUseCase = class GetGpsHistoryUseCase {
    logRepo;
    constructor(logRepo) {
        this.logRepo = logRepo;
    }
    execute(vehicleId, from, to) {
        return this.logRepo.getHistory(vehicleId, new Date(from), new Date(to));
    }
};
exports.GetGpsHistoryUseCase = GetGpsHistoryUseCase;
exports.GetGpsHistoryUseCase = GetGpsHistoryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_log_repository_1.GPS_LOG_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetGpsHistoryUseCase);


/***/ },

/***/ "./apps/main-server/src/gps/application/use-cases/get-live-gps.use-case.ts"
/*!*********************************************************************************!*\
  !*** ./apps/main-server/src/gps/application/use-cases/get-live-gps.use-case.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetLiveGpsUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const gps_realtime_repository_1 = __webpack_require__(/*! ../../domain/repositories/gps-realtime.repository */ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts");
let GetLiveGpsUseCase = class GetLiveGpsUseCase {
    realtimeRepo;
    constructor(realtimeRepo) {
        this.realtimeRepo = realtimeRepo;
    }
    execute() {
        return this.realtimeRepo.getLive();
    }
};
exports.GetLiveGpsUseCase = GetLiveGpsUseCase;
exports.GetLiveGpsUseCase = GetLiveGpsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_realtime_repository_1.GPS_REALTIME_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetLiveGpsUseCase);


/***/ },

/***/ "./apps/main-server/src/gps/application/use-cases/record-gps-ping.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/gps/application/use-cases/record-gps-ping.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var RecordGpsPingUseCase_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RecordGpsPingUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const gps_realtime_repository_1 = __webpack_require__(/*! ../../domain/repositories/gps-realtime.repository */ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts");
const gps_log_repository_1 = __webpack_require__(/*! ../../domain/repositories/gps-log.repository */ "./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts");
const gps_log_entity_1 = __webpack_require__(/*! ../../domain/entities/gps-log.entity */ "./apps/main-server/src/gps/domain/entities/gps-log.entity.ts");
const ai_analysis_service_1 = __webpack_require__(/*! ../../../ai-analysis/ai-analysis.service */ "./apps/main-server/src/ai-analysis/ai-analysis.service.ts");
let RecordGpsPingUseCase = RecordGpsPingUseCase_1 = class RecordGpsPingUseCase {
    realtimeRepo;
    logRepo;
    aiAnalysis;
    logger = new common_1.Logger(RecordGpsPingUseCase_1.name);
    constructor(realtimeRepo, logRepo, aiAnalysis) {
        this.realtimeRepo = realtimeRepo;
        this.logRepo = logRepo;
        this.aiAnalysis = aiAnalysis;
    }
    async execute(dto) {
        await this.realtimeRepo.ping(dto);
        try {
            const timestamp = this.safeDate(dto.timestamp);
            const log = new gps_log_entity_1.GpsLog({
                id: '',
                vehicleId: dto.vehicleId,
                collectionId: dto.collectionId,
                location: { type: 'Point', coordinates: [dto.lng, dto.lat] },
                accuracy: dto.accuracy,
                batteryPct: dto.batteryPct ?? 0,
                gpsQuality: dto.gpsQuality,
                gsmSignalDbm: dto.gsmSignalDbm ?? 0,
                timestamp,
                truckCapacity: dto.truckCapacity,
                event: dto.event,
            });
            await this.logRepo.flush([log]);
            this.logger.log(`[DB] ✅ Ping guardado en Supabase para vehículo ${dto.vehicleId}`);
        }
        catch (err) {
            this.logger.warn(`[DB] ⚠️ Fallo guardado directo, el cron de respaldo lo reintentará: ${err.message}`);
        }
        if (dto.event || dto.truckCapacity === 'lleno') {
            this.aiAnalysis.analyzeEvent(dto.vehicleId, dto.event || 'none', dto.truckCapacity || 'desconocido', dto.lat, dto.lng).catch(e => console.error('Error in AI Analysis:', e));
        }
    }
    safeDate(value) {
        const d = new Date(value);
        return isNaN(d.getTime()) ? new Date() : d;
    }
};
exports.RecordGpsPingUseCase = RecordGpsPingUseCase;
exports.RecordGpsPingUseCase = RecordGpsPingUseCase = RecordGpsPingUseCase_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_realtime_repository_1.GPS_REALTIME_REPOSITORY)),
    __param(1, (0, common_1.Inject)(gps_log_repository_1.GPS_LOG_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object, typeof (_a = typeof ai_analysis_service_1.AiAnalysisService !== "undefined" && ai_analysis_service_1.AiAnalysisService) === "function" ? _a : Object])
], RecordGpsPingUseCase);


/***/ },

/***/ "./apps/main-server/src/gps/domain/entities/gps-log.entity.ts"
/*!********************************************************************!*\
  !*** ./apps/main-server/src/gps/domain/entities/gps-log.entity.ts ***!
  \********************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsLog = void 0;
class GpsLog {
    id;
    vehicleId;
    collectionId;
    location;
    accuracy;
    batteryPct;
    gpsQuality;
    gsmSignalDbm;
    timestamp;
    truckCapacity;
    event;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.GpsLog = GpsLog;


/***/ },

/***/ "./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts"
/*!****************************************************************************!*\
  !*** ./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts ***!
  \****************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_LOG_REPOSITORY = void 0;
exports.GPS_LOG_REPOSITORY = 'GPS_LOG_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts"
/*!*********************************************************************************!*\
  !*** ./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_REALTIME_REPOSITORY = void 0;
exports.GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/gps/gps.controller.ts"
/*!****************************************************!*\
  !*** ./apps/main-server/src/gps/gps.controller.ts ***!
  \****************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const record_gps_ping_use_case_1 = __webpack_require__(/*! ./application/use-cases/record-gps-ping.use-case */ "./apps/main-server/src/gps/application/use-cases/record-gps-ping.use-case.ts");
const get_live_gps_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-live-gps.use-case */ "./apps/main-server/src/gps/application/use-cases/get-live-gps.use-case.ts");
const get_gps_history_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-gps-history.use-case */ "./apps/main-server/src/gps/application/use-cases/get-gps-history.use-case.ts");
let GpsController = class GpsController {
    recordPing;
    getLive;
    getHistory;
    constructor(recordPing, getLive, getHistory) {
        this.recordPing = recordPing;
        this.getLive = getLive;
        this.getHistory = getHistory;
    }
    ping(dto) {
        return this.recordPing.execute(dto);
    }
    pingEvent(dto) {
        return this.recordPing.execute(dto);
    }
    live() {
        return this.getLive.execute();
    }
    history(payload) {
        return this.getHistory.execute(payload.vehicleId, payload.from, payload.to);
    }
};
exports.GpsController = GpsController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.GPS_PATTERNS.PING),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof domain_1.GpsPingDto !== "undefined" && domain_1.GpsPingDto) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "ping", null);
__decorate([
    (0, microservices_1.EventPattern)(contracts_1.GPS_PATTERNS.PING),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof domain_1.GpsPingDto !== "undefined" && domain_1.GpsPingDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "pingEvent", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.GPS_PATTERNS.GET_LIVE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "live", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.GPS_PATTERNS.GET_HISTORY),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "history", null);
exports.GpsController = GpsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof record_gps_ping_use_case_1.RecordGpsPingUseCase !== "undefined" && record_gps_ping_use_case_1.RecordGpsPingUseCase) === "function" ? _a : Object, typeof (_b = typeof get_live_gps_use_case_1.GetLiveGpsUseCase !== "undefined" && get_live_gps_use_case_1.GetLiveGpsUseCase) === "function" ? _b : Object, typeof (_c = typeof get_gps_history_use_case_1.GetGpsHistoryUseCase !== "undefined" && get_gps_history_use_case_1.GetGpsHistoryUseCase) === "function" ? _c : Object])
], GpsController);


/***/ },

/***/ "./apps/main-server/src/gps/gps.module.ts"
/*!************************************************!*\
  !*** ./apps/main-server/src/gps/gps.module.ts ***!
  \************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const gps_realtime_repository_1 = __webpack_require__(/*! ./domain/repositories/gps-realtime.repository */ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts");
const gps_log_repository_1 = __webpack_require__(/*! ./domain/repositories/gps-log.repository */ "./apps/main-server/src/gps/domain/repositories/gps-log.repository.ts");
const redis_gps_repository_1 = __webpack_require__(/*! ./infrastructure/cache/redis-gps.repository */ "./apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts");
const supabase_gps_log_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-gps-log.repository */ "./apps/main-server/src/gps/infrastructure/persistence/supabase-gps-log.repository.ts");
const gps_flush_service_1 = __webpack_require__(/*! ./application/gps-flush.service */ "./apps/main-server/src/gps/application/gps-flush.service.ts");
const record_gps_ping_use_case_1 = __webpack_require__(/*! ./application/use-cases/record-gps-ping.use-case */ "./apps/main-server/src/gps/application/use-cases/record-gps-ping.use-case.ts");
const get_live_gps_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-live-gps.use-case */ "./apps/main-server/src/gps/application/use-cases/get-live-gps.use-case.ts");
const get_gps_history_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-gps-history.use-case */ "./apps/main-server/src/gps/application/use-cases/get-gps-history.use-case.ts");
const gps_controller_1 = __webpack_require__(/*! ./gps.controller */ "./apps/main-server/src/gps/gps.controller.ts");
const ai_analysis_module_1 = __webpack_require__(/*! ../ai-analysis/ai-analysis.module */ "./apps/main-server/src/ai-analysis/ai-analysis.module.ts");
let GpsModule = class GpsModule {
};
exports.GpsModule = GpsModule;
exports.GpsModule = GpsModule = __decorate([
    (0, common_1.Module)({
        imports: [ai_analysis_module_1.AiAnalysisModule],
        controllers: [gps_controller_1.GpsController],
        providers: [
            { provide: gps_realtime_repository_1.GPS_REALTIME_REPOSITORY, useClass: redis_gps_repository_1.RedisGpsRepository },
            { provide: gps_log_repository_1.GPS_LOG_REPOSITORY, useClass: supabase_gps_log_repository_1.SupabaseGpsLogRepository },
            gps_flush_service_1.GpsFlushService,
            record_gps_ping_use_case_1.RecordGpsPingUseCase,
            get_live_gps_use_case_1.GetLiveGpsUseCase,
            get_gps_history_use_case_1.GetGpsHistoryUseCase,
        ],
        exports: [gps_realtime_repository_1.GPS_REALTIME_REPOSITORY, gps_log_repository_1.GPS_LOG_REPOSITORY],
    })
], GpsModule);


/***/ },

/***/ "./apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts"
/*!*******************************************************************************!*\
  !*** ./apps/main-server/src/gps/infrastructure/cache/redis-gps.repository.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var RedisGpsRepository_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RedisGpsRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const ioredis_1 = __importDefault(__webpack_require__(/*! ioredis */ "ioredis"));
let RedisGpsRepository = RedisGpsRepository_1 = class RedisGpsRepository {
    redis;
    logger = new common_1.Logger(RedisGpsRepository_1.name);
    constructor(redis) {
        this.redis = redis;
    }
    async ping(dto) {
        const payload = JSON.stringify({
            lat: dto.lat,
            lng: dto.lng,
            accuracy: dto.accuracy,
            batteryPct: dto.batteryPct,
            gpsQuality: dto.gpsQuality,
            gsmSignalDbm: dto.gsmSignalDbm,
            timestamp: dto.timestamp,
            collectionId: dto.collectionId,
            truckCapacity: dto.truckCapacity,
            event: dto.event,
        });
        const posKey = `vehicle:${dto.vehicleId}:position`;
        const bufferKey = `vehicle:${dto.vehicleId}:buffer`;
        await this.redis.set(posKey, payload, 'EX', 3600);
        await this.redis.lpush(bufferKey, payload);
        await this.redis.expire(bufferKey, 3600);
    }
    async getLive() {
        const keys = await this.redis.keys('vehicle:*:position');
        if (keys.length === 0)
            return {};
        const values = await this.redis.mget(...keys);
        const result = {};
        keys.forEach((key, i) => {
            const raw = values[i];
            if (!raw)
                return;
            const { lat, lng } = JSON.parse(raw);
            const vehicleId = key.split(':')[1];
            result[vehicleId] = { type: 'Point', coordinates: [lng, lat] };
        });
        return result;
    }
    async getBufferedVehicleIds() {
        const keys = await this.redis.keys('vehicle:*:buffer');
        return keys.map(k => k.slice('vehicle:'.length, k.length - ':buffer'.length));
    }
    async snapshotBuffer(vehicleId) {
        const key = `vehicle:${vehicleId}:buffer`;
        const count = await this.redis.llen(key);
        if (count === 0)
            return { count: 0, pings: [] };
        const raw = await this.redis.lrange(key, 0, count - 1);
        const pings = raw.flatMap(r => {
            try {
                return [JSON.parse(r)];
            }
            catch {
                this.logger.warn(`Skipping malformed GPS buffer entry: ${r}`);
                return [];
            }
        });
        return { count, pings };
    }
    async trimBuffer(vehicleId, count) {
        await this.redis.ltrim(`vehicle:${vehicleId}:buffer`, count, -1);
    }
};
exports.RedisGpsRepository = RedisGpsRepository;
exports.RedisGpsRepository = RedisGpsRepository = RedisGpsRepository_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof ioredis_1.default !== "undefined" && ioredis_1.default) === "function" ? _a : Object])
], RedisGpsRepository);


/***/ },

/***/ "./apps/main-server/src/gps/infrastructure/persistence/supabase-gps-log.repository.ts"
/*!********************************************************************************************!*\
  !*** ./apps/main-server/src/gps/infrastructure/persistence/supabase-gps-log.repository.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseGpsLogRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const gps_log_entity_1 = __webpack_require__(/*! ../../domain/entities/gps-log.entity */ "./apps/main-server/src/gps/domain/entities/gps-log.entity.ts");
let SupabaseGpsLogRepository = class SupabaseGpsLogRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async flush(logs) {
        if (logs.length === 0)
            return;
        const payload = logs.map((l) => ({
            vehicleId: l.vehicleId,
            collectionId: l.collectionId ?? null,
            location: JSON.stringify(l.location),
            accuracy: l.accuracy ?? null,
            batteryPct: l.batteryPct,
            gpsQuality: l.gpsQuality,
            gsmSignalDbm: l.gsmSignalDbm,
            timestamp: l.timestamp.toISOString(),
            truckCapacity: l.truckCapacity ?? null,
            event: l.event ?? null,
        }));
        const { error } = await this.supabase.rpc('flush_gps_logs', { p_logs: payload });
        this.handleError(error);
    }
    async getHistory(vehicleId, from, to) {
        const { data, error } = await this.supabase
            .from('gps_logs')
            .select('id, vehicle_id, collection_id, accuracy, battery_pct, gps_quality, gsm_signal_dbm, timestamp, created_at, ST_AsGeoJSON(location)::json as location_json')
            .eq('vehicle_id', vehicleId)
            .gte('timestamp', from.toISOString())
            .lte('timestamp', to.toISOString())
            .order('timestamp', { ascending: true });
        this.handleError(error);
        return (data ?? []).map((r) => new gps_log_entity_1.GpsLog(this.toEntity(r)));
    }
    toEntity(row) {
        return {
            id: row.id,
            vehicleId: row.vehicle_id,
            collectionId: row.collection_id,
            location: row.location_json,
            accuracy: row.accuracy,
            batteryPct: row.battery_pct,
            gpsQuality: row.gps_quality,
            gsmSignalDbm: row.gsm_signal_dbm,
            timestamp: new Date(row.timestamp),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseGpsLogRepository = SupabaseGpsLogRepository;
exports.SupabaseGpsLogRepository = SupabaseGpsLogRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseGpsLogRepository);


/***/ },

/***/ "./apps/main-server/src/main.ts"
/*!**************************************!*\
  !*** ./apps/main-server/src/main.ts ***!
  \**************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const app_module_1 = __webpack_require__(/*! ./app.module */ "./apps/main-server/src/app.module.ts");
const helmet_1 = __importDefault(__webpack_require__(/*! helmet */ "helmet"));
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.enableCors({
        origin: process.env.CORS_ORIGIN || '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.connectMicroservice({
        transport: microservices_1.Transport.REDIS,
        options: {
            url: process.env.REDIS_URL ?? 'redis://localhost:6379',
        },
    });
    await app.startAllMicroservices();
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


/***/ },

/***/ "./apps/main-server/src/routes/application/use-cases/create-route.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/routes/application/use-cases/create-route.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateRouteUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const route_repository_1 = __webpack_require__(/*! ../../domain/repositories/route.repository */ "./apps/main-server/src/routes/domain/repositories/route.repository.ts");
let CreateRouteUseCase = class CreateRouteUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(dto) {
        return this.repo.create(dto);
    }
};
exports.CreateRouteUseCase = CreateRouteUseCase;
exports.CreateRouteUseCase = CreateRouteUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(route_repository_1.ROUTE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateRouteUseCase);


/***/ },

/***/ "./apps/main-server/src/routes/application/use-cases/find-all-routes.use-case.ts"
/*!***************************************************************************************!*\
  !*** ./apps/main-server/src/routes/application/use-cases/find-all-routes.use-case.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindAllRoutesUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const route_repository_1 = __webpack_require__(/*! ../../domain/repositories/route.repository */ "./apps/main-server/src/routes/domain/repositories/route.repository.ts");
let FindAllRoutesUseCase = class FindAllRoutesUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findAll();
    }
};
exports.FindAllRoutesUseCase = FindAllRoutesUseCase;
exports.FindAllRoutesUseCase = FindAllRoutesUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(route_repository_1.ROUTE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllRoutesUseCase);


/***/ },

/***/ "./apps/main-server/src/routes/application/use-cases/find-route.use-case.ts"
/*!**********************************************************************************!*\
  !*** ./apps/main-server/src/routes/application/use-cases/find-route.use-case.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindRouteUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const route_repository_1 = __webpack_require__(/*! ../../domain/repositories/route.repository */ "./apps/main-server/src/routes/domain/repositories/route.repository.ts");
let FindRouteUseCase = class FindRouteUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id) {
        const route = await this.repo.findById(id);
        if (!route)
            throw new common_1.NotFoundException(`Route ${id} not found`);
        return route;
    }
};
exports.FindRouteUseCase = FindRouteUseCase;
exports.FindRouteUseCase = FindRouteUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(route_repository_1.ROUTE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindRouteUseCase);


/***/ },

/***/ "./apps/main-server/src/routes/application/use-cases/update-route.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/routes/application/use-cases/update-route.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateRouteUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const route_repository_1 = __webpack_require__(/*! ../../domain/repositories/route.repository */ "./apps/main-server/src/routes/domain/repositories/route.repository.ts");
let UpdateRouteUseCase = class UpdateRouteUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, partial) {
        return this.repo.update(id, partial);
    }
};
exports.UpdateRouteUseCase = UpdateRouteUseCase;
exports.UpdateRouteUseCase = UpdateRouteUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(route_repository_1.ROUTE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateRouteUseCase);


/***/ },

/***/ "./apps/main-server/src/routes/domain/entities/route.entity.ts"
/*!*********************************************************************!*\
  !*** ./apps/main-server/src/routes/domain/entities/route.entity.ts ***!
  \*********************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Route = void 0;
class Route {
    id;
    name;
    description;
    routeType;
    geometry;
    distanceKm;
    hasSteepTerrain;
    hasNarrowAlleys;
    collectionNotes;
    isActive;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.Route = Route;


/***/ },

/***/ "./apps/main-server/src/routes/domain/repositories/route.repository.ts"
/*!*****************************************************************************!*\
  !*** ./apps/main-server/src/routes/domain/repositories/route.repository.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ROUTE_REPOSITORY = void 0;
exports.ROUTE_REPOSITORY = 'ROUTE_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/routes/infrastructure/persistence/supabase-route.repository.ts"
/*!*********************************************************************************************!*\
  !*** ./apps/main-server/src/routes/infrastructure/persistence/supabase-route.repository.ts ***!
  \*********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseRouteRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const route_entity_1 = __webpack_require__(/*! ../../domain/entities/route.entity */ "./apps/main-server/src/routes/domain/entities/route.entity.ts");
let SupabaseRouteRepository = class SupabaseRouteRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase.rpc('insert_route', {
            p_name: dto.name,
            p_description: dto.description ?? null,
            p_route_type: dto.routeType,
            p_geometry_json: JSON.stringify(dto.geometry),
            p_has_steep_terrain: dto.hasSteepTerrain ?? false,
            p_has_narrow_alleys: dto.hasNarrowAlleys ?? false,
            p_collection_notes: dto.collectionNotes ?? null,
        });
        this.handleError(error);
        return this.fetchById(data.id);
    }
    async findById(id) {
        const { data, error } = await this.supabase
            .from('routes')
            .select('id, name, description, route_type, distance_km, has_steep_terrain, has_narrow_alleys, collection_notes, is_active, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
            .eq('id', id)
            .maybeSingle();
        this.handleError(error);
        return data ? new route_entity_1.Route(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase
            .from('routes')
            .select('id, name, description, route_type, distance_km, has_steep_terrain, has_narrow_alleys, collection_notes, is_active, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
            .order('created_at', { ascending: false });
        this.handleError(error);
        return (data ?? []).map((r) => new route_entity_1.Route(this.toEntity(r)));
    }
    async update(id, partial) {
        const patch = {};
        if (partial.name)
            patch.name = partial.name;
        if (partial.description !== undefined)
            patch.description = partial.description;
        if (partial.routeType)
            patch.route_type = partial.routeType;
        if (partial.hasSteepTerrain !== undefined)
            patch.has_steep_terrain = partial.hasSteepTerrain;
        if (partial.hasNarrowAlleys !== undefined)
            patch.has_narrow_alleys = partial.hasNarrowAlleys;
        if (partial.collectionNotes !== undefined)
            patch.collection_notes = partial.collectionNotes;
        if (partial.isActive !== undefined)
            patch.is_active = partial.isActive;
        const { error } = await this.supabase.from('routes').update(patch).eq('id', id);
        this.handleError(error);
        return this.fetchById(id);
    }
    async fetchById(id) {
        const route = await this.findById(id);
        if (!route)
            throw new common_1.InternalServerErrorException(`Route ${id} not found after write`);
        return route;
    }
    toEntity(row) {
        return {
            id: row.id,
            name: row.name,
            description: row.description,
            routeType: row.route_type,
            geometry: row.geometry_json,
            distanceKm: row.distance_km,
            hasSteepTerrain: row.has_steep_terrain,
            hasNarrowAlleys: row.has_narrow_alleys,
            collectionNotes: row.collection_notes,
            isActive: row.is_active,
            createdAt: new Date(row.created_at),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseRouteRepository = SupabaseRouteRepository;
exports.SupabaseRouteRepository = SupabaseRouteRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseRouteRepository);


/***/ },

/***/ "./apps/main-server/src/routes/routes.controller.ts"
/*!**********************************************************!*\
  !*** ./apps/main-server/src/routes/routes.controller.ts ***!
  \**********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RoutesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-route.use-case */ "./apps/main-server/src/routes/application/use-cases/create-route.use-case.ts");
const find_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-route.use-case */ "./apps/main-server/src/routes/application/use-cases/find-route.use-case.ts");
const find_all_routes_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-routes.use-case */ "./apps/main-server/src/routes/application/use-cases/find-all-routes.use-case.ts");
const update_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-route.use-case */ "./apps/main-server/src/routes/application/use-cases/update-route.use-case.ts");
let RoutesController = class RoutesController {
    createRoute;
    findRoute;
    findAllRoutes;
    updateRoute;
    constructor(createRoute, findRoute, findAllRoutes, updateRoute) {
        this.createRoute = createRoute;
        this.findRoute = findRoute;
        this.findAllRoutes = findAllRoutes;
        this.updateRoute = updateRoute;
    }
    create(dto) {
        return this.createRoute.execute(dto);
    }
    findOne(payload) {
        return this.findRoute.execute(payload.id);
    }
    findAll() {
        return this.findAllRoutes.execute();
    }
    update(payload) {
        return this.updateRoute.execute(payload.id, payload.data);
    }
};
exports.RoutesController = RoutesController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.ROUTES_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof domain_1.CreateRouteDto !== "undefined" && domain_1.CreateRouteDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.ROUTES_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.ROUTES_PATTERNS.FIND_ALL),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.ROUTES_PATTERNS.UPDATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "update", null);
exports.RoutesController = RoutesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_route_use_case_1.CreateRouteUseCase !== "undefined" && create_route_use_case_1.CreateRouteUseCase) === "function" ? _a : Object, typeof (_b = typeof find_route_use_case_1.FindRouteUseCase !== "undefined" && find_route_use_case_1.FindRouteUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_routes_use_case_1.FindAllRoutesUseCase !== "undefined" && find_all_routes_use_case_1.FindAllRoutesUseCase) === "function" ? _c : Object, typeof (_d = typeof update_route_use_case_1.UpdateRouteUseCase !== "undefined" && update_route_use_case_1.UpdateRouteUseCase) === "function" ? _d : Object])
], RoutesController);


/***/ },

/***/ "./apps/main-server/src/routes/routes.module.ts"
/*!******************************************************!*\
  !*** ./apps/main-server/src/routes/routes.module.ts ***!
  \******************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RoutesModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const route_repository_1 = __webpack_require__(/*! ./domain/repositories/route.repository */ "./apps/main-server/src/routes/domain/repositories/route.repository.ts");
const supabase_route_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-route.repository */ "./apps/main-server/src/routes/infrastructure/persistence/supabase-route.repository.ts");
const create_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-route.use-case */ "./apps/main-server/src/routes/application/use-cases/create-route.use-case.ts");
const find_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-route.use-case */ "./apps/main-server/src/routes/application/use-cases/find-route.use-case.ts");
const find_all_routes_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-routes.use-case */ "./apps/main-server/src/routes/application/use-cases/find-all-routes.use-case.ts");
const update_route_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-route.use-case */ "./apps/main-server/src/routes/application/use-cases/update-route.use-case.ts");
const routes_controller_1 = __webpack_require__(/*! ./routes.controller */ "./apps/main-server/src/routes/routes.controller.ts");
let RoutesModule = class RoutesModule {
};
exports.RoutesModule = RoutesModule;
exports.RoutesModule = RoutesModule = __decorate([
    (0, common_1.Module)({
        controllers: [routes_controller_1.RoutesController],
        providers: [
            { provide: route_repository_1.ROUTE_REPOSITORY, useClass: supabase_route_repository_1.SupabaseRouteRepository },
            create_route_use_case_1.CreateRouteUseCase,
            find_route_use_case_1.FindRouteUseCase,
            find_all_routes_use_case_1.FindAllRoutesUseCase,
            update_route_use_case_1.UpdateRouteUseCase,
        ],
        exports: [route_repository_1.ROUTE_REPOSITORY],
    })
], RoutesModule);


/***/ },

/***/ "./apps/main-server/src/shifts/application/use-cases/create-shift.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/shifts/application/use-cases/create-shift.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateShiftUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const shift_repository_1 = __webpack_require__(/*! ../../domain/repositories/shift.repository */ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts");
let CreateShiftUseCase = class CreateShiftUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(dto) {
        return this.repo.create(dto);
    }
};
exports.CreateShiftUseCase = CreateShiftUseCase;
exports.CreateShiftUseCase = CreateShiftUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(shift_repository_1.SHIFT_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateShiftUseCase);


/***/ },

/***/ "./apps/main-server/src/shifts/application/use-cases/find-all-shifts.use-case.ts"
/*!***************************************************************************************!*\
  !*** ./apps/main-server/src/shifts/application/use-cases/find-all-shifts.use-case.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindAllShiftsUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const shift_repository_1 = __webpack_require__(/*! ../../domain/repositories/shift.repository */ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts");
let FindAllShiftsUseCase = class FindAllShiftsUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findAll();
    }
};
exports.FindAllShiftsUseCase = FindAllShiftsUseCase;
exports.FindAllShiftsUseCase = FindAllShiftsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(shift_repository_1.SHIFT_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllShiftsUseCase);


/***/ },

/***/ "./apps/main-server/src/shifts/application/use-cases/find-shift.use-case.ts"
/*!**********************************************************************************!*\
  !*** ./apps/main-server/src/shifts/application/use-cases/find-shift.use-case.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindShiftUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const shift_repository_1 = __webpack_require__(/*! ../../domain/repositories/shift.repository */ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts");
let FindShiftUseCase = class FindShiftUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id) {
        return this.repo.findById(id);
    }
};
exports.FindShiftUseCase = FindShiftUseCase;
exports.FindShiftUseCase = FindShiftUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(shift_repository_1.SHIFT_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindShiftUseCase);


/***/ },

/***/ "./apps/main-server/src/shifts/application/use-cases/update-shift.use-case.ts"
/*!************************************************************************************!*\
  !*** ./apps/main-server/src/shifts/application/use-cases/update-shift.use-case.ts ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateShiftUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const shift_repository_1 = __webpack_require__(/*! ../../domain/repositories/shift.repository */ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts");
let UpdateShiftUseCase = class UpdateShiftUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, partial) {
        return this.repo.update(id, partial);
    }
};
exports.UpdateShiftUseCase = UpdateShiftUseCase;
exports.UpdateShiftUseCase = UpdateShiftUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(shift_repository_1.SHIFT_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateShiftUseCase);


/***/ },

/***/ "./apps/main-server/src/shifts/domain/entities/shift.entity.ts"
/*!*********************************************************************!*\
  !*** ./apps/main-server/src/shifts/domain/entities/shift.entity.ts ***!
  \*********************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Shift = void 0;
class Shift {
    id;
    name;
    startTime;
    endTime;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.Shift = Shift;


/***/ },

/***/ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts"
/*!*****************************************************************************!*\
  !*** ./apps/main-server/src/shifts/domain/repositories/shift.repository.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SHIFT_REPOSITORY = void 0;
exports.SHIFT_REPOSITORY = 'SHIFT_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/shifts/infrastructure/persistence/supabase-shift.repository.ts"
/*!*********************************************************************************************!*\
  !*** ./apps/main-server/src/shifts/infrastructure/persistence/supabase-shift.repository.ts ***!
  \*********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseShiftRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const shift_entity_1 = __webpack_require__(/*! ../../domain/entities/shift.entity */ "./apps/main-server/src/shifts/domain/entities/shift.entity.ts");
let SupabaseShiftRepository = class SupabaseShiftRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase
            .from('shifts')
            .insert({ name: dto.name, start_time: dto.startTime, end_time: dto.endTime })
            .select()
            .single();
        this.handleError(error);
        return new shift_entity_1.Shift(this.toEntity(data));
    }
    async findById(id) {
        const { data, error } = await this.supabase.from('shifts').select().eq('id', id).maybeSingle();
        this.handleError(error);
        return data ? new shift_entity_1.Shift(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase.from('shifts').select().order('created_at', { ascending: true });
        this.handleError(error);
        return (data ?? []).map((r) => new shift_entity_1.Shift(this.toEntity(r)));
    }
    async update(id, partial) {
        const patch = {};
        if (partial.name)
            patch.name = partial.name;
        if (partial.startTime)
            patch.start_time = partial.startTime;
        if (partial.endTime)
            patch.end_time = partial.endTime;
        const { data, error } = await this.supabase.from('shifts').update(patch).eq('id', id).select().single();
        this.handleError(error);
        return new shift_entity_1.Shift(this.toEntity(data));
    }
    toEntity(row) {
        const startTime = row.start_time.slice(0, 5);
        const endTime = row.end_time.slice(0, 5);
        return {
            id: row.id,
            name: row.name,
            startTime,
            endTime,
            createdAt: new Date(row.created_at),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseShiftRepository = SupabaseShiftRepository;
exports.SupabaseShiftRepository = SupabaseShiftRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseShiftRepository);


/***/ },

/***/ "./apps/main-server/src/shifts/shifts.controller.ts"
/*!**********************************************************!*\
  !*** ./apps/main-server/src/shifts/shifts.controller.ts ***!
  \**********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ShiftsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/create-shift.use-case.ts");
const find_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/find-shift.use-case.ts");
const find_all_shifts_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-shifts.use-case */ "./apps/main-server/src/shifts/application/use-cases/find-all-shifts.use-case.ts");
const update_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/update-shift.use-case.ts");
let ShiftsController = class ShiftsController {
    createShift;
    findShift;
    findAllShifts;
    updateShift;
    constructor(createShift, findShift, findAllShifts, updateShift) {
        this.createShift = createShift;
        this.findShift = findShift;
        this.findAllShifts = findAllShifts;
        this.updateShift = updateShift;
    }
    create(dto) {
        return this.createShift.execute(dto);
    }
    findOne(payload) {
        return this.findShift.execute(payload.id);
    }
    findAll() {
        return this.findAllShifts.execute();
    }
    update(payload) {
        return this.updateShift.execute(payload.id, payload.data);
    }
};
exports.ShiftsController = ShiftsController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SHIFTS_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof domain_1.CreateShiftDto !== "undefined" && domain_1.CreateShiftDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], ShiftsController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SHIFTS_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ShiftsController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SHIFTS_PATTERNS.FIND_ALL),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ShiftsController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SHIFTS_PATTERNS.UPDATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ShiftsController.prototype, "update", null);
exports.ShiftsController = ShiftsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_shift_use_case_1.CreateShiftUseCase !== "undefined" && create_shift_use_case_1.CreateShiftUseCase) === "function" ? _a : Object, typeof (_b = typeof find_shift_use_case_1.FindShiftUseCase !== "undefined" && find_shift_use_case_1.FindShiftUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_shifts_use_case_1.FindAllShiftsUseCase !== "undefined" && find_all_shifts_use_case_1.FindAllShiftsUseCase) === "function" ? _c : Object, typeof (_d = typeof update_shift_use_case_1.UpdateShiftUseCase !== "undefined" && update_shift_use_case_1.UpdateShiftUseCase) === "function" ? _d : Object])
], ShiftsController);


/***/ },

/***/ "./apps/main-server/src/shifts/shifts.module.ts"
/*!******************************************************!*\
  !*** ./apps/main-server/src/shifts/shifts.module.ts ***!
  \******************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ShiftsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const shift_repository_1 = __webpack_require__(/*! ./domain/repositories/shift.repository */ "./apps/main-server/src/shifts/domain/repositories/shift.repository.ts");
const supabase_shift_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-shift.repository */ "./apps/main-server/src/shifts/infrastructure/persistence/supabase-shift.repository.ts");
const create_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/create-shift.use-case.ts");
const find_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/find-shift.use-case.ts");
const find_all_shifts_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-shifts.use-case */ "./apps/main-server/src/shifts/application/use-cases/find-all-shifts.use-case.ts");
const update_shift_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-shift.use-case */ "./apps/main-server/src/shifts/application/use-cases/update-shift.use-case.ts");
const shifts_controller_1 = __webpack_require__(/*! ./shifts.controller */ "./apps/main-server/src/shifts/shifts.controller.ts");
let ShiftsModule = class ShiftsModule {
};
exports.ShiftsModule = ShiftsModule;
exports.ShiftsModule = ShiftsModule = __decorate([
    (0, common_1.Module)({
        controllers: [shifts_controller_1.ShiftsController],
        providers: [
            { provide: shift_repository_1.SHIFT_REPOSITORY, useClass: supabase_shift_repository_1.SupabaseShiftRepository },
            create_shift_use_case_1.CreateShiftUseCase,
            find_shift_use_case_1.FindShiftUseCase,
            find_all_shifts_use_case_1.FindAllShiftsUseCase,
            update_shift_use_case_1.UpdateShiftUseCase,
        ],
        exports: [shift_repository_1.SHIFT_REPOSITORY],
    })
], ShiftsModule);


/***/ },

/***/ "./apps/main-server/src/telemetry/application/use-cases/get-latest-telemetry.use-case.ts"
/*!***********************************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/application/use-cases/get-latest-telemetry.use-case.ts ***!
  \***********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetLatestTelemetryUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const device_telemetry_repository_1 = __webpack_require__(/*! ../../domain/repositories/device-telemetry.repository */ "./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts");
let GetLatestTelemetryUseCase = class GetLatestTelemetryUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(vehicleId) {
        return this.repo.getLatest(vehicleId);
    }
};
exports.GetLatestTelemetryUseCase = GetLatestTelemetryUseCase;
exports.GetLatestTelemetryUseCase = GetLatestTelemetryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(device_telemetry_repository_1.DEVICE_TELEMETRY_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetLatestTelemetryUseCase);


/***/ },

/***/ "./apps/main-server/src/telemetry/application/use-cases/get-telemetry-history.use-case.ts"
/*!************************************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/application/use-cases/get-telemetry-history.use-case.ts ***!
  \************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetTelemetryHistoryUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const device_telemetry_repository_1 = __webpack_require__(/*! ../../domain/repositories/device-telemetry.repository */ "./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts");
let GetTelemetryHistoryUseCase = class GetTelemetryHistoryUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(vehicleId, from, to) {
        return this.repo.getHistory(vehicleId, new Date(from), new Date(to));
    }
};
exports.GetTelemetryHistoryUseCase = GetTelemetryHistoryUseCase;
exports.GetTelemetryHistoryUseCase = GetTelemetryHistoryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(device_telemetry_repository_1.DEVICE_TELEMETRY_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetTelemetryHistoryUseCase);


/***/ },

/***/ "./apps/main-server/src/telemetry/application/use-cases/record-telemetry.use-case.ts"
/*!*******************************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/application/use-cases/record-telemetry.use-case.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RecordTelemetryUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const device_telemetry_repository_1 = __webpack_require__(/*! ../../domain/repositories/device-telemetry.repository */ "./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts");
const device_telemetry_entity_1 = __webpack_require__(/*! ../../domain/entities/device-telemetry.entity */ "./apps/main-server/src/telemetry/domain/entities/device-telemetry.entity.ts");
let RecordTelemetryUseCase = class RecordTelemetryUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(data) {
        const telemetry = new device_telemetry_entity_1.DeviceTelemetry({
            id: '',
            vehicleId: data.vehicleId,
            batteryPct: data.batteryPct,
            gpsQuality: data.gpsQuality,
            gsmSignalDbm: data.gsmSignalDbm,
            gsmConnected: data.gsmConnected,
            timestamp: new Date(data.timestamp),
        });
        await this.repo.record(telemetry);
    }
};
exports.RecordTelemetryUseCase = RecordTelemetryUseCase;
exports.RecordTelemetryUseCase = RecordTelemetryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(device_telemetry_repository_1.DEVICE_TELEMETRY_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], RecordTelemetryUseCase);


/***/ },

/***/ "./apps/main-server/src/telemetry/domain/entities/device-telemetry.entity.ts"
/*!***********************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/domain/entities/device-telemetry.entity.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeviceTelemetry = void 0;
class DeviceTelemetry {
    id;
    vehicleId;
    batteryPct;
    gpsQuality;
    gsmSignalDbm;
    gsmConnected;
    timestamp;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.DeviceTelemetry = DeviceTelemetry;


/***/ },

/***/ "./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts"
/*!*******************************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DEVICE_TELEMETRY_REPOSITORY = void 0;
exports.DEVICE_TELEMETRY_REPOSITORY = 'DEVICE_TELEMETRY_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/telemetry/infrastructure/persistence/supabase-device-telemetry.repository.ts"
/*!***********************************************************************************************************!*\
  !*** ./apps/main-server/src/telemetry/infrastructure/persistence/supabase-device-telemetry.repository.ts ***!
  \***********************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseDeviceTelemetryRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const device_telemetry_entity_1 = __webpack_require__(/*! ../../domain/entities/device-telemetry.entity */ "./apps/main-server/src/telemetry/domain/entities/device-telemetry.entity.ts");
let SupabaseDeviceTelemetryRepository = class SupabaseDeviceTelemetryRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async record(telemetry) {
        const { error } = await this.supabase
            .from('device_telemetry')
            .insert({
            vehicle_id: telemetry.vehicleId,
            battery_pct: telemetry.batteryPct,
            gps_quality: telemetry.gpsQuality,
            gsm_signal_dbm: telemetry.gsmSignalDbm,
            gsm_connected: telemetry.gsmConnected,
            timestamp: telemetry.timestamp.toISOString(),
        });
        this.handleError(error);
    }
    async getLatest(vehicleId) {
        const { data, error } = await this.supabase
            .from('device_telemetry')
            .select()
            .eq('vehicle_id', vehicleId)
            .order('timestamp', { ascending: false })
            .limit(1)
            .maybeSingle();
        this.handleError(error);
        return data ? new device_telemetry_entity_1.DeviceTelemetry(this.toEntity(data)) : null;
    }
    async getHistory(vehicleId, from, to) {
        const { data, error } = await this.supabase
            .from('device_telemetry')
            .select()
            .eq('vehicle_id', vehicleId)
            .gte('timestamp', from.toISOString())
            .lte('timestamp', to.toISOString())
            .order('timestamp', { ascending: true });
        this.handleError(error);
        return (data ?? []).map((r) => new device_telemetry_entity_1.DeviceTelemetry(this.toEntity(r)));
    }
    toEntity(row) {
        return {
            id: row.id,
            vehicleId: row.vehicle_id,
            batteryPct: row.battery_pct,
            gpsQuality: row.gps_quality,
            gsmSignalDbm: row.gsm_signal_dbm,
            gsmConnected: row.gsm_connected,
            timestamp: new Date(row.timestamp),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseDeviceTelemetryRepository = SupabaseDeviceTelemetryRepository;
exports.SupabaseDeviceTelemetryRepository = SupabaseDeviceTelemetryRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseDeviceTelemetryRepository);


/***/ },

/***/ "./apps/main-server/src/telemetry/telemetry.controller.ts"
/*!****************************************************************!*\
  !*** ./apps/main-server/src/telemetry/telemetry.controller.ts ***!
  \****************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TelemetryController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const record_telemetry_use_case_1 = __webpack_require__(/*! ./application/use-cases/record-telemetry.use-case */ "./apps/main-server/src/telemetry/application/use-cases/record-telemetry.use-case.ts");
const get_latest_telemetry_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-latest-telemetry.use-case */ "./apps/main-server/src/telemetry/application/use-cases/get-latest-telemetry.use-case.ts");
const get_telemetry_history_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-telemetry-history.use-case */ "./apps/main-server/src/telemetry/application/use-cases/get-telemetry-history.use-case.ts");
let TelemetryController = class TelemetryController {
    recordTelemetry;
    getLatest;
    getHistory;
    constructor(recordTelemetry, getLatest, getHistory) {
        this.recordTelemetry = recordTelemetry;
        this.getLatest = getLatest;
        this.getHistory = getHistory;
    }
    record(data) {
        return this.recordTelemetry.execute(data);
    }
    latest(payload) {
        return this.getLatest.execute(payload.vehicleId);
    }
    history(payload) {
        return this.getHistory.execute(payload.vehicleId, payload.from, payload.to);
    }
};
exports.TelemetryController = TelemetryController;
__decorate([
    (0, microservices_1.EventPattern)(contracts_1.TELEMETRY_PATTERNS.RECORD),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "record", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.TELEMETRY_PATTERNS.GET_LATEST),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "latest", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.TELEMETRY_PATTERNS.GET_HISTORY),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "history", null);
exports.TelemetryController = TelemetryController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof record_telemetry_use_case_1.RecordTelemetryUseCase !== "undefined" && record_telemetry_use_case_1.RecordTelemetryUseCase) === "function" ? _a : Object, typeof (_b = typeof get_latest_telemetry_use_case_1.GetLatestTelemetryUseCase !== "undefined" && get_latest_telemetry_use_case_1.GetLatestTelemetryUseCase) === "function" ? _b : Object, typeof (_c = typeof get_telemetry_history_use_case_1.GetTelemetryHistoryUseCase !== "undefined" && get_telemetry_history_use_case_1.GetTelemetryHistoryUseCase) === "function" ? _c : Object])
], TelemetryController);


/***/ },

/***/ "./apps/main-server/src/telemetry/telemetry.module.ts"
/*!************************************************************!*\
  !*** ./apps/main-server/src/telemetry/telemetry.module.ts ***!
  \************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TelemetryModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const device_telemetry_repository_1 = __webpack_require__(/*! ./domain/repositories/device-telemetry.repository */ "./apps/main-server/src/telemetry/domain/repositories/device-telemetry.repository.ts");
const supabase_device_telemetry_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-device-telemetry.repository */ "./apps/main-server/src/telemetry/infrastructure/persistence/supabase-device-telemetry.repository.ts");
const record_telemetry_use_case_1 = __webpack_require__(/*! ./application/use-cases/record-telemetry.use-case */ "./apps/main-server/src/telemetry/application/use-cases/record-telemetry.use-case.ts");
const get_latest_telemetry_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-latest-telemetry.use-case */ "./apps/main-server/src/telemetry/application/use-cases/get-latest-telemetry.use-case.ts");
const get_telemetry_history_use_case_1 = __webpack_require__(/*! ./application/use-cases/get-telemetry-history.use-case */ "./apps/main-server/src/telemetry/application/use-cases/get-telemetry-history.use-case.ts");
const telemetry_controller_1 = __webpack_require__(/*! ./telemetry.controller */ "./apps/main-server/src/telemetry/telemetry.controller.ts");
let TelemetryModule = class TelemetryModule {
};
exports.TelemetryModule = TelemetryModule;
exports.TelemetryModule = TelemetryModule = __decorate([
    (0, common_1.Module)({
        controllers: [telemetry_controller_1.TelemetryController],
        providers: [
            { provide: device_telemetry_repository_1.DEVICE_TELEMETRY_REPOSITORY, useClass: supabase_device_telemetry_repository_1.SupabaseDeviceTelemetryRepository },
            record_telemetry_use_case_1.RecordTelemetryUseCase,
            get_latest_telemetry_use_case_1.GetLatestTelemetryUseCase,
            get_telemetry_history_use_case_1.GetTelemetryHistoryUseCase,
        ],
        exports: [device_telemetry_repository_1.DEVICE_TELEMETRY_REPOSITORY],
    })
], TelemetryModule);


/***/ },

/***/ "./apps/main-server/src/users/application/use-cases/create-user.use-case.ts"
/*!**********************************************************************************!*\
  !*** ./apps/main-server/src/users/application/use-cases/create-user.use-case.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateUserUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ../../domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
let CreateUserUseCase = class CreateUserUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(dto) {
        return this.repo.create(dto);
    }
};
exports.CreateUserUseCase = CreateUserUseCase;
exports.CreateUserUseCase = CreateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateUserUseCase);


/***/ },

/***/ "./apps/main-server/src/users/application/use-cases/find-all-users.use-case.ts"
/*!*************************************************************************************!*\
  !*** ./apps/main-server/src/users/application/use-cases/find-all-users.use-case.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindAllUsersUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ../../domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
let FindAllUsersUseCase = class FindAllUsersUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findAll();
    }
};
exports.FindAllUsersUseCase = FindAllUsersUseCase;
exports.FindAllUsersUseCase = FindAllUsersUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllUsersUseCase);


/***/ },

/***/ "./apps/main-server/src/users/application/use-cases/find-me.use-case.ts"
/*!******************************************************************************!*\
  !*** ./apps/main-server/src/users/application/use-cases/find-me.use-case.ts ***!
  \******************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindMeUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ../../domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
let FindMeUseCase = class FindMeUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(firebaseUid) {
        const user = await this.repo.findByFirebaseUid(firebaseUid);
        if (!user)
            throw new common_1.NotFoundException(`User with uid ${firebaseUid} not found`);
        return user;
    }
};
exports.FindMeUseCase = FindMeUseCase;
exports.FindMeUseCase = FindMeUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindMeUseCase);


/***/ },

/***/ "./apps/main-server/src/users/application/use-cases/find-user.use-case.ts"
/*!********************************************************************************!*\
  !*** ./apps/main-server/src/users/application/use-cases/find-user.use-case.ts ***!
  \********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindUserUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ../../domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
let FindUserUseCase = class FindUserUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id) {
        const user = await this.repo.findById(id);
        if (!user)
            throw new common_1.NotFoundException(`User ${id} not found`);
        return user;
    }
};
exports.FindUserUseCase = FindUserUseCase;
exports.FindUserUseCase = FindUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindUserUseCase);


/***/ },

/***/ "./apps/main-server/src/users/application/use-cases/update-user.use-case.ts"
/*!**********************************************************************************!*\
  !*** ./apps/main-server/src/users/application/use-cases/update-user.use-case.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateUserUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ../../domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
let UpdateUserUseCase = class UpdateUserUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, partial) {
        return this.repo.update(id, partial);
    }
};
exports.UpdateUserUseCase = UpdateUserUseCase;
exports.UpdateUserUseCase = UpdateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateUserUseCase);


/***/ },

/***/ "./apps/main-server/src/users/domain/entities/user.entity.ts"
/*!*******************************************************************!*\
  !*** ./apps/main-server/src/users/domain/entities/user.entity.ts ***!
  \*******************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.User = void 0;
class User {
    id;
    firebaseUid;
    name;
    role;
    phone;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.User = User;


/***/ },

/***/ "./apps/main-server/src/users/domain/repositories/user.repository.ts"
/*!***************************************************************************!*\
  !*** ./apps/main-server/src/users/domain/repositories/user.repository.ts ***!
  \***************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.USER_REPOSITORY = void 0;
exports.USER_REPOSITORY = 'USER_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/users/infrastructure/persistence/supabase-user.repository.ts"
/*!*******************************************************************************************!*\
  !*** ./apps/main-server/src/users/infrastructure/persistence/supabase-user.repository.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseUserRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const user_entity_1 = __webpack_require__(/*! ../../domain/entities/user.entity */ "./apps/main-server/src/users/domain/entities/user.entity.ts");
let SupabaseUserRepository = class SupabaseUserRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase
            .from('users')
            .insert({ firebase_uid: dto.firebaseUid, name: dto.name, role: dto.role, phone: dto.phone })
            .select()
            .single();
        this.handleError(error);
        return new user_entity_1.User(this.toEntity(data));
    }
    async findById(id) {
        const { data, error } = await this.supabase.from('users').select().eq('id', id).maybeSingle();
        this.handleError(error);
        return data ? new user_entity_1.User(this.toEntity(data)) : null;
    }
    async findByFirebaseUid(uid) {
        const { data, error } = await this.supabase.from('users').select().eq('firebase_uid', uid).maybeSingle();
        this.handleError(error);
        return data ? new user_entity_1.User(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase.from('users').select().order('created_at', { ascending: false });
        this.handleError(error);
        return (data ?? []).map((r) => new user_entity_1.User(this.toEntity(r)));
    }
    async update(id, partial) {
        const patch = {};
        if (partial.name)
            patch.name = partial.name;
        if (partial.role)
            patch.role = partial.role;
        if (partial.phone !== undefined)
            patch.phone = partial.phone;
        const { data, error } = await this.supabase.from('users').update(patch).eq('id', id).select().single();
        this.handleError(error);
        return new user_entity_1.User(this.toEntity(data));
    }
    toEntity(row) {
        return {
            id: row.id,
            firebaseUid: row.firebase_uid,
            name: row.name,
            role: row.role,
            phone: row.phone,
            createdAt: new Date(row.created_at),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseUserRepository = SupabaseUserRepository;
exports.SupabaseUserRepository = SupabaseUserRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseUserRepository);


/***/ },

/***/ "./apps/main-server/src/users/users.controller.ts"
/*!********************************************************!*\
  !*** ./apps/main-server/src/users/users.controller.ts ***!
  \********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-user.use-case */ "./apps/main-server/src/users/application/use-cases/create-user.use-case.ts");
const find_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-user.use-case */ "./apps/main-server/src/users/application/use-cases/find-user.use-case.ts");
const find_me_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-me.use-case */ "./apps/main-server/src/users/application/use-cases/find-me.use-case.ts");
const find_all_users_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-users.use-case */ "./apps/main-server/src/users/application/use-cases/find-all-users.use-case.ts");
const update_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-user.use-case */ "./apps/main-server/src/users/application/use-cases/update-user.use-case.ts");
let UsersController = class UsersController {
    createUser;
    findUser;
    findMe;
    findAllUsers;
    updateUser;
    constructor(createUser, findUser, findMe, findAllUsers, updateUser) {
        this.createUser = createUser;
        this.findUser = findUser;
        this.findMe = findMe;
        this.findAllUsers = findAllUsers;
        this.updateUser = updateUser;
    }
    create(dto) {
        return this.createUser.execute(dto);
    }
    findOne(payload) {
        return this.findUser.execute(payload.id);
    }
    me(payload) {
        return this.findMe.execute(payload.firebaseUid);
    }
    findAll() {
        return this.findAllUsers.execute();
    }
    update(payload) {
        return this.updateUser.execute(payload.id, payload.data);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.USERS_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof domain_1.CreateUserDto !== "undefined" && domain_1.CreateUserDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.USERS_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.USERS_PATTERNS.FIND_ME),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "me", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.USERS_PATTERNS.FIND_ALL),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.USERS_PATTERNS.UPDATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "update", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_user_use_case_1.CreateUserUseCase !== "undefined" && create_user_use_case_1.CreateUserUseCase) === "function" ? _a : Object, typeof (_b = typeof find_user_use_case_1.FindUserUseCase !== "undefined" && find_user_use_case_1.FindUserUseCase) === "function" ? _b : Object, typeof (_c = typeof find_me_use_case_1.FindMeUseCase !== "undefined" && find_me_use_case_1.FindMeUseCase) === "function" ? _c : Object, typeof (_d = typeof find_all_users_use_case_1.FindAllUsersUseCase !== "undefined" && find_all_users_use_case_1.FindAllUsersUseCase) === "function" ? _d : Object, typeof (_e = typeof update_user_use_case_1.UpdateUserUseCase !== "undefined" && update_user_use_case_1.UpdateUserUseCase) === "function" ? _e : Object])
], UsersController);


/***/ },

/***/ "./apps/main-server/src/users/users.module.ts"
/*!****************************************************!*\
  !*** ./apps/main-server/src/users/users.module.ts ***!
  \****************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const user_repository_1 = __webpack_require__(/*! ./domain/repositories/user.repository */ "./apps/main-server/src/users/domain/repositories/user.repository.ts");
const supabase_user_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-user.repository */ "./apps/main-server/src/users/infrastructure/persistence/supabase-user.repository.ts");
const create_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-user.use-case */ "./apps/main-server/src/users/application/use-cases/create-user.use-case.ts");
const find_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-user.use-case */ "./apps/main-server/src/users/application/use-cases/find-user.use-case.ts");
const find_me_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-me.use-case */ "./apps/main-server/src/users/application/use-cases/find-me.use-case.ts");
const find_all_users_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-users.use-case */ "./apps/main-server/src/users/application/use-cases/find-all-users.use-case.ts");
const update_user_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-user.use-case */ "./apps/main-server/src/users/application/use-cases/update-user.use-case.ts");
const users_controller_1 = __webpack_require__(/*! ./users.controller */ "./apps/main-server/src/users/users.controller.ts");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        controllers: [users_controller_1.UsersController],
        providers: [
            { provide: user_repository_1.USER_REPOSITORY, useClass: supabase_user_repository_1.SupabaseUserRepository },
            create_user_use_case_1.CreateUserUseCase,
            find_user_use_case_1.FindUserUseCase,
            find_me_use_case_1.FindMeUseCase,
            find_all_users_use_case_1.FindAllUsersUseCase,
            update_user_use_case_1.UpdateUserUseCase,
        ],
        exports: [user_repository_1.USER_REPOSITORY],
    })
], UsersModule);


/***/ },

/***/ "./apps/main-server/src/vehicles/application/use-cases/create-vehicle.use-case.ts"
/*!****************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/application/use-cases/create-vehicle.use-case.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateVehicleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ../../domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
let CreateVehicleUseCase = class CreateVehicleUseCase {
    vehicleRepo;
    constructor(vehicleRepo) {
        this.vehicleRepo = vehicleRepo;
    }
    async execute(dto) {
        return this.vehicleRepo.create(dto);
    }
};
exports.CreateVehicleUseCase = CreateVehicleUseCase;
exports.CreateVehicleUseCase = CreateVehicleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(vehicle_repository_1.VEHICLE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateVehicleUseCase);


/***/ },

/***/ "./apps/main-server/src/vehicles/application/use-cases/find-all-vehicles.use-case.ts"
/*!*******************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/application/use-cases/find-all-vehicles.use-case.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindAllVehiclesUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ../../domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
let FindAllVehiclesUseCase = class FindAllVehiclesUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findAll();
    }
};
exports.FindAllVehiclesUseCase = FindAllVehiclesUseCase;
exports.FindAllVehiclesUseCase = FindAllVehiclesUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(vehicle_repository_1.VEHICLE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllVehiclesUseCase);


/***/ },

/***/ "./apps/main-server/src/vehicles/application/use-cases/find-vehicle.use-case.ts"
/*!**************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/application/use-cases/find-vehicle.use-case.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FindVehicleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ../../domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
let FindVehicleUseCase = class FindVehicleUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id) {
        const vehicle = await this.repo.findById(id);
        if (!vehicle)
            throw new common_1.NotFoundException(`Vehicle ${id} not found`);
        return vehicle;
    }
};
exports.FindVehicleUseCase = FindVehicleUseCase;
exports.FindVehicleUseCase = FindVehicleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(vehicle_repository_1.VEHICLE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindVehicleUseCase);


/***/ },

/***/ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle-status.use-case.ts"
/*!***********************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/application/use-cases/update-vehicle-status.use-case.ts ***!
  \***********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateVehicleStatusUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ../../domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
let UpdateVehicleStatusUseCase = class UpdateVehicleStatusUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, status) {
        return this.repo.updateStatus(id, status);
    }
};
exports.UpdateVehicleStatusUseCase = UpdateVehicleStatusUseCase;
exports.UpdateVehicleStatusUseCase = UpdateVehicleStatusUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(vehicle_repository_1.VEHICLE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateVehicleStatusUseCase);


/***/ },

/***/ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle.use-case.ts"
/*!****************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/application/use-cases/update-vehicle.use-case.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateVehicleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ../../domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
let UpdateVehicleUseCase = class UpdateVehicleUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, partial) {
        return this.repo.update(id, partial);
    }
};
exports.UpdateVehicleUseCase = UpdateVehicleUseCase;
exports.UpdateVehicleUseCase = UpdateVehicleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(vehicle_repository_1.VEHICLE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateVehicleUseCase);


/***/ },

/***/ "./apps/main-server/src/vehicles/domain/entities/vehicle.entity.ts"
/*!*************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/domain/entities/vehicle.entity.ts ***!
  \*************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Vehicle = void 0;
class Vehicle {
    id;
    economicNumber;
    plates;
    type;
    status;
    brand;
    model;
    year;
    capacityTons;
    notes;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.Vehicle = Vehicle;


/***/ },

/***/ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts"
/*!*********************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VEHICLE_REPOSITORY = void 0;
exports.VEHICLE_REPOSITORY = 'VEHICLE_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/vehicles/infrastructure/persistence/supabase-vehicle.repository.ts"
/*!*************************************************************************************************!*\
  !*** ./apps/main-server/src/vehicles/infrastructure/persistence/supabase-vehicle.repository.ts ***!
  \*************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseVehicleRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const vehicle_entity_1 = __webpack_require__(/*! ../../domain/entities/vehicle.entity */ "./apps/main-server/src/vehicles/domain/entities/vehicle.entity.ts");
let SupabaseVehicleRepository = class SupabaseVehicleRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase
            .from('vehicles')
            .insert({
            economic_number: dto.economicNumber,
            plates: dto.plates,
            type: dto.type,
            capacity_tons: dto.capacityTons,
            brand: dto.brand,
            model: dto.model,
            year: dto.year,
            notes: dto.notes,
        })
            .select()
            .single();
        this.handleError(error);
        return new vehicle_entity_1.Vehicle(this.toEntity(data));
    }
    async findById(id) {
        const { data, error } = await this.supabase.from('vehicles').select().eq('id', id).maybeSingle();
        this.handleError(error);
        return data ? new vehicle_entity_1.Vehicle(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase.from('vehicles').select().order('created_at', { ascending: false });
        this.handleError(error);
        return (data ?? []).map((r) => new vehicle_entity_1.Vehicle(this.toEntity(r)));
    }
    async updateStatus(id, status) {
        const { data, error } = await this.supabase.from('vehicles').update({ status }).eq('id', id).select().single();
        this.handleError(error);
        return new vehicle_entity_1.Vehicle(this.toEntity(data));
    }
    async update(id, partial) {
        const patch = {};
        if (partial.economicNumber)
            patch.economic_number = partial.economicNumber;
        if (partial.plates)
            patch.plates = partial.plates;
        if (partial.type)
            patch.type = partial.type;
        if (partial.brand !== undefined)
            patch.brand = partial.brand;
        if (partial.model !== undefined)
            patch.model = partial.model;
        if (partial.year !== undefined)
            patch.year = partial.year;
        if (partial.capacityTons !== undefined)
            patch.capacity_tons = partial.capacityTons;
        if (partial.notes !== undefined)
            patch.notes = partial.notes;
        const { data, error } = await this.supabase.from('vehicles').update(patch).eq('id', id).select().single();
        this.handleError(error);
        return new vehicle_entity_1.Vehicle(this.toEntity(data));
    }
    toEntity(row) {
        return {
            id: row.id,
            economicNumber: row.economic_number,
            plates: row.plates,
            type: row.type,
            status: row.status,
            brand: row.brand,
            model: row.model,
            year: row.year,
            capacityTons: row.capacity_tons,
            notes: row.notes,
            createdAt: new Date(row.created_at),
        };
    }
    handleError(error) {
        if (error)
            throw new common_1.InternalServerErrorException(error.message);
    }
};
exports.SupabaseVehicleRepository = SupabaseVehicleRepository;
exports.SupabaseVehicleRepository = SupabaseVehicleRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseVehicleRepository);


/***/ },

/***/ "./apps/main-server/src/vehicles/vehicles.controller.ts"
/*!**************************************************************!*\
  !*** ./apps/main-server/src/vehicles/vehicles.controller.ts ***!
  \**************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/create-vehicle.use-case.ts");
const find_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/find-vehicle.use-case.ts");
const find_all_vehicles_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-vehicles.use-case */ "./apps/main-server/src/vehicles/application/use-cases/find-all-vehicles.use-case.ts");
const update_vehicle_status_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-vehicle-status.use-case */ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle-status.use-case.ts");
const update_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle.use-case.ts");
let VehiclesController = class VehiclesController {
    createVehicle;
    findVehicle;
    findAllVehicles;
    updateStatus;
    updateVehicle;
    constructor(createVehicle, findVehicle, findAllVehicles, updateStatus, updateVehicle) {
        this.createVehicle = createVehicle;
        this.findVehicle = findVehicle;
        this.findAllVehicles = findAllVehicles;
        this.updateStatus = updateStatus;
        this.updateVehicle = updateVehicle;
    }
    create(dto) {
        return this.createVehicle.execute(dto);
    }
    findOne(payload) {
        return this.findVehicle.execute(payload.id);
    }
    findAll() {
        return this.findAllVehicles.execute();
    }
    updateVehicleStatus(payload) {
        return this.updateStatus.execute(payload.id, payload.status);
    }
    update(payload) {
        return this.updateVehicle.execute(payload.id, payload.data);
    }
};
exports.VehiclesController = VehiclesController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.VEHICLES_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof domain_1.CreateVehicleDto !== "undefined" && domain_1.CreateVehicleDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.VEHICLES_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.VEHICLES_PATTERNS.FIND_ALL),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.VEHICLES_PATTERNS.UPDATE_STATUS),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "updateVehicleStatus", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.VEHICLES_PATTERNS.UPDATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "update", null);
exports.VehiclesController = VehiclesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_vehicle_use_case_1.CreateVehicleUseCase !== "undefined" && create_vehicle_use_case_1.CreateVehicleUseCase) === "function" ? _a : Object, typeof (_b = typeof find_vehicle_use_case_1.FindVehicleUseCase !== "undefined" && find_vehicle_use_case_1.FindVehicleUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_vehicles_use_case_1.FindAllVehiclesUseCase !== "undefined" && find_all_vehicles_use_case_1.FindAllVehiclesUseCase) === "function" ? _c : Object, typeof (_d = typeof update_vehicle_status_use_case_1.UpdateVehicleStatusUseCase !== "undefined" && update_vehicle_status_use_case_1.UpdateVehicleStatusUseCase) === "function" ? _d : Object, typeof (_e = typeof update_vehicle_use_case_1.UpdateVehicleUseCase !== "undefined" && update_vehicle_use_case_1.UpdateVehicleUseCase) === "function" ? _e : Object])
], VehiclesController);


/***/ },

/***/ "./apps/main-server/src/vehicles/vehicles.module.ts"
/*!**********************************************************!*\
  !*** ./apps/main-server/src/vehicles/vehicles.module.ts ***!
  \**********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const vehicle_repository_1 = __webpack_require__(/*! ./domain/repositories/vehicle.repository */ "./apps/main-server/src/vehicles/domain/repositories/vehicle.repository.ts");
const supabase_vehicle_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-vehicle.repository */ "./apps/main-server/src/vehicles/infrastructure/persistence/supabase-vehicle.repository.ts");
const create_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/create-vehicle.use-case.ts");
const find_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/find-vehicle.use-case.ts");
const find_all_vehicles_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-vehicles.use-case */ "./apps/main-server/src/vehicles/application/use-cases/find-all-vehicles.use-case.ts");
const update_vehicle_status_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-vehicle-status.use-case */ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle-status.use-case.ts");
const update_vehicle_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-vehicle.use-case */ "./apps/main-server/src/vehicles/application/use-cases/update-vehicle.use-case.ts");
const vehicles_controller_1 = __webpack_require__(/*! ./vehicles.controller */ "./apps/main-server/src/vehicles/vehicles.controller.ts");
let VehiclesModule = class VehiclesModule {
};
exports.VehiclesModule = VehiclesModule;
exports.VehiclesModule = VehiclesModule = __decorate([
    (0, common_1.Module)({
        controllers: [vehicles_controller_1.VehiclesController],
        providers: [
            { provide: vehicle_repository_1.VEHICLE_REPOSITORY, useClass: supabase_vehicle_repository_1.SupabaseVehicleRepository },
            create_vehicle_use_case_1.CreateVehicleUseCase,
            find_vehicle_use_case_1.FindVehicleUseCase,
            find_all_vehicles_use_case_1.FindAllVehiclesUseCase,
            update_vehicle_status_use_case_1.UpdateVehicleStatusUseCase,
            update_vehicle_use_case_1.UpdateVehicleUseCase,
        ],
        exports: [vehicle_repository_1.VEHICLE_REPOSITORY],
    })
], VehiclesModule);


/***/ },

/***/ "./libs/contracts/src/collections/collections.patterns.ts"
/*!****************************************************************!*\
  !*** ./libs/contracts/src/collections/collections.patterns.ts ***!
  \****************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.COLLECTIONS_PATTERNS = void 0;
exports.COLLECTIONS_PATTERNS = {
    CREATE: 'collections.create',
    FIND_ONE: 'collections.find-one',
    FIND_ALL: 'collections.find-all',
    FIND_ACTIVE: 'collections.find-active',
    START: 'collections.start',
    END: 'collections.end',
    MARK_INCOMPLETE: 'collections.mark-incomplete',
};


/***/ },

/***/ "./libs/contracts/src/gps/gps.patterns.ts"
/*!************************************************!*\
  !*** ./libs/contracts/src/gps/gps.patterns.ts ***!
  \************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_PATTERNS = void 0;
exports.GPS_PATTERNS = {
    PING: 'gps.ping',
    FLUSH: 'gps.flush',
    GET_LIVE: 'gps.get-live',
    GET_HISTORY: 'gps.get-history',
};


/***/ },

/***/ "./libs/contracts/src/index.ts"
/*!*************************************!*\
  !*** ./libs/contracts/src/index.ts ***!
  \*************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(/*! ./users/users.patterns */ "./libs/contracts/src/users/users.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./vehicles/vehicles.patterns */ "./libs/contracts/src/vehicles/vehicles.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./routes/routes.patterns */ "./libs/contracts/src/routes/routes.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./shifts/shifts.patterns */ "./libs/contracts/src/shifts/shifts.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/collections.patterns */ "./libs/contracts/src/collections/collections.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/gps.patterns */ "./libs/contracts/src/gps/gps.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./telemetry/telemetry.patterns */ "./libs/contracts/src/telemetry/telemetry.patterns.ts"), exports);


/***/ },

/***/ "./libs/contracts/src/routes/routes.patterns.ts"
/*!******************************************************!*\
  !*** ./libs/contracts/src/routes/routes.patterns.ts ***!
  \******************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ROUTES_PATTERNS = void 0;
exports.ROUTES_PATTERNS = {
    CREATE: 'routes.create',
    FIND_ONE: 'routes.find-one',
    FIND_ALL: 'routes.find-all',
    UPDATE: 'routes.update',
};


/***/ },

/***/ "./libs/contracts/src/shifts/shifts.patterns.ts"
/*!******************************************************!*\
  !*** ./libs/contracts/src/shifts/shifts.patterns.ts ***!
  \******************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SHIFTS_PATTERNS = void 0;
exports.SHIFTS_PATTERNS = {
    CREATE: 'shifts.create',
    FIND_ONE: 'shifts.findOne',
    FIND_ALL: 'shifts.findAll',
    UPDATE: 'shifts.update',
};


/***/ },

/***/ "./libs/contracts/src/telemetry/telemetry.patterns.ts"
/*!************************************************************!*\
  !*** ./libs/contracts/src/telemetry/telemetry.patterns.ts ***!
  \************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TELEMETRY_PATTERNS = void 0;
exports.TELEMETRY_PATTERNS = {
    RECORD: 'telemetry.record',
    GET_LATEST: 'telemetry.getLatest',
    GET_HISTORY: 'telemetry.getHistory',
};


/***/ },

/***/ "./libs/contracts/src/users/users.patterns.ts"
/*!****************************************************!*\
  !*** ./libs/contracts/src/users/users.patterns.ts ***!
  \****************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.USERS_PATTERNS = void 0;
exports.USERS_PATTERNS = {
    CREATE: 'users.create',
    FIND_ONE: 'users.find-one',
    FIND_ALL: 'users.find-all',
    UPDATE: 'users.update',
    FIND_ME: 'users.find-me',
};


/***/ },

/***/ "./libs/contracts/src/vehicles/vehicles.patterns.ts"
/*!**********************************************************!*\
  !*** ./libs/contracts/src/vehicles/vehicles.patterns.ts ***!
  \**********************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VEHICLES_PATTERNS = void 0;
exports.VEHICLES_PATTERNS = {
    CREATE: 'vehicles.create',
    FIND_ONE: 'vehicles.find-one',
    FIND_ALL: 'vehicles.find-all',
    UPDATE: 'vehicles.update',
    UPDATE_STATUS: 'vehicles.update-status',
};


/***/ },

/***/ "./libs/domain/src/campaigns/interfaces/campaign.interface.ts"
/*!********************************************************************!*\
  !*** ./libs/domain/src/campaigns/interfaces/campaign.interface.ts ***!
  \********************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/collections/dto/create-collection.dto.ts"
/*!******************************************************************!*\
  !*** ./libs/domain/src/collections/dto/create-collection.dto.ts ***!
  \******************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateCollectionDto = void 0;
class CreateCollectionDto {
    vehicleId;
    routeId;
    driverId;
    shiftId;
    scheduledDate;
    priority;
    notes;
}
exports.CreateCollectionDto = CreateCollectionDto;


/***/ },

/***/ "./libs/domain/src/collections/interfaces/collection.interface.ts"
/*!************************************************************************!*\
  !*** ./libs/domain/src/collections/interfaces/collection.interface.ts ***!
  \************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/gps/dto/gps-ping.dto.ts"
/*!*************************************************!*\
  !*** ./libs/domain/src/gps/dto/gps-ping.dto.ts ***!
  \*************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsPingDto = void 0;
class GpsPingDto {
    vehicleId;
    collectionId;
    lat;
    lng;
    accuracy;
    batteryPct;
    gpsQuality;
    gsmSignalDbm;
    timestamp;
    truckCapacity;
    event;
}
exports.GpsPingDto = GpsPingDto;


/***/ },

/***/ "./libs/domain/src/gps/interfaces/gps-log.interface.ts"
/*!*************************************************************!*\
  !*** ./libs/domain/src/gps/interfaces/gps-log.interface.ts ***!
  \*************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/index.ts"
/*!**********************************!*\
  !*** ./libs/domain/src/index.ts ***!
  \**********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(/*! ./users/interfaces/user.interface */ "./libs/domain/src/users/interfaces/user.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./users/dto/create-user.dto */ "./libs/domain/src/users/dto/create-user.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./vehicles/interfaces/vehicle.interface */ "./libs/domain/src/vehicles/interfaces/vehicle.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./vehicles/dto/create-vehicle.dto */ "./libs/domain/src/vehicles/dto/create-vehicle.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./routes/interfaces/route.interface */ "./libs/domain/src/routes/interfaces/route.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./routes/dto/create-route.dto */ "./libs/domain/src/routes/dto/create-route.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./shifts/interfaces/shift.interface */ "./libs/domain/src/shifts/interfaces/shift.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./shifts/dto/create-shift.dto */ "./libs/domain/src/shifts/dto/create-shift.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/interfaces/collection.interface */ "./libs/domain/src/collections/interfaces/collection.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/dto/create-collection.dto */ "./libs/domain/src/collections/dto/create-collection.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/interfaces/gps-log.interface */ "./libs/domain/src/gps/interfaces/gps-log.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/dto/gps-ping.dto */ "./libs/domain/src/gps/dto/gps-ping.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./telemetry/interfaces/device-telemetry.interface */ "./libs/domain/src/telemetry/interfaces/device-telemetry.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./campaigns/interfaces/campaign.interface */ "./libs/domain/src/campaigns/interfaces/campaign.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./waste-stats/interfaces/waste-stats.interface */ "./libs/domain/src/waste-stats/interfaces/waste-stats.interface.ts"), exports);


/***/ },

/***/ "./libs/domain/src/routes/dto/create-route.dto.ts"
/*!********************************************************!*\
  !*** ./libs/domain/src/routes/dto/create-route.dto.ts ***!
  \********************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateRouteDto = void 0;
class CreateRouteDto {
    name;
    description;
    routeType;
    geometry;
    hasSteepTerrain;
    hasNarrowAlleys;
    collectionNotes;
}
exports.CreateRouteDto = CreateRouteDto;


/***/ },

/***/ "./libs/domain/src/routes/interfaces/route.interface.ts"
/*!**************************************************************!*\
  !*** ./libs/domain/src/routes/interfaces/route.interface.ts ***!
  \**************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/shifts/dto/create-shift.dto.ts"
/*!********************************************************!*\
  !*** ./libs/domain/src/shifts/dto/create-shift.dto.ts ***!
  \********************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateShiftDto = void 0;
class CreateShiftDto {
    name;
    startTime;
    endTime;
}
exports.CreateShiftDto = CreateShiftDto;


/***/ },

/***/ "./libs/domain/src/shifts/interfaces/shift.interface.ts"
/*!**************************************************************!*\
  !*** ./libs/domain/src/shifts/interfaces/shift.interface.ts ***!
  \**************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/telemetry/interfaces/device-telemetry.interface.ts"
/*!****************************************************************************!*\
  !*** ./libs/domain/src/telemetry/interfaces/device-telemetry.interface.ts ***!
  \****************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/users/dto/create-user.dto.ts"
/*!******************************************************!*\
  !*** ./libs/domain/src/users/dto/create-user.dto.ts ***!
  \******************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateUserDto = void 0;
class CreateUserDto {
    firebaseUid;
    name;
    role;
    phone;
}
exports.CreateUserDto = CreateUserDto;


/***/ },

/***/ "./libs/domain/src/users/interfaces/user.interface.ts"
/*!************************************************************!*\
  !*** ./libs/domain/src/users/interfaces/user.interface.ts ***!
  \************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/vehicles/dto/create-vehicle.dto.ts"
/*!************************************************************!*\
  !*** ./libs/domain/src/vehicles/dto/create-vehicle.dto.ts ***!
  \************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateVehicleDto = void 0;
class CreateVehicleDto {
    economicNumber;
    plates;
    type;
    capacityTons;
    brand;
    model;
    year;
    notes;
}
exports.CreateVehicleDto = CreateVehicleDto;


/***/ },

/***/ "./libs/domain/src/vehicles/interfaces/vehicle.interface.ts"
/*!******************************************************************!*\
  !*** ./libs/domain/src/vehicles/interfaces/vehicle.interface.ts ***!
  \******************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./libs/domain/src/waste-stats/interfaces/waste-stats.interface.ts"
/*!*************************************************************************!*\
  !*** ./libs/domain/src/waste-stats/interfaces/waste-stats.interface.ts ***!
  \*************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "@nestjs/common"
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
(module) {

module.exports = require("@nestjs/common");

/***/ },

/***/ "@nestjs/config"
/*!*********************************!*\
  !*** external "@nestjs/config" ***!
  \*********************************/
(module) {

module.exports = require("@nestjs/config");

/***/ },

/***/ "@nestjs/core"
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
(module) {

module.exports = require("@nestjs/core");

/***/ },

/***/ "@nestjs/microservices"
/*!****************************************!*\
  !*** external "@nestjs/microservices" ***!
  \****************************************/
(module) {

module.exports = require("@nestjs/microservices");

/***/ },

/***/ "@nestjs/schedule"
/*!***********************************!*\
  !*** external "@nestjs/schedule" ***!
  \***********************************/
(module) {

module.exports = require("@nestjs/schedule");

/***/ },

/***/ "@nestjs/throttler"
/*!************************************!*\
  !*** external "@nestjs/throttler" ***!
  \************************************/
(module) {

module.exports = require("@nestjs/throttler");

/***/ },

/***/ "@supabase/supabase-js"
/*!****************************************!*\
  !*** external "@supabase/supabase-js" ***!
  \****************************************/
(module) {

module.exports = require("@supabase/supabase-js");

/***/ },

/***/ "helmet"
/*!*************************!*\
  !*** external "helmet" ***!
  \*************************/
(module) {

module.exports = require("helmet");

/***/ },

/***/ "ioredis"
/*!**************************!*\
  !*** external "ioredis" ***!
  \**************************/
(module) {

module.exports = require("ioredis");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./apps/main-server/src/main.ts");
/******/ 	
/******/ })()
;