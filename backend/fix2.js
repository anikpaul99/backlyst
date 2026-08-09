const fs = require('fs');

let spec = fs.readFileSync('src/modules/task/market-algoritm/domain-interaction-recorder.concurrency.spec.ts', 'utf8');
spec = spec.replace('isSuppressed: false,\n          }', 'isSuppressed: false,\n            userId: user.id,\n          }');
fs.writeFileSync('src/modules/task/market-algoritm/domain-interaction-recorder.concurrency.spec.ts', spec);

let eng = fs.readFileSync('src/modules/task/market-algoritm/validation.engine.ts', 'utf8');
eng = eng.replace(
  'private async canMatchWithWindows(\n    sourceDomain: string,\n    targetDomain: string,\n    repeatDays: number,\n    reciprocalDays: number,\n  ): Promise<boolean> {',
  'private async canMatchWithWindows(\n    sourceDomain: string,\n    targetDomain: string,\n    repeatDays: number,\n    reciprocalDays: number,\n    tx?: import(\'@prisma/client\').Prisma.TransactionClient | import(\'../../../prisma/prisma.service\').PrismaService,\n  ): Promise<boolean> {'
);
eng = eng.replace(
  'return this.canMatchWithWindows(\n      normalizedSource,\n      normalizedTarget,\n      repeatDays,\n      reciprocalDays,\n    );',
  'return this.canMatchWithWindows(\n      normalizedSource,\n      normalizedTarget,\n      repeatDays,\n      reciprocalDays,\n      tx,\n    );'
);
fs.writeFileSync('src/modules/task/market-algoritm/validation.engine.ts', eng);

console.log('Fixed');
