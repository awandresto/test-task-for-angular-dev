export type BlockBuilderValue = string | number | boolean | null;

export type BlockBuilderData = Record<string, BlockBuilderValue>;

export interface BlockBuilderItem {
  id: string;
  selectedKey: string | null;
}
