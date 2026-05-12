"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParamitasModule = void 0;
const common_1 = require("@nestjs/common");
const paramitas_controller_1 = require("./paramitas.controller");
const paramitas_service_1 = require("./paramitas.service");
let ParamitasModule = class ParamitasModule {
};
exports.ParamitasModule = ParamitasModule;
exports.ParamitasModule = ParamitasModule = __decorate([
    (0, common_1.Module)({
        controllers: [paramitas_controller_1.ParamitasController],
        providers: [paramitas_service_1.ParamitasService],
        exports: [paramitas_service_1.ParamitasService],
    })
], ParamitasModule);
//# sourceMappingURL=paramitas.module.js.map