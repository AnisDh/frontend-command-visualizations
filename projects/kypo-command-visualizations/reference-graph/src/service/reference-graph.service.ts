import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Graph } from '../model/graph';
import { ReferenceGraphApiService } from '../api/reference-graph-api.service';

@Injectable()
export class ReferenceGraphService {
  constructor(private referenceGraphApiService: ReferenceGraphApiService) {}

  /**
   * Retrieves reference graph for organizer
   * @param instanceId training instance id
   */
  getReferenceGraph(instanceId: number): Observable<Graph> {
    return this.referenceGraphApiService.getReferenceGraph(instanceId);
  }

  /**
   * Retrieves reference graph for trainee
   * @param runId training run id
   */
  getTraineeReferenceGraph(runId: number): Observable<Graph> {
    return this.referenceGraphApiService.getTraineeReferenceGraph(runId);
  }
}
