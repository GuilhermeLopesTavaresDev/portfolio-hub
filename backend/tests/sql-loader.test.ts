import { describe, expect, it } from 'vitest';
import { clearSqlCache, loadSql } from '../src/modules/portfolio_hub/utils/sql-loader.util';

describe('sql-loader.util', () => {
  it('loads and caches external .sql files from src/', () => {
    clearSqlCache();
    const first = loadSql('modules/portfolio_hub/sql/projetos/list_projetos.sql');
    const second = loadSql('modules/portfolio_hub/sql/projetos/list_projetos.sql');

    expect(first).toContain('FROM projetos');
    expect(first).not.toContain('SELECT *');
    expect(second).toBe(first);
  });

  it('loads SQL files from sibling modules', () => {
    const userSql = loadSql('modules/users/sql/users/get_user_by_email.sql');
    const logSql = loadSql('modules/logs/sql/logs/list_audit_logs.sql');
    const notifSql = loadSql('modules/notifications/sql/notifications/list_notifications.sql');

    expect(userSql).toContain('$1');
    expect(logSql).toContain('audit_logs');
    expect(notifSql).toContain('notifications');
  });

  it('throws on missing file or path traversal', () => {
    expect(() => loadSql('modules/portfolio_hub/sql/missing.sql')).toThrow(/not found/i);
    expect(() => loadSql('../../package.json')).toThrow(/Invalid SQL path/i);
  });
});
