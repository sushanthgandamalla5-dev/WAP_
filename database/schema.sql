-- AI-Powered Wireless Access Point Management System - PostgreSQL Schema
-- Enterprise-Grade Database Design
-- ============================================================================
-- 1. USERS AND AUTHENTICATION
-- ============================================================================
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    permissions JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    avatar_url TEXT,
    role_id INTEGER NOT NULL REFERENCES roles(id),
    status VARCHAR(20) DEFAULT 'active',
    -- active, inactive, suspended
    last_login TIMESTAMP,
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(255),
    organization_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL UNIQUE,
    token_type VARCHAR(20) DEFAULT 'bearer',
    expires_at TIMESTAMP NOT NULL,
    ip_address INET,
    user_agent TEXT,
    revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 2. ORGANIZATIONS AND INFRASTRUCTURE
-- ============================================================================
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    logo_url TEXT,
    website VARCHAR(255),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    timezone VARCHAR(50),
    subscription_tier VARCHAR(50),
    -- free, pro, enterprise
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE campuses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    latitude FLOAT,
    longitude FLOAT,
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE buildings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campus_id UUID NOT NULL REFERENCES campuses(id),
    name VARCHAR(255) NOT NULL,
    floor_count INTEGER,
    latitude FLOAT,
    longitude FLOAT,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 3. NETWORK INFRASTRUCTURE
-- ============================================================================
CREATE TABLE routers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campus_id UUID NOT NULL REFERENCES campuses(id),
    name VARCHAR(255) NOT NULL,
    mac_address VARCHAR(17) UNIQUE,
    ip_address INET,
    model VARCHAR(100),
    vendor VARCHAR(100),
    firmware_version VARCHAR(50),
    status VARCHAR(20) DEFAULT 'offline',
    -- online, offline, maintenance, fault
    last_seen TIMESTAMP,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE switches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    building_id UUID NOT NULL REFERENCES buildings(id),
    name VARCHAR(255) NOT NULL,
    mac_address VARCHAR(17) UNIQUE,
    ip_address INET,
    model VARCHAR(100),
    vendor VARCHAR(100),
    port_count INTEGER,
    firmware_version VARCHAR(50),
    status VARCHAR(20) DEFAULT 'offline',
    last_seen TIMESTAMP,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 4. WIRELESS ACCESS POINTS
-- ============================================================================
CREATE TABLE access_points (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    building_id UUID NOT NULL REFERENCES buildings(id),
    name VARCHAR(255) NOT NULL,
    mac_address VARCHAR(17) UNIQUE NOT NULL,
    ip_address INET,
    model VARCHAR(100) NOT NULL,
    vendor VARCHAR(100) NOT NULL,
    firmware_version VARCHAR(50),
    serial_number VARCHAR(100) UNIQUE,
    hardware_version VARCHAR(50),
    latitude FLOAT,
    longitude FLOAT,
    floor_level INTEGER,
    room_number VARCHAR(50),
    antenna_type VARCHAR(100),
    max_power INTEGER,
    operating_mode VARCHAR(50),
    -- access point, repeater, mesh
    status VARCHAR(20) DEFAULT 'offline',
    uptime INTEGER,
    last_seen TIMESTAMP,
    cpu_usage FLOAT,
    memory_usage FLOAT,
    temperature FLOAT,
    config JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE ap_radios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ap_id UUID NOT NULL REFERENCES access_points(id) ON DELETE CASCADE,
    band VARCHAR(20) NOT NULL,
    -- 2.4GHz, 5GHz, 6GHz
    radio_index INTEGER,
    current_channel INTEGER,
    channel_width INTEGER,
    transmit_power INTEGER,
    current_clients INTEGER,
    max_clients INTEGER,
    signal_strength FLOAT,
    noise_level FLOAT,
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE ap_networks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ap_id UUID NOT NULL REFERENCES access_points(id) ON DELETE CASCADE,
    ssid VARCHAR(32) NOT NULL,
    security_mode VARCHAR(50),
    -- open, wep, wpa, wpa2, wpa3
    encryption_type VARCHAR(50),
    hidden BOOLEAN DEFAULT FALSE,
    broadcast_interval INTEGER DEFAULT 100,
    tx_power VARCHAR(20),
    enabled BOOLEAN DEFAULT TRUE,
    guest_network BOOLEAN DEFAULT FALSE,
    vlan_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 5. DEVICES AND CONNECTIONS
-- ============================================================================
CREATE TABLE device_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    -- smartphone, laptop, tablet, iot_device, printer, camera
    description TEXT
);
CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mac_address VARCHAR(17) UNIQUE NOT NULL,
    ip_address INET,
    device_type_id INTEGER NOT NULL REFERENCES device_types(id),
    device_name VARCHAR(255),
    os_type VARCHAR(50),
    -- iOS, Android, Windows, macOS, Linux
    os_version VARCHAR(50),
    manufacturer VARCHAR(100),
    model VARCHAR(100),
    user_id UUID REFERENCES users(id),
    first_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_seen TIMESTAMP,
    total_connections INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'offline',
    is_suspicious BOOLEAN DEFAULT FALSE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE device_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    ap_id UUID NOT NULL REFERENCES access_points(id),
    network_id UUID REFERENCES ap_networks(id),
    connection_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    connection_end TIMESTAMP,
    signal_strength INTEGER,
    -- RSSI in dBm
    data_rate INTEGER,
    -- Mbps
    rssi FLOAT,
    snr FLOAT,
    channel INTEGER,
    band VARCHAR(20),
    duration_seconds INTEGER,
    bytes_sent BIGINT DEFAULT 0,
    bytes_received BIGINT DEFAULT 0,
    status VARCHAR(20),
    -- connected, disconnected, roaming
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 6. NETWORK METRICS AND MONITORING
-- ============================================================================
CREATE TABLE network_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ap_id UUID NOT NULL REFERENCES access_points(id),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_clients INTEGER,
    active_clients INTEGER,
    throughput_mbps FLOAT,
    latency_ms FLOAT,
    packet_loss_percent FLOAT,
    cpu_usage FLOAT,
    memory_usage FLOAT,
    temperature FLOAT,
    noise_level FLOAT,
    interference_level VARCHAR(20),
    tx_power_current INTEGER,
    channel_utilization FLOAT,
    roaming_events INTEGER,
    disconnection_events INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE channel_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ap_id UUID,
    band VARCHAR(20),
    channel INTEGER,
    frequency INTEGER,
    power_level FLOAT,
    utilization_percent FLOAT,
    interference_count INTEGER,
    signal_strength FLOAT,
    noise_floor FLOAT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE signal_heatmaps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    building_id UUID NOT NULL REFERENCES buildings(id),
    ap_id UUID REFERENCES access_points(id),
    grid_x FLOAT,
    grid_y FLOAT,
    floor_level INTEGER,
    signal_strength FLOAT,
    frequency INTEGER,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 7. SERVICES AND VLANS
-- ============================================================================
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    service_type VARCHAR(50),
    -- wifi, ethernet, vpn, guest, iot
    description TEXT,
    vlan_id INTEGER,
    bandwidth_limit INTEGER,
    priority_level INTEGER,
    status VARCHAR(20) DEFAULT 'active',
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE vlans (
    id SERIAL PRIMARY KEY,
    organization_id UUID NOT NULL REFERENCES organizations(id),
    vlan_id INTEGER NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    ip_subnet CIDR,
    gateway INET,
    dns_servers INET [],
    dhcp_enabled BOOLEAN DEFAULT TRUE,
    dhcp_start INET,
    dhcp_end INET,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 8. SECURITY AND THREATS
-- ============================================================================
CREATE TABLE security_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    event_type VARCHAR(100),
    -- rogue_ap, ddos, intrusion, spoofing, unauthorized_device, malware
    severity VARCHAR(20),
    -- critical, high, medium, low
    threat_level VARCHAR(20),
    source_ip INET,
    target_ip INET,
    source_mac VARCHAR(17),
    target_mac VARCHAR(17),
    device_id UUID REFERENCES devices(id),
    ap_id UUID REFERENCES access_points(id),
    description TEXT,
    ai_confidence FLOAT,
    -- 0-1
    attack_signature VARCHAR(255),
    mitigation_status VARCHAR(20),
    -- detected, mitigated, resolved
    mitigation_action TEXT,
    event_data JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);
CREATE TABLE rogue_aps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    ssid VARCHAR(32),
    mac_address VARCHAR(17),
    detected_by_ap_id UUID REFERENCES access_points(id),
    signal_strength FLOAT,
    frequency INTEGER,
    security_risk VARCHAR(50),
    threat_level VARCHAR(20),
    first_detected TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_detected TIMESTAMP,
    status VARCHAR(20),
    -- active, blocked, mitigated
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE ddos_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    source_ip INET,
    target_ap_id UUID REFERENCES access_points(id),
    packet_count INTEGER,
    bytes_per_second BIGINT,
    duration_seconds INTEGER,
    attack_type VARCHAR(50),
    status VARCHAR(20),
    -- detected, blocked, mitigated
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 9. ALERTS AND NOTIFICATIONS
-- ============================================================================
CREATE TABLE alert_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    condition_type VARCHAR(50),
    -- threshold, anomaly, event, pattern
    metric_name VARCHAR(100),
    threshold_value FLOAT,
    threshold_operator VARCHAR(10),
    -- >, <, >=, <=, ==, !=
    duration_seconds INTEGER,
    enabled BOOLEAN DEFAULT TRUE,
    severity VARCHAR(20),
    notification_channels JSONB DEFAULT '[]',
    -- email, sms, slack, telegram
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    alert_rule_id UUID REFERENCES alert_rules(id),
    severity VARCHAR(20),
    -- critical, high, medium, low
    title VARCHAR(255) NOT NULL,
    description TEXT,
    source_type VARCHAR(50),
    -- ap, device, network, security
    source_id UUID,
    status VARCHAR(20) DEFAULT 'active',
    -- active, acknowledged, resolved
    acknowledged_by_id UUID REFERENCES users(id),
    acknowledged_at TIMESTAMP,
    resolved_by_id UUID REFERENCES users(id),
    resolved_at TIMESTAMP,
    resolution_notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    alert_id UUID REFERENCES alerts(id),
    channel VARCHAR(50),
    -- email, sms, slack, telegram, in_app
    subject VARCHAR(255),
    message TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    -- pending, sent, failed
    retry_count INTEGER DEFAULT 0,
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 10. AI RECOMMENDATIONS AND PREDICTIONS
-- ============================================================================
CREATE TABLE ai_recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    recommendation_type VARCHAR(100),
    -- channel_optimization, load_balancing, ap_placement, power_adjustment
    source_ap_id UUID REFERENCES access_points(id),
    target_ap_ids UUID [],
    title VARCHAR(255) NOT NULL,
    description TEXT,
    impact_score FLOAT,
    -- 0-1, estimated impact
    confidence_score FLOAT,
    -- 0-1, AI confidence
    estimated_benefit TEXT,
    action_type VARCHAR(50),
    -- immediate, scheduled, manual
    implementation_steps JSONB DEFAULT '[]',
    priority_level INTEGER DEFAULT 5,
    status VARCHAR(20) DEFAULT 'pending',
    -- pending, implemented, dismissed, failed
    implemented_at TIMESTAMP,
    implemented_by_id UUID REFERENCES users(id),
    result_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE failure_predictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    ap_id UUID NOT NULL REFERENCES access_points(id),
    prediction_type VARCHAR(100),
    -- hardware_failure, software_crash, performance_degradation
    probability_percent FLOAT,
    predicted_time TIMESTAMP,
    confidence_score FLOAT,
    contributing_factors JSONB DEFAULT '[]',
    recommended_action TEXT,
    status VARCHAR(20) DEFAULT 'active',
    -- active, prevented, occurred
    occurred_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE traffic_forecasts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    ap_id UUID REFERENCES access_points(id),
    forecast_date DATE,
    hour_of_day INTEGER,
    predicted_clients INTEGER,
    predicted_throughput_mbps FLOAT,
    confidence_interval JSONB,
    -- {low: x, high: y}
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 11. LOGS AND AUDIT TRAIL
-- ============================================================================
CREATE TABLE logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    log_level VARCHAR(20),
    -- debug, info, warning, error, critical
    log_type VARCHAR(50),
    -- system, security, network, ai, user_action
    source_component VARCHAR(100),
    message TEXT,
    metadata JSONB DEFAULT '{}',
    user_id UUID REFERENCES users(id),
    ip_address INET,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    user_id UUID NOT NULL REFERENCES users(id),
    action VARCHAR(100),
    -- create, update, delete, configure, restart, etc
    resource_type VARCHAR(50),
    -- user, ap, device, alert, etc
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    status VARCHAR(20),
    -- success, failure
    error_message TEXT,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 12. REPORTS AND ANALYTICS
-- ============================================================================
CREATE TABLE report_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    report_type VARCHAR(50),
    -- network_health, security, device_usage, ai_insights, capacity_planning
    template_config JSONB NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    report_template_id UUID REFERENCES report_templates(id),
    title VARCHAR(255) NOT NULL,
    report_type VARCHAR(50),
    period_start DATE,
    period_end DATE,
    generated_by_id UUID REFERENCES users(id),
    file_path VARCHAR(500),
    file_format VARCHAR(20),
    -- pdf, excel, csv
    file_size INTEGER,
    status VARCHAR(20),
    -- generating, completed, failed
    summary_data JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE analytics_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    metric_name VARCHAR(100),
    metric_value FLOAT,
    dimension_1 VARCHAR(100),
    dimension_2 VARCHAR(100),
    timestamp DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 13. CONFIGURATIONS AND TEMPLATES
-- ============================================================================
CREATE TABLE ap_configuration_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    ap_model VARCHAR(100),
    vendor VARCHAR(100),
    configuration JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE configuration_histories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ap_id UUID NOT NULL REFERENCES access_points(id),
    configuration_type VARCHAR(50),
    -- network, security, performance, radio
    previous_config JSONB,
    new_config JSONB,
    changed_by_id UUID REFERENCES users(id),
    reason TEXT,
    status VARCHAR(20),
    -- pending, applied, failed, reverted
    applied_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 14. ML MODEL METADATA
-- ============================================================================
CREATE TABLE ml_models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    model_name VARCHAR(255) NOT NULL,
    model_type VARCHAR(50),
    -- prediction, classification, clustering, anomaly_detection
    version VARCHAR(50),
    description TEXT,
    training_date TIMESTAMP,
    accuracy FLOAT,
    precision FLOAT,
    recall FLOAT,
    f1_score FLOAT,
    model_path VARCHAR(500),
    hyperparameters JSONB DEFAULT '{}',
    status VARCHAR(20),
    -- training, active, archived, deprecated
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE ml_predictions_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_id UUID NOT NULL REFERENCES ml_models(id),
    input_hash VARCHAR(255),
    prediction JSONB NOT NULL,
    confidence_score FLOAT,
    actual_value JSONB,
    is_accurate BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- 15. GATEWAY AND IOT
-- ============================================================================
CREATE TABLE gateways (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    building_id UUID REFERENCES buildings(id),
    name VARCHAR(255) NOT NULL,
    gateway_type VARCHAR(50),
    -- raspberry_pi, edge_device, local_server
    mac_address VARCHAR(17) UNIQUE,
    ip_address INET,
    status VARCHAR(20) DEFAULT 'offline',
    cpu_usage FLOAT,
    memory_usage FLOAT,
    storage_usage FLOAT,
    last_heartbeat TIMESTAMP,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role_id);
CREATE INDEX idx_users_organization ON users(organization_id);
CREATE INDEX idx_access_points_building ON access_points(building_id);
CREATE INDEX idx_access_points_status ON access_points(status);
CREATE INDEX idx_access_points_mac ON access_points(mac_address);
CREATE INDEX idx_devices_mac ON devices(mac_address);
CREATE INDEX idx_devices_user ON devices(user_id);
CREATE INDEX idx_devices_status ON devices(status);
CREATE INDEX idx_device_connections_device ON device_connections(device_id);
CREATE INDEX idx_device_connections_ap ON device_connections(ap_id);
CREATE INDEX idx_device_connections_time ON device_connections(connection_start);
CREATE INDEX idx_network_metrics_ap ON network_metrics(ap_id);
CREATE INDEX idx_network_metrics_timestamp ON network_metrics(timestamp);
CREATE INDEX idx_security_events_organization ON security_events(organization_id);
CREATE INDEX idx_security_events_severity ON security_events(severity);
CREATE INDEX idx_security_events_created ON security_events(created_at);
CREATE INDEX idx_alerts_organization ON alerts(organization_id);
CREATE INDEX idx_alerts_status ON alerts(status);
CREATE INDEX idx_alerts_created ON alerts(created_at);
CREATE INDEX idx_logs_organization ON logs(organization_id);
CREATE INDEX idx_logs_timestamp ON logs(created_at);
CREATE INDEX idx_logs_level ON logs(log_level);
-- ============================================================================
-- TRIGGERS
-- ============================================================================
CREATE OR REPLACE FUNCTION update_timestamp() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = CURRENT_TIMESTAMP;
RETURN NEW;
END;
$$ LANGUAGE plpgsql;
CREATE TRIGGER update_users_timestamp BEFORE
UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER update_access_points_timestamp BEFORE
UPDATE ON access_points FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER update_devices_timestamp BEFORE
UPDATE ON devices FOR EACH ROW EXECUTE FUNCTION update_timestamp();
-- ============================================================================
-- VIEWS
-- ============================================================================
CREATE VIEW ap_health_status AS
SELECT ap.id,
    ap.name,
    ap.status,
    COUNT(DISTINCT dc.device_id) as connected_devices,
    ROUND(AVG(nm.cpu_usage)::numeric, 2) as avg_cpu_usage,
    ROUND(AVG(nm.memory_usage)::numeric, 2) as avg_memory_usage,
    ROUND(AVG(nm.latency_ms)::numeric, 2) as avg_latency,
    ROUND(AVG(nm.packet_loss_percent)::numeric, 2) as avg_packet_loss,
    ap.last_seen,
    ap.updated_at
FROM access_points ap
    LEFT JOIN device_connections dc ON ap.id = dc.ap_id
    AND dc.connection_end IS NULL
    LEFT JOIN network_metrics nm ON ap.id = nm.ap_id
    AND nm.timestamp > NOW() - INTERVAL '1 hour'
GROUP BY ap.id,
    ap.name,
    ap.status,
    ap.last_seen,
    ap.updated_at;
CREATE VIEW security_threat_summary AS
SELECT organization_id,
    severity,
    COUNT(*) as threat_count,
    COUNT(
        CASE
            WHEN status = 'mitigated' THEN 1
        END
    ) as mitigated_count
FROM security_events
WHERE created_at > NOW() - INTERVAL '30 days'
GROUP BY organization_id,
    severity;
CREATE VIEW device_connection_stats AS
SELECT device_id,
    COUNT(*) as total_connections,
    MAX(connection_start) as last_connection,
    ROUND(AVG(duration_seconds)::numeric, 2) as avg_session_duration,
    SUM(bytes_sent + bytes_received) as total_data_usage
FROM device_connections
WHERE connection_start > NOW() - INTERVAL '30 days'
GROUP BY device_id;