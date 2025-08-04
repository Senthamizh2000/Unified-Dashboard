package com.dashboard.service;

import com.dashboard.model.Poll;
import com.dashboard.model.Task;
import com.dashboard.model.User;
import com.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender mailSender;
    
    @Autowired
    private UserRepository userRepository;
    
    public void sendTaskAssignmentEmail(User assignee, Task task) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(assignee.getEmail());
        message.setSubject("New Task Assigned: " + task.getTitle());
        message.setText(String.format(
                "Hello %s,\n\n" +
                "You have been assigned a new task:\n\n" +
                "Title: %s\n" +
                "Description: %s\n" +
                "Priority: %s\n" +
                "Due Date: %s\n\n" +
                "Please log into the dashboard to view and update the task.\n\n" +
                "Best regards,\nDashboard Team",
                assignee.getName(),
                task.getTitle(),
                task.getDescription() != null ? task.getDescription() : "No description",
                task.getPriority(),
                task.getDueDate() != null ? 
                    task.getDueDate().format(DateTimeFormatter.ofPattern("MMM dd, yyyy HH:mm")) : 
                    "No due date"
        ));
        
        mailSender.send(message);
    }
    
    public void sendPollCreatedEmail(Poll poll) {
        List<User> employees = userRepository.findAll().stream()
                .filter(user -> user.getRole() == User.UserRole.EMPLOYEE)
                .toList();
        
        for (User employee : employees) {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(employee.getEmail());
            message.setSubject("New Poll: " + poll.getTitle());
            message.setText(String.format(
                    "Hello %s,\n\n" +
                    "A new poll has been created:\n\n" +
                    "Title: %s\n" +
                    "Question: %s\n" +
                    "Created by: %s\n\n" +
                    "Please log into the dashboard to participate in the poll.\n\n" +
                    "Best regards,\nDashboard Team",
                    employee.getName(),
                    poll.getTitle(),
                    poll.getQuestion(),
                    poll.getCreator().getName()
            ));
            
            mailSender.send(message);
        }
    }
    
    public void sendTaskStatusUpdateEmail(User creator, Task task) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(creator.getEmail());
        message.setSubject("Task Status Updated: " + task.getTitle());
        message.setText(String.format(
                "Hello %s,\n\n" +
                "The status of task '%s' has been updated to: %s\n\n" +
                "Please log into the dashboard to view the details.\n\n" +
                "Best regards,\nDashboard Team",
                creator.getName(),
                task.getTitle(),
                task.getStatus()
        ));
        
        mailSender.send(message);
    }
} 