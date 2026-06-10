import { githubRequest } from "./api.js";

export async function getPRs(repo) {
    return await githubRequest(
        `/repos/${repo}/pulls?state=all&per_page=10`
    );
}