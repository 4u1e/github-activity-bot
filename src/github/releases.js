import { githubRequest } from "./api.js";

export async function getReleases(repo) {
    return await githubRequest(
        `/repos/${repo}/releases?per_page=5`
    );
}