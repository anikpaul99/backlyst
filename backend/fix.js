const fs = require('fs');
const file = 'src/modules/task/market-algoritm/validation.engine.ts';
let data = fs.readFileSync(file, 'utf8');

data = data.replace(
  'async isUserActive(userId: string): Promise<boolean> {\n    const user = await this.prisma.user.findUnique({',
  'async isUserActive(userId: string, tx?: TxClient): Promise<boolean> {\n    const client = tx ?? this.prisma;\n    const user = await client.user.findUnique({'
);

data = data.replace(
  'async isMarketplaceWebsiteEligible(websiteId: string): Promise<boolean> {\n    const website = await this.prisma.website.findUnique({',
  'async isMarketplaceWebsiteEligible(websiteId: string, tx?: TxClient): Promise<boolean> {\n    const client = tx ?? this.prisma;\n    const website = await client.website.findUnique({'
);

data = data.replace(
  'async isWebsiteEligible(websiteId: string, userId: string): Promise<boolean> {\n    const website = await this.prisma.website.findUnique({',
  'async isWebsiteEligible(websiteId: string, userId: string, tx?: TxClient): Promise<boolean> {\n    const client = tx ?? this.prisma;\n    const website = await client.website.findUnique({'
);

data = data.replace(
  'return this.isMarketplaceWebsiteEligible(websiteId);',
  'return this.isMarketplaceWebsiteEligible(websiteId, tx);'
);

data = data.replace(
  'const eligible = await this.isWebsiteEligible(\n        input.providerWebsiteId,\n        input.actorUserId,\n      );',
  'const eligible = await this.isWebsiteEligible(\n        input.providerWebsiteId,\n        input.actorUserId,\n        client,\n      );'
);

data = data.replace(
  'const reqEligible = await this.isMarketplaceWebsiteEligible(\n        input.requesterWebsiteId,\n      );',
  'const reqEligible = await this.isMarketplaceWebsiteEligible(\n        input.requesterWebsiteId,\n        client,\n      );'
);

data = data.replace(
  'async checkRepeatPairLimits(\n    normalizedSource: string,\n    normalizedTarget: string,\n  ): Promise<boolean> {',
  'async checkRepeatPairLimits(\n    normalizedSource: string,\n    normalizedTarget: string,\n    tx?: TxClient,\n  ): Promise<boolean> {'
);

data = data.replace(
  'const pairKey = this.buildPairKey(normalizedSource, normalizedTarget);\n    const pairStat = await this.prisma.domainPairStat.findUnique({',
  'const pairKey = this.buildPairKey(normalizedSource, normalizedTarget);\n    const client = tx ?? this.prisma;\n    const pairStat = await client.domainPairStat.findUnique({'
);

fs.writeFileSync(file, data);
console.log('Fixed validation.engine.ts');
