import { Column, Row, RowExpand, SentinelTable } from '@sentinel/components/table';
import { CommandDetailComponent } from '../detail/command-detail.component';
import { AggregatedCommands } from '../model/aggregated-commands';

export class CommandTable extends SentinelTable<AggregatedCommands> {
  constructor(resource: AggregatedCommands[]) {
    const columns = [
      new Column('cmd', 'command', true),
      new Column('commandType', 'command type', true),
      new Column('frequency', 'frequency', true),
    ];
    const rows = resource.map((command) => new Row(command));

    super(rows, columns);
    this.expand = new RowExpand(CommandDetailComponent);
  }
}
