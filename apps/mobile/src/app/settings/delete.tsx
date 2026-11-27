import { router } from 'expo-router';
import { useState } from 'react';
import { AppText } from '@/components/text';
import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';
import { useSession } from '@/state/session';

export default function DeleteAccount() {
  const { actions } = useSession();
  const [open, setOpen] = useState(false);
  const confirm = () => {
    actions.deleteAll();
    setOpen(false);
    router.replace('/');
  };
  return (
    <Screen
      title={t('delete.title')}
      footer={<Button label={t('delete.cta')} onPress={() => setOpen(true)} />}
    >
      <AppText muted>{t('delete.body')}</AppText>
      <ConfirmDialog
        visible={open}
        title={t('delete.confirmTitle')}
        body={t('delete.body')}
        confirmLabel={t('delete.confirm')}
        cancelLabel={t('common.cancel')}
        onConfirm={confirm}
        onCancel={() => setOpen(false)}
      />
    </Screen>
  );
}
