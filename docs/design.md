# Core Design Document

## User Stories

1. As a **visitor**, I can browse existing communities so I can see what groups are active on the platform.
2. As a **visitor**, I can search communities by name so I can quickly find topics that interest me.
3. As a **visitor**, I can view details for a specific community by ID so I can decide whether to join.
4. As a **member**, I can create a new community with a name, description, and type so I can start a space around a shared interest.
5. As a **member**, I can view community posts and participate in discussions within communities I belong to.
6. As an **admin**, I can moderate community content and manage community metadata to keep spaces safe and organized.

## Roles

* **Platform / User Level:**
  * **Guest / Visitor:** Unauthenticated user who can read public community listings and details.
  * **Member:** Authenticated user who can create communities, join groups, and post content.
  * **Platform Admin:** Privileged user with platform-wide oversight and moderation capabilities.
* **Community Level:**
  * **Member:** Standard participant within a specific community.
  * **Moderator / Owner:** Manages community rules, posts, and membership actions within that community.

## Entities

1. **User:** `id`, `email`, `displayName`, `role`, `createdAt`
2. **Community:** `id`, `name`, `description`, `type`, `createdAt`
3. **Membership:** `id`, `userId`, `communityId`, `role`, `joinedAt`
4. **Post:** `id`, `communityId`, `authorId`, `title`, `body`, `createdAt`
5. **Comment:** `id`, `postId`, `authorId`, `body`, `createdAt`

## API

| Method | Endpoint | Query / Params | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | `?search=` (optional) | List all communities, optionally filtered case-insensitively by `name`. |
| `GET` | `/api/communities/:id` | `:id` (path param) | Fetch a single community by `id`; returns `404` if not found. |
| `POST` | `/api/communities` | Body: `{ name, description, type }` | Create a new community in memory and return it. |
