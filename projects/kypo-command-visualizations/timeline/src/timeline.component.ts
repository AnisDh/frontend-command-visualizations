import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { TimelineCommandService } from './service/timeline-command.service';
import { Command } from './model/command';
import { TrainingRun } from './model/training-run';
import { BehaviorSubject, Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'kypo-timeline',
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.css'],
})
export class TimelineComponent implements OnInit {
  @Input() trainingInstanceId: number;
  @Input() trainingRunId: number;

  size = 50;

  commands$: Observable<Command[]>;
  trainingRuns$: Observable<TrainingRun[]>;

  private selectedTrainingRunSubject$: BehaviorSubject<number> = new BehaviorSubject(null);
  selectedTrainingRun$: Observable<number> = this.selectedTrainingRunSubject$.asObservable();

  constructor(private commandService: TimelineCommandService, public fb: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.commands$ = this.commandService.commands$;
    this.trainingRuns$ = this.commandService.trainingRuns$;
    this.selectedTrainingRun$ = this.commandService.selectedTrainingRun$;
    if (this.trainingRunId) {
      this.commandService.getCommandsByTrainingRun(this.trainingRunId).subscribe();
    } else {
      this.commandService.getTrainingRunsOfTrainingInstance(this.trainingInstanceId).pipe(take(1)).subscribe();
    }
  }

  onTraineeSelect(event): void {
    this.commandService.setSelectedTrainee(event.value);
  }

  onSubmit(): void {
    this.commandService.getCommandsByTrainingRun(this.commandService.getSelectedTrainee()).pipe(take(1)).subscribe();
  }
}
