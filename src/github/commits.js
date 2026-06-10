import { githubRequest } from "./api.js";

export async function getCommits(repo) {
    return await githubRequest(
        `/repos/${repo}/commits`
    );
}