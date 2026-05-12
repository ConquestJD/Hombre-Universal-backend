import { CreateParamitaDto } from './dto/create-paramita.dto';
import { UpdateParamitaDto } from './dto/update-paramita.dto';
import { ParamitasService } from './paramitas.service';
export declare class ParamitasController {
    private readonly paramitas;
    constructor(paramitas: ParamitasService);
    findPublished(): Promise<import("./paramitas.service").ParamitaResponse[]>;
    findAllAdmin(): Promise<import("./paramitas.service").ParamitaResponse[]>;
    create(dto: CreateParamitaDto): Promise<import("./paramitas.service").ParamitaResponse>;
    update(id: string, dto: UpdateParamitaDto): Promise<import("./paramitas.service").ParamitaResponse>;
    remove(id: string): Promise<void>;
}
