// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { toCsv } from '../../src/model/csv';
import { mountBackupPanel } from '../../src/ui/backup-panel';
import { saveFile } from '../../src/ui/download';
import { byText, data, expense, root } from '../helpers';

vi.mock('../../src/ui/download', () => ({ saveFile: vi.fn() }));

const mount = () => {
  const context = { state: data() };
  mountBackupPanel(root(), (update) => (context.state = update(context.state)), () => data(expense()));
  return context;
};

const choose = (text?: string) => {
  const input = document.querySelector<HTMLInputElement>('input[type=file]')!;
  const files = text === undefined ? [] : [new File([text], 'a.csv')];
  Object.defineProperty(input, 'files', { value: files, configurable: true });
  input.dispatchEvent(new Event('change'));
};

const status = () => document.querySelector('[role=status]')!.textContent;

describe('mountBackupPanel', () => {
  it('exports the current expenses', () => {
    mount();
    byText('button', 'Exportar CSV').click();
    expect(saveFile).toHaveBeenCalledWith(expect.stringMatching(/^gastoclaro-.*\.csv$/), toCsv([expense()]));
  });

  it('imports a valid file', async () => {
    const context = mount();
    choose(toCsv([expense()]));
    await vi.waitFor(() => expect(status()).toContain('1.'));
    expect(context.state.expenses).toEqual([expense()]);
  });

  it('imports nothing from an invalid file', async () => {
    const context = mount();
    choose('mal');
    await vi.waitFor(() => expect(status()).toContain('No se ha importado nada'));
    expect(context.state.expenses).toEqual([]);
  });

  it('does nothing when no file is chosen', () => {
    mount();
    choose();
    expect(status()).toBe('');
  });
});
