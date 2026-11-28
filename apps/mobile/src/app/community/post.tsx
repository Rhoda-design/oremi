import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { PostCard } from '@/components/post-card';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, actions } = useSession();
  const [text, setText] = useState('');
  const post = state.posts.find((p) => p.id === id);
  if (!post)
    return (
      <Screen title={t('comm.post.title')}>
        <AppText>{t('comm.post.notFound')}</AppText>
      </Screen>
    );
  const send = () => {
    actions.addComment(post.id, text.trim(), state.name || t('comm.anon'));
    setText('');
  };
  return (
    <Screen
      title={t('comm.post.title')}
      footer={
        <>
          <TextField label={t('comm.comment.label')} value={text} onChangeText={setText} />
          <Button
            label={t('comm.comment.send')}
            disabled={text.trim().length === 0}
            onPress={send}
          />
        </>
      }
    >
      <PostCard post={post} open />
      {post.comments.map((c) => (
        <Card key={c.id}>
          <AppText variant="label">{c.author}</AppText>
          <AppText muted>{c.text}</AppText>
        </Card>
      ))}
    </Screen>
  );
}
