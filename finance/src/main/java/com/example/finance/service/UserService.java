package com.example.finance.service;

import com.example.finance.dto.response.UserResponse;
import com.example.finance.entity.User;
import com.example.finance.exception.BadRequestException;
import com.example.finance.exception.DuplicateResourceException;
import com.example.finance.repository.UserRepository;
import com.example.finance.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecurityUtils securityUtils;

    public UserResponse me() {
        return toResponse(securityUtils.currentUser());
    }

    @Transactional
    public UserResponse updateProfile(String firstName, String lastName, String currency, BigDecimal monthlyIncomeTarget) {
        User user = securityUtils.currentUser();
        if (firstName != null && !firstName.isBlank()) {
            user.setFirstName(firstName.trim());
        }
        if (lastName != null && !lastName.isBlank()) {
            user.setLastName(lastName.trim());
        }
        if (currency != null && !currency.isBlank()) {
            user.setCurrency(currency.trim());
        }
        if (monthlyIncomeTarget != null) {
            if (monthlyIncomeTarget.signum() < 0) {
                throw new BadRequestException("Monthly income target cannot be negative");
            }
            user.setMonthlyIncomeTarget(monthlyIncomeTarget);
        }
        return toResponse(userRepository.save(user));
    }

    @Transactional
    public void changePassword(String currentPassword, String newPassword) {
        User user = securityUtils.currentUser();
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }
        if (newPassword == null || newPassword.length() < 8) {
            throw new BadRequestException("New password must be at least 8 characters");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Transactional
    public void updateEmail(String newEmail) {
        User user = securityUtils.currentUser();
        String email = newEmail.trim().toLowerCase();
        if (userRepository.existsByEmail(email) && !user.getEmail().equalsIgnoreCase(email)) {
            throw new DuplicateResourceException("An account with email " + email + " already exists");
        }
        user.setEmail(email);
        userRepository.save(user);
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole(),
                user.getCurrency(),
                user.getMonthlyIncomeTarget(),
                user.getCreatedAt()
        );
    }
}
