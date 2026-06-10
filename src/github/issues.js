import { githubRequest } from "./api.js";

export async function getIssues(repo) {
    return await githubRequest(
        `/repos/${repo}/issues?state=all&per_page=10`
    );
}