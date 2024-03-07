import { ForbiddenCommandDTO } from '../dto/forbidden-command-dto';
import { ForbiddenCommand } from '../../model/forbidden-command';

/**
 * @dynamic
 */
export class ForbiddenCommandMapper {
  static fromDTOs(dtos: ForbiddenCommandDTO[]): ForbiddenCommand[] {
    return dtos.map((dto) => ForbiddenCommandMapper.fromDTO(dto));
  }

  static fromDTO(dto: ForbiddenCommandDTO): ForbiddenCommand {
    const result = new ForbiddenCommand();
    result.command = dto.command;
    result.type = dto.type;
    return result;
  }
}
