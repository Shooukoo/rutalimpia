/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/client-gateway/src/client-gateway.module.ts"
/*!**********************************************************!*\
  !*** ./apps/client-gateway/src/client-gateway.module.ts ***!
  \**********************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ClientGatewayModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const throttler_1 = __webpack_require__(/*! @nestjs/throttler */ "@nestjs/throttler");
const firebase_auth_guard_1 = __webpack_require__(/*! ./common/guards/firebase-auth.guard */ "./apps/client-gateway/src/common/guards/firebase-auth.guard.ts");
const users_controller_1 = __webpack_require__(/*! ./users/users.controller */ "./apps/client-gateway/src/users/users.controller.ts");
const vehicles_controller_1 = __webpack_require__(/*! ./vehicles/vehicles.controller */ "./apps/client-gateway/src/vehicles/vehicles.controller.ts");
const routes_controller_1 = __webpack_require__(/*! ./routes/routes.controller */ "./apps/client-gateway/src/routes/routes.controller.ts");
const schedules_controller_1 = __webpack_require__(/*! ./schedules/schedules.controller */ "./apps/client-gateway/src/schedules/schedules.controller.ts");
const collections_controller_1 = __webpack_require__(/*! ./collections/collections.controller */ "./apps/client-gateway/src/collections/collections.controller.ts");
const gps_controller_1 = __webpack_require__(/*! ./gps/gps.controller */ "./apps/client-gateway/src/gps/gps.controller.ts");
const gps_gateway_1 = __webpack_require__(/*! ./gps/gps.gateway */ "./apps/client-gateway/src/gps/gps.gateway.ts");
let ClientGatewayModule = class ClientGatewayModule {
};
exports.ClientGatewayModule = ClientGatewayModule;
exports.ClientGatewayModule = ClientGatewayModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
            microservices_1.ClientsModule.registerAsync([
                {
                    name: 'NATS_SERVICE',
                    useFactory: (config) => ({
                        transport: microservices_1.Transport.NATS,
                        options: { servers: [config.get('NATS_URL', 'nats://localhost:4222')] },
                    }),
                    inject: [config_1.ConfigService],
                },
            ]),
        ],
        controllers: [
            users_controller_1.UsersController,
            vehicles_controller_1.VehiclesController,
            routes_controller_1.RoutesController,
            schedules_controller_1.SchedulesController,
            collections_controller_1.CollectionsController,
            gps_controller_1.GpsController,
        ],
        providers: [
            gps_gateway_1.GpsGateway,
            { provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard },
            { provide: core_1.APP_GUARD, useClass: firebase_auth_guard_1.FirebaseAuthGuard },
        ],
    })
], ClientGatewayModule);


/***/ },

/***/ "./apps/client-gateway/src/collections/collections.controller.ts"
/*!***********************************************************************!*\
  !*** ./apps/client-gateway/src/collections/collections.controller.ts ***!
  \***********************************************************************/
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
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CollectionsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let CollectionsController = class CollectionsController {
    client;
    constructor(client) {
        this.client = client;
    }
    findActive() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.FIND_ACTIVE, {}));
    }
    findAll(status, vehicleId, driverId, date) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.FIND_ALL, { status, vehicleId, driverId, date }));
    }
    create(dto) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.CREATE, dto));
    }
    findOne(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.FIND_ONE, { id }));
    }
    start(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.START, { id }));
    }
    end(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.COLLECTIONS_PATTERNS.END, { id }));
    }
};
exports.CollectionsController = CollectionsController;
__decorate([
    (0, common_1.Get)('active'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('vehicleId')),
    __param(2, (0, common_1.Query)('driverId')),
    __param(3, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof domain_1.CreateCollectionDto !== "undefined" && domain_1.CreateCollectionDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/start'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "start", null);
__decorate([
    (0, common_1.Patch)(':id/end'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "end", null);
exports.CollectionsController = CollectionsController = __decorate([
    (0, common_1.Controller)('collections'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], CollectionsController);


/***/ },

/***/ "./apps/client-gateway/src/common/decorators/public.decorator.ts"
/*!***********************************************************************!*\
  !*** ./apps/client-gateway/src/common/decorators/public.decorator.ts ***!
  \***********************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Public = exports.IS_PUBLIC_KEY = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
exports.IS_PUBLIC_KEY = 'isPublic';
const Public = () => (0, common_1.SetMetadata)(exports.IS_PUBLIC_KEY, true);
exports.Public = Public;


/***/ },

/***/ "./apps/client-gateway/src/common/filters/rpc-exception.filter.ts"
/*!************************************************************************!*\
  !*** ./apps/client-gateway/src/common/filters/rpc-exception.filter.ts ***!
  \************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RpcExceptionFilter = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let RpcExceptionFilter = class RpcExceptionFilter {
    catch(exception, host) {
        if (host.getType() !== 'http')
            return;
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        if (exception instanceof common_1.HttpException) {
            return response.status(exception.getStatus()).json(exception.getResponse());
        }
        if (exception && typeof exception === 'object') {
            const err = exception;
            const status = (err['statusCode'] ?? err['status'] ?? common_1.HttpStatus.INTERNAL_SERVER_ERROR);
            const message = (err['message'] ?? 'Internal server error');
            return response.status(status).json({ statusCode: status, message });
        }
        response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({ statusCode: 500, message: 'Internal server error' });
    }
};
exports.RpcExceptionFilter = RpcExceptionFilter;
exports.RpcExceptionFilter = RpcExceptionFilter = __decorate([
    (0, common_1.Catch)()
], RpcExceptionFilter);


/***/ },

/***/ "./apps/client-gateway/src/common/guards/firebase-auth.guard.ts"
/*!**********************************************************************!*\
  !*** ./apps/client-gateway/src/common/guards/firebase-auth.guard.ts ***!
  \**********************************************************************/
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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FirebaseAuthGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const admin = __importStar(__webpack_require__(/*! firebase-admin */ "firebase-admin"));
const public_decorator_1 = __webpack_require__(/*! ../decorators/public.decorator */ "./apps/client-gateway/src/common/decorators/public.decorator.ts");
let FirebaseAuthGuard = class FirebaseAuthGuard {
    config;
    reflector;
    constructor(config, reflector) {
        this.config = config;
        this.reflector = reflector;
    }
    onModuleInit() {
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId: this.config.getOrThrow('FIREBASE_PROJECT_ID'),
                    privateKey: this.config.getOrThrow('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n'),
                    clientEmail: this.config.getOrThrow('FIREBASE_CLIENT_EMAIL'),
                }),
            });
        }
    }
    async canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(public_decorator_1.IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic)
            return true;
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers['authorization'] ?? '';
        if (!authHeader.startsWith('Bearer '))
            throw new common_1.UnauthorizedException('Missing Bearer token');
        const token = authHeader.slice(7);
        try {
            const decoded = await admin.auth().verifyIdToken(token);
            request.user = decoded;
            return true;
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid Firebase token');
        }
    }
};
exports.FirebaseAuthGuard = FirebaseAuthGuard;
exports.FirebaseAuthGuard = FirebaseAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _b : Object])
], FirebaseAuthGuard);


/***/ },

/***/ "./apps/client-gateway/src/common/helpers/nats.helper.ts"
/*!***************************************************************!*\
  !*** ./apps/client-gateway/src/common/helpers/nats.helper.ts ***!
  \***************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.nats = nats;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const operators_1 = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
function nats(obs) {
    return obs.pipe((0, operators_1.timeout)(5000), (0, operators_1.catchError)((err) => (0, rxjs_1.throwError)(() => new common_1.HttpException(err?.['message'] ?? 'Gateway error', err?.['statusCode'] ?? err?.['status'] ?? 500))));
}


/***/ },

/***/ "./apps/client-gateway/src/gps/gps.controller.ts"
/*!*******************************************************!*\
  !*** ./apps/client-gateway/src/gps/gps.controller.ts ***!
  \*******************************************************/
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
exports.GpsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let GpsController = class GpsController {
    client;
    constructor(client) {
        this.client = client;
    }
    getLive() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.GPS_PATTERNS.GET_LIVE, {}));
    }
    getHistory(vehicleId, from, to) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.GPS_PATTERNS.GET_HISTORY, { vehicleId, from, to }));
    }
};
exports.GpsController = GpsController;
__decorate([
    (0, common_1.Get)('live'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "getLive", null);
__decorate([
    (0, common_1.Get)('vehicles/:vehicleId/history'),
    __param(0, (0, common_1.Param)('vehicleId')),
    __param(1, (0, common_1.Query)('from')),
    __param(2, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], GpsController.prototype, "getHistory", null);
exports.GpsController = GpsController = __decorate([
    (0, common_1.Controller)('gps'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], GpsController);


/***/ },

/***/ "./apps/client-gateway/src/gps/gps.gateway.ts"
/*!****************************************************!*\
  !*** ./apps/client-gateway/src/gps/gps.gateway.ts ***!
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
var GpsGateway_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsGateway = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const websockets_1 = __webpack_require__(/*! @nestjs/websockets */ "@nestjs/websockets");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const socket_io_1 = __webpack_require__(/*! socket.io */ "socket.io");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let GpsGateway = GpsGateway_1 = class GpsGateway {
    client;
    server;
    logger = new common_1.Logger(GpsGateway_1.name);
    constructor(client) {
        this.client = client;
    }
    handleConnection(socket) {
        const role = socket.handshake.query['role'];
        if (role === 'admin') {
            socket.join('room:admins');
            this.logger.log(`Admin joined: ${socket.id}`);
        }
    }
    handleDisconnect(socket) {
        this.logger.log(`Client disconnected: ${socket.id}`);
    }
    async handleGpsPing(dto, socket) {
        try {
            await (0, rxjs_1.firstValueFrom)(this.client.send(contracts_1.GPS_PATTERNS.PING, dto));
            this.server.to('room:admins').emit('gps:update', {
                vehicleId: dto.vehicleId,
                lat: dto.lat,
                lng: dto.lng,
                timestamp: dto.timestamp,
            });
        }
        catch (err) {
            this.logger.error(`GPS ping failed for vehicle ${dto.vehicleId}`, err);
            socket.emit('gps:error', { message: 'Ping failed' });
        }
    }
};
exports.GpsGateway = GpsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", typeof (_b = typeof socket_io_1.Server !== "undefined" && socket_io_1.Server) === "function" ? _b : Object)
], GpsGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('gps:ping'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof domain_1.GpsPingDto !== "undefined" && domain_1.GpsPingDto) === "function" ? _c : Object, typeof (_d = typeof socket_io_1.Socket !== "undefined" && socket_io_1.Socket) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], GpsGateway.prototype, "handleGpsPing", null);
exports.GpsGateway = GpsGateway = GpsGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({ namespace: 'gps', cors: { origin: '*' } }),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], GpsGateway);


/***/ },

/***/ "./apps/client-gateway/src/routes/routes.controller.ts"
/*!*************************************************************!*\
  !*** ./apps/client-gateway/src/routes/routes.controller.ts ***!
  \*************************************************************/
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
exports.RoutesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let RoutesController = class RoutesController {
    client;
    constructor(client) {
        this.client = client;
    }
    findAll() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.ROUTES_PATTERNS.FIND_ALL, {}));
    }
    create(dto) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.ROUTES_PATTERNS.CREATE, dto));
    }
    findOne(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.ROUTES_PATTERNS.FIND_ONE, { id }));
    }
    update(id, data) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.ROUTES_PATTERNS.UPDATE, { id, data }));
    }
};
exports.RoutesController = RoutesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof domain_1.CreateRouteDto !== "undefined" && domain_1.CreateRouteDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], RoutesController.prototype, "update", null);
exports.RoutesController = RoutesController = __decorate([
    (0, common_1.Controller)('routes'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], RoutesController);


/***/ },

/***/ "./apps/client-gateway/src/schedules/schedules.controller.ts"
/*!*******************************************************************!*\
  !*** ./apps/client-gateway/src/schedules/schedules.controller.ts ***!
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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SchedulesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let SchedulesController = class SchedulesController {
    client;
    constructor(client) {
        this.client = client;
    }
    findToday() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.SCHEDULES_PATTERNS.FIND_TODAY, {}));
    }
    findAll() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.SCHEDULES_PATTERNS.FIND_ALL, {}));
    }
    create(dto) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.SCHEDULES_PATTERNS.CREATE, dto));
    }
    findOne(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.SCHEDULES_PATTERNS.FIND_ONE, { id }));
    }
    update(id, data) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.SCHEDULES_PATTERNS.UPDATE, { id, data }));
    }
};
exports.SchedulesController = SchedulesController;
__decorate([
    (0, common_1.Get)('today'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findToday", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof domain_1.CreateScheduleDto !== "undefined" && domain_1.CreateScheduleDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], SchedulesController.prototype, "update", null);
exports.SchedulesController = SchedulesController = __decorate([
    (0, common_1.Controller)('schedules'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], SchedulesController);


/***/ },

/***/ "./apps/client-gateway/src/users/users.controller.ts"
/*!***********************************************************!*\
  !*** ./apps/client-gateway/src/users/users.controller.ts ***!
  \***********************************************************/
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
exports.UsersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let UsersController = class UsersController {
    client;
    constructor(client) {
        this.client = client;
    }
    me(req) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.USERS_PATTERNS.FIND_ME, { firebaseUid: req.user.uid }));
    }
    create(dto) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.USERS_PATTERNS.CREATE, dto));
    }
    findAll() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.USERS_PATTERNS.FIND_ALL, {}));
    }
    findOne(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.USERS_PATTERNS.FIND_ONE, { id }));
    }
    update(id, data) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.USERS_PATTERNS.UPDATE, { id, data }));
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "me", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof domain_1.CreateUserDto !== "undefined" && domain_1.CreateUserDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "update", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], UsersController);


/***/ },

/***/ "./apps/client-gateway/src/vehicles/vehicles.controller.ts"
/*!*****************************************************************!*\
  !*** ./apps/client-gateway/src/vehicles/vehicles.controller.ts ***!
  \*****************************************************************/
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
exports.VehiclesController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const contracts_1 = __webpack_require__(/*! @app/contracts */ "./libs/contracts/src/index.ts");
const domain_1 = __webpack_require__(/*! @app/domain */ "./libs/domain/src/index.ts");
const nats_helper_1 = __webpack_require__(/*! ../common/helpers/nats.helper */ "./apps/client-gateway/src/common/helpers/nats.helper.ts");
let VehiclesController = class VehiclesController {
    client;
    constructor(client) {
        this.client = client;
    }
    findAll() {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.VEHICLES_PATTERNS.FIND_ALL, {}));
    }
    create(dto) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.VEHICLES_PATTERNS.CREATE, dto));
    }
    findOne(id) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.VEHICLES_PATTERNS.FIND_ONE, { id }));
    }
    update(id, data) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.VEHICLES_PATTERNS.UPDATE, { id, data }));
    }
    updateStatus(id, body) {
        return (0, nats_helper_1.nats)(this.client.send(contracts_1.VEHICLES_PATTERNS.UPDATE_STATUS, { id, status: body.status }));
    }
};
exports.VehiclesController = VehiclesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof domain_1.CreateVehicleDto !== "undefined" && domain_1.CreateVehicleDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], VehiclesController.prototype, "updateStatus", null);
exports.VehiclesController = VehiclesController = __decorate([
    (0, common_1.Controller)('vehicles'),
    __param(0, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _a : Object])
], VehiclesController);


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

/***/ "@nestjs/throttler"
/*!************************************!*\
  !*** external "@nestjs/throttler" ***!
  \************************************/
(module) {

module.exports = require("@nestjs/throttler");

/***/ },

/***/ "@nestjs/websockets"
/*!*************************************!*\
  !*** external "@nestjs/websockets" ***!
  \*************************************/
(module) {

module.exports = require("@nestjs/websockets");

/***/ },

/***/ "firebase-admin"
/*!*********************************!*\
  !*** external "firebase-admin" ***!
  \*********************************/
(module) {

module.exports = require("firebase-admin");

/***/ },

/***/ "rxjs"
/*!***********************!*\
  !*** external "rxjs" ***!
  \***********************/
(module) {

module.exports = require("rxjs");

/***/ },

/***/ "rxjs/operators"
/*!*********************************!*\
  !*** external "rxjs/operators" ***!
  \*********************************/
(module) {

module.exports = require("rxjs/operators");

/***/ },

/***/ "socket.io"
/*!****************************!*\
  !*** external "socket.io" ***!
  \****************************/
(module) {

module.exports = require("socket.io");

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
/*!*****************************************!*\
  !*** ./apps/client-gateway/src/main.ts ***!
  \*****************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const client_gateway_module_1 = __webpack_require__(/*! ./client-gateway.module */ "./apps/client-gateway/src/client-gateway.module.ts");
const rpc_exception_filter_1 = __webpack_require__(/*! ./common/filters/rpc-exception.filter */ "./apps/client-gateway/src/common/filters/rpc-exception.filter.ts");
async function bootstrap() {
    const app = await core_1.NestFactory.create(client_gateway_module_1.ClientGatewayModule);
    app.enableCors({ origin: '*', methods: 'GET,HEAD,PUT,PATCH,POST,DELETE' });
    app.setGlobalPrefix('api/v1');
    app.useGlobalFilters(new rpc_exception_filter_1.RpcExceptionFilter());
    await app.listen(process.env.GATEWAY_PORT ?? 3001);
}
bootstrap();

})();

/******/ })()
;