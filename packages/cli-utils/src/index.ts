export function parseArgs(argv: string[]): { command: string; args: string[] } {
  const [, , command = '', ...args] = argv;
  return { command, args };
}

export function exitWithError(message: string, _code = 1): never {
  console.error(`Error: ${message}`);
  throw new Error(message);
}

export function success(message: string): void {
  console.log(`✓ ${message}`);
}
