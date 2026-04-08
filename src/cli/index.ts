// CLI entrypoint
// Full implementation in STA-7

import { Command } from 'commander';
import 'dotenv/config';

const program = new Command();

program
  .name('deep-research')
  .description('AI-powered deep research platform')
  .version('0.1.0');

program
  .command('research <question>')
  .description('Run deep research on a question and output a cited markdown report')
  .option('-o, --output <file>', 'write report to file instead of stdout')
  .action((_question: string, _opts: { output?: string }) => {
    console.error('Research command not yet implemented — see STA-5, STA-6');
    process.exit(1);
  });

program.parse(process.argv);
