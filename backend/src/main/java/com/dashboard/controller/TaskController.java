package com.dashboard.controller;

import com.dashboard.dto.TaskRequest;
import com.dashboard.model.Task;
import com.dashboard.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*")
public class TaskController {
    
    @Autowired
    private TaskService taskService;
    
    @PostMapping
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<Task> createTask(@Valid @RequestBody TaskRequest taskRequest) {
        Task task = taskService.createTask(taskRequest);
        return ResponseEntity.ok(task);
    }
    
    @GetMapping
    public ResponseEntity<List<Task>> getTasksForCurrentUser() {
        List<Task> tasks = taskService.getTasksForCurrentUser();
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/assigned")
    public ResponseEntity<List<Task>> getAssignedTasks() {
        List<Task> tasks = taskService.getAssignedTasks();
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/created")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<Task>> getCreatedTasks() {
        List<Task> tasks = taskService.getCreatedTasks();
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/{taskId}")
    public ResponseEntity<Task> getTaskById(@PathVariable Long taskId) {
        Task task = taskService.getTaskById(taskId);
        return ResponseEntity.ok(task);
    }
    
    @PutMapping("/{taskId}/status")
    public ResponseEntity<Task> updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam Task.TaskStatus status) {
        Task task = taskService.updateTaskStatus(taskId, status);
        return ResponseEntity.ok(task);
    }
    
    @DeleteMapping("/{taskId}")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<Void> deleteTask(@PathVariable Long taskId) {
        taskService.deleteTask(taskId);
        return ResponseEntity.noContent().build();
    }
} 