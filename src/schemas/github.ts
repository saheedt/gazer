import { z } from 'zod';

export const GitHubOwnerSchema = z.object({
  login: z.string().min(1),
  avatar_url: z.string().url(),
  html_url: z.string().url(),
  id: z.number().positive(),
  type: z.string().nullable().optional(),
});

export const GitHubLicenseSchema = z
  .object({
    name: z.string(),
    spdx_id: z.string(),
    url: z.string().url().nullable().optional(),
  })
  .nullable();

export const GitHubRepositorySchema = z.object({
  id: z.number().positive(),
  name: z.string().min(1),
  full_name: z.string().min(1),
  description: z.string().nullable(),
  html_url: z.string().url(),
  stargazers_count: z.number().min(0),
  language: z.string().nullable(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  owner: GitHubOwnerSchema,
  topics: z.array(z.string()).default([]),
  license: GitHubLicenseSchema.optional(),
  forks_count: z.number().min(0).optional(),
  watchers_count: z.number().min(0).optional(),
  open_issues_count: z.number().min(0).optional(),
  default_branch: z.string().nullable().optional(),
  archived: z.boolean().optional(),
  disabled: z.boolean().optional(),
  private: z.boolean().optional(),
});

export const GitHubSearchResponseSchema = z.object({
  total_count: z.number().min(0),
  incomplete_results: z.boolean(),
  items: z.array(GitHubRepositorySchema),
});

export const StarredRepositorySchema = GitHubRepositorySchema.extend({
  starred_at: z.string().datetime(),
});

export type GitHubOwner = z.infer<typeof GitHubOwnerSchema>;
export type GitHubLicense = z.infer<typeof GitHubLicenseSchema>;
export type GitHubRepository = z.infer<typeof GitHubRepositorySchema>;
export type GitHubSearchResponse = z.infer<typeof GitHubSearchResponseSchema>;
export type StarredRepository = z.infer<typeof StarredRepositorySchema>;

export const safeValidateGitHubRepository = (
  data: unknown
): GitHubRepository | null => {
  const result = GitHubRepositorySchema.safeParse(data);
  return result.success ? result.data : null;
};

export const validateGitHubRepository = (data: unknown): GitHubRepository => {
  return GitHubRepositorySchema.parse(data);
};

export const validateGitHubSearchResponse = (
  data: unknown
): GitHubSearchResponse => {
  return GitHubSearchResponseSchema.parse(data);
};

export const validateStarredRepository = (data: unknown): StarredRepository => {
  return StarredRepositorySchema.parse(data);
};

export const safeValidateGitHubSearchResponse = (
  data: unknown
): GitHubSearchResponse | null => {
  const result = GitHubSearchResponseSchema.safeParse(data);
  return result.success ? result.data : null;
};
