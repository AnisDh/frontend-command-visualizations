import { RunTeam } from '../../model/training-run';
import { TeamDTO } from '../dto/training-run-dto';

/**
 * @dynamic
 */
export class TeamMapper {
    static fromDTOs(dtos: TeamDTO[]): RunTeam[] {
        return dtos.map((dto) => TeamMapper.fromDTO(dto));
    }

    static fromDTO(dto: TeamDTO): RunTeam {
        const result = new RunTeam();
        result.id = dto.id;
        result.name = dto.name;
        return result;
    }
}
