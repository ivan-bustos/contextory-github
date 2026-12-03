import { ConfigError } from 'contextory/connector-sdk';
import type { ConnectorOptions, GitHubConnectorConfig, SyncSource } from 'contextory/connector-sdk';
import { GitHubIssuesSource } from './source.js';

export const connectorApiVersion = 1;
export const providerId = 'github';

export async function createSource({ config, environment, fetch, signal }: ConnectorOptions<GitHubConnectorConfig>): Promise<SyncSource> {
  const variable = (config.credentialReference ?? 'env:CONTEXTORY_GITHUB').slice(4) + '_TOKEN';
  const token = environment[variable];
  if (!token) throw new ConfigError('GitHub credentials are missing. Supply CONTEXTORY_GITHUB_TOKEN or NAME_TOKEN for env:NAME.');
  return GitHubIssuesSource.connect({ instance: config.instance, repository: config.repository, token, fetch }, signal);
}
