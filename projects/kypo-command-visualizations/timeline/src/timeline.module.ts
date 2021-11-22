import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineComponent } from './timeline.component';
import { MglTimelineModule } from 'angular-mgl-timeline';
import { ReactiveFormsModule } from '@angular/forms';
import { TimelineCommandService } from './service/timeline-command.service';
import { TimelineCommandApiService } from './api/timeline-command-api.service';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommandVisualizationConfig } from '@muni-kypo-crp/command-visualizations/internal';
import { VisualizationConfigService } from '@muni-kypo-crp/command-visualizations/internal';

@NgModule({
  declarations: [TimelineComponent],
  imports: [CommonModule, MglTimelineModule, ReactiveFormsModule, MatButtonModule, MatSelectModule, MatCheckboxModule],
  exports: [TimelineComponent],
  providers: [TimelineCommandService, TimelineCommandApiService, VisualizationConfigService],
})
export class TimelineModule {
  static forRoot(config: CommandVisualizationConfig): ModuleWithProviders<TimelineModule> {
    return {
      ngModule: TimelineModule,
      providers: [{ provide: CommandVisualizationConfig, useValue: config }],
    };
  }
}
