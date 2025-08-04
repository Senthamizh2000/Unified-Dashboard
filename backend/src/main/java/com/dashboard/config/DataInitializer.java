package com.dashboard.config;

import com.dashboard.model.User;
import com.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize if no users exist
        if (userRepository.count() == 0) {
            initializeUsers();
        }
    }

    private void initializeUsers() {
        // Create sample users
        User manager = new User();
        manager.setEmail("manager@company.com");
        manager.setPassword(passwordEncoder.encode("password123"));
        manager.setName("John Manager");
        manager.setRole(User.UserRole.MANAGER);
        userRepository.save(manager);

        User employee1 = new User();
        employee1.setEmail("employee1@company.com");
        employee1.setPassword(passwordEncoder.encode("password123"));
        employee1.setName("Alice Employee");
        employee1.setRole(User.UserRole.EMPLOYEE);
        userRepository.save(employee1);

        User employee2 = new User();
        employee2.setEmail("employee2@company.com");
        employee2.setPassword(passwordEncoder.encode("password123"));
        employee2.setName("Bob Employee");
        employee2.setRole(User.UserRole.EMPLOYEE);
        userRepository.save(employee2);

        User employee3 = new User();
        employee3.setEmail("employee3@company.com");
        employee3.setPassword(passwordEncoder.encode("password123"));
        employee3.setName("Carol Employee");
        employee3.setRole(User.UserRole.EMPLOYEE);
        userRepository.save(employee3);

        System.out.println("Sample users initialized successfully!");
    }
} 