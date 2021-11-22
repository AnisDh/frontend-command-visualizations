import { HttpClient } from '@angular/common/http';
import { Command } from '../model/command';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CommandMapper } from './mappers/command-mapper';
import { CommandDTO } from './dto/command-dto';
import { Injectable } from '@angular/core';
import { VisualizationConfigService } from '@muni-kypo-crp/command-visualizations/internal';
import { TrainingRunDTO } from './dto/training-run-dto';
import { TrainingRun } from '../model/training-run';
import { TrainingRunMapper } from './mappers/training-run-mapper';

@Injectable()
export class TimelineCommandApiService {
  private readonly visualizationsEndpoint = `${this.configService.config.trainingBasePath}visualizations`;

  constructor(private http: HttpClient, private configService: VisualizationConfigService) {}

  /**
   * Sends https request to retrieve all commands for given sandbox id.
   * @param runId training run id of trainee
   */
  getCommandsByTrainingRun(runId: number): Observable<Command[]> {
    return this.http
      .get<CommandDTO[]>(`${this.visualizationsEndpoint}/commands/training-runs/${runId}`)
      .pipe(map((response) => CommandMapper.fromDTOs(response)));
  }

  /**
   * Sends http request to retrieve all trainees - their sandbox ids in training
   */
  getTrainingRunsOfTrainingInstance(instanceId: number): Observable<TrainingRun[]> {
    return this.http
      .get<TrainingRunDTO[]>(`${this.visualizationsEndpoint}/training-instances/${instanceId}/training-runs`)
      .pipe(map((response) => TrainingRunMapper.fromDTOs(response)));
  }
}
