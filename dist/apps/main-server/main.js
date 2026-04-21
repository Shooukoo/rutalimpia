/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),
/* 2 */
/***/ ((module) => {

module.exports = require("@nestjs/microservices");

/***/ }),
/* 3 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(4);
const config_1 = __webpack_require__(5);
const schedule_1 = __webpack_require__(6);
const supabase_module_1 = __webpack_require__(7);
const redis_module_1 = __webpack_require__(9);
const users_module_1 = __webpack_require__(11);
const vehicles_module_1 = __webpack_require__(41);
const routes_module_1 = __webpack_require__(51);
const schedules_module_1 = __webpack_require__(60);
const collections_module_1 = __webpack_require__(70);
const gps_module_1 = __webpack_require__(81);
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


/***/ }),
/* 4 */
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),
/* 5 */
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),
/* 6 */
/***/ ((module) => {

module.exports = require("@nestjs/schedule");

/***/ }),
/* 7 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseModule = void 0;
const common_1 = __webpack_require__(4);
const config_1 = __webpack_require__(5);
const supabase_js_1 = __webpack_require__(8);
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


/***/ }),
/* 8 */
/***/ ((module) => {

module.exports = require("@supabase/supabase-js");

/***/ }),
/* 9 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const config_1 = __webpack_require__(5);
const ioredis_1 = __importDefault(__webpack_require__(10));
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


/***/ }),
/* 10 */
/***/ ((module) => {

module.exports = require("ioredis");

/***/ }),
/* 11 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersModule = void 0;
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
const supabase_user_repository_1 = __webpack_require__(13);
const create_user_use_case_1 = __webpack_require__(15);
const find_user_use_case_1 = __webpack_require__(16);
const find_me_use_case_1 = __webpack_require__(17);
const find_all_users_use_case_1 = __webpack_require__(18);
const update_user_use_case_1 = __webpack_require__(19);
const users_controller_1 = __webpack_require__(20);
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


/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.USER_REPOSITORY = void 0;
exports.USER_REPOSITORY = 'USER_REPOSITORY';


/***/ }),
/* 13 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const user_entity_1 = __webpack_require__(14);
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


/***/ }),
/* 14 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 15 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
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


/***/ }),
/* 16 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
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


/***/ }),
/* 17 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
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


/***/ }),
/* 18 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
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


/***/ }),
/* 19 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const user_repository_1 = __webpack_require__(12);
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


/***/ }),
/* 20 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const create_user_use_case_1 = __webpack_require__(15);
const find_user_use_case_1 = __webpack_require__(16);
const find_me_use_case_1 = __webpack_require__(17);
const find_all_users_use_case_1 = __webpack_require__(18);
const update_user_use_case_1 = __webpack_require__(19);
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


/***/ }),
/* 21 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
__exportStar(__webpack_require__(22), exports);
__exportStar(__webpack_require__(23), exports);
__exportStar(__webpack_require__(24), exports);
__exportStar(__webpack_require__(25), exports);
__exportStar(__webpack_require__(26), exports);
__exportStar(__webpack_require__(27), exports);


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.USERS_PATTERNS = void 0;
exports.USERS_PATTERNS = {
    CREATE: 'users.create',
    FIND_ONE: 'users.find-one',
    FIND_ALL: 'users.find-all',
    UPDATE: 'users.update',
    FIND_ME: 'users.find-me',
};


/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VEHICLES_PATTERNS = void 0;
exports.VEHICLES_PATTERNS = {
    CREATE: 'vehicles.create',
    FIND_ONE: 'vehicles.find-one',
    FIND_ALL: 'vehicles.find-all',
    UPDATE: 'vehicles.update',
    UPDATE_STATUS: 'vehicles.update-status',
};


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ROUTES_PATTERNS = void 0;
exports.ROUTES_PATTERNS = {
    CREATE: 'routes.create',
    FIND_ONE: 'routes.find-one',
    FIND_ALL: 'routes.find-all',
    UPDATE: 'routes.update',
};


/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SCHEDULES_PATTERNS = void 0;
exports.SCHEDULES_PATTERNS = {
    CREATE: 'schedules.create',
    FIND_ONE: 'schedules.find-one',
    FIND_ALL: 'schedules.find-all',
    UPDATE: 'schedules.update',
    FIND_TODAY: 'schedules.find-today',
};


/***/ }),
/* 26 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 27 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_PATTERNS = void 0;
exports.GPS_PATTERNS = {
    PING: 'gps.ping',
    FLUSH: 'gps.flush',
    GET_LIVE: 'gps.get-live',
    GET_HISTORY: 'gps.get-history',
};


/***/ }),
/* 28 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
__exportStar(__webpack_require__(29), exports);
__exportStar(__webpack_require__(30), exports);
__exportStar(__webpack_require__(31), exports);
__exportStar(__webpack_require__(32), exports);
__exportStar(__webpack_require__(33), exports);
__exportStar(__webpack_require__(34), exports);
__exportStar(__webpack_require__(35), exports);
__exportStar(__webpack_require__(36), exports);
__exportStar(__webpack_require__(37), exports);
__exportStar(__webpack_require__(38), exports);
__exportStar(__webpack_require__(39), exports);
__exportStar(__webpack_require__(40), exports);


/***/ }),
/* 29 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 30 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateUserDto = void 0;
class CreateUserDto {
    firebaseUid;
    name;
    role;
    phone;
}
exports.CreateUserDto = CreateUserDto;


/***/ }),
/* 31 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 32 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 33 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 34 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateRouteDto = void 0;
class CreateRouteDto {
    name;
    description;
    geometry;
}
exports.CreateRouteDto = CreateRouteDto;


/***/ }),
/* 35 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 36 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateScheduleDto = void 0;
class CreateScheduleDto {
    routeId;
    daysOfWeek;
    startTime;
    endTime;
}
exports.CreateScheduleDto = CreateScheduleDto;


/***/ }),
/* 37 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 38 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateCollectionDto = void 0;
class CreateCollectionDto {
    vehicleId;
    routeId;
    driverId;
    scheduledDate;
}
exports.CreateCollectionDto = CreateCollectionDto;


/***/ }),
/* 39 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 40 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 41 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesModule = void 0;
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
const supabase_vehicle_repository_1 = __webpack_require__(43);
const create_vehicle_use_case_1 = __webpack_require__(45);
const find_vehicle_use_case_1 = __webpack_require__(46);
const find_all_vehicles_use_case_1 = __webpack_require__(47);
const update_vehicle_status_use_case_1 = __webpack_require__(48);
const update_vehicle_use_case_1 = __webpack_require__(49);
const vehicles_controller_1 = __webpack_require__(50);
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


/***/ }),
/* 42 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VEHICLE_REPOSITORY = void 0;
exports.VEHICLE_REPOSITORY = 'VEHICLE_REPOSITORY';


/***/ }),
/* 43 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const vehicle_entity_1 = __webpack_require__(44);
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


/***/ }),
/* 44 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 45 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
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


/***/ }),
/* 46 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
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


/***/ }),
/* 47 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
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


/***/ }),
/* 48 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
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


/***/ }),
/* 49 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(42);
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


/***/ }),
/* 50 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const create_vehicle_use_case_1 = __webpack_require__(45);
const find_vehicle_use_case_1 = __webpack_require__(46);
const find_all_vehicles_use_case_1 = __webpack_require__(47);
const update_vehicle_status_use_case_1 = __webpack_require__(48);
const update_vehicle_use_case_1 = __webpack_require__(49);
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


/***/ }),
/* 51 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RoutesModule = void 0;
const common_1 = __webpack_require__(4);
const route_repository_1 = __webpack_require__(52);
const supabase_route_repository_1 = __webpack_require__(53);
const create_route_use_case_1 = __webpack_require__(55);
const find_route_use_case_1 = __webpack_require__(56);
const find_all_routes_use_case_1 = __webpack_require__(57);
const update_route_use_case_1 = __webpack_require__(58);
const routes_controller_1 = __webpack_require__(59);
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


/***/ }),
/* 52 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ROUTE_REPOSITORY = void 0;
exports.ROUTE_REPOSITORY = 'ROUTE_REPOSITORY';


/***/ }),
/* 53 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const route_entity_1 = __webpack_require__(54);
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


/***/ }),
/* 54 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 55 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const route_repository_1 = __webpack_require__(52);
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


/***/ }),
/* 56 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const route_repository_1 = __webpack_require__(52);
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


/***/ }),
/* 57 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const route_repository_1 = __webpack_require__(52);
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


/***/ }),
/* 58 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const route_repository_1 = __webpack_require__(52);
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


/***/ }),
/* 59 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const create_route_use_case_1 = __webpack_require__(55);
const find_route_use_case_1 = __webpack_require__(56);
const find_all_routes_use_case_1 = __webpack_require__(57);
const update_route_use_case_1 = __webpack_require__(58);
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


/***/ }),
/* 60 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SchedulesModule = void 0;
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
const supabase_schedule_repository_1 = __webpack_require__(62);
const create_schedule_use_case_1 = __webpack_require__(64);
const find_schedule_use_case_1 = __webpack_require__(65);
const find_all_schedules_use_case_1 = __webpack_require__(66);
const find_today_schedules_use_case_1 = __webpack_require__(67);
const update_schedule_use_case_1 = __webpack_require__(68);
const schedules_controller_1 = __webpack_require__(69);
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


/***/ }),
/* 61 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SCHEDULE_REPOSITORY = void 0;
exports.SCHEDULE_REPOSITORY = 'SCHEDULE_REPOSITORY';


/***/ }),
/* 62 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const schedule_entity_1 = __webpack_require__(63);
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


/***/ }),
/* 63 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 64 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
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


/***/ }),
/* 65 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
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


/***/ }),
/* 66 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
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


/***/ }),
/* 67 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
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


/***/ }),
/* 68 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const schedule_repository_1 = __webpack_require__(61);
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


/***/ }),
/* 69 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const create_schedule_use_case_1 = __webpack_require__(64);
const find_schedule_use_case_1 = __webpack_require__(65);
const find_all_schedules_use_case_1 = __webpack_require__(66);
const find_today_schedules_use_case_1 = __webpack_require__(67);
const update_schedule_use_case_1 = __webpack_require__(68);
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


/***/ }),
/* 70 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CollectionsModule = void 0;
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
const supabase_collection_repository_1 = __webpack_require__(72);
const create_collection_use_case_1 = __webpack_require__(74);
const find_collection_use_case_1 = __webpack_require__(75);
const find_all_collections_use_case_1 = __webpack_require__(76);
const find_active_collections_use_case_1 = __webpack_require__(77);
const start_collection_use_case_1 = __webpack_require__(78);
const end_collection_use_case_1 = __webpack_require__(79);
const collections_controller_1 = __webpack_require__(80);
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


/***/ }),
/* 71 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.COLLECTION_REPOSITORY = void 0;
exports.COLLECTION_REPOSITORY = 'COLLECTION_REPOSITORY';


/***/ }),
/* 72 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const collection_entity_1 = __webpack_require__(73);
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


/***/ }),
/* 73 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 74 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 75 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 76 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 77 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 78 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 79 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const collection_repository_1 = __webpack_require__(71);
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


/***/ }),
/* 80 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const create_collection_use_case_1 = __webpack_require__(74);
const find_collection_use_case_1 = __webpack_require__(75);
const find_all_collections_use_case_1 = __webpack_require__(76);
const find_active_collections_use_case_1 = __webpack_require__(77);
const start_collection_use_case_1 = __webpack_require__(78);
const end_collection_use_case_1 = __webpack_require__(79);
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


/***/ }),
/* 81 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsModule = void 0;
const common_1 = __webpack_require__(4);
const gps_realtime_repository_1 = __webpack_require__(82);
const gps_log_repository_1 = __webpack_require__(83);
const redis_gps_repository_1 = __webpack_require__(84);
const supabase_gps_log_repository_1 = __webpack_require__(85);
const gps_flush_service_1 = __webpack_require__(87);
const record_gps_ping_use_case_1 = __webpack_require__(88);
const get_live_gps_use_case_1 = __webpack_require__(89);
const get_gps_history_use_case_1 = __webpack_require__(90);
const gps_controller_1 = __webpack_require__(91);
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


/***/ }),
/* 82 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_REALTIME_REPOSITORY = void 0;
exports.GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';


/***/ }),
/* 83 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_LOG_REPOSITORY = void 0;
exports.GPS_LOG_REPOSITORY = 'GPS_LOG_REPOSITORY';


/***/ }),
/* 84 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RedisGpsRepository = void 0;
const common_1 = __webpack_require__(4);
const ioredis_1 = __importDefault(__webpack_require__(10));
let RedisGpsRepository = class RedisGpsRepository {
    redis;
    constructor(redis) {
        this.redis = redis;
    }
    async ping(dto) {
        const payload = JSON.stringify({ lat: dto.lat, lng: dto.lng, accuracy: dto.accuracy, timestamp: dto.timestamp });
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
};
exports.RedisGpsRepository = RedisGpsRepository;
exports.RedisGpsRepository = RedisGpsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [typeof (_a = typeof ioredis_1.default !== "undefined" && ioredis_1.default) === "function" ? _a : Object])
], RedisGpsRepository);


/***/ }),
/* 85 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const gps_log_entity_1 = __webpack_require__(86);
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


/***/ }),
/* 86 */
/***/ ((__unused_webpack_module, exports) => {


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


/***/ }),
/* 87 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
exports.GpsFlushService = void 0;
const common_1 = __webpack_require__(4);
const schedule_1 = __webpack_require__(6);
const gps_realtime_repository_1 = __webpack_require__(82);
const gps_log_repository_1 = __webpack_require__(83);
let GpsFlushService = class GpsFlushService {
    realtimeRepo;
    logRepo;
    constructor(realtimeRepo, logRepo) {
        this.realtimeRepo = realtimeRepo;
        this.logRepo = logRepo;
    }
    async flushGpsBuffer() {
    }
};
exports.GpsFlushService = GpsFlushService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_a = typeof Promise !== "undefined" && Promise) === "function" ? _a : Object)
], GpsFlushService.prototype, "flushGpsBuffer", null);
exports.GpsFlushService = GpsFlushService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(gps_realtime_repository_1.GPS_REALTIME_REPOSITORY)),
    __param(1, (0, common_1.Inject)(gps_log_repository_1.GPS_LOG_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object])
], GpsFlushService);


/***/ }),
/* 88 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const gps_realtime_repository_1 = __webpack_require__(82);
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


/***/ }),
/* 89 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const gps_realtime_repository_1 = __webpack_require__(82);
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


/***/ }),
/* 90 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const gps_log_repository_1 = __webpack_require__(83);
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


/***/ }),
/* 91 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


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
const common_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(2);
const contracts_1 = __webpack_require__(21);
const domain_1 = __webpack_require__(28);
const record_gps_ping_use_case_1 = __webpack_require__(88);
const get_live_gps_use_case_1 = __webpack_require__(89);
const get_gps_history_use_case_1 = __webpack_require__(90);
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


/***/ })
/******/ 	]);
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

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(1);
const microservices_1 = __webpack_require__(2);
const app_module_1 = __webpack_require__(3);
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