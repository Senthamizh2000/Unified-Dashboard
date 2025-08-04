package com.dashboard.repository;

import com.dashboard.model.Task;
import com.dashboard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    List<Task> findByAssignee(User assignee);
    
    List<Task> findByCreator(User creator);
    
    List<Task> findByAssigneeAndStatus(User assignee, Task.TaskStatus status);
    
    @Query("SELECT t FROM Task t WHERE t.assignee = ?1 OR t.creator = ?1 ORDER BY t.createdAt DESC")
    List<Task> findByAssigneeOrCreator(User user);
    
    // Alternative simpler query with eager loading
    @Query("SELECT DISTINCT t FROM Task t LEFT JOIN FETCH t.assignee LEFT JOIN FETCH t.creator WHERE t.assignee.id = ?1 OR t.creator.id = ?1 ORDER BY t.createdAt DESC")
    List<Task> findByAssigneeIdOrCreatorId(Long userId);
    
    List<Task> findByStatus(Task.TaskStatus status);
    
    List<Task> findByPriority(Task.TaskPriority priority);
} 