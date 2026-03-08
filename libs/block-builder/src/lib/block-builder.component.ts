import { ChangeDetectionStrategy, Component, computed, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlockBuilderData, BlockBuilderItem } from './block-builder.models';

@Component({
  selector: 'lib-block-builder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './block-builder.component.html',
  styleUrl: './block-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlockBuilderComponent {
  @Input({ required: true }) data: BlockBuilderData = {};

  readonly blocks = signal<BlockBuilderItem[]>([]);
  readonly availableKeys = computed(() => Object.keys(this.data));

  public getBlockValue(selectedKey: string | null): string {
    //
    return '';
  }

  public addBlock(): void {
    //
  }

  public removeBlock(id: string): void {
    //
  }

  public updateSelectedKey(id: string, $event: Event): void {
    //
  }
}
