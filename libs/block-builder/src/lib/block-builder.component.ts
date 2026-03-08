import { ChangeDetectionStrategy, Component, computed, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlockBuilderData, BlockBuilderItem } from './block-builder.models';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'lib-block-builder',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './block-builder.component.html',
  styleUrl: './block-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlockBuilderComponent {
  @Input({ required: true }) data: BlockBuilderData = {};

  readonly blocks = signal<BlockBuilderItem[]>([]);
  readonly availableKeys = computed(() => Object.keys(this.data));

  public getBlockValue(selectedKey: string | null): string {
    if (!selectedKey) {
      return '';
    }

    const value = this.data[selectedKey];

    if (value === null || value === undefined) {
      return '';
    }

    return String(value);
  }

  public addBlock(): void {
    const keys = this.availableKeys();

    this.blocks.update((items) => [
      ...items,
      {
        id: crypto.randomUUID(),
        selectedKey: keys.length ? keys[0] : null,
      },
    ]);
  }

  public removeBlock(id: string): void {
    this.blocks.update((items) => items.filter((item) => item.id !== id));
  }

  public updateSelectedKey(id: string, $event: Event): void {
    const selectElement = $event.target as HTMLSelectElement;
    this.blocks.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              selectedKey: selectElement.value,
            }
          : item,
      ),
    );
  }

  public dragDrop(event: CdkDragDrop<BlockBuilderItem[]>): void {
    const current = [...this.blocks()];
    moveItemInArray(current, event.previousIndex, event.currentIndex);
    this.blocks.set(current);
  }
}
