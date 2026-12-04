export type CommunityType = 'public' | 'private' | string;

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: string;
}

export interface CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType;
}
