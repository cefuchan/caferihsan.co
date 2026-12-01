import fallback from './repos.json';
import settings from './repo-ayarlari.json';
import { applyRepoSettings, loadRepositories, type RepoResult } from '../lib/github';
let request: Promise<RepoResult> | undefined;
export function getRepos() {
  return request ??= loadRepositories({ fallback, token: import.meta.env.GITHUB_TOKEN }).then(result => applyRepoSettings(result, settings));
}
