import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CreateCommunityDto } from './community.types';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    {
      id: '1',
      name: 'TypeScript Builders',
      description: 'Discussions on TypeScript patterns, tooling, and backend architecture.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'System Design Guild',
      description: 'Weekly architecture reviews and distributed systems notes.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }

    const normalized = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(normalized),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date().toISOString(),
    };

    this.communities.push(newCommunity);
    return newCommunity;
  }
}
