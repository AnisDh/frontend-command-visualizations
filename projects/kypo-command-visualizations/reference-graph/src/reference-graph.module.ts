import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReferenceGraphComponent } from './reference-graph.component';
import { ReferenceGraphService } from './service/reference-graph.service';
import { ReferenceGraphApiService } from './api/reference-graph-api.service';
import { MatButtonModule } from '@angular/material/button';
import { VisualizationConfigService } from '@muni-kypo-crp/command-visualizations/internal';
import { CommandVisualizationConfig } from '@muni-kypo-crp/command-visualizations/internal';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [ReferenceGraphComponent],
  exports: [ReferenceGraphComponent],
  imports: [CommonModule, MatButtonModule, MatListModule, MatIconModule],
  providers: [ReferenceGraphService, ReferenceGraphApiService, VisualizationConfigService],
})
export class ReferenceGraphModule {
  static forRoot(config: CommandVisualizationConfig): ModuleWithProviders<ReferenceGraphModule> {
    return {
      ngModule: ReferenceGraphModule,
      providers: [{ provide: CommandVisualizationConfig, useValue: config }],
    };
  }
}
