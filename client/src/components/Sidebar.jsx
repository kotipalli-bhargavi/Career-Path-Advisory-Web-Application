import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  CompassIcon, ClipboardIcon, BookOpenIcon, GraduationCapIcon, 
  AwardIcon, UserIcon, UsersIcon, PlusIcon, TrendUpIcon 
} from './Icons';
import './Sidebar.css';

export default function Sidebar({ role }) {
  const isStudent = role !== 'admin';

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-container">
        <div className="sidebar-section">
          <p className="sidebar-title">Menu</p>
          <nav className="sidebar-nav">
            {isStudent ? (
              // Student Links
              <>
                <NavLink 
                  to="/dashboard" 
                  end
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <CompassIcon className="w-5 h-5" />
                  <span>Dashboard Overview</span>
                </NavLink>

                <NavLink 
                  to="/dashboard/quiz" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <ClipboardIcon className="w-5 h-5" />
                  <span>Career Quiz</span>
                </NavLink>

                <NavLink 
                  to="/explorer" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <BookOpenIcon className="w-5 h-5" />
                  <span>Streams & Careers</span>
                </NavLink>

                <NavLink 
                  to="/colleges" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <GraduationCapIcon className="w-5 h-5" />
                  <span>College Finder</span>
                </NavLink>

                <NavLink 
                  to="/resources" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <AwardIcon className="w-5 h-5" />
                  <span>Scholarships & Exams</span>
                </NavLink>

                <NavLink 
                  to="/profile" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <UserIcon className="w-5 h-5" />
                  <span>My Profile</span>
                </NavLink>
              </>
            ) : (
              // Admin Links
              <>
                <NavLink 
                  to="/admin" 
                  end
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <TrendUpIcon className="w-5 h-5" />
                  <span>Dashboard Stats</span>
                </NavLink>

                <NavLink 
                  to="/admin/students" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <UsersIcon className="w-5 h-5" />
                  <span>Manage Students</span>
                </NavLink>

                <NavLink 
                  to="/admin/careers" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <CompassIcon className="w-5 h-5" />
                  <span>Manage Careers</span>
                </NavLink>

                <NavLink 
                  to="/admin/colleges" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <GraduationCapIcon className="w-5 h-5" />
                  <span>Manage Colleges</span>
                </NavLink>

                <NavLink 
                  to="/admin/scholarships" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <AwardIcon className="w-5 h-5" />
                  <span>Manage Scholarships</span>
                </NavLink>

                <NavLink 
                  to="/admin/exams" 
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <BookOpenIcon className="w-5 h-5" />
                  <span>Manage Entrance Exams</span>
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="system-status-indicator">
            <span className="pulse-indicator success"></span>
            <span className="indicator-text">{role === 'admin' ? 'Admin Panel Live' : 'Student Mode'}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
