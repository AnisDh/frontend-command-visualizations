import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Graph } from '../model/graph';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { GraphMapper } from './mappers/graph-mapper';
import { VisualizationConfigService } from '@muni-kypo-crp/command-visualizations/internal';

@Injectable()
export class ReferenceGraphApiService {
  private readonly graphEndpoint = `${this.configService.config.trainingBasePath}visualizations/graphs`;

  constructor(private http: HttpClient, private configService: VisualizationConfigService) {}

  /**
   * Sends http request to retrieve reference graph for organizer view
   * @param instanceId training instance id
   */
  getReferenceGraph(instanceId: number): Observable<Graph> {
    return this.http
      .get<Graph>(`${this.graphEndpoint}/reference/training-instances/${instanceId}`)
      .pipe(map((response) => GraphMapper.fromDTO(response)));
  }

  /**
   * Sends http request to retrieve reference graph for trainee view
   * @param runId training run id
   */
  getTraineeReferenceGraph(runId: number): Observable<Graph> {
    return this.http
      .get<Graph>(`${this.graphEndpoint}/reference/training-runs/${runId}`)
      .pipe(map((response) => GraphMapper.fromDTO(response)));
  }
}
