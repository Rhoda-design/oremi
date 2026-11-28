import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { t } from '@/i18n';
import type { Post } from '@/state/extra';
import { useSession } from '@/state/session';
import { spacing } from '@/theme/tokens';
import { AppText } from './text';
import { Avatar } from './avatar';
import { Card } from './card';

function Actions({ post }: { post: Post }) {
  const { actions } = useSession();
  const like = post.liked ? t('comm.liked') : t('comm.like');
  const mark = post.bookmarked ? t('comm.bookmarked') : t('comm.bookmark');
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={like}
        onPress={() => actions.toggleLike(post.id)}
        style={styles.hit}
      >
        <AppText variant="label">{`${like} · ${post.likes}`}</AppText>
      </Pressable>
      <AppText variant="small" muted>
        {t('comm.comments', { n: String(post.comments.length) })}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={mark}
        onPress={() => actions.toggleBookmark(post.id)}
        style={styles.hit}
      >
        <AppText variant="label">{mark}</AppText>
      </Pressable>
    </View>
  );
}

export function PostCard({ post, open }: { post: Post; open?: boolean }) {
  const go = () => router.push({ pathname: '/community/post', params: { id: post.id } });
  return (
    <Card label={post.text} onPress={open ? undefined : go}>
      <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
        <Avatar name={post.author} size={36} />
        <AppText variant="label">{post.author}</AppText>
        <AppText variant="small" muted>
          {post.time}
        </AppText>
      </View>
      <AppText>{post.text}</AppText>
      <Actions post={post} />
    </Card>
  );
}

const styles = StyleSheet.create({ hit: { minHeight: 48, justifyContent: 'center' } });
