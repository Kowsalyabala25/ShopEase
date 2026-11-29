/**
 * ============================================================================
 * TASKFLOW - INTERACTIVE TO-DO LIST APPLICATION
 * InternCircle Web Development Internship Project
 * Author: Kowsalya B
 *
 * Features Covered:
 * 1. Add tasks via Input button & Enter key.
 * 2. Dynamic DOM manipulation for task items.
 * 3. Toggle completion state (active <-> completed).
 * 4. Delete individual tasks with exit animations.
 * 5. Filter tasks by All, Active, Completed.
 * 6. Live metric counts (Total, Pending, Completed, Progress %).
 * 7. Clear all completed tasks with button state management.
 * 8. Persistent LocalStorage storage with JSON.stringify & JSON.parse.
 * 9. Input validation with toast notifications.
 * 10. Context-aware Empty State messaging.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Storage key
  const STORAGE_KEY = 'taskflow_interncircle_tasks_v1';

  // State
  let tasks = [];
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  // DOM Elements
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const prioritySelect = document.getElementById('priority-select');
  const categorySelect = document.getElementById('category-select');
  const validationMsg = document.getElementById('input-validation-msg');
  const taskList = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  const emptyStateTitle = document.getElementById('empty-state-title');
  const emptyStateDesc = document.getElementById('empty-state-desc');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const clearCompletedBtn = document.getElementById('clear-completed-btn');

  // Stats Elements
  const statTotal = document.getElementById('stat-total-count');
  const statPending = document.getElementById('stat-pending-count');
  const statCompleted = document.getElementById('stat-completed-count');
  const badgeAll = document.getElementById('badge-all');
  const badgeActive = document.getElementById('badge-active');
  const badgeCompleted = document.getElementById('badge-completed');
  const progressPercentage = document.getElementById('progress-percentage');
  const progressBarFill = document.getElementById('progress-bar-fill');

  // Date and Toast Elements
  const currentDateText = document.getElementById('current-date-text');
  const toastContainer = document.getElementById('toast-container');

  /* --------------------------------------------------------------------------
     1. INITIALIZATION & DATE DISPLAY
     -------------------------------------------------------------------------- */
  const initDate = () => {
    if (currentDateText) {
      const now = new Date();
      const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
      currentDateText.textContent = now.toLocaleDateString('en-US', options);
    }
  };

  /**
   * Load tasks from LocalStorage or seed default tasks on first load
   */
  const loadTasksFromStorage = () => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        tasks = JSON.parse(storedData);
      } else {
        // Seed default starter tasks for great initial presentation
        tasks = [
          {
            id: generateId(),
            text: 'Submit InternCircle Milestone Deliverables',
            completed: false,
            priority: 'high',
            category: 'Internship',
            createdAt: 'Today, 09:30 AM'
          },
          {
            id: generateId(),
            text: 'Review DOM Manipulation & LocalStorage Code',
            completed: true,
            priority: 'medium',
            category: 'Study',
            createdAt: 'Today, 10:15 AM'
          },
          {
            id: generateId(),
            text: 'Design responsive UI components in TaskFlow',
            completed: false,
            priority: 'medium',
            category: 'Work',
            createdAt: 'Today, 11:00 AM'
          }
        ];
        saveTasksToStorage();
      }
    } catch (error) {
      console.error('Error parsing LocalStorage data:', error);
      tasks = [];
    }
  };

  /**
   * Persist current tasks array to LocalStorage using JSON.stringify
   */
  const saveTasksToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to LocalStorage:', error);
      showToast('Error saving tasks to browser storage', 'error');
    }
  };

  /**
   * Generate unique identifier
   */
  function generateId() {
    return 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
  }

  /**
   * Format current time for task timestamp
   */
  function formatCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  /* --------------------------------------------------------------------------
     2. TOAST NOTIFICATION SYSTEM
     -------------------------------------------------------------------------- */
  const showToast = (message, type = 'info') => {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`;
    } else if (type === 'error') {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>`;
    } else {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <span>${escapeHtml(message)}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 250);
    }, 2800);
  };

  /* --------------------------------------------------------------------------
     3. STATS & METRICS CALCULATOR
     -------------------------------------------------------------------------- */
  const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    // Update numbers
    if (statTotal) statTotal.textContent = total;
    if (statPending) statPending.textContent = pending;
    if (statCompleted) statCompleted.textContent = completed;

    // Update Tab Badges
    if (badgeAll) badgeAll.textContent = total;
    if (badgeActive) badgeActive.textContent = pending;
    if (badgeCompleted) badgeCompleted.textContent = completed;

    // Update Progress Percentage & Bar
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);
    if (progressPercentage) progressPercentage.textContent = `${rate}%`;
    if (progressBarFill) {
      progressBarFill.style.width = `${rate}%`;
      progressBarFill.parentElement.setAttribute('aria-valuenow', rate);
    }

    // Toggle Clear Completed Button
    if (clearCompletedBtn) {
      clearCompletedBtn.disabled = completed === 0;
    }
  };

  /* --------------------------------------------------------------------------
     4. RENDER TASKS WITH DOM MANIPULATION
     -------------------------------------------------------------------------- */
  const renderTasks = () => {
    // Clear existing DOM children in list
    taskList.innerHTML = '';

    // Filter tasks based on currentFilter
    const filteredTasks = tasks.filter(task => {
      if (currentFilter === 'active') return !task.completed;
      if (currentFilter === 'completed') return task.completed;
      return true; // 'all'
    });

    // Handle Empty State
    if (filteredTasks.length === 0) {
      emptyState.classList.add('visible');
      if (currentFilter === 'active') {
        emptyStateTitle.textContent = 'No active tasks!';
        emptyStateDesc.textContent = 'All your tasks are marked as completed. Great job staying productive!';
      } else if (currentFilter === 'completed') {
        emptyStateTitle.textContent = 'No completed tasks yet';
        emptyStateDesc.textContent = 'Complete some of your active tasks above to see them in this list.';
      } else {
        emptyStateTitle.textContent = 'No tasks in your list';
        emptyStateDesc.textContent = 'Your task list is empty. Add a new task above to jumpstart your productivity!';
      }
    } else {
      emptyState.classList.remove('visible');

      // Build task elements
      filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        // Custom checkbox
        const checkbox = document.createElement('button');
        checkbox.type = 'button';
        checkbox.className = 'custom-checkbox';
        checkbox.setAttribute('aria-label', task.completed ? 'Mark task as active' : 'Mark task as completed');
        checkbox.innerHTML = `
          <svg class="checkbox-check-icon" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
        checkbox.addEventListener('click', () => toggleTaskCompletion(task.id));

        // Details container
        const detailsCol = document.createElement('div');
        detailsCol.className = 'task-details-col';

        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = task.text;

        const metaRow = document.createElement('div');
        metaRow.className = 'task-meta-row';

        // Priority Badge
        const priorityBadge = document.createElement('span');
        priorityBadge.className = `badge-tag badge-priority-${task.priority}`;
        priorityBadge.textContent = `${task.priority} Priority`;

        // Category Badge
        const categoryBadge = document.createElement('span');
        categoryBadge.className = 'badge-tag badge-category';
        categoryBadge.textContent = task.category || 'General';

        // Date text
        const dateText = document.createElement('span');
        dateText.className = 'task-date-text';
        dateText.textContent = task.createdAt || 'Today';

        metaRow.appendChild(priorityBadge);
        metaRow.appendChild(categoryBadge);
        metaRow.appendChild(dateText);

        detailsCol.appendChild(textSpan);
        detailsCol.appendChild(metaRow);

        // Main item wrapper
        const mainWrap = document.createElement('div');
        mainWrap.className = 'task-main-wrap';
        mainWrap.appendChild(checkbox);
        mainWrap.appendChild(detailsCol);

        // Actions
        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'task-actions';

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'action-btn delete-btn';
        deleteBtn.setAttribute('aria-label', 'Delete task');
        deleteBtn.innerHTML = `
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
            <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
          </svg>
        `;
        deleteBtn.addEventListener('click', () => deleteTask(task.id, li));

        actionsWrap.appendChild(deleteBtn);

        // Assemble task item
        li.appendChild(mainWrap);
        li.appendChild(actionsWrap);
        taskList.appendChild(li);
      });
    }

    updateStats();
  };

  /* --------------------------------------------------------------------------
     5. TASK ACTIONS: ADD, TOGGLE, DELETE, CLEAR
     -------------------------------------------------------------------------- */
  /**
   * Add a new task to list
   */
  const addTask = () => {
    const rawText = taskInput.value.trim();

    // Input Validation
    if (!rawText) {
      if (validationMsg) {
        validationMsg.textContent = 'Please enter a task description before adding.';
        validationMsg.classList.add('visible');
      }
      taskInput.focus();
      showToast('Task description cannot be empty', 'error');
      return;
    }

    // Clear validation error
    if (validationMsg) {
      validationMsg.textContent = '';
      validationMsg.classList.remove('visible');
    }

    const newTask = {
      id: generateId(),
      text: rawText,
      completed: false,
      priority: prioritySelect ? prioritySelect.value : 'medium',
      category: categorySelect ? categorySelect.value : 'Work',
      createdAt: `Today, ${formatCurrentTime()}`
    };

    // Prepend to array
    tasks.unshift(newTask);
    saveTasksToStorage();

    // Reset input field
    taskInput.value = '';
    taskInput.focus();

    // Re-render and notify
    renderTasks();
    showToast(`Task "${truncateText(newTask.text, 25)}" added successfully!`, 'success');
  };

  /**
   * Toggle task completed / active
   */
  const toggleTaskCompletion = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    task.completed = !task.completed;
    saveTasksToStorage();
    renderTasks();

    if (task.completed) {
      showToast(`Task marked as completed!`, 'success');
    } else {
      showToast(`Task restored to active!`, 'info');
    }
  };

  /**
   * Delete an individual task with smooth exit animation
   */
  const deleteTask = (taskId, taskElement) => {
    const task = tasks.find(t => t.id === taskId);
    const taskTitle = task ? task.text : 'Task';

    // Animate removal
    if (taskElement) {
      taskElement.classList.add('task-exit');
      setTimeout(() => {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasksToStorage();
        renderTasks();
        showToast(`Task deleted`, 'info');
      }, 250);
    } else {
      tasks = tasks.filter(t => t.id !== taskId);
      saveTasksToStorage();
      renderTasks();
      showToast(`Task deleted`, 'info');
    }
  };

  /**
   * Clear all completed tasks
   */
  const clearCompletedTasks = () => {
    const completedCount = tasks.filter(t => t.completed).length;
    if (completedCount === 0) return;

    tasks = tasks.filter(t => !t.completed);
    saveTasksToStorage();
    renderTasks();
    showToast(`Cleared ${completedCount} completed task${completedCount > 1 ? 's' : ''}!`, 'success');
  };

  /* --------------------------------------------------------------------------
     6. EVENT LISTENERS
     -------------------------------------------------------------------------- */
  // 1. Form submit event
  if (taskForm) {
    taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addTask();
    });
  }

  // 2. Input keydown event for Enter key handling
  if (taskInput) {
    taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTask();
      }
    });

    // Clear validation error on typing
    taskInput.addEventListener('input', () => {
      if (validationMsg && validationMsg.classList.contains('visible')) {
        validationMsg.textContent = '';
        validationMsg.classList.remove('visible');
      }
    });
  }

  // 3. Filter tabs click events
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      currentFilter = tab.dataset.filter || 'all';
      renderTasks();
    });
  });

  // 4. Clear completed tasks button click event
  if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener('click', clearCompletedTasks);
  }

  /* --------------------------------------------------------------------------
     7. UTILITY HELPERS
     -------------------------------------------------------------------------- */
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  function truncateText(str, maxLength) {
    if (!str) return '';
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
  }

  /* --------------------------------------------------------------------------
     8. RUN INITIAL SETUP
     -------------------------------------------------------------------------- */
  initDate();
  loadTasksFromStorage();
  renderTasks();
});
