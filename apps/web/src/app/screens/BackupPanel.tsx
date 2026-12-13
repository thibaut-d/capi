import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { inspectGarden } from '../backup';

type Preview = Awaited<ReturnType<typeof inspectGarden>>;

export function BackupPanel() {
  const { t, i18n } = useTranslation();
  const [preview, setPreview] = useState<Preview>();
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  async function run(action: 'export' | 'open' | 'restore', file?: File) {
    setBusy(true);
    setMessage('');
    try {
      const api = await import('../backup');
      try {
        if (action === 'export') {
          const stamp = await api.downloadGarden();
          if (preview && preview.stamp !== stamp) throw new api.ChangedGarden();
          setCopied(true);
          setMessage('downloaded');
        } else if (action === 'open' && file) {
          setCopied(false);
          setPreview(await api.inspectGarden(file));
        } else if (action === 'restore' && preview && (!preview.populated || copied)) {
          await preview.restore();
          setPreview(undefined);
          setMessage('restored');
        }
      } catch (error) {
        setPreview(undefined);
        if (error instanceof api.FutureVersion) setMessage('future');
        else if (error instanceof api.TooLarge) setMessage('large');
        else if (error instanceof api.ChangedGarden) setMessage('changed');
        else setMessage(action === 'open' ? 'invalid' : 'failed');
      }
    } catch {
      setMessage('failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="stack card backup" aria-labelledby="backup-title">
      <h2 id="backup-title">{t('backup.title')}</h2>
      <p>{t('backup.hint')}</p>
      {!preview && <>
        <button type="button" className="button" disabled={busy} onClick={() => void run('export')}>{t('backup.export')}</button>
        <label className="stack">{t('backup.open')}
          <input type="file" accept=".zip,application/zip" disabled={busy} onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void run('open', file);
          }} />
        </label>
      </>}
      <div role="status">{busy ? t('backup.busy') : message ? t(`backup.${message}`) : null}</div>
      {preview && <div className="stack">
        <strong>{t('backup.date', { date: new Intl.DateTimeFormat(i18n.language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(preview.exportedAt)) })}</strong>
        <ul>{(['setups', 'seeds', 'plants', 'photos'] as const).map((field) => (
          <li key={field}>{t(`backup.${field}`, { n: new Intl.NumberFormat(i18n.language).format(preview[field]) })}</li>
        ))}</ul>
        <p className="backup__warning">{t(preview.populated ? 'backup.replace' : 'backup.confirm')}</p>
        {preview.populated && <button type="button" disabled={busy} onClick={() => void run('export')}>{t('backup.keep')}</button>}
        <button type="button" className="button" disabled={busy || (preview.populated && !copied)} onClick={() => void run('restore')}>{t('backup.restore')}</button>
        <button type="button" disabled={busy} onClick={() => { setPreview(undefined); setMessage(''); }}>{t('backup.cancel')}</button>
      </div>}
    </section>
  );
}
