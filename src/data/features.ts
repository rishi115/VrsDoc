export type PanelType = 'company' | 'driver' | 'employee' | 'vendor';
export type StatusType = 'live' | 'beta' | 'coming-soon';

export interface Feature {
  id: string;
  title: string;
  shortDescription: string;
  whoCanUse: string[];
  problemSolved: string;
  keyCapabilities: string[];
  howItWorks: string[];
  status: StatusType;
  panel: PanelType;
  module: string;
  icon: string;
}

export interface Release {
  version: string;
  date: string;
  changes: {
    type: 'new' | 'improved' | 'experimental';
    description: string;
    panel?: PanelType;
  }[];
}

export interface PanelInfo {
  id: PanelType;
  title: string;
  description: string;
  icon: string;
  modules: string[];
}

export const panels: PanelInfo[] = [
  {
    id: 'company',
    title: 'Company Panel',
    description: 'Comprehensive fleet and operations management for transport companies',
    icon: 'Building2',
    modules: ['Fleet Management', 'Trip Planning', 'Analytics', 'Billing'],
  },
  {
    id: 'driver',
    title: 'Driver Panel',
    description: 'Mobile-first tools for drivers to manage trips and deliveries',
    icon: 'Car',
    modules: ['Trip Dashboard', 'Navigation', 'Expenses', 'Availability'],
  },
  {
    id: 'employee',
    title: 'Employee Panel',
    description: 'Employee transportation booking and tracking solutions',
    icon: 'Users',
    modules: ['Booking', 'Schedule', 'Requests', 'Profile'],
  },
  {
    id: 'vendor',
    title: 'Vendor Panel',
    description: 'Partner vendor management and coordination platform',
    icon: 'Handshake',
    modules: ['Contracts', 'Vehicles', 'Drivers', 'Payments'],
  },
];

export const features: Feature[] = [
  // Company Panel Features
  {
    id: 'fleet-tracking',
    title: 'Real-time Fleet Tracking',
    shortDescription: 'Monitor your entire fleet with live GPS tracking and status updates.',
    whoCanUse: ['Fleet Managers', 'Operations Team', 'Administrators'],
    problemSolved: 'Eliminates blind spots in fleet operations by providing real-time visibility into vehicle locations, status, and driver behavior.',
    keyCapabilities: [
      'Live GPS tracking with 10-second refresh',
      'Vehicle status indicators (idle, moving, stopped)',
      'Geofencing alerts and notifications',
      'Historical route playback',
      'Driver behavior monitoring',
    ],
    howItWorks: [
      'Vehicles are equipped with GPS tracking devices',
      'Location data streams to the central dashboard',
      'Fleet managers view all vehicles on an interactive map',
      'Alerts trigger automatically for geofence violations',
      'Reports generate for compliance and optimization',
    ],
    status: 'live',
    panel: 'company',
    module: 'Fleet Management',
    icon: 'MapPin',
  },
  {
    id: 'trip-scheduling',
    title: 'Intelligent Trip Scheduling',
    shortDescription: 'AI-powered trip planning that optimizes routes and resources.',
    whoCanUse: ['Dispatchers', 'Operations Managers', 'Route Planners'],
    problemSolved: 'Reduces manual scheduling effort by 70% while optimizing fuel costs and driver utilization.',
    keyCapabilities: [
      'Drag-and-drop trip builder',
      'Auto-assignment based on driver availability',
      'Route optimization with traffic data',
      'Multi-stop trip planning',
      'Recurring trip templates',
    ],
    howItWorks: [
      'Create a new trip with pickup and drop-off points',
      'System suggests optimal vehicle and driver',
      'Confirm or modify the assignment',
      'Driver receives notification on mobile app',
      'Track trip progress in real-time',
    ],
    status: 'live',
    panel: 'company',
    module: 'Trip Planning',
    icon: 'Route',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    shortDescription: 'Comprehensive insights into fleet performance and costs.',
    whoCanUse: ['Management', 'Finance Team', 'Operations'],
    problemSolved: 'Transforms raw operational data into actionable insights for better decision-making.',
    keyCapabilities: [
      'Customizable KPI widgets',
      'Cost per kilometer analysis',
      'Driver performance scorecards',
      'Fuel efficiency trends',
      'Export to PDF and Excel',
    ],
    howItWorks: [
      'Data is automatically collected from all operations',
      'Analytics engine processes and aggregates metrics',
      'Dashboard displays key insights visually',
      'Drill down into specific areas for details',
      'Schedule automated report delivery',
    ],
    status: 'live',
    panel: 'company',
    module: 'Analytics',
    icon: 'BarChart3',
  },
  {
    id: 'automated-billing',
    title: 'Automated Billing',
    shortDescription: 'Generate invoices automatically based on completed trips.',
    whoCanUse: ['Finance Team', 'Billing Administrators'],
    problemSolved: 'Eliminates manual invoice creation and reduces billing errors by 95%.',
    keyCapabilities: [
      'Auto-generate invoices from trips',
      'Multiple billing models support',
      'GST/Tax compliance',
      'Payment tracking',
      'Client portal access',
    ],
    howItWorks: [
      'Trips are completed and verified',
      'System calculates charges based on contract rates',
      'Invoice is auto-generated with all details',
      'Client receives invoice via email',
      'Payment status is tracked automatically',
    ],
    status: 'beta',
    panel: 'company',
    module: 'Billing',
    icon: 'Receipt',
  },
  // Driver Panel Features
  {
    id: 'driver-dashboard',
    title: 'Driver Trip Dashboard',
    shortDescription: 'All your assigned trips in one easy-to-use mobile interface.',
    whoCanUse: ['Drivers'],
    problemSolved: 'Gives drivers complete visibility into their schedule and trip details without calling dispatch.',
    keyCapabilities: [
      'Daily trip list view',
      'Trip details with passenger info',
      'One-tap navigation launch',
      'Status updates (Start, Arrive, Complete)',
      'Offline mode support',
    ],
    howItWorks: [
      'Open the driver app to see today\'s trips',
      'Tap a trip to see full details',
      'Use \'Start Trip\' when beginning',
      'Navigate using integrated maps',
      'Mark complete when finished',
    ],
    status: 'live',
    panel: 'driver',
    module: 'Trip Dashboard',
    icon: 'LayoutDashboard',
  },
  {
    id: 'expense-reporting',
    title: 'Expense Reporting',
    shortDescription: 'Submit fuel, toll, and other expenses with photo receipts.',
    whoCanUse: ['Drivers'],
    problemSolved: 'Streamlines expense submission and reimbursement with digital receipts.',
    keyCapabilities: [
      'Photo receipt capture',
      'Expense categorization',
      'Fuel log integration',
      'Approval workflow',
      'Reimbursement tracking',
    ],
    howItWorks: [
      'Tap \'Add Expense\' in the app',
      'Select expense type and amount',
      'Take a photo of the receipt',
      'Submit for approval',
      'Track reimbursement status',
    ],
    status: 'live',
    panel: 'driver',
    module: 'Expenses',
    icon: 'Wallet',
  },
  // Employee Panel Features
  {
    id: 'ride-booking',
    title: 'Ride Booking',
    shortDescription: 'Book your daily commute or ad-hoc rides with ease.',
    whoCanUse: ['Employees', 'HR Admins'],
    problemSolved: 'Simplifies employee transportation booking with a consumer-grade experience.',
    keyCapabilities: [
      'Home pickup scheduling',
      'Real-time ride tracking',
      'Driver details and ETA',
      'Ride history',
      'Feedback and ratings',
    ],
    howItWorks: [
      'Set your home and office locations',
      'Choose pickup time',
      'Confirm booking',
      'Track your ride in real-time',
      'Rate your experience after the trip',
    ],
    status: 'live',
    panel: 'employee',
    module: 'Booking',
    icon: 'CalendarCheck',
  },
  {
    id: 'leave-requests',
    title: 'Transport Leave Requests',
    shortDescription: 'Request transport cancellation for leave days seamlessly.',
    whoCanUse: ['Employees'],
    problemSolved: 'Prevents no-shows and optimizes resource allocation by advance leave notification.',
    keyCapabilities: [
      'Calendar integration',
      'Bulk leave marking',
      'Manager notifications',
      'Automatic roster updates',
      'Leave history',
    ],
    howItWorks: [
      'Select dates you won\'t need transport',
      'Add optional notes',
      'Submit request',
      'System updates your roster automatically',
      'Fleet is optimized accordingly',
    ],
    status: 'coming-soon',
    panel: 'employee',
    module: 'Requests',
    icon: 'CalendarOff',
  },
  // Vendor Panel Features
  {
    id: 'contract-management',
    title: 'Contract Management',
    shortDescription: 'Manage vendor contracts, rates, and terms digitally.',
    whoCanUse: ['Vendor Managers', 'Procurement'],
    problemSolved: 'Centralizes vendor contract information and ensures compliance with terms.',
    keyCapabilities: [
      'Digital contract storage',
      'Rate card management',
      'Expiry alerts',
      'Amendment tracking',
      'Performance SLAs',
    ],
    howItWorks: [
      'Upload or create vendor contract',
      'Define rate cards and terms',
      'Set expiry and renewal reminders',
      'Track performance against SLAs',
      'Renew or amend as needed',
    ],
    status: 'live',
    panel: 'vendor',
    module: 'Contracts',
    icon: 'FileText',
  },
  {
    id: 'vendor-payments',
    title: 'Vendor Payments',
    shortDescription: 'Track and process vendor payments with full transparency.',
    whoCanUse: ['Finance Team', 'Vendor Managers'],
    problemSolved: 'Automates vendor payment calculations and provides complete payment visibility.',
    keyCapabilities: [
      'Automatic payment calculation',
      'Trip-wise breakdown',
      'Deduction management',
      'Payment scheduling',
      'Vendor payment portal',
    ],
    howItWorks: [
      'Completed trips are aggregated per vendor',
      'System calculates payments per contract rates',
      'Deductions are applied automatically',
      'Payment is scheduled for processing',
      'Vendor receives payment advice',
    ],
    status: 'beta',
    panel: 'vendor',
    module: 'Payments',
    icon: 'CreditCard',
  },
];

export const releases: Release[] = [
  {
    version: '2.4.0',
    date: '2026-01-08',
    changes: [
      { type: 'new', description: 'Real-time fleet tracking with 10-second refresh', panel: 'company' },
      { type: 'improved', description: 'Trip scheduling algorithm now 40% faster', panel: 'company' },
      { type: 'new', description: 'Dark mode support across all panels' },
    ],
  },
  {
    version: '2.3.2',
    date: '2025-12-15',
    changes: [
      { type: 'improved', description: 'Driver app offline mode stability', panel: 'driver' },
      { type: 'new', description: 'Expense receipt OCR auto-fill', panel: 'driver' },
      { type: 'experimental', description: 'AI-powered route suggestions (Beta)', panel: 'company' },
    ],
  },
  {
    version: '2.3.0',
    date: '2025-11-28',
    changes: [
      { type: 'new', description: 'Employee ride booking portal launched', panel: 'employee' },
      { type: 'new', description: 'Vendor contract management module', panel: 'vendor' },
      { type: 'improved', description: 'Analytics dashboard performance optimization' },
    ],
  },
  {
    version: '2.2.0',
    date: '2025-10-10',
    changes: [
      { type: 'new', description: 'Automated billing with GST compliance', panel: 'company' },
      { type: 'improved', description: 'Mobile app redesign with Material 3', panel: 'driver' },
      { type: 'experimental', description: 'Voice commands for driver app', panel: 'driver' },
    ],
  },
];

export const getFeaturesByPanel = (panel: PanelType): Feature[] => {
  return features.filter((f) => f.panel === panel);
};

export const getFeaturesByModule = (panel: PanelType, module: string): Feature[] => {
  return features.filter((f) => f.panel === panel && f.module === module);
};

export const getFeatureById = (id: string): Feature | undefined => {
  return features.find((f) => f.id === id);
};

export const getPanelInfo = (id: PanelType): PanelInfo | undefined => {
  return panels.find((p) => p.id === id);
};
