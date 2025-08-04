package com.dashboard.service;

import com.dashboard.dto.TaskRequest;
import com.dashboard.model.Task;
import com.dashboard.model.User;
import com.dashboard.repository.TaskRepository;
import com.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private EmailService emailService;
    
    public Task createTask(TaskRequest taskRequest) {
        User currentUser = authService.getCurrentUser();
        User assignee = userRepository.findById(taskRequest.getAssigneeId())
                .orElseThrow(() -> new RuntimeException("Assignee not found"));
        
        Task task = new Task();
        task.setTitle(taskRequest.getTitle());
        task.setDescription(taskRequest.getDescription());
        task.setAssignee(assignee);
        task.setCreator(currentUser);
        task.setPriority(taskRequest.getPriority());
        task.setDueDate(taskRequest.getDueDate());
        
        Task savedTask = taskRepository.save(task);
        
        // Send email notification (with error handling)
        try {
            emailService.sendTaskAssignmentEmail(assignee, savedTask);
        } catch (Exception e) {
            // Log the error but don't fail the task creation
            System.err.println("Failed to send email notification: " + e.getMessage());
        }
        
        return savedTask;
    }
    
    public Task updateTaskStatus(Long taskId, Task.TaskStatus status) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        User currentUser = authService.getCurrentUser();
        
        // Check if user is assignee or creator
        if (!task.getAssignee().getId().equals(currentUser.getId()) && 
            !task.getCreator().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Not authorized to update this task");
        }
        
        task.setStatus(status);
        return taskRepository.save(task);
    }
    
    public List<Task> getTasksForCurrentUser() {
        User currentUser = authService.getCurrentUser();
        // Use the simpler query that avoids lazy loading issues
        return taskRepository.findByAssigneeIdOrCreatorId(currentUser.getId());
    }
    
    public List<Task> getAssignedTasks() {
        User currentUser = authService.getCurrentUser();
        return taskRepository.findByAssignee(currentUser);
    }
    
    public List<Task> getCreatedTasks() {
        User currentUser = authService.getCurrentUser();
        return taskRepository.findByCreator(currentUser);
    }
    
    public Task getTaskById(Long taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }
    
    public void deleteTask(Long taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        User currentUser = authService.getCurrentUser();
        if (!task.getCreator().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Not authorized to delete this task");
        }
        
        taskRepository.delete(task);
    }
} 