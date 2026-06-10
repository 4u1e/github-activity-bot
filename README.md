# 🤖 GitHub Activity Bot

A Discord bot that tracks GitHub repositories and posts real-time activity updates to your server using a polling-based system.

## ✨ Features

- 🔔 **Commit notifications** – Get notified on every new push
- 🔀 **Pull Request tracking** – Open, closed, and merged PRs
- 🐛 **Issue tracking** – New and updated issues
- 🚀 **Release announcements** – Never miss a new release
- 📊 **Repository stats** – Overview of your repo's activity
- 🏆 **Contributor leaderboard** – See who's contributing the most

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A [Discord Application & Bot](https://discord.com/developers/applications)
- A GitHub account (and optionally a GitHub token for higher API rate limits)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/4u1e/github-activity-bot.git
cd github-activity-bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example and fill in your values:

```bash
cp .env.example .env
```

| Variable    | Description                          |
|-------------|--------------------------------------|
| `TOKEN`     | Your Discord bot token               |
| `CLIENT_ID` | Your Discord application's client ID |

### 4. Deploy slash commands

```bash
npm run deploy
```

### 5. Start the bot

```bash
npm start
```

## 📁 Project Structure

```
src/
├── commands/
│   ├── contributors.js
│   ├── info.js
│   ├── remove.js
│   ├── setup.js
│   └── stats.js
├── data/
│   └── guilds.json
├── events/
│   ├── interactionCreate.js
│   └── ready.js
├── github/
│   ├── api.js
│   ├── commits.js
│   ├── issues.js
│   ├── poller.js
│   ├── prs.js
│   └── releases.js
├── handlers/
│   ├── commandHandler.js
│   └── eventHandler.js
└── utils/
    ├── embeds.js
    ├── storage.js
    ├── config.js
    ├── deploy.js
    └── index.js
```

## ⚙️ Configuration

The bot polls GitHub every **60 seconds** by default. You can change this in `src/utils/config.js`:

```js
export default {
    pollInterval: 60000, // milliseconds
    githubApi: "https://api.github.com"
};
```

## 🐳 Docker

A `Dockerfile` and `compose.yml` are included for containerized deployment.

```bash
docker compose up -d
```

## 📖 Commands

| Command          | Description                                  |
|------------------|----------------------------------------------|
| `/setup`         | Link a GitHub repository to a channel        |
| `/remove`        | Remove a tracked repository                  |
| `/stats`         | Show stats for a tracked repository          |
| `/contributors`  | Display the contributor leaderboard          |
| `/info`          | Show bot info and tracked repositories       |

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.