import { Injectable } from '@angular/core';
import { TimelineCommandApiService } from '../api/timeline-command-api.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { Command } from '../model/command';
import { TrainingRun } from '../model/training-run';
import { tap } from 'rxjs/operators';

@Injectable()
export class TimelineCommandService {
  constructor(private timelineCommandApiService: TimelineCommandApiService) {}

  private commandsSubject$: BehaviorSubject<Command[]> = new BehaviorSubject([]);
  commands$: Observable<Command[]> = this.commandsSubject$.asObservable();

  private trainingRunsSubject$: BehaviorSubject<TrainingRun[]> = new BehaviorSubject([]);
  trainingRuns$: Observable<TrainingRun[]> = this.trainingRunsSubject$.asObservable();

  private selectedTrainingRunSubject$: BehaviorSubject<number> = new BehaviorSubject(null);
  selectedTrainingRun$: Observable<number> = this.selectedTrainingRunSubject$.asObservable();

  /**
   * Retrieves all commands for given sandbox id.
   * @param runId training run id of trainee
   */
  getCommandsByTrainingRun(runId: number): Observable<Command[]> {
    return this.timelineCommandApiService
      .getCommandsByTrainingRun(runId)
      .pipe(tap((commands) => this.commandsSubject$.next(commands)));
  }

  /**
   * Retrieves all trainees - their sandbox ids in training.
   */
  getTrainingRunsOfTrainingInstance(instanceId: number): Observable<TrainingRun[]> {
    return this.timelineCommandApiService
      .getTrainingRunsOfTrainingInstance(instanceId)
      .pipe(tap((runs) => this.trainingRunsSubject$.next(runs)));
  }

  setSelectedTrainee(trainingRunId: number): void {
    this.selectedTrainingRunSubject$.next(trainingRunId);
  }

  getSelectedTrainee(): number {
    return this.selectedTrainingRunSubject$.getValue();
  }
}
