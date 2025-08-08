CREATE INDEX idx_profiles_user_id ON Profiles(user_id);
CREATE INDEX idx_posts_profile_id ON Posts(profile_id);
CREATE INDEX idx_connections_user_id ON Connections(user_id);
CREATE INDEX idx_connections_connection_id ON Connections(connection_id);
CREATE INDEX idx_messages_sender_id ON Messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON Messages(receiver_id);
CREATE INDEX idx_performanceMetrics_post_id ON PerformanceMetrics(post_id);