import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoService } from '../../services/demo.service';

export interface ModuleFeature {
  title: string;
  description: string;
}

export interface ERPModule {
  id: string;
  name: string;
  shortName: string;
  category: string;
  icon: string;
  tagline: string;
  description: string;
  roles: string[];
  features: ModuleFeature[];
}

@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './solution.component.html',
  styleUrl: './solution.component.css'
})
export class SolutionComponent {
  activeTab = 'auth';
  selectedCategory = 'All';

  categories: string[] = [
    'All',
    'Administration & Security',
    'Academics & Classroom',
    'Finance & Payroll',
    'Campus & Operations',
    'Communication & Platform'
  ];

  modules: ERPModule[] = [
    {
      id: 'auth',
      name: 'Authentication, Multi-Tenancy & Security',
      shortName: 'Auth & Multi-Tenancy',
      category: 'Administration & Security',
      icon: 'shield',
      tagline: 'Institutional branch management and multi-level role security',
      description: 'Provides complete data governance and privacy boundaries for institutions managing single or multiple school campuses under one unified platform.',
      roles: ['Super Admin', 'School Admin', 'All Users'],
      features: [
        {
          title: 'Multi-Tenant School Selection',
          description: 'Enables users to browse and select their registered school/branch prior to authentication, ensuring seamless school routing.'
        },
        {
          title: 'Secure Login & Session Protection',
          description: 'Secures access with encrypted session protection, auto-login state checks, and continuous background session refresh for uninterrupted protection.'
        },
        {
          title: 'Google Single Sign-On (SSO)',
          description: 'Supports passwordless sign-in and account linking using Google accounts across web and mobile platforms.'
        },
        {
          title: 'Role-Based Access Permissions',
          description: 'Restricts screens, menus, and actions using dedicated permissions for each role (Admin, Teacher, Parent, Student, Accountant, Hostel Warden).'
        },
        {
          title: 'Dedicated School Data Privacy',
          description: 'Guarantees strict data separation per school branch to ensure 100% institutional privacy and prevent cross-campus data mixing.'
        }
      ]
    },
    {
      id: 'ums',
      name: 'User Management System (UMS)',
      shortName: 'User Management (UMS)',
      category: 'Administration & Security',
      icon: 'users',
      tagline: 'End-to-end user lifecycles, parent mappings, and institutional settings',
      description: 'Centralizes user records, parent-child relationships, faculty directories, and institutional parameters with seamless bulk data ingestion.',
      roles: ['Admin', 'Principal', 'Registrar'],
      features: [
        {
          title: 'Student Lifecycle Management',
          description: 'Manages comprehensive student records, enrollments, class mappings, personal details, and active/inactive statuses.'
        },
        {
          title: 'Teacher & Staff Directory',
          description: 'Maintains teacher profiles, qualification records, department assignments, and designated teaching subjects.'
        },
        {
          title: 'Parent Profiles & Student Linking',
          description: 'Links parents or guardians to one or more enrolled students with relationship mappings for centralized communication.'
        },
        {
          title: 'Bulk Data Onboarding (Excel/CSV)',
          description: 'Facilitates rapid onboarding by validating and bulk-importing students, teachers, and parents via spreadsheet uploads.'
        },
        {
          title: 'Cloud Profile & School Logo Storage',
          description: 'Handles fast, secure cloud storage for student and staff profile photos and institutional logos with instant access.'
        },
        {
          title: 'Client & School Configuration',
          description: 'Manages institutional rules including fee edit restrictions, approval workflows, and feature toggles.'
        }
      ]
    },
    {
      id: 'academics',
      name: 'Academic Management',
      shortName: 'Academic Management',
      category: 'Academics & Classroom',
      icon: 'book',
      tagline: 'Curriculum mastery, lesson plans, timetables, and exam publishing',
      description: 'Coordinates everything academic—from session cycles and sections to teacher instructional plans, timetables, and published exam marks.',
      roles: ['Academic Director', 'Teacher', 'Student', 'Parent'],
      features: [
        {
          title: 'Academic Year Management',
          description: 'Configures and tracks academic cycles, term transitions, and active school sessions.'
        },
        {
          title: 'Class & Section Organization',
          description: 'Structures classes, divisions, and sections linked to corresponding academic years.'
        },
        {
          title: 'Department & Subject Mapping',
          description: 'Defines departments and curriculum subjects and maps them to appropriate classes and teachers.'
        },
        {
          title: 'Syllabus Tracking',
          description: 'Organizes and displays curriculum units, lesson topics, and syllabus progress by class and subject.'
        },
        {
          title: 'Teaching Plan Management',
          description: 'Enables teachers to submit, edit, track, and manage lesson plans and instructional schedules.'
        },
        {
          title: 'Timetable Scheduling',
          description: 'Creates and manages period-by-period daily and weekly timetables viewable by class or individual teacher.'
        },
        {
          title: 'Examination & Assessment Management',
          description: 'Schedules exams, defines evaluation types, and transitions statuses across Scheduled, Ongoing, and Completed stages.'
        },
        {
          title: 'Marks Entry & Exam Results Publishing',
          description: 'Records student assessment scores, computes grades, and publishes result sheets with role-restricted viewing.'
        }
      ]
    },
    {
      id: 'attendance',
      name: 'Attendance Management',
      shortName: 'Attendance Tracking',
      category: 'Academics & Classroom',
      icon: 'calendar-check',
      tagline: 'Staged daily marking workflows and analytics heatmaps',
      description: 'Streamlines student daily presence tracking with draft/finalize controls and gives teachers and parents comprehensive attendance analytics.',
      roles: ['Teacher', 'Principal', 'Parent'],
      features: [
        {
          title: 'Daily Student Attendance Marking',
          description: 'Allows teachers to record daily attendance statuses (Present, Absent, Half-Day/Late) with a staged draft and finalize workflow.'
        },
        {
          title: 'Student Attendance Analytics & History',
          description: 'Displays monthly calendar heatmaps, attendance percentages, and historical records for parents and teachers.'
        },
        {
          title: 'Teacher Attendance Tracking',
          description: 'Tracks daily teacher check-ins, attendance logs, and monthly staff presence reports.'
        }
      ]
    },
    {
      id: 'finance',
      name: 'Finance & Fee Management',
      shortName: 'Finance & Fees',
      category: 'Finance & Payroll',
      icon: 'credit-card',
      tagline: 'Locked fee structures, concession auditing, and real-time reconciliation',
      description: 'Enforces complete financial discipline with class-wise fee structures, audited concessions, balance ledgers, and tamper-proof transaction histories.',
      roles: ['Accountant', 'Admin', 'Parent'],
      features: [
        {
          title: 'Fee Categories & Concession Rules',
          description: 'Configures fee heads (Tuition, Transport, Lab, Hostel) with audited justification notes and student concession rules.'
        },
        {
          title: 'Class-Wise Fee Structure Configuration',
          description: 'Sets up annual/term fee breakdowns per class with safety locks against modifying structures that already have collections.'
        },
        {
          title: 'Fee Collection & Payment Processing',
          description: 'Records incoming payments across multiple payment methods with automatic balance and overdue calculation.'
        },
        {
          title: 'Fee Audit Trail & Transaction History',
          description: 'Maintains an immutable, chronological log of all fee updates, payments, and cancellations for accountability.'
        },
        {
          title: 'Accountant Dashboard & Reconciliation',
          description: 'Provides real-time visibility into overall collections, outstanding dues, and class-level financial summaries.'
        }
      ]
    },
    {
      id: 'payroll',
      name: 'Payroll & Salary Management',
      shortName: 'Payroll & Salaries',
      category: 'Finance & Payroll',
      icon: 'briefcase',
      tagline: 'Teacher compensation structures and monthly salary disbursements',
      description: 'Manages salary components, allowances, and monthly payroll disbursement tracking for teachers and administrative staff.',
      roles: ['Accountant', 'Admin', 'Teacher'],
      features: [
        {
          title: 'Teacher Salary Structure Definition',
          description: 'Configures basic pay, allowances, and component breakdowns for institutional staff.'
        },
        {
          title: 'Monthly Salary Payout & History',
          description: 'Records monthly payroll disbursements, tracks payout statuses, and generates itemized salary breakdowns.'
        }
      ]
    },
    {
      id: 'hostel',
      name: 'Hostel Management',
      shortName: 'Hostel & Boarding',
      category: 'Campus & Operations',
      icon: 'building',
      tagline: 'Room capacities, warden oversight, and student gate pass logging',
      description: 'Complete boarding facility management—from block room assignments and capacity monitoring to security gate pass checkout tracking.',
      roles: ['Hostel Warden', 'Admin', 'Parent', 'Student'],
      features: [
        {
          title: 'Hostel Room & Capacity Management',
          description: 'Configures hostel blocks, room numbers, and occupancy capacities.'
        },
        {
          title: 'Student Room Allocation',
          description: 'Handles assigning, tracking, and deallocating hostel rooms for boarding students.'
        },
        {
          title: 'Hostel Staff Directory',
          description: 'Records and manages hostel wardens and residential support staff.'
        },
        {
          title: 'Student Outing & Gate Pass Logging',
          description: 'Tracks student leave permissions, checkout/check-in timestamps, and outing reasons.'
        }
      ]
    },
    {
      id: 'inventory',
      name: 'Inventory & Asset Management',
      shortName: 'Inventory & Assets',
      category: 'Campus & Operations',
      icon: 'package',
      tagline: 'Campus physical assets, equipment stock, and vendor disbursements',
      description: 'Monitors school assets, lab equipment, consumable stock levels, and logs procurement purchases against vendor accounts.',
      roles: ['Inventory Manager', 'Accountant', 'Admin'],
      features: [
        {
          title: 'Inventory Stock & Item Tracking',
          description: 'Monitors school physical equipment, stock levels, item details, and inventory search capabilities.'
        },
        {
          title: 'Procurement & Vendor Payments',
          description: 'Logs inventory purchase payments and maintains procurement expense records.'
        }
      ]
    },
    {
      id: 'leave',
      name: 'Leave Management',
      shortName: 'Leave Workflows',
      category: 'Campus & Operations',
      icon: 'sun',
      tagline: 'Configurable quotas, staff/student applications, and approval workflows',
      description: 'Eliminates paper leave forms with institutional leave policies, automated quotas, reason submissions, and supervisory approvals.',
      roles: ['Admin', 'Teacher', 'Student', 'Staff'],
      features: [
        {
          title: 'Configurable Leave Types',
          description: 'Sets up institutional leave policies, paid/unpaid classifications, and annual day quotas.'
        },
        {
          title: 'Leave Application & Status Tracking',
          description: 'Allows staff and students to submit leave requests with date ranges, reasons, and real-time status tracking.'
        },
        {
          title: 'Leave Approval Workflow',
          description: 'Gives administrators and supervisors tools to approve, reject with comments, or cancel leave applications.'
        }
      ]
    },
    {
      id: 'helpdesk',
      name: 'Helpdesk & Complaints Management',
      shortName: 'Helpdesk & Grievances',
      category: 'Campus & Operations',
      icon: 'ticket',
      tagline: 'Multi-category ticketing with attachments and resolution auditing',
      description: 'Provides a structured channel for parents, students, and staff to voice concerns and track resolution progress with official accountability.',
      roles: ['Parent', 'Student', 'Teacher', 'Admin'],
      features: [
        {
          title: 'Multi-Category Grievance Ticketing',
          description: 'Allows parents, students, and staff to raise tickets with file attachments across categories (academic, facility, etc.).'
        },
        {
          title: 'Complaint Lifecycle & Resolution Management',
          description: 'Tracks complaints across Pending, Assigned, In-Progress, and Resolved states with official responses.'
        }
      ]
    },
    {
      id: 'events',
      name: 'Events & School Calendar',
      shortName: 'Events & Calendar',
      category: 'Academics & Classroom',
      icon: 'calendar',
      tagline: 'Institutional celebrations, photo galleries, and holiday schedules',
      description: 'Keeps the entire school community informed with published event galleries, slideshow banners, and academic holiday schedules.',
      roles: ['All Users', 'Parents', 'Students', 'Teachers'],
      features: [
        {
          title: 'Event Publishing & Photo Gallery',
          description: 'Publishes school celebrations, competitions, and exhibitions with multi-image photo galleries and slideshow banners.'
        },
        {
          title: 'Academic Holiday Calendar',
          description: 'Schedules and displays institutional holidays and non-instructional days.'
        }
      ]
    },
    {
      id: 'notifications',
      name: 'Notification & Communication System',
      shortName: 'Instant Alerts & Notices',
      category: 'Communication & Platform',
      icon: 'bell',
      tagline: 'Instant live push notifications and targeted notice boards',
      description: 'Delivers instantaneous communication to teachers, parents, and students with priority badges and unread tracking.',
      roles: ['Admin', 'Teacher', 'Parent', 'Student'],
      features: [
        {
          title: 'Targeted Broadcast Announcements',
          description: 'Sends notice board announcements targeted to all users, parents, teachers, or students with priority levels.'
        },
        {
          title: 'Instant Live In-App Alerts',
          description: 'Delivers live in-app notifications and urgent school updates instantly to parents, teachers, and students.'
        },
        {
          title: 'Notification Read Tracking',
          description: 'Provides real-time unread count badges with single-item and mark-all-as-read functionality.'
        }
      ]
    },
    {
      id: 'documents',
      name: 'Document & PDF Generation',
      shortName: 'Dynamic PDF & Docs',
      category: 'Communication & Platform',
      icon: 'file-text',
      tagline: 'Digital document templates, instant fee receipts, and marksheet PDFs',
      description: 'Automates official document generation with in-browser previews and downloadable dynamic PDFs for receipts and report cards.',
      roles: ['Accountant', 'Teacher', 'Admin', 'Parent'],
      features: [
        {
          title: 'Customizable Digital Document Templates',
          description: 'Maintains standardized, reusable digital document templates securely in the cloud for quick issuance.'
        },
        {
          title: 'Automated PDF Generation',
          description: 'Renders dynamic PDFs on the fly for fee payment receipts, report cards, and official student documents.'
        },
        {
          title: 'In-Browser Document Preview',
          description: 'Allows users to preview rendered HTML documents and receipts directly in the browser before printing or downloading.'
        }
      ]
    },
    {
      id: 'cross-platform',
      name: 'User Experience & Cross-Platform',
      shortName: 'User Experience & Mobile',
      category: 'Communication & Platform',
      icon: 'smartphone',
      tagline: 'Tailored role widgets, multi-child switcher, and Android & iOS mobile apps',
      description: 'Optimized experiences across all devices—from tailored web dashboards for each role to native Android and iOS mobile applications.',
      roles: ['Admin', 'Teacher', 'Parent', 'Student', 'Accountant', 'Hostel Warden'],
      features: [
        {
          title: 'Role-Adaptive Dashboard',
          description: 'Displays customized widgets, timetable previews, key metrics, and action items tailored to the logged-in role.'
        },
        {
          title: 'Multi-Child Parent Switcher',
          description: 'Enables parents with multiple enrolled children to switch between wards to view child-specific timetables, attendance, and fees.'
        },
        {
          title: 'Mobile Apps for Android & iOS',
          description: 'Full-featured mobile application support for Android and iOS devices, allowing parents and staff to access everything on the go.'
        }
      ]
    }
  ];

  constructor(private demoService: DemoService) {}

  get filteredModules(): ERPModule[] {
    if (this.selectedCategory === 'All') {
      return this.modules;
    }
    return this.modules.filter(m => m.category === this.selectedCategory);
  }

  get activeModule(): ERPModule {
    const found = this.modules.find(m => m.id === this.activeTab);
    return found || this.modules[0];
  }

  selectTab(tabId: string): void {
    this.activeTab = tabId;
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
    const currentModule = this.modules.find(m => m.id === this.activeTab);
    if (currentModule && cat !== 'All' && currentModule.category !== cat) {
      const firstInCat = this.modules.find(m => m.category === cat);
      if (firstInCat) {
        this.activeTab = firstInCat.id;
      }
    }
  }

  openDemo(): void {
    this.demoService.openDemoModal();
  }
}
