// Type definitions for WAP Management System

// ============================================================================
// User & Authentication Types
// ============================================================================

export type UserRole = 'super_admin' | 'admin' | 'operator' | 'user' | 'support_engineer';

export interface User {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    avatar?: string;
    mfaEnabled: boolean;
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface AuthToken {
    token: string;
    expiresIn: number;
    refreshToken?: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
    mfaCode?: string;
}

// ============================================================================
// Access Point Types
// ============================================================================

export type APStatus = 'online' | 'offline' | 'maintenance' | 'fault';

export interface AccessPoint {
    id: string;
    name: string;
    macAddress: string;
    ipAddress: string;
    model: string;
    vendor: string;
    firmwareVersion: string;
    serialNumber: string;
    location: string;
    floor: number;
    latitude?: number;
    longitude?: number;
    status: APStatus;
    clients: number;
    utilization: number;
    signalStrength: number;
    uptime: number;
    temperature?: number;
    cpuUsage?: number;
    memoryUsage?: number;
    lastSeen: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface APRadio {
    id: string;
    apId: string;
    band: '2.4GHz' | '5GHz' | '6GHz';
    currentChannel: number;
    channelWidth: number;
    transmitPower: number;
    currentClients: number;
    status: APStatus;
}

export interface APNetwork {
    id: string;
    apId: string;
    ssid: string;
    securityMode: string;
    hidden: boolean;
    enabled: boolean;
    vlanId?: number;
}

// ============================================================================
// Device Types
// ============================================================================

export type DeviceType = 'smartphone' | 'laptop' | 'tablet' | 'iot_device' | 'printer' | 'camera';
export type DeviceOS = 'iOS' | 'Android' | 'Windows' | 'macOS' | 'Linux' | 'Other';
export type DeviceStatus = 'connected' | 'disconnected' | 'idle' | 'roaming';

export interface Device {
    id: string;
    macAddress: string;
    ipAddress?: string;
    deviceType: DeviceType;
    deviceName: string;
    osType: DeviceOS;
    osVersion: string;
    manufacturer: string;
    model: string;
    userId?: string;
    status: DeviceStatus;
    signalStrength: number;
    lastSeen: Date;
    totalConnections: number;
    isSuspicious: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface DeviceConnection {
    id: string;
    deviceId: string;
    apId: string;
    connectionStart: Date;
    connectionEnd?: Date;
    signalStrength: number;
    dataRate: number;
    rssi: number;
    snr: number;
    channel: number;
    band: string;
    bytesSent: number;
    bytesReceived: number;
    status: DeviceStatus;
}

// ============================================================================
// Network Metrics Types
// ============================================================================

export interface NetworkMetrics {
    id: string;
    apId: string;
    timestamp: Date;
    totalClients: number;
    activeClients: number;
    throughputMbps: number;
    latencyMs: number;
    packetLossPercent: number;
    cpuUsage: number;
    memoryUsage: number;
    temperature: number;
    channelUtilization: number;
    roamingEvents: number;
}

export interface ChannelMetrics {
    id: string;
    apId: string;
    band: string;
    channel: number;
    frequency: number;
    powerLevel: number;
    utilizationPercent: number;
    interferenceCount: number;
    signalStrength: number;
    timestamp: Date;
}

export interface SignalHeatmap {
    id: string;
    buildingId: string;
    gridX: number;
    gridY: number;
    floorLevel: number;
    signalStrength: number;
    frequency: number;
    timestamp: Date;
}

// ============================================================================
// Security Types
// ============================================================================

export type ThreatType = 'rogue_ap' | 'ddos' | 'intrusion' | 'spoofing' | 'unauthorized_device' | 'malware';
export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';
export type MitigationStatus = 'detected' | 'mitigated' | 'resolved';

export interface SecurityEvent {
    id: string;
    organizationId: string;
    eventType: ThreatType;
    severity: SeverityLevel;
    sourceIp?: string;
    targetIp?: string;
    sourceMAC?: string;
    deviceId?: string;
    apId?: string;
    description: string;
    aiConfidence: number;
    mitigationStatus: MitigationStatus;
    mitigationAction?: string;
    createdAt: Date;
    resolvedAt?: Date;
}

export interface RogueAP {
    id: string;
    ssid: string;
    macAddress: string;
    signalStrength: number;
    frequency: number;
    threatLevel: SeverityLevel;
    detectedByApId: string;
    status: 'active' | 'blocked' | 'mitigated';
    firstDetected: Date;
    lastDetected: Date;
}

export interface DDoSAttempt {
    id: string;
    sourceIp: string;
    targetApId: string;
    packetCount: number;
    bytesPerSecond: number;
    durationSeconds: number;
    attackType: string;
    status: 'detected' | 'blocked' | 'mitigated';
}

// ============================================================================
// Alert Types
// ============================================================================

export interface AlertRule {
    id: string;
    name: string;
    description: string;
    conditionType: string;
    metricName: string;
    thresholdValue: number;
    thresholdOperator: '>' | '<' | '>=' | '<=' | '==' | '!=';
    severity: SeverityLevel;
    enabled: boolean;
    notificationChannels: string[];
    createdAt: Date;
}

export interface Alert {
    id: string;
    ruleId?: string;
    severity: SeverityLevel;
    title: string;
    description: string;
    sourceType: 'ap' | 'device' | 'network' | 'security';
    status: 'active' | 'acknowledged' | 'resolved';
    acknowledgedAt?: Date;
    resolvedAt?: Date;
    createdAt: Date;
}

export interface Notification {
    id: string;
    userId: string;
    alertId?: string;
    channel: 'email' | 'sms' | 'slack' | 'telegram' | 'in_app';
    subject: string;
    message: string;
    status: 'pending' | 'sent' | 'failed';
    sentAt?: Date;
}

// ============================================================================
// AI & Recommendations Types
// ============================================================================

export interface AIRecommendation {
    id: string;
    recommendationType: string;
    title: string;
    description: string;
    impactScore: number;
    confidenceScore: number;
    status: 'pending' | 'implemented' | 'dismissed' | 'failed';
    implementationSteps: string[];
    priorityLevel: number;
    createdAt: Date;
}

export interface FailurePrediction {
    id: string;
    apId: string;
    predictionType: string;
    probabilityPercent: number;
    predictedTime: Date;
    confidenceScore: number;
    contributingFactors: string[];
    recommendedAction: string;
    status: 'active' | 'prevented' | 'occurred';
}

export interface TrafficForecast {
    id: string;
    apId?: string;
    forecastDate: Date;
    hourOfDay: number;
    predictedClients: number;
    predictedThroughputMbps: number;
    confidenceInterval: {
        low: number;
        high: number;
    };
}

// ============================================================================
// Report Types
// ============================================================================

export type ReportType = 'network_health' | 'security' | 'device_usage' | 'ai_insights' | 'capacity_planning';
export type ReportFormat = 'pdf' | 'excel' | 'csv';

export interface ReportTemplate {
    id: string;
    name: string;
    reportType: ReportType;
    templateConfig: Record<string, any>;
    isDefault: boolean;
}

export interface Report {
    id: string;
    templateId?: string;
    title: string;
    reportType: ReportType;
    periodStart: Date;
    periodEnd: Date;
    generatedBy: string;
    filePath?: string;
    fileFormat: ReportFormat;
    status: 'generating' | 'completed' | 'failed';
    summaryData: Record<string, any>;
    createdAt: Date;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface APIResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    timestamp: Date;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        pages: number;
    };
}

export interface APIError {
    success: false;
    error: string;
    details?: Record<string, any>;
    statusCode: number;
}

// ============================================================================
// Dashboard Types
// ============================================================================

export interface DashboardStats {
    totalAPs: number;
    onlineAPs: number;
    totalDevices: number;
    avgUtilization: number;
    networkHealth: number;
    activeThreats: number;
    avgLatency: number;
    packetLoss: number;
}

export interface DashboardAlert {
    id: string;
    severity: SeverityLevel;
    title: string;
    timestamp: Date;
    status: string;
}
