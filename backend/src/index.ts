import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
import { verifyToken } from './middleware/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ============================================================================
// Mock Data Store
// ============================================================================

const accessPoints: any[] = [
  { id: uuidv4(), name: 'AP-001', mac_address: '00:11:22:33:44:01', location: 'Building A - Floor 1', status: 'online', cpu_usage: 45, memory_usage: 60, temperature: 42, connected_clients: 45, channel: 6, frequency: '2.4GHz', tx_power: 20, firmware: '8.10.2', uptime: '98.2%', signal_strength: -30 },
  { id: uuidv4(), name: 'AP-002', mac_address: '00:11:22:33:44:02', location: 'Building A - Floor 2', status: 'online', cpu_usage: 30, memory_usage: 40, temperature: 38, connected_clients: 32, channel: 11, frequency: '5GHz', tx_power: 18, firmware: '8.10.2', uptime: '99.1%', signal_strength: -38 },
  { id: uuidv4(), name: 'AP-003', mac_address: '00:11:22:33:44:03', location: 'Building B - Floor 1', status: 'online', cpu_usage: 55, memory_usage: 72, temperature: 44, connected_clients: 38, channel: 1, frequency: '2.4GHz', tx_power: 20, firmware: '8.10.1', uptime: '97.8%', signal_strength: -35 },
  { id: uuidv4(), name: 'AP-004', mac_address: '00:11:22:33:44:04', location: 'Building B - Floor 2', status: 'online', cpu_usage: 78, memory_usage: 85, temperature: 52, connected_clients: 52, channel: 36, frequency: '5GHz', tx_power: 22, firmware: '8.10.2', uptime: '98.9%', signal_strength: -28 },
  { id: uuidv4(), name: 'AP-005', mac_address: '00:11:22:33:44:05', location: 'Courtyard', status: 'offline', cpu_usage: 0, memory_usage: 0, temperature: 0, connected_clients: 0, channel: 6, frequency: '2.4GHz', tx_power: 20, firmware: '8.9.5', uptime: '0%', signal_strength: -42 },
  { id: uuidv4(), name: 'AP-006', mac_address: '00:11:22:33:44:06', location: 'Library', status: 'online', cpu_usage: 62, memory_usage: 68, temperature: 47, connected_clients: 67, channel: 40, frequency: '5GHz', tx_power: 21, firmware: '8.10.2', uptime: '99.5%', signal_strength: -32 },
  { id: uuidv4(), name: 'AP-007', mac_address: '00:11:22:33:44:07', location: 'Conference Room A', status: 'warning', cpu_usage: 88, memory_usage: 92, temperature: 58, connected_clients: 24, channel: 6, frequency: '2.4GHz', tx_power: 20, firmware: '8.9.5', uptime: '95.2%', signal_strength: -40 },
  { id: uuidv4(), name: 'AP-008', mac_address: '00:11:22:33:44:08', location: 'Cafeteria', status: 'online', cpu_usage: 35, memory_usage: 45, temperature: 40, connected_clients: 89, channel: 44, frequency: '5GHz', tx_power: 20, firmware: '8.10.2', uptime: '99.8%', signal_strength: -36 },
];

const threats: any[] = [
  { id: uuidv4(), type: 'Rogue AP', severity: 'High', source: '00:11:22:AA:BB:CC', description: 'Unauthorized access point detected in Building B', timestamp: new Date(Date.now() - 900000).toISOString(), status: 'active', mitigated: false },
  { id: uuidv4(), type: 'DDoS Attempt', severity: 'Critical', source: '192.168.1.201', description: 'High-volume traffic flood detected from external IP', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'mitigated', mitigated: true },
  { id: uuidv4(), type: 'Channel Interference', severity: 'Medium', source: 'AP-003', description: 'Co-channel interference detected on 2.4GHz band', timestamp: new Date(Date.now() - 7200000).toISOString(), status: 'active', mitigated: false },
  { id: uuidv4(), type: 'Unauthorized Access', severity: 'High', source: 'AA:BB:CC:11:22:33', description: 'Unknown device attempting repeated authentication', timestamp: new Date(Date.now() - 14400000).toISOString(), status: 'blocked', mitigated: true },
];

const recommendations: any[] = [
  { id: uuidv4(), title: 'Load Balance AP-004', description: 'AP-004 is at 92% utilization. Shift 15 clients to AP-003 for optimal performance.', impact: 'High', confidence: 89, action_type: 'load_balance', target_ap: 'AP-004', created_at: new Date().toISOString() },
  { id: uuidv4(), title: 'Channel Optimization on AP-007', description: 'AI detected interference on channel 6 at AP-007. Switching to channel 11 could improve performance by 20%.', impact: 'High', confidence: 93, action_type: 'channel_change', target_ap: 'AP-007', created_at: new Date().toISOString() },
  { id: uuidv4(), title: 'Firmware Upgrade for AP-005 & AP-007', description: 'APs running outdated firmware 8.9.5 with known security vulnerabilities. Upgrade to 8.10.2 recommended.', impact: 'Critical', confidence: 100, action_type: 'firmware_update', target_ap: 'AP-005, AP-007', created_at: new Date().toISOString() },
  { id: uuidv4(), title: 'TX Power Adjustment on AP-006', description: 'Increasing TX power on AP-006 from 21 to 23 dBm will improve coverage in adjacent rooms by 18%.', impact: 'Medium', confidence: 75, action_type: 'power_adjust', target_ap: 'AP-006', created_at: new Date().toISOString() },
];

const alerts: any[] = [
  { id: uuidv4(), severity: 'critical', message: 'High traffic detected on AP-004 — utilization at 92%', time: '2 mins ago', status: 'open', ap: 'AP-004', timestamp: new Date(Date.now() - 120000).toISOString() },
  { id: uuidv4(), severity: 'high', message: 'Rogue AP detected in Building B proximity', time: '15 mins ago', status: 'open', ap: 'AP-003', timestamp: new Date(Date.now() - 900000).toISOString() },
  { id: uuidv4(), severity: 'medium', message: 'Channel interference on 2.4GHz band at AP-003', time: '1 hour ago', status: 'acknowledged', ap: 'AP-003', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: uuidv4(), severity: 'warning', message: 'AP-007 temperature exceeding threshold (58°C)', time: '2 hours ago', status: 'open', ap: 'AP-007', timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: uuidv4(), severity: 'info', message: 'Firmware update available for AP-005', time: '3 hours ago', status: 'open', ap: 'AP-005', timestamp: new Date(Date.now() - 10800000).toISOString() },
];

const devices: any[] = [
  { id: uuidv4(), mac_address: 'AA:BB:CC:01:01:01', hostname: 'laptop-john', ip: '10.0.1.101', ap_id: accessPoints[0]?.id, vendor: 'Dell', type: 'Laptop', signal: -45, status: 'connected', connected_since: new Date(Date.now() - 3600000).toISOString() },
  { id: uuidv4(), mac_address: 'AA:BB:CC:01:01:02', hostname: 'iphone-sarah', ip: '10.0.1.102', ap_id: accessPoints[0]?.id, vendor: 'Apple', type: 'Mobile', signal: -52, status: 'connected', connected_since: new Date(Date.now() - 7200000).toISOString() },
  { id: uuidv4(), mac_address: 'AA:BB:CC:01:01:03', hostname: 'android-mike', ip: '10.0.1.103', ap_id: accessPoints[1]?.id, vendor: 'Samsung', type: 'Mobile', signal: -48, status: 'connected', connected_since: new Date(Date.now() - 1800000).toISOString() },
  { id: uuidv4(), mac_address: 'AA:BB:CC:01:01:04', hostname: 'workstation-lab', ip: '10.0.1.104', ap_id: accessPoints[2]?.id, vendor: 'HP', type: 'Desktop', signal: -38, status: 'connected', connected_since: new Date(Date.now() - 86400000).toISOString() },
];

const networkMetricsHistory = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  throughput: Math.floor(300 + Math.random() * 700),
  clients: Math.floor(200 + Math.random() * 700),
  latency: Math.floor(5 + Math.random() * 20),
  packet_loss: parseFloat((Math.random() * 2).toFixed(2)),
}));

// ============================================================================
// Helper
// ============================================================================
const paginate = (data: any[], page = 1, limit = 20) => {
  const start = (page - 1) * limit;
  return {
    data: data.slice(start, start + limit),
    total: data.length,
    page,
    limit,
    totalPages: Math.ceil(data.length / limit),
  };
};

// ============================================================================
// Auth
// ============================================================================
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ success: true, message: 'Login successful', data: { token: 'mock-jwt-token-' + uuidv4(), user: { id: uuidv4(), email, role: 'admin', name: 'Admin User' } } });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', (req, res) => {
  res.status(201).json({ success: true, message: 'User registered successfully', data: { token: 'mock-jwt-token-' + uuidv4() } });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

// Apply JWT verification to all subsequent routes
app.use(verifyToken);
// ============================================================================
// Access Points
// ============================================================================
app.get('/api/access-points', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(accessPoints, page, limit) });
});

app.get('/api/access-points/:id', (req, res) => {
  const ap = accessPoints.find(a => a.id === req.params.id);
  if (!ap) return res.status(404).json({ success: false, message: 'AP not found' });
  res.json({ success: true, data: ap });
});

app.post('/api/access-points', (req, res) => {
  const newAP = { id: uuidv4(), status: 'offline', cpu_usage: 0, memory_usage: 0, temperature: 0, connected_clients: 0, firmware: '8.10.2', uptime: '0%', ...req.body };
  accessPoints.push(newAP);
  res.status(201).json({ success: true, data: newAP });
});

app.put('/api/access-points/:id', (req, res) => {
  const idx = accessPoints.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'AP not found' });
  accessPoints[idx] = { ...accessPoints[idx], ...req.body };
  res.json({ success: true, data: accessPoints[idx] });
});

app.delete('/api/access-points/:id', (req, res) => {
  const idx = accessPoints.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'AP not found' });
  accessPoints.splice(idx, 1);
  res.json({ success: true, message: 'AP deleted' });
});

app.post('/api/access-points/:id/restart', (req, res) => {
  const ap = accessPoints.find(a => a.id === req.params.id);
  if (!ap) return res.status(404).json({ success: false, message: 'AP not found' });
  res.json({ success: true, message: `${ap.name} is restarting...` });
});

app.post('/api/access-points/:id/firmware', (req, res) => {
  res.json({ success: true, message: 'Firmware update initiated', data: { job_id: uuidv4(), eta_minutes: 5 } });
});

// ============================================================================
// Devices
// ============================================================================
app.get('/api/devices', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(devices, page, limit) });
});

app.get('/api/devices/:id', (req, res) => {
  const device = devices.find(d => d.id === req.params.id);
  if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
  res.json({ success: true, data: device });
});

app.post('/api/devices/:id/block', (req, res) => {
  res.json({ success: true, message: 'Device blocked successfully' });
});

// ============================================================================
// Monitoring
// ============================================================================
app.get('/api/monitoring/metrics', (req, res) => {
  res.json({
    success: true,
    data: {
      total_clients: accessPoints.reduce((acc, ap) => acc + ap.connected_clients, 0),
      active_aps: accessPoints.filter(ap => ap.status === 'online').length,
      offline_aps: accessPoints.filter(ap => ap.status === 'offline').length,
      warning_aps: accessPoints.filter(ap => ap.status === 'warning').length,
      total_throughput_mbps: 1540.5,
      average_latency_ms: 12.4,
      packet_loss_percent: 0.12,
      security_score: 94,
      history: networkMetricsHistory,
    }
  });
});

app.get('/api/monitoring/ap/:apId/metrics', (req, res) => {
  const ap = accessPoints.find(a => a.id === req.params.apId || a.name === req.params.apId);
  if (!ap) return res.status(404).json({ success: false, message: 'AP not found' });
  res.json({ success: true, data: { ...ap, history: networkMetricsHistory.slice(-12) } });
});

app.get('/api/monitoring/channels', (req, res) => {
  res.json({
    success: true,
    data: [
      { channel: '1', band: '2.4GHz', utilization: 65, aps: 2 },
      { channel: '6', band: '2.4GHz', utilization: 78, aps: 3 },
      { channel: '11', band: '2.4GHz', utilization: 45, aps: 1 },
      { channel: '36', band: '5GHz', utilization: 82, aps: 2 },
      { channel: '40', band: '5GHz', utilization: 58, aps: 1 },
      { channel: '44', band: '5GHz', utilization: 70, aps: 1 },
    ]
  });
});

app.get('/api/monitoring/heatmap/:buildingId', (req, res) => {
  res.json({ success: true, data: { building: req.params.buildingId, coverage_percent: 94, dead_zones: 2 } });
});

// ============================================================================
// Security
// ============================================================================
app.get('/api/security/threats', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(threats, page, limit) });
});

app.get('/api/security/threats/:id', (req, res) => {
  const threat = threats.find(t => t.id === req.params.id);
  if (!threat) return res.status(404).json({ success: false, message: 'Threat not found' });
  res.json({ success: true, data: threat });
});

app.post('/api/security/threats/:id/block', (req, res) => {
  const threat = threats.find(t => t.id === req.params.id);
  if (threat) { threat.mitigated = true; threat.status = 'blocked'; }
  res.json({ success: true, message: 'Threat blocked successfully' });
});

app.get('/api/security/rogue-aps', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: uuidv4(), mac_address: '00:11:22:AA:BB:CC', ssid: 'FreeWifi_Hack', signal: -55, location: 'Near Building B', detected_at: new Date(Date.now() - 3600000).toISOString(), risk: 'High' },
    ]
  });
});

app.get('/api/security/ddos', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const ddosAttempts = threats.filter(t => t.type === 'DDoS Attempt');
  res.json({ success: true, ...paginate(ddosAttempts, page, limit) });
});

// ============================================================================
// Alerts
// ============================================================================
app.get('/api/alerts', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(alerts, page, limit) });
});

app.get('/api/alerts/:id', (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  if (!alert) return res.status(404).json({ success: false, message: 'Alert not found' });
  res.json({ success: true, data: alert });
});

app.post('/api/alerts/:id/acknowledge', (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  if (alert) alert.status = 'acknowledged';
  res.json({ success: true, message: 'Alert acknowledged' });
});

app.post('/api/alerts/:id/resolve', (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  if (alert) { alert.status = 'resolved'; alert.resolution_notes = req.body.notes; }
  res.json({ success: true, message: 'Alert resolved' });
});

// ============================================================================
// AI / ML
// ============================================================================
app.get('/api/ai/recommendations', (req, res) => {
  res.json({ success: true, data: recommendations });
});

app.get('/api/ai/predictions/failures', (req, res) => {
  res.json({
    success: true,
    data: accessPoints.map(ap => ({
      ap_id: ap.id,
      ap_name: ap.name,
      failure_probability: ap.status === 'warning' ? 0.72 : parseFloat((Math.random() * 0.3).toFixed(2)),
      predicted_failure_time: new Date(Date.now() + Math.floor(Math.random() * 7) * 86400000).toISOString(),
      confidence: parseFloat((0.7 + Math.random() * 0.25).toFixed(2)),
      risk_factors: ap.status === 'warning' ? ['High temperature', 'High CPU usage'] : [],
    }))
  });
});

app.get('/api/ai/forecasts/traffic', (req, res) => {
  res.json({
    success: true,
    data: networkMetricsHistory.map(h => ({
      time: h.time,
      predicted: h.throughput + Math.floor((Math.random() - 0.5) * 100),
      actual: h.throughput,
    }))
  });
});

app.post('/api/ai/predict/failure', (req, res) => {
  const ap = accessPoints.find(a => a.id === req.body.apId || a.name === req.body.apId);
  res.json({
    success: true,
    data: {
      ap_id: req.body.apId,
      ap_name: ap?.name || 'Unknown',
      failure_probability: ap?.status === 'warning' ? 0.72 : 0.08,
      predicted_failure_time: new Date(Date.now() + 3 * 86400000).toISOString(),
      confidence: 0.91,
    }
  });
});

app.post('/api/ai/optimize/channel', (req, res) => {
  res.json({ success: true, data: { ap_id: req.body.apId, recommended_channel: 11, expected_improvement: '18%', confidence: 0.87 } });
});

app.post('/api/ai/optimize/power', (req, res) => {
  res.json({ success: true, data: { ap_id: req.body.apId, recommended_tx_power: 22, expected_coverage_gain: '12%' } });
});

app.get('/api/ai/optimize/load-balance', (req, res) => {
  res.json({
    success: true,
    data: {
      overloaded_aps: ['AP-004', 'AP-006'],
      target_aps: ['AP-003', 'AP-005'],
      recommended_migrations: 15,
      expected_improvement: '22%',
    }
  });
});

// ============================================================================
// Reports
// ============================================================================
const reports: any[] = [
  { id: uuidv4(), name: 'Weekly Network Report', type: 'performance', status: 'completed', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: uuidv4(), name: 'Security Audit Report', type: 'security', status: 'completed', created_at: new Date(Date.now() - 172800000).toISOString() },
];

app.get('/api/reports', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(reports, page, limit) });
});

app.post('/api/reports', (req, res) => {
  const report = { id: uuidv4(), status: 'generating', created_at: new Date().toISOString(), ...req.body };
  reports.push(report);
  res.status(201).json({ success: true, data: report });
});

app.get('/api/reports/:id', (req, res) => {
  const report = reports.find(r => r.id === req.params.id);
  if (!report) return res.status(404).json({ success: false, message: 'Report not found' });
  res.json({ success: true, data: report });
});

app.get('/api/reports/:id/download', (req, res) => {
  res.json({ success: true, message: 'Download initiated', url: `/reports/${req.params.id}/file.${req.query.format}` });
});

// ============================================================================
// Logs & Audit
// ============================================================================
const logs: any[] = Array.from({ length: 50 }, (_, i) => ({
  id: uuidv4(),
  level: ['info', 'warning', 'error'][Math.floor(Math.random() * 3)],
  message: `System event ${i + 1}: ${['AP connected', 'Security scan completed', 'Config updated', 'Client connected'][Math.floor(Math.random() * 4)]}`,
  timestamp: new Date(Date.now() - i * 3600000).toISOString(),
  source: accessPoints[Math.floor(Math.random() * accessPoints.length)]?.name || 'System',
}));

app.get('/api/logs', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(logs, page, limit) });
});

app.get('/api/logs/audit', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const auditLogs = logs.filter(l => l.level !== 'info');
  res.json({ success: true, ...paginate(auditLogs, page, limit) });
});

// ============================================================================
// Users
// ============================================================================
const users: any[] = [
  { id: uuidv4(), name: 'Admin User', email: 'admin@company.com', role: 'admin', status: 'active', created_at: new Date(Date.now() - 30 * 86400000).toISOString() },
  { id: uuidv4(), name: 'Network Engineer', email: 'engineer@company.com', role: 'engineer', status: 'active', created_at: new Date(Date.now() - 20 * 86400000).toISOString() },
  { id: uuidv4(), name: 'Security Analyst', email: 'security@company.com', role: 'analyst', status: 'active', created_at: new Date(Date.now() - 10 * 86400000).toISOString() },
];

app.get('/api/users/me', (req, res) => {
  res.json({ success: true, data: users[0] });
});

app.put('/api/users/me', (req, res) => {
  Object.assign(users[0], req.body);
  res.json({ success: true, data: users[0] });
});

app.post('/api/users/me/password', (req, res) => {
  res.json({ success: true, message: 'Password updated successfully' });
});

app.get('/api/users', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  res.json({ success: true, ...paginate(users, page, limit) });
});

app.post('/api/users', (req, res) => {
  const user = { id: uuidv4(), status: 'active', created_at: new Date().toISOString(), ...req.body };
  users.push(user);
  res.status(201).json({ success: true, data: user });
});

app.put('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
  users[idx] = { ...users[idx], ...req.body };
  res.json({ success: true, data: users[idx] });
});

app.delete('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
  users.splice(idx, 1);
  res.json({ success: true, message: 'User deleted' });
});

// ============================================================================
// Health Check
// ============================================================================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', timestamp: new Date().toISOString() });
});

// ============================================================================
// Start Server
// ============================================================================
app.listen(PORT, () => {
  console.log(`✅ WAP Backend running on http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
});
