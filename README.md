# Gator CLI

Gator is a command-line tool for managing users, RSS feeds, and aggregating posts. It allows you to:

- Create users and manage logins
- Add, follow, and unfollow RSS feeds
- Browse the latest posts from feeds you follow
- Run a long-running aggregator that fetches posts automatically

---

## Prerequisites

- Node.js v22.15.0 (recommended)  
  Use **NVM** to manage Node.js versions:

  ```bash
  nvm install 22.15.0
  nvm use

# Register a new user
npm run start register lane

# Login as an existing user
npm run start login lane

# Add a feed and automatically follow it
npm run start addfeed "Hacker News RSS" "https://hnrss.org/newest"

# Follow an existing feed
npm run start follow "https://hnrss.org/newest"

# Unfollow a feed
npm run start unfollow "https://hnrss.org/newest"

# List all feeds
npm run start feeds

# List all users
npm run start users

# Browse latest posts from feeds you follow (default 2)
npm run start browse

# Browse latest 5 posts
npm run start browse 5

# Start the feed aggregator to fetch feeds every 1 minute
npm run start agg 1m

# Reset database (clears all users, feeds, follows, and posts)
npm run start reset
