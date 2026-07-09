import React, { useState } from 'react';
import { CheckIcon, PlusIcon, TrashIcon } from './Icons';
import './Timeline.css';

export default function Timeline({ timeline, onUpdate, addToast }) {
  const [newStepTitle, setNewStepTitle] = useState('');

  const toggleStep = (id) => {
    const updated = timeline.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    );
    onUpdate(updated);
    const step = updated.find(s => s.id === id);
    addToast(
      step.completed ? `Completed: "${step.title}"` : `Reopened: "${step.title}"`,
      "success"
    );
  };

  const addStep = (e) => {
    e.preventDefault();
    if (!newStepTitle.trim()) return;

    const newStep = {
      id: Date.now(),
      title: newStepTitle.trim(),
      completed: false
    };

    const updated = [...timeline, newStep];
    onUpdate(updated);
    setNewStepTitle('');
    addToast(`Added step: "${newStep.title}"`, "success");
  };

  const removeStep = (id) => {
    const updated = timeline.filter(step => step.id !== id);
    onUpdate(updated);
    addToast("Step removed", "warning");
  };

  return (
    <div className="timeline-planner glass-card">
      <h3 className="timeline-title">Career Timeline Planner</h3>
      <p className="timeline-desc">Track your checkpoints from the 10th standard up to your target job profile. Tick them off as you achieve them!</p>

      <div className="timeline-list">
        {timeline.length === 0 ? (
          <p className="no-steps-text">No timeline checkpoints defined. Add your first step below!</p>
        ) : (
          timeline.map((step, index) => (
            <div key={step.id} className={`timeline-item ${step.completed ? 'completed' : ''}`}>
              <div className="timeline-marker-container">
                <button 
                  className={`timeline-marker ${step.completed ? 'marker-completed' : ''}`}
                  onClick={() => toggleStep(step.id)}
                  title={step.completed ? "Mark as Incomplete" : "Mark as Completed"}
                >
                  {step.completed && <CheckIcon className="w-4 h-4" />}
                </button>
                {index < timeline.length - 1 && <div className="timeline-line"></div>}
              </div>

              <div className="timeline-content">
                <span className="timeline-step-text" onClick={() => toggleStep(step.id)}>
                  {step.title}
                </span>
                <button 
                  className="timeline-delete-btn" 
                  onClick={() => removeStep(step.id)}
                  title="Delete checkpoint"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={addStep} className="timeline-add-form">
        <input 
          type="text" 
          value={newStepTitle}
          onChange={(e) => setNewStepTitle(e.target.value)}
          placeholder="e.g. Pass EAMCET / Prepare Resume"
          className="form-input timeline-input"
          maxLength="50"
        />
        <button type="submit" className="btn btn-primary timeline-btn">
          <PlusIcon className="w-4 h-4" />
          <span>Add Step</span>
        </button>
      </form>
    </div>
  );
}
