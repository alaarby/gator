import { CommandHandler, CommandsRegistry } from "../commands";
/**
 * Register a new command handler
 */
export function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler
): void {
  registry[cmdName] = handler;
}

/**
 * Run a command if it exists in the registry
 */
export async function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
): Promise<void> {
  const handler = registry[cmdName];

  if (!handler) {
    console.error(`Unknown command: ${cmdName}`);
    return;
  }

  await handler(cmdName, ...args);
}
