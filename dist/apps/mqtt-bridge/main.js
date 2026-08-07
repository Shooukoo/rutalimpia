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

module.exports = require("@nestjs/common");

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
const common_1 = __webpack_require__(2);
const config_1 = __webpack_require__(4);
const microservices_1 = __webpack_require__(5);
const mqtt_module_1 = __webpack_require__(6);
const gps_handler_1 = __webpack_require__(8);
const telemetry_handler_1 = __webpack_require__(17);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            microservices_1.ClientsModule.registerAsync([
                {
                    name: 'NATS_SERVICE',
                    useFactory: (config) => ({
                        transport: microservices_1.Transport.NATS,
                        options: {
                            servers: [config.get('NATS_URL', 'nats://localhost:4222')],
                        },
                    }),
                    inject: [config_1.ConfigService],
                },
            ]),
            mqtt_module_1.MqttModule,
        ],
        providers: [gps_handler_1.GpsHandler, telemetry_handler_1.TelemetryHandler],
    })
], AppModule);


/***/ }),
/* 4 */
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),
/* 5 */
/***/ ((module) => {

module.exports = require("@nestjs/microservices");

/***/ }),
/* 6 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MqttModule = exports.MQTT_CLIENT = void 0;
const common_1 = __webpack_require__(2);
const config_1 = __webpack_require__(4);
const mqtt_1 = __webpack_require__(7);
exports.MQTT_CLIENT = 'MQTT_CLIENT';
let MqttModule = class MqttModule {
};
exports.MqttModule = MqttModule;
exports.MqttModule = MqttModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            {
                provide: exports.MQTT_CLIENT,
                useFactory: (config) => {
                    const logger = new common_1.Logger('MqttModule');
                    const url = config.getOrThrow('MQTT_BROKER_URL');
                    const username = config.get('MQTT_USERNAME');
                    const password = config.get('MQTT_PASSWORD');
                    const client = (0, mqtt_1.connect)(url, {
                        username,
                        password,
                        clean: false,
                        clientId: `rutalimpia-mqtt-bridge-${process.pid}`,
                        reconnectPeriod: 5000,
                    });
                    client.on('connect', () => logger.log(`Connected to MQTT broker at ${url}`));
                    client.on('reconnect', () => logger.warn('Reconnecting to MQTT broker...'));
                    client.on('error', (err) => logger.error('MQTT connection error', err.message));
                    return client;
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: [exports.MQTT_CLIENT],
    })
], MqttModule);


/***/ }),
/* 7 */
/***/ ((module) => {

module.exports = require("mqtt");

/***/ }),
/* 8 */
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
var GpsHandler_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GpsHandler = void 0;
const common_1 = __webpack_require__(2);
const microservices_1 = __webpack_require__(5);
const mqtt_1 = __webpack_require__(7);
const contracts_1 = __webpack_require__(9);
const mqtt_module_1 = __webpack_require__(6);
const GPS_TOPIC = 'gps/vehicle/+/ping';
let GpsHandler = GpsHandler_1 = class GpsHandler {
    mqtt;
    nats;
    logger = new common_1.Logger(GpsHandler_1.name);
    constructor(mqtt, nats) {
        this.mqtt = mqtt;
        this.nats = nats;
    }
    onModuleInit() {
        this.mqtt.subscribe(GPS_TOPIC, { qos: 1 }, (err) => {
            if (err) {
                this.logger.error(`Failed to subscribe to ${GPS_TOPIC}`, err.message);
            }
            else {
                this.logger.log(`Subscribed to MQTT topic: ${GPS_TOPIC}`);
            }
        });
        this.mqtt.on('message', (topic, payload) => {
            if (topic.startsWith('gps/vehicle/') && topic.endsWith('/ping')) {
                this.handleMessage(topic, payload).catch((err) => this.logger.error(`Unhandled error processing ${topic}`, err));
            }
        });
    }
    async handleMessage(topic, payload) {
        const raw = payload.toString();
        let parsed;
        try {
            parsed = JSON.parse(raw);
        }
        catch {
            this.logger.warn(`Malformed JSON on ${topic}: ${raw}`);
            return;
        }
        if (!this.isValidPing(parsed)) {
            this.logger.warn(`Invalid payload on ${topic}: ${raw}`);
            return;
        }
        const dto = {
            vehicleId: parsed.vehicleId,
            lat: parsed.lat,
            lng: parsed.lng,
            accuracy: parsed.accuracy ?? undefined,
            batteryPct: parsed.batteryPct,
            gpsQuality: parsed.gpsQuality,
            gsmSignalDbm: parsed.gsmSignalDbm,
            timestamp: parsed.timestamp,
            collectionId: parsed.collectionId ?? undefined,
            truckCapacity: parsed.truckCapacity ?? undefined,
            event: parsed.event ?? undefined,
        };
        try {
            this.nats.emit(contracts_1.GPS_PATTERNS.PING, dto);
            this.logger.log(`Forwarded ping for vehicle ${dto.vehicleId} → lat:${dto.lat}, lng:${dto.lng}, batt:${dto.batteryPct}%, cap:${dto.truckCapacity}, evt:${dto.event}`);
        }
        catch (err) {
            this.logger.error(`NATS emit failed for vehicle ${dto.vehicleId}`, err);
        }
    }
    isValidPing(data) {
        return (typeof data.vehicleId === 'string' &&
            data.vehicleId.length > 0 &&
            typeof data.lat === 'number' &&
            typeof data.lng === 'number' &&
            typeof data.batteryPct === 'number' &&
            typeof data.gpsQuality === 'string' &&
            typeof data.gsmSignalDbm === 'number' &&
            typeof data.timestamp === 'string' &&
            data.timestamp.length > 0);
    }
};
exports.GpsHandler = GpsHandler;
exports.GpsHandler = GpsHandler = GpsHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(mqtt_module_1.MQTT_CLIENT)),
    __param(1, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof mqtt_1.MqttClient !== "undefined" && mqtt_1.MqttClient) === "function" ? _a : Object, typeof (_b = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _b : Object])
], GpsHandler);


/***/ }),
/* 9 */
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
__exportStar(__webpack_require__(10), exports);
__exportStar(__webpack_require__(11), exports);
__exportStar(__webpack_require__(12), exports);
__exportStar(__webpack_require__(13), exports);
__exportStar(__webpack_require__(14), exports);
__exportStar(__webpack_require__(15), exports);
__exportStar(__webpack_require__(16), exports);


/***/ }),
/* 10 */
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
/* 11 */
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
/* 12 */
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
/* 13 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SHIFTS_PATTERNS = void 0;
exports.SHIFTS_PATTERNS = {
    CREATE: 'shifts.create',
    FIND_ONE: 'shifts.findOne',
    FIND_ALL: 'shifts.findAll',
    UPDATE: 'shifts.update',
};


/***/ }),
/* 14 */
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
    MARK_INCOMPLETE: 'collections.mark-incomplete',
};


/***/ }),
/* 15 */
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
/* 16 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TELEMETRY_PATTERNS = void 0;
exports.TELEMETRY_PATTERNS = {
    RECORD: 'telemetry.record',
    GET_LATEST: 'telemetry.getLatest',
    GET_HISTORY: 'telemetry.getHistory',
};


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
var TelemetryHandler_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TelemetryHandler = void 0;
const common_1 = __webpack_require__(2);
const microservices_1 = __webpack_require__(5);
const mqtt_1 = __webpack_require__(7);
const contracts_1 = __webpack_require__(9);
const mqtt_module_1 = __webpack_require__(6);
const TELEMETRY_TOPIC = 'telemetry/vehicle/+/status';
let TelemetryHandler = TelemetryHandler_1 = class TelemetryHandler {
    mqtt;
    nats;
    logger = new common_1.Logger(TelemetryHandler_1.name);
    constructor(mqtt, nats) {
        this.mqtt = mqtt;
        this.nats = nats;
    }
    onModuleInit() {
        this.mqtt.subscribe(TELEMETRY_TOPIC, { qos: 1 }, (err) => {
            if (err) {
                this.logger.error(`Failed to subscribe to ${TELEMETRY_TOPIC}`, err.message);
            }
            else {
                this.logger.log(`Subscribed to MQTT topic: ${TELEMETRY_TOPIC}`);
            }
        });
        this.mqtt.on('message', (topic, payload) => {
            if (topic.startsWith('telemetry/vehicle/') && topic.endsWith('/status')) {
                this.handleMessage(topic, payload).catch((err) => this.logger.error(`Unhandled error processing ${topic}`, err));
            }
        });
    }
    async handleMessage(topic, payload) {
        const raw = payload.toString();
        let parsed;
        try {
            parsed = JSON.parse(raw);
        }
        catch {
            this.logger.warn(`Malformed JSON on ${topic}: ${raw}`);
            return;
        }
        if (!this.isValidTelemetry(parsed)) {
            this.logger.warn(`Invalid payload on ${topic}: ${raw}`);
            return;
        }
        const data = {
            vehicleId: parsed.vehicleId,
            batteryPct: parsed.batteryPct,
            gpsQuality: parsed.gpsQuality,
            gsmSignalDbm: parsed.gsmSignalDbm,
            gsmConnected: parsed.gsmConnected,
            timestamp: parsed.timestamp,
        };
        try {
            this.nats.emit(contracts_1.TELEMETRY_PATTERNS.RECORD, data);
            this.logger.log(`Forwarded telemetry for vehicle ${data.vehicleId} → batt:${data.batteryPct}%, sig:${data.gsmSignalDbm}dBm`);
        }
        catch (err) {
            this.logger.error(`NATS emit failed for vehicle ${data.vehicleId}`, err);
        }
    }
    isValidTelemetry(data) {
        return (typeof data.vehicleId === 'string' &&
            data.vehicleId.length > 0 &&
            typeof data.batteryPct === 'number' &&
            typeof data.gpsQuality === 'string' &&
            typeof data.gsmSignalDbm === 'number' &&
            typeof data.gsmConnected === 'boolean' &&
            typeof data.timestamp === 'string' &&
            data.timestamp.length > 0);
    }
};
exports.TelemetryHandler = TelemetryHandler;
exports.TelemetryHandler = TelemetryHandler = TelemetryHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(mqtt_module_1.MQTT_CLIENT)),
    __param(1, (0, common_1.Inject)('NATS_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof mqtt_1.MqttClient !== "undefined" && mqtt_1.MqttClient) === "function" ? _a : Object, typeof (_b = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _b : Object])
], TelemetryHandler);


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
const common_1 = __webpack_require__(2);
const app_module_1 = __webpack_require__(3);
async function bootstrap() {
    const logger = new common_1.Logger('MqttBridge');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const nats = app.get('NATS_SERVICE');
    await nats.connect();
    logger.log('NATS client connected');
    logger.log('mqtt-bridge is running');
}
bootstrap();

})();

/******/ })()
;