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
const supabase_module_1 = __webpack_require__(/*! ./_infra/database/supabase.module */ "./apps/main-server/src/_infra/database/supabase.module.ts");
const redis_module_1 = __webpack_require__(/*! ./_infra/cache/redis.module */ "./apps/main-server/src/_infra/cache/redis.module.ts");
const users_module_1 = __webpack_require__(/*! ./users/users.module */ "./apps/main-server/src/users/users.module.ts");
const vehicles_module_1 = __webpack_require__(/*! ./vehicles/vehicles.module */ "./apps/main-server/src/vehicles/vehicles.module.ts");
const routes_module_1 = __webpack_require__(/*! ./routes/routes.module */ "./apps/main-server/src/routes/routes.module.ts");
const schedules_module_1 = __webpack_require__(/*! ./schedules/schedules.module */ "./apps/main-server/src/schedules/schedules.module.ts");
const collections_module_1 = __webpack_require__(/*! ./collections/collections.module */ "./apps/main-server/src/collections/collections.module.ts");
const gps_module_1 = __webpack_require__(/*! ./gps/gps.module */ "./apps/main-server/src/gps/gps.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            schedule_1.ScheduleModule.forRoot(),
            supabase_module_1.SupabaseModule,
            redis_module_1.RedisModule,
            users_module_1.UsersModule,
            vehicles_module_1.VehiclesModule,
            routes_module_1.RoutesModule,
            schedules_module_1.SchedulesModule,
            collections_module_1.CollectionsModule,
            gps_module_1.GpsModule,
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
var _a, _b, _c, _d, _e, _f, _g;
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
let CollectionsController = class CollectionsController {
    createCollection;
    findCollection;
    findAllCollections;
    findActiveCollections;
    startCollection;
    endCollection;
    constructor(createCollection, findCollection, findAllCollections, findActiveCollections, startCollection, endCollection) {
        this.createCollection = createCollection;
        this.findCollection = findCollection;
        this.findAllCollections = findAllCollections;
        this.findActiveCollections = findActiveCollections;
        this.startCollection = startCollection;
        this.endCollection = endCollection;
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
};
exports.CollectionsController = CollectionsController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.COLLECTIONS_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof domain_1.CreateCollectionDto !== "undefined" && domain_1.CreateCollectionDto) === "function" ? _g : Object]),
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
exports.CollectionsController = CollectionsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_collection_use_case_1.CreateCollectionUseCase !== "undefined" && create_collection_use_case_1.CreateCollectionUseCase) === "function" ? _a : Object, typeof (_b = typeof find_collection_use_case_1.FindCollectionUseCase !== "undefined" && find_collection_use_case_1.FindCollectionUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_collections_use_case_1.FindAllCollectionsUseCase !== "undefined" && find_all_collections_use_case_1.FindAllCollectionsUseCase) === "function" ? _c : Object, typeof (_d = typeof find_active_collections_use_case_1.FindActiveCollectionsUseCase !== "undefined" && find_active_collections_use_case_1.FindActiveCollectionsUseCase) === "function" ? _d : Object, typeof (_e = typeof start_collection_use_case_1.StartCollectionUseCase !== "undefined" && start_collection_use_case_1.StartCollectionUseCase) === "function" ? _e : Object, typeof (_f = typeof end_collection_use_case_1.EndCollectionUseCase !== "undefined" && end_collection_use_case_1.EndCollectionUseCase) === "function" ? _f : Object])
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
    status;
    scheduledDate;
    startedAt;
    endedAt;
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
            .insert({ vehicle_id: dto.vehicleId, route_id: dto.routeId, driver_id: dto.driverId, scheduled_date: dto.scheduledDate })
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
        if (filters?.driverId)
            query = query.eq('driver_id', filters.driverId);
        if (filters?.vehicleId)
            query = query.eq('vehicle_id', filters.vehicleId);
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
    toEntity(row) {
        return {
            id: row.id,
            vehicleId: row.vehicle_id,
            routeId: row.route_id,
            driverId: row.driver_id,
            status: row.status,
            scheduledDate: row.scheduled_date,
            startedAt: row.started_at ? new Date(row.started_at) : undefined,
            endedAt: row.ended_at ? new Date(row.ended_at) : undefined,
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
            timestamp: new Date(p.timestamp),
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RecordGpsPingUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const gps_realtime_repository_1 = __webpack_require__(/*! ../../domain/repositories/gps-realtime.repository */ "./apps/main-server/src/gps/domain/repositories/gps-realtime.repository.ts");
let RecordGpsPingUseCase = class RecordGpsPingUseCase {
    realtimeRepo;
    constructor(realtimeRepo) {
        this.realtimeRepo = realtimeRepo;
    }
    async execute(dto) {
        await this.realtimeRepo.ping(dto);
    }
};
exports.RecordGpsPingUseCase = RecordGpsPingUseCase;
exports.RecordGpsPingUseCase = RecordGpsPingUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_realtime_repository_1.GPS_REALTIME_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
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
    timestamp;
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
var _a, _b, _c, _d;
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
let GpsModule = class GpsModule {
};
exports.GpsModule = GpsModule;
exports.GpsModule = GpsModule = __decorate([
    (0, common_1.Module)({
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
            timestamp: dto.timestamp,
            collectionId: dto.collectionId,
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
            timestamp: l.timestamp.toISOString(),
        }));
        const { error } = await this.supabase.rpc('flush_gps_logs', { p_logs: payload });
        this.handleError(error);
    }
    async getHistory(vehicleId, from, to) {
        const { data, error } = await this.supabase
            .from('gps_logs')
            .select('id, vehicle_id, collection_id, accuracy, timestamp, created_at, ST_AsGeoJSON(location)::json as location_json')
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
    geometry;
    distanceKm;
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
            p_geometry_json: JSON.stringify(dto.geometry),
        });
        this.handleError(error);
        return this.fetchById(data.id);
    }
    async findById(id) {
        const { data, error } = await this.supabase
            .from('routes')
            .select('id, name, description, distance_km, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
            .eq('id', id)
            .maybeSingle();
        this.handleError(error);
        return data ? new route_entity_1.Route(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase
            .from('routes')
            .select('id, name, description, distance_km, created_at, ST_AsGeoJSON(geometry)::json as geometry_json')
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
            geometry: row.geometry_json,
            distanceKm: row.distance_km,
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

/***/ "./apps/main-server/src/schedules/application/use-cases/create-schedule.use-case.ts"
/*!******************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/application/use-cases/create-schedule.use-case.ts ***!
  \******************************************************************************************/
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
exports.CreateScheduleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ../../domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
let CreateScheduleUseCase = class CreateScheduleUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(dto) {
        return this.repo.create(dto);
    }
};
exports.CreateScheduleUseCase = CreateScheduleUseCase;
exports.CreateScheduleUseCase = CreateScheduleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(schedule_repository_1.SCHEDULE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateScheduleUseCase);


/***/ },

/***/ "./apps/main-server/src/schedules/application/use-cases/find-all-schedules.use-case.ts"
/*!*********************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/application/use-cases/find-all-schedules.use-case.ts ***!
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
exports.FindAllSchedulesUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ../../domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
let FindAllSchedulesUseCase = class FindAllSchedulesUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        return this.repo.findAll();
    }
};
exports.FindAllSchedulesUseCase = FindAllSchedulesUseCase;
exports.FindAllSchedulesUseCase = FindAllSchedulesUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(schedule_repository_1.SCHEDULE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindAllSchedulesUseCase);


/***/ },

/***/ "./apps/main-server/src/schedules/application/use-cases/find-schedule.use-case.ts"
/*!****************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/application/use-cases/find-schedule.use-case.ts ***!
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
exports.FindScheduleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ../../domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
let FindScheduleUseCase = class FindScheduleUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id) {
        const schedule = await this.repo.findById(id);
        if (!schedule)
            throw new common_1.NotFoundException(`Schedule ${id} not found`);
        return schedule;
    }
};
exports.FindScheduleUseCase = FindScheduleUseCase;
exports.FindScheduleUseCase = FindScheduleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(schedule_repository_1.SCHEDULE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindScheduleUseCase);


/***/ },

/***/ "./apps/main-server/src/schedules/application/use-cases/find-today-schedules.use-case.ts"
/*!***********************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/application/use-cases/find-today-schedules.use-case.ts ***!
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
exports.FindTodaySchedulesUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ../../domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
let FindTodaySchedulesUseCase = class FindTodaySchedulesUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute() {
        const today = new Date().getDay();
        return this.repo.findToday(today);
    }
};
exports.FindTodaySchedulesUseCase = FindTodaySchedulesUseCase;
exports.FindTodaySchedulesUseCase = FindTodaySchedulesUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(schedule_repository_1.SCHEDULE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], FindTodaySchedulesUseCase);


/***/ },

/***/ "./apps/main-server/src/schedules/application/use-cases/update-schedule.use-case.ts"
/*!******************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/application/use-cases/update-schedule.use-case.ts ***!
  \******************************************************************************************/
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
exports.UpdateScheduleUseCase = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ../../domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
let UpdateScheduleUseCase = class UpdateScheduleUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    execute(id, partial) {
        return this.repo.update(id, partial);
    }
};
exports.UpdateScheduleUseCase = UpdateScheduleUseCase;
exports.UpdateScheduleUseCase = UpdateScheduleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(schedule_repository_1.SCHEDULE_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateScheduleUseCase);


/***/ },

/***/ "./apps/main-server/src/schedules/domain/entities/schedule.entity.ts"
/*!***************************************************************************!*\
  !*** ./apps/main-server/src/schedules/domain/entities/schedule.entity.ts ***!
  \***************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Schedule = void 0;
class Schedule {
    id;
    routeId;
    daysOfWeek;
    startTime;
    endTime;
    createdAt;
    constructor(data) {
        Object.assign(this, data);
    }
}
exports.Schedule = Schedule;


/***/ },

/***/ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts"
/*!***********************************************************************************!*\
  !*** ./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SCHEDULE_REPOSITORY = void 0;
exports.SCHEDULE_REPOSITORY = 'SCHEDULE_REPOSITORY';


/***/ },

/***/ "./apps/main-server/src/schedules/infrastructure/persistence/supabase-schedule.repository.ts"
/*!***************************************************************************************************!*\
  !*** ./apps/main-server/src/schedules/infrastructure/persistence/supabase-schedule.repository.ts ***!
  \***************************************************************************************************/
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
exports.SupabaseScheduleRepository = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const supabase_js_1 = __webpack_require__(/*! @supabase/supabase-js */ "@supabase/supabase-js");
const schedule_entity_1 = __webpack_require__(/*! ../../domain/entities/schedule.entity */ "./apps/main-server/src/schedules/domain/entities/schedule.entity.ts");
let SupabaseScheduleRepository = class SupabaseScheduleRepository {
    supabase;
    constructor(supabase) {
        this.supabase = supabase;
    }
    async create(dto) {
        const { data, error } = await this.supabase
            .from('schedules')
            .insert({ route_id: dto.routeId, days_of_week: dto.daysOfWeek, start_time: dto.startTime, end_time: dto.endTime })
            .select()
            .single();
        this.handleError(error);
        return new schedule_entity_1.Schedule(this.toEntity(data));
    }
    async findById(id) {
        const { data, error } = await this.supabase.from('schedules').select().eq('id', id).maybeSingle();
        this.handleError(error);
        return data ? new schedule_entity_1.Schedule(this.toEntity(data)) : null;
    }
    async findAll() {
        const { data, error } = await this.supabase.from('schedules').select().order('created_at', { ascending: false });
        this.handleError(error);
        return (data ?? []).map((r) => new schedule_entity_1.Schedule(this.toEntity(r)));
    }
    async findToday(dayOfWeek) {
        const { data, error } = await this.supabase
            .from('schedules')
            .select()
            .filter('days_of_week', 'cs', `{${dayOfWeek}}`);
        this.handleError(error);
        return (data ?? []).map((r) => new schedule_entity_1.Schedule(this.toEntity(r)));
    }
    async update(id, partial) {
        const patch = {};
        if (partial.routeId)
            patch.route_id = partial.routeId;
        if (partial.daysOfWeek)
            patch.days_of_week = partial.daysOfWeek;
        if (partial.startTime)
            patch.start_time = partial.startTime;
        if (partial.endTime)
            patch.end_time = partial.endTime;
        const { data, error } = await this.supabase.from('schedules').update(patch).eq('id', id).select().single();
        this.handleError(error);
        return new schedule_entity_1.Schedule(this.toEntity(data));
    }
    toEntity(row) {
        const startTime = row.start_time.slice(0, 5);
        const endTime = row.end_time.slice(0, 5);
        return {
            id: row.id,
            routeId: row.route_id,
            daysOfWeek: row.days_of_week,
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
exports.SupabaseScheduleRepository = SupabaseScheduleRepository;
exports.SupabaseScheduleRepository = SupabaseScheduleRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('SUPABASE_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof supabase_js_1.SupabaseClient !== "undefined" && supabase_js_1.SupabaseClient) === "function" ? _a : Object])
], SupabaseScheduleRepository);


/***/ },

/***/ "./apps/main-server/src/schedules/schedules.controller.ts"
/*!****************************************************************!*\
  !*** ./apps/main-server/src/schedules/schedules.controller.ts ***!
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
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SchedulesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const create_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/create-schedule.use-case.ts");
const find_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-schedule.use-case.ts");
const find_all_schedules_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-schedules.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-all-schedules.use-case.ts");
const find_today_schedules_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-today-schedules.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-today-schedules.use-case.ts");
const update_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/update-schedule.use-case.ts");
let SchedulesController = class SchedulesController {
    createSchedule;
    findSchedule;
    findAllSchedules;
    findTodaySchedules;
    updateSchedule;
    constructor(createSchedule, findSchedule, findAllSchedules, findTodaySchedules, updateSchedule) {
        this.createSchedule = createSchedule;
        this.findSchedule = findSchedule;
        this.findAllSchedules = findAllSchedules;
        this.findTodaySchedules = findTodaySchedules;
        this.updateSchedule = updateSchedule;
    }
    create(dto) {
        return this.createSchedule.execute(dto);
    }
    findOne(payload) {
        return this.findSchedule.execute(payload.id);
    }
    findAll() {
        return this.findAllSchedules.execute();
    }
    findToday() {
        return this.findTodaySchedules.execute();
    }
    update(payload) {
        return this.updateSchedule.execute(payload.id, payload.data);
    }
};
exports.SchedulesController = SchedulesController;
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SCHEDULES_PATTERNS.CREATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof domain_1.CreateScheduleDto !== "undefined" && domain_1.CreateScheduleDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "create", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SCHEDULES_PATTERNS.FIND_ONE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findOne", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SCHEDULES_PATTERNS.FIND_ALL),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findAll", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SCHEDULES_PATTERNS.FIND_TODAY),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findToday", null);
__decorate([
    (0, microservices_1.MessagePattern)(contracts_1.SCHEDULES_PATTERNS.UPDATE),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "update", null);
exports.SchedulesController = SchedulesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof create_schedule_use_case_1.CreateScheduleUseCase !== "undefined" && create_schedule_use_case_1.CreateScheduleUseCase) === "function" ? _a : Object, typeof (_b = typeof find_schedule_use_case_1.FindScheduleUseCase !== "undefined" && find_schedule_use_case_1.FindScheduleUseCase) === "function" ? _b : Object, typeof (_c = typeof find_all_schedules_use_case_1.FindAllSchedulesUseCase !== "undefined" && find_all_schedules_use_case_1.FindAllSchedulesUseCase) === "function" ? _c : Object, typeof (_d = typeof find_today_schedules_use_case_1.FindTodaySchedulesUseCase !== "undefined" && find_today_schedules_use_case_1.FindTodaySchedulesUseCase) === "function" ? _d : Object, typeof (_e = typeof update_schedule_use_case_1.UpdateScheduleUseCase !== "undefined" && update_schedule_use_case_1.UpdateScheduleUseCase) === "function" ? _e : Object])
], SchedulesController);


/***/ },

/***/ "./apps/main-server/src/schedules/schedules.module.ts"
/*!************************************************************!*\
  !*** ./apps/main-server/src/schedules/schedules.module.ts ***!
  \************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SchedulesModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const schedule_repository_1 = __webpack_require__(/*! ./domain/repositories/schedule.repository */ "./apps/main-server/src/schedules/domain/repositories/schedule.repository.ts");
const supabase_schedule_repository_1 = __webpack_require__(/*! ./infrastructure/persistence/supabase-schedule.repository */ "./apps/main-server/src/schedules/infrastructure/persistence/supabase-schedule.repository.ts");
const create_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/create-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/create-schedule.use-case.ts");
const find_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-schedule.use-case.ts");
const find_all_schedules_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-all-schedules.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-all-schedules.use-case.ts");
const find_today_schedules_use_case_1 = __webpack_require__(/*! ./application/use-cases/find-today-schedules.use-case */ "./apps/main-server/src/schedules/application/use-cases/find-today-schedules.use-case.ts");
const update_schedule_use_case_1 = __webpack_require__(/*! ./application/use-cases/update-schedule.use-case */ "./apps/main-server/src/schedules/application/use-cases/update-schedule.use-case.ts");
const schedules_controller_1 = __webpack_require__(/*! ./schedules.controller */ "./apps/main-server/src/schedules/schedules.controller.ts");
let SchedulesModule = class SchedulesModule {
};
exports.SchedulesModule = SchedulesModule;
exports.SchedulesModule = SchedulesModule = __decorate([
    (0, common_1.Module)({
        controllers: [schedules_controller_1.SchedulesController],
        providers: [
            { provide: schedule_repository_1.SCHEDULE_REPOSITORY, useClass: supabase_schedule_repository_1.SupabaseScheduleRepository },
            create_schedule_use_case_1.CreateScheduleUseCase,
            find_schedule_use_case_1.FindScheduleUseCase,
            find_all_schedules_use_case_1.FindAllSchedulesUseCase,
            find_today_schedules_use_case_1.FindTodaySchedulesUseCase,
            update_schedule_use_case_1.UpdateScheduleUseCase,
        ],
        exports: [schedule_repository_1.SCHEDULE_REPOSITORY],
    })
], SchedulesModule);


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
    status;
    brand;
    model;
    year;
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
            .insert({ economic_number: dto.economicNumber, plates: dto.plates, brand: dto.brand, model: dto.model, year: dto.year })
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
        if (partial.brand !== undefined)
            patch.brand = partial.brand;
        if (partial.model !== undefined)
            patch.model = partial.model;
        if (partial.year !== undefined)
            patch.year = partial.year;
        const { data, error } = await this.supabase.from('vehicles').update(patch).eq('id', id).select().single();
        this.handleError(error);
        return new vehicle_entity_1.Vehicle(this.toEntity(data));
    }
    toEntity(row) {
        return {
            id: row.id,
            economicNumber: row.economic_number,
            plates: row.plates,
            status: row.status,
            brand: row.brand,
            model: row.model,
            year: row.year,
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
__exportStar(__webpack_require__(/*! ./schedules/schedules.patterns */ "./libs/contracts/src/schedules/schedules.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/collections.patterns */ "./libs/contracts/src/collections/collections.patterns.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/gps.patterns */ "./libs/contracts/src/gps/gps.patterns.ts"), exports);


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

/***/ "./libs/contracts/src/schedules/schedules.patterns.ts"
/*!************************************************************!*\
  !*** ./libs/contracts/src/schedules/schedules.patterns.ts ***!
  \************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SCHEDULES_PATTERNS = void 0;
exports.SCHEDULES_PATTERNS = {
    CREATE: 'schedules.create',
    FIND_ONE: 'schedules.find-one',
    FIND_ALL: 'schedules.find-all',
    UPDATE: 'schedules.update',
    FIND_TODAY: 'schedules.find-today',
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
    scheduledDate;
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
    timestamp;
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
__exportStar(__webpack_require__(/*! ./schedules/interfaces/schedule.interface */ "./libs/domain/src/schedules/interfaces/schedule.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./schedules/dto/create-schedule.dto */ "./libs/domain/src/schedules/dto/create-schedule.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/interfaces/collection.interface */ "./libs/domain/src/collections/interfaces/collection.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./collections/dto/create-collection.dto */ "./libs/domain/src/collections/dto/create-collection.dto.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/interfaces/gps-log.interface */ "./libs/domain/src/gps/interfaces/gps-log.interface.ts"), exports);
__exportStar(__webpack_require__(/*! ./gps/dto/gps-ping.dto */ "./libs/domain/src/gps/dto/gps-ping.dto.ts"), exports);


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
    geometry;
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

/***/ "./libs/domain/src/schedules/dto/create-schedule.dto.ts"
/*!**************************************************************!*\
  !*** ./libs/domain/src/schedules/dto/create-schedule.dto.ts ***!
  \**************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateScheduleDto = void 0;
class CreateScheduleDto {
    routeId;
    daysOfWeek;
    startTime;
    endTime;
}
exports.CreateScheduleDto = CreateScheduleDto;


/***/ },

/***/ "./libs/domain/src/schedules/interfaces/schedule.interface.ts"
/*!********************************************************************!*\
  !*** ./libs/domain/src/schedules/interfaces/schedule.interface.ts ***!
  \********************************************************************/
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
    brand;
    model;
    year;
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

/***/ "@supabase/supabase-js"
/*!****************************************!*\
  !*** external "@supabase/supabase-js" ***!
  \****************************************/
(module) {

module.exports = require("@supabase/supabase-js");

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
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!**************************************!*\
  !*** ./apps/main-server/src/main.ts ***!
  \**************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const app_module_1 = __webpack_require__(/*! ./app.module */ "./apps/main-server/src/app.module.ts");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.NATS,
        options: {
            servers: [process.env.NATS_URL ?? 'nats://localhost:4222'],
        },
    });
    await app.startAllMicroservices();
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

})();

/******/ })()
;