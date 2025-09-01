window.onload = () => {
  document.querySelector('.head').classList.add('scale-in');
};

// Show custom category input only when 'Other' is selected
const categorySelect = document.getElementById('category-select');
const customCategory = document.getElementById('custom-category');

function toggleCustomCategory() {
    if (categorySelect.value === 'other') {
        customCategory.style.display = 'inline-block';
        customCategory.required = true;
    } else {
        customCategory.style.display = 'none';
        customCategory.required = false;
        customCategory.value = '';
    }
}

categorySelect.addEventListener('change', toggleCustomCategory);
toggleCustomCategory(); // Initial check on page load
    
// Remove .scale-in after animation ends
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.scale-in').forEach(function(el) {
    el.addEventListener('animationend', function() {
      el.classList.remove('scale-in');
    });
  });
});

// Task management system
class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('dailyQuests')) || [];
        this.currentFilter = 'all';
        this.currentPriorityFilter = 'none';
        this.currentCategoryFilter = 'none';
        this.editingTaskId = null;
        this.initializeEventListeners();
        this.renderTasks();
        this.updateStats();
    }

    initializeEventListeners() {
        // Add task button
        document.querySelector('.button').addEventListener('click', (e) => {
            e.preventDefault();
            if (this.editingTaskId) {
                this.saveEdit();
            } else {
                this.addTask();
            }
        });

        // Enter key on input
        document.getElementById('todo-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (this.editingTaskId) {
                    this.saveEdit();
                } else {
                    this.addTask();
                }
            }
        });

        // Escape key to cancel edit
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.editingTaskId) {
                this.cancelEdit();
            }
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setFilter(btn.dataset.filter);
            });
        });

        // Priority and Category filters
        const filterSelects = document.querySelectorAll('#filter-btn');
        if (filterSelects[0]) {
            filterSelects[0].addEventListener('change', (e) => {
                this.currentPriorityFilter = e.target.value;
                this.renderTasks();
            });
        }
        if (filterSelects[1]) {
            filterSelects[1].addEventListener('change', (e) => {
                this.currentCategoryFilter = e.target.value;
                this.renderTasks();
            });
        }
    }

    addTask() {
        const input = document.getElementById('todo-input');
        const prioritySelect = document.getElementById('priority-select');
        const categorySelect = document.getElementById('category-select');
        const customCategory = document.getElementById('custom-category');
        const dueDateInput = document.getElementById('due-date');
        const timeInput = document.getElementById('time');

        // Validation
        if (!input.value.trim()) {
            this.showNotification('Please enter a quest description!', 'warning');
            return;
        }

        if (prioritySelect.value === 'none') {
            this.showNotification('Please select a priority!', 'warning');
            return;
        }

        if (categorySelect.value === 'none') {
            this.showNotification('Please select a category!', 'warning');
            return;
        }

        if (categorySelect.value === 'other' && !customCategory.value.trim()) {
            this.showNotification('Please enter a custom category!', 'warning');
            return;
        }

        if (!dueDateInput.value) {
            this.showNotification('Please select a due date!', 'warning');
            return;
        }

        if (!timeInput.value) {
            this.showNotification('Please select a time!', 'warning');
            return;
        }

        // Create task object
        const task = {
            id: Date.now(),
            text: input.value.trim(),
            priority: prioritySelect.value,
            category: categorySelect.value === 'other' ? customCategory.value.trim() : categorySelect.value,
            dueDate: dueDateInput.value,
            time: timeInput.value,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveToLocalStorage();
        this.renderTasks();
        this.updateStats();
        this.clearForm();
        this.showNotification('Quest added successfully!', 'success');
    }

    editTask(id) {
        // If we're already editing a different task, cancel that edit first
        if (this.editingTaskId && this.editingTaskId !== id) {
            this.cancelEdit();
        }

        // If clicking edit on the same task that's being edited, allow re-editing
        const task = this.tasks.find(task => task.id === id);
        if (!task) return;

        this.editingTaskId = id;

        // Populate form with task data
        document.getElementById('todo-input').value = task.text;
        document.getElementById('priority-select').value = task.priority;
        
        // Handle category selection
        const isCustomCategory = !['work', 'personal', 'other'].includes(task.category);
        if (isCustomCategory) {
            document.getElementById('category-select').value = 'other';
            document.getElementById('custom-category').value = task.category;
        } else {
            document.getElementById('category-select').value = task.category;
        }
        toggleCustomCategory();

        document.getElementById('due-date').value = task.dueDate;
        document.getElementById('time').value = task.time;

        // Update button text and style
        const button = document.querySelector('.button');
        const buttonText = button.querySelector('.button__text');
        buttonText.textContent = 'Save Changes';
        button.classList.add('editing-mode');

        // Scroll to form
        document.querySelector('.todo-container').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });

        // Re-render tasks to show editing state
        this.renderTasks();
        this.showNotification('Editing quest - make your changes and click Save', 'warning');
    }

    saveEdit() {
        if (!this.editingTaskId) return;

        const input = document.getElementById('todo-input');
        const prioritySelect = document.getElementById('priority-select');
        const categorySelect = document.getElementById('category-select');
        const customCategory = document.getElementById('custom-category');
        const dueDateInput = document.getElementById('due-date');
        const timeInput = document.getElementById('time');

        // Validation
        if (!input.value.trim()) {
            this.showNotification('Please enter a quest description!', 'warning');
            return;
        }

        if (prioritySelect.value === 'none') {
            this.showNotification('Please select a priority!', 'warning');
            return;
        }

        if (categorySelect.value === 'none') {
            this.showNotification('Please select a category!', 'warning');
            return;
        }

        if (categorySelect.value === 'other' && !customCategory.value.trim()) {
            this.showNotification('Please enter a custom category!', 'warning');
            return;
        }

        if (!dueDateInput.value) {
            this.showNotification('Please select a due date!', 'warning');
            return;
        }

        if (!timeInput.value) {
            this.showNotification('Please select a time!', 'warning');
            return;
        }

        // Find and update task
        const taskIndex = this.tasks.findIndex(task => task.id === this.editingTaskId);
        if (taskIndex !== -1) {
            this.tasks[taskIndex] = {
                ...this.tasks[taskIndex],
                text: input.value.trim(),
                priority: prioritySelect.value,
                category: categorySelect.value === 'other' ? customCategory.value.trim() : categorySelect.value,
                dueDate: dueDateInput.value,
                time: timeInput.value,
                updatedAt: new Date().toISOString()
            };

            this.saveToLocalStorage();
            this.renderTasks();
            this.updateStats();
            this.cancelEdit();
            this.showNotification('Quest updated successfully!', 'success');
        }
    }

    cancelEdit() {
        this.editingTaskId = null;
        this.clearForm();
        
        // Reset button text and style
        const button = document.querySelector('.button');
        const buttonText = button.querySelector('.button__text');
        buttonText.textContent = 'Add Quest';
        button.classList.remove('editing-mode');
        
        // Re-render tasks to remove editing state
        this.renderTasks();
    }

    deleteTask(id) {
        if (this.editingTaskId === id) {
            this.cancelEdit();
        }
        
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToLocalStorage();
        this.renderTasks();
        this.updateStats();
        this.showNotification('Quest deleted!', 'danger');
    }

    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveToLocalStorage();
            this.renderTasks();
            this.updateStats();
            this.showNotification(
                task.completed ? 'Quest completed! 🎉' : 'Quest marked as pending', 
                task.completed ? 'success' : 'warning'
            );
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        this.renderTasks();
    }

    getFilteredTasks() {
        let filtered = [...this.tasks];

        // Apply status filter
        switch (this.currentFilter) {
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
            case 'pending':
                filtered = filtered.filter(task => !task.completed);
                break;
            case 'overdue':
                filtered = filtered.filter(task => !task.completed && this.isOverdue(task));
                break;
        }

        // Apply priority filter
        if (this.currentPriorityFilter !== 'none') {
            filtered = filtered.filter(task => task.priority === this.currentPriorityFilter);
        }

        // Apply category filter
        if (this.currentCategoryFilter !== 'none') {
            filtered = filtered.filter(task => task.category === this.currentCategoryFilter);
        }

        return filtered;
    }

    isOverdue(task) {
        const now = new Date();
        const taskDateTime = new Date(`${task.dueDate}T${task.time}`);
        return taskDateTime < now;
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            taskList.innerHTML = `
                <div class="no-tasks">
                    <p>No quests found for the current filter.</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
    }

    createTaskHTML(task) {
        const isOverdue = !task.completed && this.isOverdue(task);
        const isEditing = this.editingTaskId === task.id;
        const priorityColors = {
            low: '#2ed573',
            medium: '#ff9f43',
            high: '#ff4757'
        };

        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''} ${isEditing ? 'editing' : ''}" data-id="${task.id}">
                <div class="task-priority-badge" style="background-color: ${priorityColors[task.priority]}">
                    ${task.priority.charAt(0).toUpperCase()}
                </div>
                <div class="task-content">
                    <div class="task-header">
                        <div class="task-checkbox">
                            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                                   onchange="taskManager.toggleTask(${task.id})" 
                                   ${isEditing ? 'disabled' : ''}>
                        </div>
                        <div class="task-text">${task.text}</div>
                    </div>
                    <div class="task-details">
                        <span class="task-category">${task.category}</span>
                        <span class="task-due-date">${this.formatDateTime(task.dueDate, task.time)}</span>
                        ${isOverdue ? '<span class="overdue-badge">OVERDUE</span>' : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="edit-btn ${isEditing ? 'active-edit' : ''}" 
                            onclick="taskManager.editTask(${task.id})" 
                            title="${isEditing ? 'Currently Editing' : 'Edit Quest'}">
                        <i class="fa fa-edit"></i>
                    </button>
                    <button class="delete-btn" onclick="taskManager.deleteTask(${task.id})" 
                            title="Delete Quest">
                        <i class="fa fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }

    formatDateTime(date, time) {
        const dateObj = new Date(`${date}T${time}`);
        return dateObj.toLocaleDateString() + ' at ' + dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;

        document.querySelector('.stat-item:nth-child(1) .stat-value').textContent = totalTasks;
        document.querySelector('.stat-item:nth-child(2) .stat-value').textContent = completedTasks;
        document.querySelector('.stat-item:nth-child(3) .stat-value').textContent = pendingTasks;

        this.updateProgressBar();
    }

    updateProgressBar() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const progressPercentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
        
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.style.width = `${progressPercentage}%`;
        }
    }

    clearForm() {
        document.getElementById('todo-input').value = '';
        document.getElementById('priority-select').value = 'none';
        document.getElementById('category-select').value = 'none';
        document.getElementById('custom-category').value = '';
        document.getElementById('due-date').value = '';
        document.getElementById('time').value = '';
        toggleCustomCategory();
    }

    saveToLocalStorage() {
        localStorage.setItem('dailyQuests', JSON.stringify(this.tasks));
    }

    showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '4px',
            color: 'white',
            fontWeight: 'bold',
            zIndex: '10000',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease'
        });

        // Set background color based on type
        const colors = {
            success: '#2ed573',
            warning: '#ff9f43',
            danger: '#ff4757'
        };
        notification.style.backgroundColor = colors[type] || '#00a8ff';

        document.body.appendChild(notification);

        // Slide in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the task manager
const taskManager = new TaskManager();

// Set default filter
document.querySelector('[data-filter="all"]').classList.add('active');