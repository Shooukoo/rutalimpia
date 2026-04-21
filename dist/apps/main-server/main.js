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
const vehicles_module_1 = __webpack_require__(15);
const routes_module_1 = __webpack_require__(19);
const schedules_module_1 = __webpack_require__(23);
const collections_module_1 = __webpack_require__(27);
const gps_module_1 = __webpack_require__(31);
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
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        providers: [{ provide: user_repository_1.USER_REPOSITORY, useClass: supabase_user_repository_1.SupabaseUserRepository }],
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesModule = void 0;
const common_1 = __webpack_require__(4);
const vehicle_repository_1 = __webpack_require__(16);
const supabase_vehicle_repository_1 = __webpack_require__(17);
let VehiclesModule = class VehiclesModule {
};
exports.VehiclesModule = VehiclesModule;
exports.VehiclesModule = VehiclesModule = __decorate([
    (0, common_1.Module)({
        providers: [{ provide: vehicle_repository_1.VEHICLE_REPOSITORY, useClass: supabase_vehicle_repository_1.SupabaseVehicleRepository }],
        exports: [vehicle_repository_1.VEHICLE_REPOSITORY],
    })
], VehiclesModule);


/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VEHICLE_REPOSITORY = void 0;
exports.VEHICLE_REPOSITORY = 'VEHICLE_REPOSITORY';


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
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SupabaseVehicleRepository = void 0;
const common_1 = __webpack_require__(4);
const supabase_js_1 = __webpack_require__(8);
const vehicle_entity_1 = __webpack_require__(18);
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
/* 18 */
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
/* 19 */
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
const route_repository_1 = __webpack_require__(20);
const supabase_route_repository_1 = __webpack_require__(21);
let RoutesModule = class RoutesModule {
};
exports.RoutesModule = RoutesModule;
exports.RoutesModule = RoutesModule = __decorate([
    (0, common_1.Module)({
        providers: [{ provide: route_repository_1.ROUTE_REPOSITORY, useClass: supabase_route_repository_1.SupabaseRouteRepository }],
        exports: [route_repository_1.ROUTE_REPOSITORY],
    })
], RoutesModule);


/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ROUTE_REPOSITORY = void 0;
exports.ROUTE_REPOSITORY = 'ROUTE_REPOSITORY';


/***/ }),
/* 21 */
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
const route_entity_1 = __webpack_require__(22);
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
/* 22 */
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
/* 23 */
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
const schedule_repository_1 = __webpack_require__(24);
const supabase_schedule_repository_1 = __webpack_require__(25);
let SchedulesModule = class SchedulesModule {
};
exports.SchedulesModule = SchedulesModule;
exports.SchedulesModule = SchedulesModule = __decorate([
    (0, common_1.Module)({
        providers: [{ provide: schedule_repository_1.SCHEDULE_REPOSITORY, useClass: supabase_schedule_repository_1.SupabaseScheduleRepository }],
        exports: [schedule_repository_1.SCHEDULE_REPOSITORY],
    })
], SchedulesModule);


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SCHEDULE_REPOSITORY = void 0;
exports.SCHEDULE_REPOSITORY = 'SCHEDULE_REPOSITORY';


/***/ }),
/* 25 */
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
const schedule_entity_1 = __webpack_require__(26);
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
/* 26 */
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
/* 27 */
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
const collection_repository_1 = __webpack_require__(28);
const supabase_collection_repository_1 = __webpack_require__(29);
let CollectionsModule = class CollectionsModule {
};
exports.CollectionsModule = CollectionsModule;
exports.CollectionsModule = CollectionsModule = __decorate([
    (0, common_1.Module)({
        providers: [{ provide: collection_repository_1.COLLECTION_REPOSITORY, useClass: supabase_collection_repository_1.SupabaseCollectionRepository }],
        exports: [collection_repository_1.COLLECTION_REPOSITORY],
    })
], CollectionsModule);


/***/ }),
/* 28 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.COLLECTION_REPOSITORY = void 0;
exports.COLLECTION_REPOSITORY = 'COLLECTION_REPOSITORY';


/***/ }),
/* 29 */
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
const collection_entity_1 = __webpack_require__(30);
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
/* 30 */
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
/* 31 */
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
const gps_realtime_repository_1 = __webpack_require__(32);
const gps_log_repository_1 = __webpack_require__(33);
const redis_gps_repository_1 = __webpack_require__(34);
const supabase_gps_log_repository_1 = __webpack_require__(35);
const gps_flush_service_1 = __webpack_require__(37);
let GpsModule = class GpsModule {
};
exports.GpsModule = GpsModule;
exports.GpsModule = GpsModule = __decorate([
    (0, common_1.Module)({
        providers: [
            { provide: gps_realtime_repository_1.GPS_REALTIME_REPOSITORY, useClass: redis_gps_repository_1.RedisGpsRepository },
            { provide: gps_log_repository_1.GPS_LOG_REPOSITORY, useClass: supabase_gps_log_repository_1.SupabaseGpsLogRepository },
            gps_flush_service_1.GpsFlushService,
        ],
        exports: [gps_realtime_repository_1.GPS_REALTIME_REPOSITORY, gps_log_repository_1.GPS_LOG_REPOSITORY],
    })
], GpsModule);


/***/ }),
/* 32 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_REALTIME_REPOSITORY = void 0;
exports.GPS_REALTIME_REPOSITORY = 'GPS_REALTIME_REPOSITORY';


/***/ }),
/* 33 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GPS_LOG_REPOSITORY = void 0;
exports.GPS_LOG_REPOSITORY = 'GPS_LOG_REPOSITORY';


/***/ }),
/* 34 */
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
/* 35 */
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
const gps_log_entity_1 = __webpack_require__(36);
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
/* 36 */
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
/* 37 */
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
const gps_realtime_repository_1 = __webpack_require__(32);
const gps_log_repository_1 = __webpack_require__(33);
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