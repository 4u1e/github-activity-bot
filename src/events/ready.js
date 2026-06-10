import { startPoller} from '../github/poller.js';

export default {
    name: 'ready',
    once: true,

    async execute(client) {
        startPoller(client);
    }
};