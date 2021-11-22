import { Component, Input, OnInit } from '@angular/core';
import { Graphviz, graphviz } from 'd3-graphviz';
import { ReferenceGraphService } from './service/reference-graph.service';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'kypo-reference-graph',
  templateUrl: './reference-graph.component.html',
  styleUrls: ['./reference-graph.component.css'],
})
export class ReferenceGraphComponent implements OnInit {
  @Input() trainingInstanceId: number;
  @Input() trainingRunId: number;
  public hasError = false;
  private graphviz: Graphviz<any, any, any, any>;

  constructor(private graphService: ReferenceGraphService) {}

  ngOnInit(): void {
    const referenceGraphResponse = this.trainingInstanceId
      ? this.graphService.getReferenceGraph(this.trainingInstanceId)
      : this.graphService.getTraineeReferenceGraph(this.trainingRunId);
    referenceGraphResponse
      .pipe(
        tap(
          (graph) => {
            this.graphviz = graphviz('div.reference-graph').zoom(true).fit(true).renderDot(graph.graph);
          },
          () => (this.hasError = true)
        )
      )
      .subscribe();
  }

  onResetZoom(): void {
    this.graphviz.resetZoom();
  }
}
