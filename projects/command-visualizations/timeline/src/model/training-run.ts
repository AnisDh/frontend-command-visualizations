import { Participant } from './participant';

export class RunTeam {
    id: number;
    name: string;
}

export class TrainingRun {
    id: number;
    state: string;
    sandboxInstanceRefId: number;
    participantRef: Participant;
    team: RunTeam;
}
