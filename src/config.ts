import fs from "fs";
import path from "path";
import os from "os";

export type Config = {
  dbUrl: string;
  currentUserName?: string;
};

/**
 * PUBLIC API
 */

export function readConfig(): Config {
  const configPath = getConfigFilePath();

  if (!fs.existsSync(configPath)) {
    const defaultConfig = {
      db_url: "postgres://example",
    };

    fs.writeFileSync(
      configPath,
      JSON.stringify(defaultConfig, null, 2),
      "utf-8"
    );
  }

  const fileContents = fs.readFileSync(configPath, "utf-8");
  const rawConfig = JSON.parse(fileContents);

  return validateConfig(rawConfig);
}


export function setUser(userName: string): void {
  const config = readConfig();
  const updatedConfig: Config = {
    ...config,
    currentUserName: userName,
  };

  writeConfig(updatedConfig);
}

/**
 * PRIVATE HELPERS
 */

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): void {
  const rawConfig = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };

  fs.writeFileSync(
    getConfigFilePath(),
    JSON.stringify(rawConfig, null, 2),
    "utf-8"
  );
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig || typeof rawConfig !== "object") {
    throw new Error("Invalid config: not an object");
  }

  if (typeof rawConfig.db_url !== "string") {
    throw new Error("Invalid config: missing or invalid db_url");
  }

  if (
    rawConfig.current_user_name !== undefined &&
    typeof rawConfig.current_user_name !== "string"
  ) {
    throw new Error("Invalid config: current_user_name must be a string");
  }

  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}
