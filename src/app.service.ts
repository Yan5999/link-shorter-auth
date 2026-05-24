import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './infra/prisma/prisma.service';
import { connect } from 'node:http2';

@Injectable()
export class AppService {
  constructor(private readonly prismaServiсe: PrismaService) {}
  async getLinkByShortCode(code: string) {
    const link = await this.prismaServiсe.link.findUnique({
      where: {
        shortCode: code,
      },
    });

    if (!link) throw new NotFoundException('Link not found');

    return link;
  }

  async trackClick(code: string, ipAddress: string, userAgent: string) {
    const link = await this.getLinkByShortCode(code);

    await this.prismaServiсe.click.create({
      data: {
        ipAddress,
        userAgent,
        link: {
          connect: {
            id: link.id,
          },
        },
      },
    });
  }
}
