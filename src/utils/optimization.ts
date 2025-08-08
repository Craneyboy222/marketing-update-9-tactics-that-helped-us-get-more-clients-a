import { Client } from 'pg';

export const createIndexes = async (client: Client) => {
  await client.query('CREATE INDEX IF NOT EXISTS idx_users_profiles ON Profiles(user_id);');
  await client.query('CREATE INDEX IF NOT EXISTS idx_posts_hashtags ON Hashtags(post_id);');
};

export const optimizeQueries = async (client: Client) => {
  // Example: Use EXPLAIN ANALYZE to tune queries
  const result = await client.query('EXPLAIN ANALYZE SELECT * FROM Posts WHERE user_id = $1', ['user_id_placeholder']);
  console.log(result.rows);
};