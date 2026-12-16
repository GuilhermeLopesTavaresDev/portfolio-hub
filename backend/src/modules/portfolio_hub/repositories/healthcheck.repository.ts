import { query } from '../../../config/database';
import { HealthProbeResult } from '../utils/health-probe.util';
import { loadSql } from '../utils/sql-loader.util';

export interface HealthcheckSnapshotRecord {
  id: string;
  service_name: string;
  status: string;
  latency_ms: number;
  checked_at: string;
}

export class HealthcheckRepository {
  async listLatestSnapshots(): Promise<HealthcheckSnapshotRecord[]> {
    const sql = loadSql('modules/portfolio_hub/sql/healthcheck/list_latest_snapshots.sql');
    const result = await query<HealthcheckSnapshotRecord>(sql);
    return result.rows;
  }

  async insertSnapshot(probe: HealthProbeResult): Promise<HealthcheckSnapshotRecord> {
    const sql = loadSql('modules/portfolio_hub/sql/healthcheck/insert_snapshot.sql');
    const result = await query<HealthcheckSnapshotRecord>(sql, [
      probe.service,
      probe.status,
      probe.latencyMs,
      probe.checkedAt,
    ]);
    return result.rows[0];
  }
}

export const healthcheckRepository = new HealthcheckRepository();
