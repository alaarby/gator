import { registerCommand, runCommand } from "./commands/registry";
import type { CommandsRegistry } from "./commands";
import { handlerLogin } from "./commands/login";
import { handlerRegister } from "./commands/register";
import { handlerReset } from "./commands/reset";
import { handlerUsers } from "./commands/users";
import { handlerAgg } from "./commands/agg";
import { handlerAddFeed } from "./commands/addfeed";
import { handlerFeeds } from "./commands/feeds";
import { handlerFollow } from "./commands/follow";
import { handlerFollowing } from "./commands/following";
import { middlewareLoggedIn } from "./middleware/loggedIn";
import { handlerUnfollow } from "./commands/unfollow";
import { handlerBrowse } from "./commands/browse";

async function main() {
  const commands: CommandsRegistry = {};

  // Register commands
  registerCommand(commands, "login", handlerLogin);
  registerCommand(commands, "reset", handlerReset);
  registerCommand(commands, "register", handlerRegister);
  registerCommand(commands, "users", handlerUsers);
  registerCommand(commands, "agg", handlerAgg);
  registerCommand(
    commands,
    "addfeed",
    middlewareLoggedIn(handlerAddFeed)
  );
  registerCommand(commands, "feeds", handlerFeeds);
  registerCommand(commands, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(commands, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(commands, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(commands, "browse", middlewareLoggedIn(handlerBrowse));
  
  const [, , cmdName, ...args] = process.argv;

  if (!cmdName) {
    console.error("Error: No command provided");
    process.exit(1);
  }

  try {
    await runCommand(commands, cmdName, ...args);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error running command "${cmdName}": ${error.message}`);
    } else {
      console.error(`Unknown error running command "${cmdName}"`);
    }
    process.exit(1);
  }

  process.exit(0);
}

main();
