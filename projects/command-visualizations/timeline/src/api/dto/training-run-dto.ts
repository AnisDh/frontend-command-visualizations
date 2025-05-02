import { ParticipantDTO } from './participant-dto';

export class TeamDTO {
    id: number;
    name: string;
}

export class TrainingRunDTO {
    id: number;
    state: string;
    sandbox_instance_ref_id: number;
    coop_run_team: TeamDTO;
    participant_ref: ParticipantDTO;
}
