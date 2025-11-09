import React from 'react';
import { useGame } from '../contexts/GameContext';
import { dailyTasks } from '../utils/calculations';
import { ListTodo, X, Check } from 'lucide-react';
import './DailyTasks.css';

const DailyTasks = ({ onClose }) => {
  const { taskProgress } = useGame();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><ListTodo size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />Daily Tasks</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="tasks-list">
          {dailyTasks.map(task => {
            const progress = taskProgress[task.type] || 0;
            const percentage = Math.min((progress / task.target) * 100, 100);
            const isCompleted = progress >= task.target;

            return (
              <div className={`task-item ${isCompleted ? 'completed' : ''}`} key={task.id}>
                <div className="task-icon">{task.icon}</div>
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <div className="task-progress-bar">
                    <div 
                      className="task-progress-fill" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="task-progress-text">
                    {progress}/{task.target}
                  </span>
                </div>
                <div className="task-reward">
                  {isCompleted ? (
                    <span className="completed-badge"><Check size={20} /></span>
                  ) : (
                    <span className="reward-amount">+{task.reward}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DailyTasks;
